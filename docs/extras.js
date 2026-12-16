// App-only behaviour layered on the prototype component:
// saving to the phone, the real camera scan and real scan results.
import { analyze, frontalCheck } from './analysis.js';
import { Scanner } from './scanner.js';

const KEY = 'ascend.v1';
const DATA_VERSION = 2;
const todayKey = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
// a fresh, empty history (the prototype ships with demo history for the design preview)
const EMPTY = () => ({ days: {}, photos: [], wLog: [], chat: [], done: {}, progN: { chin: 0, jaw: 0, cheek: 0, skin: 0, posture: 0, depuff: 0 }, selDay: 1, calSel: null, report: 'cur' });
const EMPTY_DAY = () => ({ day: {}, water: 0, eaten: [0, 0, 0, 0], dayKey: todayKey() });
const TRANSIENT = { wk: null, menu: false, exInfo: null, scanning: false, scanMsg: '', live: false };
const SHAPE_LABELS = { oval: 'Овальна', square: 'Квадратна', round: 'Кругла', oblong: 'Видовжена', heart: 'Серце', diamond: 'Ромб' };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function mountExtras(C) {
  const P = C.prototype;
  const baseRender = P.renderVals;
  const baseUnmount = P.componentWillUnmount;

  P.loadSaved = function () {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { saved = null; }
    if (saved && saved.v === DATA_VERSION) this.state = { ...this.state, ...saved, ...TRANSIENT };
    else if (saved) {
      // older install: keep the person's own scans, settings and answers, drop demo history
      const keep = {};
      ['theme', 'goals', 'answers', 'mode', 'weight', 'kcal', 'rem', 'prog', 'shape', 'hair', 'target', 'tab', 'dseg', 'res', 'screen'].forEach((k) => { if (k in saved) keep[k] = saved[k]; });
      if (saved.scan) { keep.scan = saved.scan; keep.firstThumb = saved.firstThumb || saved.scan.thumb; keep.scans = [{ d: saved.scan.date, v: saved.scan.score, m: saved.scan.metrics.map((x) => [x[0], x[1]]) }]; }
      this.state = { ...this.state, ...EMPTY(), ...EMPTY_DAY(), scans: [], firstThumb: '', ...keep, ...TRANSIENT, v: DATA_VERSION };
    } else this.state = { ...this.state, ...EMPTY(), ...EMPTY_DAY(), scans: [], firstThumb: '', ...TRANSIENT, screen: 'welcome', v: DATA_VERSION };
    if (this.state.dayKey !== todayKey()) this.state = { ...this.state, ...EMPTY_DAY() };
    if (this.state.screen === 'scan') this.state.screen = this.state.scan ? 'main' : 'welcome';
    if (!this.state.scan && this.state.screen === 'main') this.state.screen = 'welcome';
    this.scanner = new Scanner();
    this.scanner.onLive = (found) => { if (!this.state.scanning && found !== this.state.live) this.setState({ live: found }); };
  };


  P.componentDidMount = function () {
    this.syncCamera();
    // new day while the app stayed open in the background: reset daily habits, water and food
    this.onVis = () => { if (document.visibilityState === 'visible' && this.state.dayKey !== todayKey()) this.setState({ ...EMPTY_DAY(), calSel: null }); };
    document.addEventListener('visibilitychange', this.onVis);
  };

  // progress photo: open the camera (or gallery), keep a small copy on the phone
  const baseAddPhoto = P.addPhoto;
  P.addPhoto = function () {
    const input = document.createElement('input');
    input.type = 'file'; input.accept = 'image/*'; input.setAttribute('capture', 'user');
    input.style.display = 'none';
    input.onchange = async () => {
      const f = input.files && input.files[0];
      input.remove();
      if (!f) return;
      try { const c = await this.scanner.fromFile(f); baseAddPhoto.call(this, this.scanner.thumb(c, 300)); }
      catch (e) { baseAddPhoto.call(this, ''); }
    };
    document.body.appendChild(input);
    input.click();
  };

  P.componentDidUpdate = function () {
    try {
      const keep = { ...this.state };
      Object.keys(TRANSIENT).forEach((k) => delete keep[k]);
      localStorage.setItem(KEY, JSON.stringify(keep));
    } catch (e) { /* storage full or private mode */ }
    this.syncCamera();
  };

  P.componentWillUnmount = function () { this.scanner.stop(); document.removeEventListener('visibilitychange', this.onVis); if (baseUnmount) baseUnmount.call(this); };

  P.syncCamera = function () {
    const onScan = this.state.screen === 'scan';
    if (onScan && !this.scanner.active) {
      const video = document.getElementById('ascend-video');
      if (video) this.scanner.start(video).then((ok) => {
        if (!ok && this.state.screen === 'scan') this.setState({ scanMsg: 'Немає доступу до камери. Дозволь її в Налаштування → Safari → Камера або завантаж фото з галереї.' });
      });
    } else if (!onScan && this.scanner.active) this.scanner.stop();
  };

  P.captureStep = async function (file) {
    if (this.state.scanning) return;
    const step = this.state.scanStep;
    this.setState({ scanning: true, scanMsg: 'Шукаю 478 точок обличчя…' });
    try {
      const img = file ? await this.scanner.fromFile(file) : this.scanner.grab();
      this.scanner.frozen = true;
      const lm = await this.scanner.detect(img);
      if (step === 0) {
        if (!lm) { this.scanner.frozen = false; this.setState({ scanning: false, scanMsg: 'Обличчя не знайдено. Дивись прямо в камеру при денному світлі.' }); return; }
        const bad = frontalCheck(lm);
        if (bad) { this.scanner.frozen = false; this.setState({ scanning: false, scanMsg: bad }); return; }
        if (!file) this.scanner.drawPoints(lm, img.width, img.height, 1);
        this.front = { lm, w: img.width, h: img.height, canvas: img, thumb: this.scanner.thumb(img) };
        await wait(1100);
        this.scanner.frozen = false;
        this.setState({ scanning: false, scanStep: 1, scanMsg: 'Анфас готово. Тепер повернись боком (60–90°).' });
        return;
      }
      if (!this.front) { this.scanner.frozen = false; this.setState({ scanning: false, scanStep: 0, scanMsg: 'Спершу зроби фото анфас.' }); return; }
      if (lm && !file) this.scanner.drawPoints(lm, img.width, img.height, 1);
      await wait(900);
      const a = analyze(this.front, lm ? { lm, w: img.width, h: img.height } : null);
      const now = new Date().toISOString();
      const scans = [...(this.state.scans || []), { d: now, v: a.score, m: a.metrics.map((x) => [x[0], x[1]]) }].slice(-30);
      this.scanner.frozen = false;
      this.setState({
        scanning: false, scanMsg: '', scanStep: 0, screen: 'main', tab: 'results', res: 'now',
        scan: { ...a, date: now, thumb: this.front.thumb }, firstThumb: this.state.firstThumb || this.front.thumb,
        scans, shape: a.shape, hair: 0
      });
      this.front = null;
    } catch (e) {
      this.scanner.frozen = false;
      this.setState({ scanning: false, scanMsg: 'Не вдалося: ' + (e && e.message ? e.message : 'спробуй ще раз') });
    }
  };

  P.renderVals = function () {
    const s = this.state;
    const v = baseRender.call(this);
    document.documentElement.style.setProperty('--ac-live', this.T.ac);
    const step = s.scanStep;
    v.camOn = s.screen === 'scan';
    v.doScan = () => this.captureStep();
    v.pickFile = (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) this.captureStep(f); };
    v.scanBtnLabel = s.scanning ? 'Аналізую…' : step === 0 ? 'Зробити фото анфас' : 'Зробити фото профілю';
    v.scanStatus = s.scanMsg || (s.live ? 'Обличчя знайдено ✓ Тримай телефон рівно' : 'Наведи камеру на обличчя');
    v.scanHint = v.scanHint + ' Фото не покидають телефон.';

    const a = s.scan;
    if (a) {
      const C = 2 * Math.PI * 70;
      const col = (g) => (g === 'good' ? this.T.ac : g === 'mid' ? '#A99DFF' : '#FF9A8B');
      v.scoreText = a.score.toFixed(1);
      v.potText = a.potential.toFixed(1);
      v.scoreDash = (C * a.score / 10).toFixed(1) + ' ' + C.toFixed(1);
      v.potDash = (C * a.potential / 10).toFixed(1) + ' ' + C.toFixed(1);
      v.metrics = a.metrics.map(([name, sc, pot]) => ({ name, score: sc.toFixed(1), pot: pot.toFixed(1), w: sc * 10, potW: pot * 10 }));
      v.measures = a.measures.map((m) => ({ ...m, color: col(m.grade) }));
      v.profile = a.profile.map((m) => ({ ...m, color: col(m.grade) }));
      v.shapeLabel = SHAPE_LABELS[a.shape] || 'Овальна';
      if (a.raw) {
        const R = a.raw, pct = (x) => Math.round(Math.abs(1 - x) * 100);
        v.shapeFact1 = 'Довжина ÷ ширина = ' + R.ratio.toFixed(2) + '.';
        v.shapeFact1b = R.ratio > 1.3 ? 'Обличчя видовжене.' : R.ratio < 1.05 ? 'Довжина майже як ширина.' : 'Збалансовані пропорції.';
        v.shapeFact2 = 'Лоб ' + (R.foreR >= 0.95 ? '≈ вилиці' : 'на ' + pct(R.foreR) + '% вужчий за вилиці') + ', щелепа на ' + pct(R.jawR) + '% вужча.';
        v.shapeFact3 = 'Форму визначено за 478 точками скану ' + new Date(a.date).toLocaleDateString('uk-UA') + '.';
      }
      v.shapeChips = Object.keys(SHAPE_LABELS).map((k) => ({ label: SHAPE_LABELS[k], border: k === a.shape ? this.T.ac : this.T.c3, color: k === a.shape ? this.T.ac : '#8E8E93' }));
    }
    return v;
  };
  return class Ascend extends C {
    constructor(props) { super(props); this.loadSaved(); }
  };
}
