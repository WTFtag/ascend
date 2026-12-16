"""Convert the Ascend .dc.html prototype into a Preact+htm app (docs/app.js + docs/app.css)."""
import re, sys
src = open(sys.argv[1]).read()
out = sys.argv[2]
css = re.search(r'<style>(.*?)</style>', src, re.S).group(1)
body = re.search(r'</helmet>(.*)</x-dc>', src, re.S).group(1)
js = re.search(r'data-dc-script[^>]*>(.*?)</script>', src, re.S).group(1)

body = re.sub(r'<!--.*?-->', '', body, flags=re.S)
# app-only layout: fill the phone screen, respect the notch and home indicator
body = body.replace('width: 390px; height: 844px;', 'width: 100%; max-width: 520px; margin: 0 auto; height: 100dvh;', 1)
body = body.replace('height: 86px; flex: none; border-top', 'min-height: 68px; flex: none; border-top', 1)
body = body.replace('padding-bottom: 18px; box-sizing: border-box">\n<sc-for list="{{ tabs }}"', 'padding-bottom: max(8px, env(safe-area-inset-bottom)); box-sizing: border-box">\n<sc-for list="{{ tabs }}"', 1)
body = re.sub(r'\s+hint-[\w-]+="[^"]*"', '', body)
assert '`' not in body and '\\' not in body

scope = []
def expr(name):
    head = name.split('.')[0]
    if name in ('true', 'false'): return name
    if head in scope: return name.replace('.', '?.')
    return 'v.' + name.replace('.', '?.')

res = []
pos = 0
tok = re.compile(r'<sc-if value="\{\{ ([\w.]+) \}\}"\s*>|</sc-if>|<sc-for list="\{\{ ([\w.]+) \}\}" as="(\w+)"\s*>|</sc-for>|(\w+)="\{\{ ([\w.]+) \}\}"|\{\{ ([\w.]+) \}\}')
for m in tok.finditer(body):
    res.append(body[pos:m.start()]); pos = m.end()
    t = m.group(0)
    if m.group(1):
        res.append('${' + expr(m.group(1)) + ' ? html`')
    elif t == '</sc-if>':
        res.append('` : null}')
    elif m.group(2):
        res.append('${(' + expr(m.group(2)) + ' || []).map((' + m.group(3) + ') => html`')
        scope.append(m.group(3))
    elif t == '</sc-for>':
        scope.pop(); res.append('`)}')
    elif m.group(4):
        res.append(m.group(4) + '=${' + expr(m.group(5)) + '}')
    else:
        res.append('${' + expr(m.group(6)) + '}')
res.append(body[pos:])
tpl = ''.join(res).strip()

app = '''import { h, render, Component as PC } from './vendor/preact.mjs';
import htm from './vendor/htm.mjs';
import { mountExtras } from './extras.js';
const html = htm.bind(h);
const view = (v) => html`''' + tpl + '''`;
class DCLogic extends PC {
  render() { return html`${view(this.renderVals())}${this.extras ? this.extras() : null}`; }
}
''' + js + '''
const App = mountExtras(Component);
render(html`<${App} />`, document.getElementById('app'));
'''
open(out + '/app.js', 'w').write(app)
open(out + '/app.css', 'w').write(css)
print('ok', len(app))
