import { h, render, Component as PC } from './vendor/preact.mjs';
import htm from './vendor/htm.mjs';
import { mountExtras } from './extras.js';
const html = htm.bind(h);
const view = (v) => html`<div style="--ac: ${v.th?.ac}; --acL: ${v.th?.acLight}; width: 100%; max-width: 520px; margin: 0 auto; height: 100dvh; box-sizing: border-box; background: ${v.th?.bg}; transition: background .3s; color: #F5F5F7; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; overflow: hidden; position: relative">


${v.isWelcome ? html`
<div style="flex: 1; display: flex; flex-direction: column; padding: 64px 28px 36px; gap: 20px; box-sizing: border-box">
<div style="display: flex; align-items: center; gap: 10px">
<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="10" fill=${v.th?.ac}></rect><path d="M9 23 L17 10 L25 23" stroke="#000000" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg>
<span style="font-family: Cinzel, serif; font-weight: 900; font-size: 22px; letter-spacing: 0.18em">ASCEND</span>
</div>
<div style="flex: 1; display: flex; align-items: center; justify-content: center">
<svg width="190" height="224" viewBox="0 0 230 270" aria-hidden="true">
<ellipse cx="115" cy="130" rx="78" ry="104" fill="none" stroke=${v.th?.c3} stroke-width="2"></ellipse>
<ellipse cx="115" cy="130" rx="96" ry="124" fill="none" stroke=${v.th?.ac} stroke-width="1.5" stroke-dasharray="4 8"></ellipse>
<path d="M115 40 L115 220 M50 118 L180 118 M70 176 L160 176" stroke="#8B7CF6" stroke-width="1" opacity="0.6"></path>
<circle cx="84" cy="118" r="4" fill=${v.th?.ac}></circle><circle cx="146" cy="118" r="4" fill=${v.th?.ac}></circle>
<circle cx="115" cy="150" r="4" fill=${v.th?.ac}></circle><circle cx="115" cy="190" r="4" fill=${v.th?.ac}></circle>
<circle cx="62" cy="176" r="4" fill="#8B7CF6"></circle><circle cx="168" cy="176" r="4" fill="#8B7CF6"></circle>
</svg>
</div>
<h1 style="margin: 0; font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 26px; line-height: 1.2; font-weight: 800">Стань найкращою версією себе</h1>
<p style="margin: 0; font-size: 16px; line-height: 1.5; color: #A1A1A6">Скан обличчя, чесна оцінка з потенціалом, зачіски під твою форму обличчя і персональний план до образу, який ти хочеш.</p>
<button onClick=${v.start} class="btn-gold" style="height: 56px; border: 0; border-radius: 16px; background: ${v.th?.ac}; color: #000000; font-size: 17px; font-weight: 700">Почати тест</button>
<p style="margin: 0; font-size: 12px; color: #8E8E93; text-align: center">Лише для 18+. Фото обробляються на телефоні, ти можеш видалити їх будь-коли.</p>
</div>
` : null}


${v.isQuiz ? html`
<div style="flex: 1; display: flex; flex-direction: column; padding: 60px 24px 36px; gap: 18px; box-sizing: border-box">
<div style="display: flex; align-items: center; justify-content: space-between">
<button onClick=${v.back} aria-label="Назад" style="width: 44px; height: 44px; border-radius: 12px; border: 1px solid ${v.th?.c3}; background: ${v.th?.card}; color: #F5F5F7; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M11 3 L5 9 L11 15" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"></path></svg></button>
<span style="font-size: 14px; color: #A1A1A6">Питання ${v.qNum} з 3</span>
<span style="width: 44px"></span>
</div>
<div style="height: 6px; border-radius: 3px; background: ${v.th?.c2}"><div style="height: 6px; border-radius: 3px; background: ${v.th?.ac}; width: ${v.qProgress}%"></div></div>
<h2 style="margin: 8px 0 0; font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 22px; line-height: 1.25; font-weight: 800">${v.question?.title}</h2>
<p style="margin: 0; font-size: 15px; color: #A1A1A6; line-height: 1.5">${v.question?.hint}</p>
<div class="scroll" style="flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 10px">
${(v.question?.options || []).map((opt) => html`
<button onClick=${opt?.pick} style="min-height: 54px; flex: none; padding: 0 16px; text-align: left; border-radius: 16px; border: 1.5px solid ${opt?.border}; background: ${opt?.bg}; color: #F5F5F7; font-size: 15px; font-weight: 500; display: flex; align-items: center; gap: 12px">
<span style="flex: none; width: 22px; height: 22px; border-radius: ${opt?.radius}; border: 2px solid ${opt?.border}; background: ${opt?.fill}; display: flex; align-items: center; justify-content: center"><svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7 L6 10 L11 4" stroke="#000000" stroke-width="2.4" fill="none" stroke-linecap="round"></path></svg></span>
<span>${opt?.label}</span>
</button>
`)}
</div>
${v.isMulti ? html`
<button onClick=${v.nextQ} style="height: 56px; flex: none; border: 0; border-radius: 16px; background: ${v.nextBg}; color: #000000; font-size: 17px; font-weight: 700">${v.nextLabel}</button>
` : null}
</div>
` : null}


${v.isScan ? html`
<div style="flex: 1; display: flex; flex-direction: column; padding: 56px 24px 36px; gap: 16px; box-sizing: border-box; align-items: center">
<div style="display: flex; gap: 8px; width: 100%">
${(v.scanSteps || []).map((st) => html`
<div style="flex: 1; display: flex; flex-direction: column; gap: 6px"><div style="height: 4px; border-radius: 2px; background: ${st?.bar}"></div><span style="font-size: 12px; color: ${st?.color}">${st?.label}</span></div>
`)}
</div>
<h2 style="margin: 0; font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 22px; font-weight: 800; text-align: center">${v.scanTitle}</h2>
<p style="margin: 0; font-size: 15px; color: #A1A1A6; text-align: center; line-height: 1.5">${v.scanHint}</p>
<div style="width: 280px; height: 350px; border-radius: 140px; background: ${v.th?.card}; border: 2px solid ${v.scanBorder}; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center">
${v.isSide ? html`
<svg width="200" height="260" viewBox="0 0 200 260" aria-hidden="true">
<path d="M120 20 C70 20 50 60 52 100 L40 128 L54 134 L52 150 L58 156 L56 170 C58 186 72 192 86 194 L92 214 C96 226 110 234 124 232 L150 240 L156 120 C160 60 150 20 120 20 Z" fill="none" stroke=${v.th?.dim} stroke-width="2"></path>
<path d="M36 128 L92 214" stroke="#8B7CF6" stroke-width="1" stroke-dasharray="3 5"></path>
<path d="M92 214 L150 240 M92 214 L96 170" stroke=${v.th?.ac} stroke-width="1" stroke-dasharray="3 5"></path>
<circle class="dot" cx="40" cy="128" r="3.5" fill=${v.th?.ac}></circle><circle class="dot" cx="54" cy="96" r="3.5" fill=${v.th?.ac}></circle>
<circle class="dot" cx="54" cy="160" r="3.5" fill="#8B7CF6"></circle><circle class="dot" cx="86" cy="194" r="3.5" fill=${v.th?.ac}></circle>
<circle class="dot" cx="92" cy="214" r="3.5" fill=${v.th?.ac}></circle><circle class="dot" cx="124" cy="232" r="3.5" fill="#8B7CF6"></circle>
</svg>
` : null}
${v.isFront ? html`
<svg width="200" height="260" viewBox="0 0 200 260" aria-hidden="true">
<path d="M100 18 C40 18 28 80 32 130 C36 190 70 240 100 240 C130 240 164 190 168 130 C172 80 160 18 100 18 Z" fill="none" stroke=${v.th?.dim} stroke-width="2"></path>
<path d="M30 112 H170 M40 160 H160 M60 200 H140 M100 18 V240" stroke="#8B7CF6" stroke-width="1" stroke-dasharray="3 5" opacity="0.7"></path>
<circle class="dot" cx="68" cy="112" r="3.5" fill=${v.th?.ac}></circle><circle class="dot" cx="132" cy="112" r="3.5" fill=${v.th?.ac}></circle>
<circle class="dot" cx="100" cy="150" r="3.5" fill=${v.th?.ac}></circle><circle class="dot" cx="80" cy="190" r="3.5" fill="#8B7CF6"></circle>
<circle class="dot" cx="120" cy="190" r="3.5" fill="#8B7CF6"></circle><circle class="dot" cx="100" cy="226" r="3.5" fill=${v.th?.ac}></circle>
<circle class="dot" cx="46" cy="160" r="3.5" fill="#8B7CF6"></circle><circle class="dot" cx="154" cy="160" r="3.5" fill="#8B7CF6"></circle>
</svg>
` : null}
${v.camOn ? html`
<video id="ascend-video" autoplay playsinline muted style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform: scaleX(-1); background: #000000"></video>
<canvas id="ascend-overlay" style="position: absolute; inset: 0; width: 100%; height: 100%; transform: scaleX(-1); pointer-events: none"></canvas>
` : null}
${v.scanning ? html`
<div class="sweep" style="position: absolute; left: 0; right: 0; top: 30px; height: 3px; background: ${v.th?.ac}; box-shadow: 0 0 18px ${v.th?.ac}"></div>
` : null}
</div>
<p style="margin: 0; font-size: 14px; color: ${v.th?.ac}; min-height: 20px">${v.scanStatus}</p>
<button onClick=${v.doScan} style="width: 100%; height: 56px; border: 0; border-radius: 16px; background: ${v.scanBtnBg}; color: #000000; font-size: 17px; font-weight: 700">${v.scanBtnLabel}</button>
${v.camOn ? html`
<label style="width: 100%; height: 48px; border-radius: 16px; border: 1px solid ${v.th?.line}; color: #F5F5F7; font-size: 15px; font-weight: 600; display: flex; align-items: center; justify-content: center; box-sizing: border-box">Завантажити фото з галереї<input type="file" accept="image/*" onChange=${v.pickFile} style="display: none"></input></label>
` : null}
</div>
` : null}


${v.isMain ? html`
<div class="scroll" style="flex: 1; overflow-y: auto; padding: 54px 22px 24px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px">
<div style="display: flex; align-items: center; gap: 8px">
<svg width="30" height="30" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="10" fill=${v.th?.ac}></rect><path d="M9 23 L17 10 L25 23" stroke="#000000" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg>
<span style="flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; font-family: Cinzel, serif; font-size: 15px; font-weight: 900; letter-spacing: 0.1em; color: ${v.th?.ac}">ASCEND</span>
<span style="height: 32px; padding: 0 10px; border-radius: 16px; background: #2A1E14; color: #FFB067; font-size: 13px; font-weight: 700; display: flex; align-items: center; gap: 6px"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1 C8 4 11 5 11 9 a4 4 0 0 1 -8 0 C3 7 4 6 5 5 C5 7 6 7.5 7 7.5 C7 5 6 3 7 1 Z" fill="currentColor"></path></svg>${v.streak}</span>
<span style="height: 32px; padding: 0 10px; border-radius: 16px; background: ${v.th?.card}; border: 1px solid ${v.rank?.color}; color: ${v.rank?.color}; font-size: 12px; font-weight: 800; letter-spacing: 0.08em; display: flex; align-items: center; gap: 6px; box-sizing: border-box"><span style="font-family: Cinzel, serif; font-weight: 900">${v.rank?.roman}</span>${v.rank?.upper}</span>
<button onClick=${v.openMenu} aria-label="Меню і теми" style="width: 32px; height: 32px; flex-shrink: 0; border-radius: 16px; border: 1px solid ${v.th?.line}; background: ${v.th?.card}; color: #F5F5F7; padding: 0; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="5" cy="5" r="2.6" fill=${v.th?.ac}></circle><circle cx="11" cy="5" r="2.6" fill="#A1A1A6"></circle><circle cx="5" cy="11" r="2.6" fill="#A1A1A6"></circle><circle cx="11" cy="11" r="2.6" fill="#A1A1A6"></circle></svg></button>
</div>

${v.tabResults ? html`
<div style="display: flex; flex-direction: column; gap: 16px">
<h2 style="margin: 0; font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 22px; font-weight: 800">Твій результат</h2>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 14px; background: ${v.th?.card}">
${(v.resSegs || []).map((sg) => html`
<button onClick=${sg?.go} style="height: 40px; border: 0; border-radius: 10px; background: ${sg?.bg}; color: ${sg?.color}; font-size: 14px; font-weight: 600">${sg?.label}</button>
`)}
</div>
${v.resProgress ? html`
<div style="display: flex; flex-direction: column; gap: 16px">
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 18px 20px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Загальний бал</span><span style="font-size: 15px; font-weight: 700; color: ${v.th?.ac}">${v.scoreTrend}</span></div>
<svg width="306" height="150" viewBox="0 0 306 150" role="img" aria-label="Графік балу за сканами">
<path d="M20 20 H296 M20 65 H296 M20 110 H296" stroke=${v.th?.c2} stroke-width="1"></path>
<text x="0" y="24" fill="#8E8E93" font-size="10">${v.chartAxHi}</text><text x="0" y="69" fill="#8E8E93" font-size="10">${v.chartAxMid}</text><text x="0" y="114" fill="#8E8E93" font-size="10">${v.chartAxLo}</text>
<polyline points=${v.chartPts} fill="none" stroke=${v.th?.ac} stroke-width="3" stroke-linejoin="round" stroke-linecap="round"></polyline>
${(v.chartDots || []).map((cd) => html`
<circle cx=${cd?.x} cy=${cd?.y} r="5" fill=${v.th?.bg} stroke=${v.th?.ac} stroke-width="2.5"></circle>
<text x=${cd?.x} y=${cd?.ty} text-anchor="middle" fill="#F5F5F7" font-size="11" font-weight="700">${cd?.v}</text>
<text x=${cd?.x} y="144" text-anchor="middle" fill="#8E8E93" font-size="10">${cd?.d}</text>
`)}
</svg>
</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">
<div data-picture-slot style="position: relative; overflow: hidden; aspect-ratio: 3 / 4; border-radius: 18px; background: ${v.th?.card}; display: flex; align-items: flex-end; padding: 10px; box-sizing: border-box; font-size: 12px; color: #A1A1A6">
${v.hasFirstImg ? html`<img src=${v.firstImg} alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></img>` : null}
<span style="position: relative; padding: 3px 8px; border-radius: 8px; background: rgba(0,0,0,0.55)">${v.firstLabel}</span>
</div>
<div data-picture-slot style="position: relative; overflow: hidden; aspect-ratio: 3 / 4; border-radius: 18px; background: ${v.th?.acSoft}; display: flex; align-items: flex-end; padding: 10px; box-sizing: border-box; font-size: 12px; color: ${v.th?.ac}">
${v.hasLastImg ? html`<img src=${v.lastImg} alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></img>` : null}
<span style="position: relative; padding: 3px 8px; border-radius: 8px; background: rgba(0,0,0,0.55)">${v.lastLabel}</span>
</div>
</div>
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px 18px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Фото-щоденник</span><span style="font-size: 12px; color: #A1A1A6">кожні 2 дні</span></div>
<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px">
${(v.diary || []).map((dy) => html`
<div style="position: relative; overflow: hidden; aspect-ratio: 3 / 4; border-radius: 10px; background: ${v.th?.c2}; border: 1.5px solid ${dy?.border}; font-size: 10px; color: #F5F5F7; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 4px; box-sizing: border-box">${dy?.has ? html`<img src=${dy?.img} alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></img>` : null}<span style="position: relative; padding: 1px 5px; border-radius: 6px; background: rgba(0,0,0,0.55)">${dy?.label}</span></div>
`)}
<button onClick=${v.takePhoto} aria-label="Зробити фото прогресу" style="aspect-ratio: 3 / 4; border-radius: 10px; border: 1.5px dashed ${v.th?.ac}; background: transparent; color: ${v.th?.ac}; font-size: 22px; padding: 0">+</button>
</div>
<span style="font-size: 12px; color: #8E8E93; line-height: 1.4">Фото кожні 2 дні з тим самим світлом і ракурсом. Так зміни видно краще, ніж у дзеркалі.</span>
</div>
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 18px 20px; display: flex; flex-direction: column; gap: 10px">
<div style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Що змінилось</div>
${(v.deltas || []).map((dl) => html`
<div style="display: flex; justify-content: space-between; font-size: 14px; min-height: 28px; align-items: center"><span>${dl?.name}</span><span><span style="color: #8E8E93">${dl?.from} → </span><span style="font-weight: 700">${dl?.to}</span> <span style="color: ${dl?.color}; font-weight: 700">${dl?.diff}</span></span></div>
`)}
</div>
<div style="position: relative; overflow: hidden; background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 18px; display: flex; flex-direction: column; gap: 12px">
<div class="glow" style="left: -80px; top: -90px; background: #A78BFA"></div>
<div style="display: flex; justify-content: space-between; align-items: center"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Звіт місяця</span>
<div style="display: flex; gap: 4px; padding: 3px; border-radius: 10px; background: ${v.th?.c2}">
${(v.repSegs || []).map((rs) => html`
<button onClick=${rs?.go} style="height: 28px; padding: 0 10px; border: 0; border-radius: 8px; background: ${rs?.bg}; color: ${rs?.color}; font-size: 12px; font-weight: 700">${rs?.label}</button>
`)}
</div></div>
<span style="font-size: 20px; font-weight: 900; letter-spacing: -0.02em">${v.report?.title}</span>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
${(v.report?.stats || []).map((rp) => html`
<div style="border-radius: 14px; background: ${v.th?.c2}; padding: 10px 12px; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 20px; font-weight: 900; color: ${rp?.color}">${rp?.v}</span><span style="font-size: 11px; color: #8E8E93">${rp?.label}</span></div>
`)}
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
${(v.report?.lines || []).map((rln) => html`
<div style="display: flex; gap: 10px; font-size: 13px; line-height: 1.45"><span style="width: 22px; height: 22px; flex-shrink: 0; border-radius: 11px; background: ${rln?.bg}; color: ${rln?.color}; font-size: 12px; font-weight: 800; display: flex; align-items: center; justify-content: center">${rln?.icon}</span><span style="color: #D1D1D6">${rln?.text}</span></div>
`)}
</div>
<span style="font-size: 11px; color: #5A5A60">Звіт складається на телефоні з твоїх даних, без інтернету.</span>
</div>
<div style="background: ${v.th?.c2}; border-radius: 18px; padding: 14px 16px; font-size: 13px; line-height: 1.5; color: #A1A1A6"><span style="color: #F5F5F7; font-weight: 600">Висновок: </span>${v.conclusion}</div>
</div>
` : null}
${v.resNow ? html`
<div style="display: flex; flex-direction: column; gap: 16px">
<div style="position: relative; overflow: hidden; background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 20px; display: flex; align-items: center; gap: 18px">
<div class="glow" style="right: -70px; top: -70px; background: ${v.th?.ac}"></div>
<svg width="132" height="132" viewBox="0 0 160 160" role="img" aria-label="Оцінка ${v.scoreText} з 10">
<circle cx="80" cy="80" r="70" fill="none" stroke=${v.th?.c3} stroke-width="12"></circle>
<circle cx="80" cy="80" r="70" fill="none" stroke="#8B7CF6" stroke-width="12" stroke-dasharray=${v.potDash} stroke-linecap="round" transform="rotate(-90 80 80)" opacity="0.45"></circle>
<circle cx="80" cy="80" r="70" fill="none" stroke=${v.th?.ac} stroke-width="12" stroke-dasharray=${v.scoreDash} stroke-linecap="round" transform="rotate(-90 80 80)"></circle>
<text x="80" y="88" text-anchor="middle" fill="#F5F5F7" font-size="38" font-weight="900" font-family="Inter, sans-serif">${v.scoreText}</text>
<text x="80" y="110" text-anchor="middle" fill="#A1A1A6" font-size="13">з 10</text>
</svg>
<div style="display: flex; flex-direction: column; gap: 10px">
<div><div style="font-size: 12px; color: #A1A1A6">Зараз</div><div style="font-size: 22px; font-weight: 700; color: ${v.th?.ac}">${v.scoreText}</div></div>
<div><div style="font-size: 12px; color: #A1A1A6">Твій потенціал</div><div style="font-size: 22px; font-weight: 700; color: #A99DFF">${v.potText}</div></div>
<div style="font-size: 12px; color: #A1A1A6">Обрано цілей: ${v.goalsText}</div>
</div>
</div>

<div style="position: relative; overflow: hidden; background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 18px; display: flex; flex-direction: column; gap: 14px">
<div class="glow" style="right: -80px; bottom: -90px; background: ${v.rank?.color}"></div>
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Твій ранг</span><span style="font-size: 12px; color: #8E8E93">за дисципліну, не за зовнішність</span></div>
<div style="display: flex; align-items: center; gap: 16px">
<svg width="92" height="92" viewBox="0 0 92 92" role="img" aria-label="Ранг ${v.rank?.name}">
<circle cx="46" cy="46" r="40" fill="none" stroke=${v.th?.c2} stroke-width="7"></circle>
<circle cx="46" cy="46" r="40" fill="none" stroke=${v.rank?.color} stroke-width="7" stroke-linecap="round" stroke-dasharray=${v.rank?.dash} transform="rotate(-90 46 46)"></circle>
<path d="M46 20 L64 28 V46 C64 58 56 66 46 71 C36 66 28 58 28 46 V28 Z" fill=${v.rank?.color} opacity="0.16" stroke=${v.rank?.color} stroke-width="1.5"></path>
<text x="46" y="53" text-anchor="middle" fill=${v.rank?.color} font-size="20" font-weight="900" font-family="Cinzel, serif">${v.rank?.roman}</text>
</svg>
<div style="flex: 1; display: flex; flex-direction: column; gap: 6px">
<span style="font-size: 24px; font-weight: 900; letter-spacing: -0.02em; color: ${v.rank?.color}">${v.rank?.name}</span>
<span style="font-size: 13px; color: #A1A1A6">${v.rank?.xp} XP · ${v.rank?.nextText}</span>
<div style="height: 6px; border-radius: 3px; background: ${v.th?.c2}"><div class="hp" style="height: 6px; border-radius: 3px; background: ${v.rank?.color}; width: ${v.rank?.pct}%"></div></div>
</div>
</div>
<div style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 4px">
${(v.rankLadder || []).map((rl) => html`
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px; opacity: ${rl?.op}">
<span style="width: 26px; height: 26px; border-radius: 13px; border: 2px solid ${rl?.color}; background: ${rl?.bg}; color: ${rl?.color}; font-family: Cinzel, serif; font-size: 10px; font-weight: 900; display: flex; align-items: center; justify-content: center; box-sizing: border-box">${rl?.roman}</span>
<span style="font-size: 10px; color: ${rl?.text}; font-weight: 700">${rl?.name}</span>
</div>
`)}
</div>
<div style="display: flex; flex-wrap: wrap; gap: 6px">
<span style="height: 26px; padding: 0 10px; border-radius: 13px; background: ${v.th?.c2}; font-size: 11px; color: #A1A1A6; display: flex; align-items: center">Тренування +50 XP</span>
<span style="height: 26px; padding: 0 10px; border-radius: 13px; background: ${v.th?.c2}; font-size: 11px; color: #A1A1A6; display: flex; align-items: center">Фото +30 XP</span>
<span style="height: 26px; padding: 0 10px; border-radius: 13px; background: ${v.th?.c2}; font-size: 11px; color: #A1A1A6; display: flex; align-items: center">День серії +10 XP</span>
</div>
</div>

<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 18px 20px; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Форма обличчя</span><span style="font-size: 15px; font-weight: 700; color: ${v.th?.ac}">${v.shapeLabel}</span></div>
<div style="display: flex; gap: 16px; align-items: center">
<svg width="110" height="140" viewBox="0 0 110 140" role="img" aria-label="Схема вимірів обличчя">
<path d="M55 8 C22 8 14 44 16 70 C18 104 38 132 55 132 C72 132 92 104 94 70 C96 44 88 8 55 8 Z" fill=${v.th?.c2} stroke="#3D3566" stroke-width="1.5"></path>
<path d="M22 40 H88" stroke="#A99DFF" stroke-width="1.5"></path>
<path d="M16 66 H94" stroke=${v.th?.ac} stroke-width="1.5"></path>
<path d="M28 104 H82" stroke="#A99DFF" stroke-width="1.5"></path>
<path d="M55 8 V132" stroke=${v.th?.ac} stroke-width="1" stroke-dasharray="3 3"></path>
</svg>
<div style="flex: 1; display: flex; flex-direction: column; gap: 6px; font-size: 13px; line-height: 1.4; color: #A1A1A6">
<span><span style="color: #F5F5F7; font-weight: 600">${v.shapeFact1}</span> ${v.shapeFact1b}</span>
<span>${v.shapeFact2}</span>
<span>${v.shapeFact3}</span>
</div>
</div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">
${(v.shapeChips || []).map((sc) => html`
<div style="height: 36px; border-radius: 10px; border: 1.5px solid ${sc?.border}; color: ${sc?.color}; font-size: 13px; font-weight: 600; display: flex; align-items: center; justify-content: center">${sc?.label}</div>
`)}
</div>
</div>

<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 18px 20px; display: flex; flex-direction: column; gap: 12px">
<div style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Виміри за 478 точками</div>
${(v.measures || []).map((ms) => html`
<div style="display: flex; flex-direction: column; gap: 2px; padding-bottom: 10px; border-bottom: 1px solid ${v.th?.c2}">
<div style="display: flex; justify-content: space-between; font-size: 14px"><span>${ms?.name}</span><span style="font-weight: 700; color: ${ms?.color}">${ms?.value}</span></div>
<span style="font-size: 12px; color: #8E8E93; line-height: 1.4">${ms?.note}</span>
</div>
`)}
</div>

<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 18px 20px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; gap: 14px; align-items: center">
<svg width="72" height="92" viewBox="0 0 200 260" role="img" aria-label="Схема профілю">
<path d="M120 20 C70 20 50 60 52 100 L40 128 L54 134 L52 150 L58 156 L56 170 C58 186 72 192 86 194 L92 214 C96 226 110 234 124 232 L150 240 L156 120 C160 60 150 20 120 20 Z" fill=${v.th?.c2} stroke="#3D3566" stroke-width="3"></path>
<path d="M36 128 L92 214" stroke="#A99DFF" stroke-width="3" stroke-dasharray="6 6"></path>
<path d="M92 214 L150 240 M92 214 L96 170" stroke=${v.th?.ac} stroke-width="3"></path>
</svg>
<div style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Профіль</span><span style="font-size: 13px; color: #A1A1A6; line-height: 1.4">Те, чого не видно анфас: підборіддя, щелепа, ніс і шия.</span></div>
</div>
${(v.profile || []).map((ms) => html`
<div style="display: flex; flex-direction: column; gap: 2px; padding-bottom: 10px; border-bottom: 1px solid ${v.th?.c2}">
<div style="display: flex; justify-content: space-between; font-size: 14px"><span>${ms?.name}</span><span style="font-weight: 700; color: ${ms?.color}">${ms?.value}</span></div>
<span style="font-size: 12px; color: #8E8E93; line-height: 1.4">${ms?.note}</span>
</div>
`)}
</div>

<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 18px 20px; display: flex; flex-direction: column; gap: 14px">
<div style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Оцінка за рисами</div>
${(v.metrics || []).map((m) => html`
<div style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; justify-content: space-between; font-size: 14px"><span>${m?.name}</span><span style="color: #A1A1A6">${m?.score} → <span style="color: #A99DFF">${m?.pot}</span></span></div>
<div style="height: 8px; border-radius: 4px; background: ${v.th?.c2}; position: relative"><div style="position: absolute; left: 0; top: 0; height: 8px; border-radius: 4px; background: #3D3566; width: ${m?.potW}%"></div><div style="position: absolute; left: 0; top: 0; height: 8px; border-radius: 4px; background: ${v.th?.ac}; width: ${m?.w}%"></div></div>
</div>
`)}
</div>
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 18px 20px; display: flex; flex-direction: column; gap: 8px">
<div style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Що дасть найбільший приріст</div>
<p style="margin: 0; font-size: 14px; line-height: 1.5; color: #A1A1A6">Шкіра і зачіска мають найбільший запас росту. Простий догляд і стрижка під овальне обличчя можуть додати близько +1 бала за 8 тижнів.</p>
</div>
<p style="margin: 0; font-size: 12px; line-height: 1.5; color: #8E8E93">Оцінка — це орієнтир для прогресу, а не вирок. Вона залежить від світла, ракурсу та камери.</p>
</div>
` : null}
</div>
` : null}

${v.tabHair ? html`
<div style="display: flex; flex-direction: column; gap: 14px">
<h2 style="margin: 0; font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 22px; font-weight: 800">Зачіски для тебе</h2>
<p style="margin: 0; font-size: 14px; color: #A1A1A6; line-height: 1.5">Скан визначив овальну форму. Перемкни форму, щоб побачити, як змінюється підбір.</p>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">
${(v.shapeBtns || []).map((sb) => html`
<button onClick=${sb?.pick} style="height: 44px; border-radius: 12px; border: 1.5px solid ${sb?.border}; background: ${sb?.bg}; color: ${sb?.color}; font-size: 13px; font-weight: 600">${sb?.label}</button>
`)}
</div>
<div style="background: ${v.th?.c2}; border-radius: 16px; padding: 12px 14px; font-size: 13px; line-height: 1.5; color: #A1A1A6"><span style="color: #F5F5F7; font-weight: 600">Принцип: </span>${v.shapeRule}</div>
${(v.hairs || []).map((h) => html`
<button onClick=${h?.pick} style="text-align: left; border-radius: 20px; border: 1.5px solid ${h?.border}; background: ${v.th?.card}; color: #F5F5F7; padding: 14px 16px; display: flex; gap: 14px; align-items: center">
<svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill=${v.th?.c2}></rect><ellipse cx="32" cy="38" rx="14" ry="17" fill=${v.th?.dim}></ellipse><path d=${h?.path} fill="#8B7CF6"></path></svg>
<span style="flex: 1; display: flex; flex-direction: column; gap: 4px"><span style="font-size: 16px; font-weight: 600">${h?.name}</span><span style="font-size: 13px; color: #A1A1A6">${h?.tag}</span></span>
<span style="font-size: 15px; font-weight: 700; color: ${v.th?.ac}">${h?.match}%</span>
</button>
`)}
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.c3}; border-radius: 20px; padding: 16px 18px; display: flex; flex-direction: column; gap: 8px">
<div style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">${v.hairSel?.name}: чому підходить</div>
<p style="margin: 0; font-size: 14px; line-height: 1.5; color: #A1A1A6">${v.hairSel?.why}</p>
</div>
<div style="background: ${v.th?.card}; border: 1px solid #5A2E36; border-radius: 20px; padding: 14px 18px; font-size: 13px; line-height: 1.5; color: #A1A1A6"><span style="color: #FF9A8B; font-weight: 600">Уникати: </span>${v.shapeAvoid}</div>
</div>
` : null}

${v.tabPlan ? html`
<div style="display: flex; flex-direction: column; gap: 14px">
<h2 style="margin: 0; font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 22px; font-weight: 800">План до твого образу</h2>
${v.noTarget ? html`
<div style="display: flex; flex-direction: column; gap: 14px">
<p style="margin: 0; font-size: 14px; color: #A1A1A6; line-height: 1.5">Завантаж фото образу, до якого прагнеш. AI порівняє його з твоїм сканом і складе план по тижнях.</p>
<button onClick=${v.upload} style="height: 220px; border-radius: 22px; border: 1.5px dashed #3D3566; background: ${v.th?.card}; color: #F5F5F7; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px">
<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 28 V10 M12 18 L20 10 L28 18 M8 30 V32 H32 V30" stroke=${v.th?.ac} stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg>
<span style="font-size: 16px; font-weight: 600">Завантажити фото-ціль</span>
<span style="font-size: 13px; color: #A1A1A6">Зірка, модель або твоє старе фото</span>
</button>
</div>
` : null}
${v.hasTarget ? html`
<div style="display: flex; flex-direction: column; gap: 14px">
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px 18px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; justify-content: space-between; font-size: 14px"><span style="font-weight: 600">Прогрес плану</span><span style="color: ${v.th?.ac}; font-weight: 700">${v.planPct}%</span></div>
<div style="height: 8px; border-radius: 4px; background: ${v.th?.c2}"><div style="height: 8px; border-radius: 4px; background: ${v.th?.ac}; width: ${v.planPct}%"></div></div>
<p style="margin: 0; font-size: 13px; line-height: 1.5; color: #A1A1A6">Головні відмінності від цілі: довше волосся зверху, чіткіша лінія щелепи, рівніший тон шкіри, густіші брови.</p>
</div>
${(v.weeks || []).map((wk) => html`
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px 18px; display: flex; flex-direction: column; gap: 10px">
<div style="font-size: 13px; color: #A99DFF; font-weight: 600">${wk?.label}</div>
${(wk?.tasks || []).map((t) => html`
<button onClick=${t?.toggle} style="display: flex; align-items: center; gap: 12px; min-height: 44px; border: 0; background: transparent; color: ${t?.color}; text-align: left; padding: 0; font-size: 14px">
<span style="flex: none; width: 24px; height: 24px; border-radius: 8px; border: 2px solid ${t?.box}; background: ${t?.fill}; display: flex; align-items: center; justify-content: center"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7 L6 10 L11 4" stroke="#000000" stroke-width="2.2" fill="none" stroke-linecap="round"></path></svg></span>
<span style="text-decoration: ${t?.strike}">${t?.text}</span>
</button>
`)}
</div>
`)}
</div>
` : null}
</div>
` : null}

${v.tabDaily ? html`
<div style="display: flex; flex-direction: column; gap: 14px">
<h2 style="margin: 0; font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 22px; font-weight: 800">Сьогодні</h2>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 14px; background: ${v.th?.card}">
${(v.dSegs || []).map((ds) => html`
<button onClick=${ds?.go} style="height: 40px; border: 0; border-radius: 10px; background: ${ds?.bg}; color: ${ds?.color}; font-size: 14px; font-weight: 600">${ds?.label}</button>
`)}
</div>

${v.dEx ? html`
<div style="display: flex; flex-direction: column; gap: 14px">
<div style="position: relative; overflow: hidden; background: #140D07; border: 1px solid #3A2818; border-radius: 24px; padding: 16px 18px; display: flex; flex-direction: column; gap: 14px">
<div class="glow" style="left: -60px; top: -80px; background: #FF8A3D"></div>
<div style="display: flex; align-items: center; gap: 14px">
<svg width="52" height="60" viewBox="0 0 52 60" aria-hidden="true"><path class="flame" d="M26 2 C30 14 44 20 44 38 a18 18 0 0 1 -36 0 C8 28 13 22 18 18 C18 27 22 30 26 30 C26 20 22 12 26 2 Z" fill="#FF8A3D"></path><path class="flame" d="M26 30 C29 36 34 39 34 45 a8 8 0 0 1 -16 0 C18 40 22 37 26 30 Z" fill="#FFD166"></path></svg>
<div style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 26px; font-weight: 800; color: #FFB067">${v.streakText}</span><span style="font-size: 13px; color: #D9B99A">серія поспіль · рекорд ${v.bestStreak}</span></div>
</div>
<div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px">
${(v.streakWeek || []).map((sw) => html`
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px">
<span style="width: 36px; height: 36px; border-radius: 18px; background: ${sw?.bg}; border: 1.5px solid ${sw?.border}; display: flex; align-items: center; justify-content: center"><svg width="16" height="18" viewBox="0 0 52 60" aria-hidden="true"><path d="M26 2 C30 14 44 20 44 38 a18 18 0 0 1 -36 0 C8 28 13 22 18 18 C18 27 22 30 26 30 C26 20 22 12 26 2 Z" fill=${sw?.fill}></path></svg></span>
<span style="font-size: 11px; color: ${sw?.color}">${sw?.d}</span>
</div>
`)}
</div>
</div>

<div style="position: relative; overflow: hidden; background: #120A0D; border: 1px solid #3A1A22; border-radius: 24px; padding: 16px 18px; display: flex; flex-direction: column; gap: 12px">
<div class="glow" style="right: -70px; top: -70px; background: #FF5C7A"></div>
<div style="display: flex; align-items: center; gap: 14px">
<svg class="bob" width="56" height="60" viewBox="0 0 56 60" aria-hidden="true"><path d="M28 3 C38 18 50 28 50 40 a22 20 0 0 1 -44 0 C6 28 18 18 28 3 Z" fill="#FF5C7A" opacity=${v.boss?.op}></path><path d="M17 34 L24 37 M39 34 L32 37" stroke="#120A0D" stroke-width="3" stroke-linecap="round"></path><circle cx="21" cy="40" r="2.6" fill="#120A0D"></circle><circle cx="35" cy="40" r="2.6" fill="#120A0D"></circle><path d="M22 49 Q28 45 34 49" stroke="#120A0D" stroke-width="2.6" fill="none" stroke-linecap="round"></path></svg>
<div style="flex: 1; display: flex; flex-direction: column; gap: 2px">
<span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; color: #FF8FA3">${v.boss?.title}</span>
<span style="font-size: 22px; font-weight: 900; letter-spacing: -0.02em">${v.boss?.name}</span>
<span style="font-size: 12px; color: #A1A1A6">${v.boss?.sub}</span>
</div>
</div>
<div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 700"><span style="color: #FF8FA3">HP ${v.boss?.hp} / ${v.boss?.max}</span><span style="color: #8E8E93">${v.boss?.left}</span></div>
<div style="height: 10px; border-radius: 5px; background: #2A1218; overflow: hidden"><div class="hp" style="height: 10px; border-radius: 5px; background: linear-gradient(90deg,#FF5C7A,#FF8A3D); width: ${v.boss?.pct}%"></div></div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px">
${(v.boss?.hits || []).map((bh) => html`
<div style="border-radius: 12px; background: #1A0F13; padding: 8px; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 15px; font-weight: 900; color: ${bh?.color}">${bh?.v}</span><span style="font-size: 10px; color: #8E8E93">${bh?.label}</span></div>
`)}
</div>
</div>

<div class="scroll" style="display: flex; gap: 12px; overflow-x: auto; margin: 0 -22px; padding: 0 22px 2px">
${(v.progCards || []).map((pg) => html`
<button onClick=${pg?.pick} style="flex: none; width: 236px; min-height: 150px; text-align: left; border-radius: 24px; border: 2px solid ${pg?.border}; background: ${pg?.bg}; color: #F5F5F7; padding: 16px; display: flex; flex-direction: column; gap: 8px; position: relative; overflow: hidden">
<span style="font-size: 11px; font-weight: 700; letter-spacing: 0.08em; color: ${pg?.accent}">${pg?.tag}</span>
<span style="font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 19px; font-weight: 800; line-height: 1.2; max-width: 170px">${pg?.name}</span>
<span style="flex: 1"></span>
<span style="font-size: 12px; color: #A1A1A6">${pg?.meta}</span>
<span style="height: 5px; border-radius: 3px; background: ${v.th?.c3}; display: flex"><span style="height: 5px; border-radius: 3px; background: ${pg?.accent}; width: ${pg?.pct}%"></span></span>
</button>
`)}
</div>

<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 8px; display: flex; flex-direction: column; gap: 6px">
${(v.dayRows || []).map((dr) => html`
<div style="display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 0 12px; border-radius: 16px; background: ${dr?.bg}">
<button onClick=${dr?.pick} style="flex: 1; min-height: 56px; border: 0; background: transparent; color: ${dr?.color}; text-align: left; font-size: 16px; font-weight: 700; padding: 0">День ${dr?.n}</button>
${dr?.done ? html`<span style="width: 30px; height: 30px; border-radius: 15px; background: ${v.th?.acSoft2}; display: flex; align-items: center; justify-content: center"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7 L6 10 L11 4" stroke=${v.th?.ac} stroke-width="2.4" fill="none" stroke-linecap="round"></path></svg></span>` : null}
${dr?.current ? html`<button onClick=${dr?.start} class="btn-gold" style="height: 38px; padding: 0 16px; border: 0; border-radius: 19px; background: ${v.th?.ac}; color: #000000; font-size: 14px; font-weight: 700; display: flex; align-items: center; gap: 6px">Почати <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><path d="M1 1 L9 6 L1 11 Z" fill="currentColor"></path></svg></button>` : null}
${dr?.locked ? html`<svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><rect x="2" y="8" width="12" height="9" rx="2" fill=${v.th?.dim}></rect><path d="M5 8 V5 a3 3 0 0 1 6 0 V8" stroke=${v.th?.dim} stroke-width="2" fill="none"></path></svg>` : null}
</div>
`)}
<button onClick=${v.toggleAllDays} style="min-height: 44px; border: 0; background: transparent; color: #A99DFF; font-size: 14px; font-weight: 600">${v.allDaysLabel}</button>
</div>

<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; justify-content: space-between; align-items: flex-end">
<div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 12px; color: ${v.progAccent}; font-weight: 700; letter-spacing: 0.06em">${v.progName}</span><span style="font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 24px; font-weight: 800">День ${v.selDay}</span></div>
<span style="font-size: 13px; color: #A1A1A6">${v.exCount} вправ · ${v.exMin} хв</span>
</div>
${(v.exList || []).map((ex) => html`
<div style="display: flex; align-items: center; gap: 14px; min-height: 64px">
<button onClick=${ex?.open} aria-label="Як робити: ${ex?.name}" style="border: 0; padding: 0; background: transparent; border-radius: 12px; flex-shrink: 0"><svg width="60" height="60" viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" rx="36" fill=${v.th?.c2}></rect><path d="M26 200 C32 168 62 154 100 154 C138 154 168 168 174 200 Z" fill="#2E3644"></path><path d="M82 154 L100 174 L118 154" fill="none" stroke="#1F2530" stroke-width="4" stroke-linejoin="round"></path><path d="M84 118 L84 158 Q100 168 116 158 L116 118 Z" fill="#E9B997"></path><path d="M84 126 Q100 142 116 126 L116 138 Q100 150 84 138 Z" fill="#C98E6C" opacity="0.55"></path><path class=${ex?.zNeck} d="M84 122 L84 158 Q100 166 116 158 L116 122" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round"></path><g class="fig-head ${ex?.head}"><ellipse cx="61" cy="92" rx="7" ry="12" fill="#C98E6C"></ellipse><ellipse cx="139" cy="92" rx="7" ry="12" fill="#C98E6C"></ellipse><path d="M62 80 C62 46 80 34 100 34 C120 34 138 46 138 80 C138 104 132 122 118 132 C110 138 105 140 100 140 C95 140 90 138 82 132 C68 122 62 104 62 80 Z" fill="#E9B997"></path><path d="M66 104 C72 122 86 136 100 140 C114 136 128 122 134 104 C130 124 116 139 100 142 C84 139 70 124 66 104 Z" fill="#C98E6C" opacity="0.7"></path><path d="M58 86 C52 40 80 20 104 22 C132 24 150 44 142 86 C140 70 136 58 128 50 C114 60 88 60 72 52 C64 62 60 72 58 86 Z" fill="#2A1C14"></path><path d="M73 74 Q83 68 93 72 M107 72 Q117 68 127 74" fill="none" stroke="#2A1C14" stroke-width="4" stroke-linecap="round"></path><g class="fig-part ${ex?.eyes}"><ellipse cx="84" cy="84" rx="7.5" ry="4.2" fill="#F7F3EE"></ellipse><circle cx="84" cy="84" r="3.2" fill="#3B2A20"></circle></g><g class="fig-part ${ex?.eyes}"><ellipse cx="116" cy="84" rx="7.5" ry="4.2" fill="#F7F3EE"></ellipse><circle cx="116" cy="84" r="3.2" fill="#3B2A20"></circle></g><path d="M100 86 L95 104 Q100 109 105 104" fill="none" stroke="#C98E6C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse class="fig-part ${ex?.cheekL}" cx="74" cy="110" rx="12" ry="10" fill="#E8A48E" stroke="#C98E6C" stroke-width="1.5"></ellipse><ellipse class="fig-part ${ex?.cheekR}" cx="126" cy="110" rx="12" ry="10" fill="#E8A48E" stroke="#C98E6C" stroke-width="1.5"></ellipse><g class="fig-part ${ex?.mouth}"><ellipse cx="100" cy="121" rx="11" ry="4.2" fill="#B8665E"></ellipse><ellipse cx="100" cy="121" rx="8" ry="1.6" fill="#4A1616"></ellipse></g><path class=${ex?.zJaw} d="M65 102 C71 124 86 138 100 141 C114 138 129 124 135 102" fill="none" stroke=${v.th?.ac} stroke-width="4.5" stroke-linecap="round"></path><ellipse class=${ex?.zChin} cx="100" cy="140" rx="17" ry="8" fill=${v.th?.ac} fill-opacity="0.3" stroke=${v.th?.ac} stroke-width="2.5"></ellipse><path class=${ex?.zCheek} d="M66 100 Q76 92 88 98 M134 100 Q124 92 112 98" fill="none" stroke=${v.th?.ac} stroke-width="4.5" stroke-linecap="round"></path><path class=${ex?.zFace} d="M62 80 C62 46 80 34 100 34 C120 34 138 46 138 80 C138 104 132 122 118 132 C110 138 105 140 100 140 C95 140 90 138 82 132 C68 122 62 104 62 80 Z" fill="none" stroke=${v.th?.ac} stroke-width="3" stroke-dasharray="6 6"></path></g><g class="fig-part ${ex?.hands}"><rect x="60" y="127" width="6" height="21" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="66" y="123" width="6" height="25" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="72" y="124" width="6" height="24" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="78" y="128" width="6" height="20" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="59" y="140" width="26" height="40" rx="9" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="84" y="146" width="7" height="16" rx="3.5" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2" transform="rotate(-25 87 158)"></rect><rect x="116" y="127" width="6" height="21" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="122" y="123" width="6" height="25" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="128" y="124" width="6" height="24" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="134" y="128" width="6" height="20" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="115" y="140" width="26" height="40" rx="9" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="110" y="146" width="7" height="16" rx="3.5" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2" transform="rotate(25 113 158)"></rect></g><path class=${ex?.aLR} d="M56 24 Q100 6 144 24 M56 24 l3 -11 M56 24 l11 3 M144 24 l-3 -11 M144 24 l-11 3" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path class=${ex?.aUp} d="M178 132 V66 M178 66 l-9 11 M178 66 l9 11" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path class=${ex?.aDown} d="M178 66 V132 M178 132 l-9 -11 M178 132 l9 -11" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path class=${ex?.aTilt} d="M146 30 A70 70 0 0 1 180 92 M180 92 l-11 -6 M180 92 l3 -12 M54 30 A70 70 0 0 0 20 92 M20 92 l11 -6 M20 92 l-3 -12" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>
<span style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 14px; font-weight: 700; letter-spacing: 0.02em">${ex?.name}</span><span style="font-size: 12px; color: #8E8E93">${ex?.dur} · ${ex?.target}</span></span>
<button onClick=${ex?.open} style="height: 32px; padding: 0 12px; border-radius: 16px; border: 1px solid ${v.th?.line}; background: transparent; color: ${v.th?.ac}; font-size: 12px; font-weight: 700; flex-shrink: 0">Як робити</button>
</div>
`)}
<button onClick=${v.startWorkout} class="btn-gold" style="height: 54px; border: 0; border-radius: 16px; background: ${v.th?.ac}; color: #000000; font-size: 17px; font-weight: 700">${v.startLabel}</button>
</div>
</div>
` : null}
${v.dCal ? html`
<div style="display: flex; flex-direction: column; gap: 14px">
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; justify-content: space-between; align-items: center"><span style="font-size: 16px; font-weight: 600">${v.calTitle}</span><span style="font-size: 12px; color: #A1A1A6">серія ${v.streakText}</span></div>
<div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; text-align: center; font-size: 11px; color: #8E8E93"><span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Нд</span></div>
<div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px">
${(v.calCells || []).map((cc) => html`
<button onClick=${cc?.pick} aria-label=${cc?.aria} style="height: 44px; border-radius: 12px; border: 1.5px solid ${cc?.border}; background: ${cc?.bg}; color: ${cc?.color}; font-size: 13px; font-weight: 600; padding: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; visibility: ${cc?.vis}">
<span>${cc?.n}</span><span style="width: 5px; height: 5px; border-radius: 3px; background: ${cc?.dot}"></span>
</button>
`)}
</div>
<div style="display: flex; gap: 14px; font-size: 11px; color: #A1A1A6; flex-wrap: wrap"><span style="display: flex; align-items: center; gap: 5px"><span style="width: 10px; height: 10px; border-radius: 3px; background: ${v.th?.acSoft2}; border: 1px solid ${v.th?.ac}"></span>тренування</span><span style="display: flex; align-items: center; gap: 5px"><span style="width: 6px; height: 6px; border-radius: 3px; background: #A99DFF"></span>фото</span><span style="display: flex; align-items: center; gap: 5px"><span style="width: 10px; height: 10px; border-radius: 3px; border: 1.5px solid #F5F5F7"></span>сьогодні</span></div>
</div>
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px; display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Хвилин тренувань</span><span style="font-size: 13px; color: #A1A1A6">за місяць <span style="color: ${v.th?.ac}; font-weight: 700">${v.monthMin} хв</span></span></div>
<svg width="300" height="122" viewBox="0 0 300 122" role="img" aria-label="Хвилини тренувань за останні 7 днів">
<path d="M0 100 H300" stroke=${v.th?.line} stroke-width="1"></path>
${(v.minBars || []).map((mb) => html`
<rect x=${mb?.x} y=${mb?.y} width="28" height=${mb?.h} rx="8" fill=${mb?.color}></rect>
<text x=${mb?.x} y=${mb?.ty} dx="14" text-anchor="middle" fill="#F5F5F7" font-size="11" font-weight="700">${mb?.v}</text>
<text x=${mb?.x} y="117" dx="14" text-anchor="middle" fill="#8E8E93" font-size="11">${mb?.label}</text>
`)}
</svg>
</div>
<div style="position: relative; overflow: hidden; background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Стабільність · 12 тижнів</span><span style="font-size: 13px; color: #A1A1A6"><span style="color: ${v.th?.ac}; font-weight: 800">${v.heat?.active}</span> активних днів</span></div>
<div style="display: flex; gap: 6px">
<div style="display: grid; grid-template-rows: repeat(7, 17px); gap: 4px; font-size: 9px; color: #8E8E93; width: 16px"><span>Пн</span><span></span><span>Ср</span><span></span><span>Пт</span><span></span><span>Нд</span></div>
<div style="flex: 1; display: grid; grid-auto-flow: column; grid-template-rows: repeat(7, 17px); grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 4px">
${(v.heat?.cells || []).map((hc) => html`
<span title=${hc?.tip} style="border-radius: 4px; background: ${hc?.bg}; border: 1px solid ${hc?.border}"></span>
`)}
</div>
</div>
<div style="display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #8E8E93"><span>${v.heat?.months}</span><span style="display: flex; align-items: center; gap: 4px">менше <span style="width: 10px; height: 10px; border-radius: 3px; background: ${v.th?.c2}"></span><span style="width: 10px; height: 10px; border-radius: 3px; background: ${v.th?.acSoft2}"></span><span style="width: 10px; height: 10px; border-radius: 3px; background: ${v.th?.acMid}"></span><span style="width: 10px; height: 10px; border-radius: 3px; background: ${v.th?.ac}"></span> більше</span></div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px">
${(v.heat?.stats || []).map((hs) => html`
<div style="border-radius: 12px; background: ${v.th?.c2}; padding: 8px 10px; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 16px; font-weight: 900">${hs?.v}</span><span style="font-size: 10px; color: #8E8E93">${hs?.label}</span></div>
`)}
</div>
</div>
<div style="background: ${v.th?.c2}; border-radius: 18px; padding: 14px 16px; display: flex; flex-direction: column; gap: 4px">
<span style="font-size: 14px; font-weight: 600">${v.calSel?.title}</span>
<span style="font-size: 13px; color: #A1A1A6; line-height: 1.5">${v.calSel?.text}</span>
</div>
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px 18px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Фото кожні 2 дні</span><span style="font-size: 13px; color: ${v.photoDueColor}; font-weight: 600">${v.photoDue}</span></div>
<span style="font-size: 13px; color: #A1A1A6; line-height: 1.5">Фото анфас при тому самому світлі й ракурсі. Порівнюй з першим в Аналіз → Прогрес.</span>
<button onClick=${v.snapPhoto} style="height: 48px; border-radius: 14px; border: 0; background: ${v.snapBg}; color: #000000; font-size: 15px; font-weight: 700">${v.snapLabel}</button>
<div style="display: flex; flex-direction: column; gap: 8px">
${(v.photoChanges || []).map((pc) => html`
<div style="display: flex; justify-content: space-between; font-size: 13px; min-height: 24px; align-items: center"><span style="color: #A1A1A6">${pc?.name}</span><span style="font-weight: 700; color: ${pc?.color}">${pc?.v}</span></div>
`)}
</div>
<span style="font-size: 12px; color: #8E8E93">Перше фото: ${v.firstPhoto}, останнє: ${v.lastPhoto}. Усі фото — в Аналіз → Прогрес.</span>
</div>
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px 18px; display: flex; flex-direction: column; gap: 4px">
<span style="font-size: 15px; font-weight: 600; margin-bottom: 6px">Історія</span>
${(v.history || []).map((hs) => html`
<div style="display: flex; justify-content: space-between; align-items: center; min-height: 48px; border-bottom: 1px solid ${v.th?.c2}"><span style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 14px; font-weight: 600">${hs?.title}</span><span style="font-size: 12px; color: #8E8E93">${hs?.date}</span></span><span style="font-size: 13px; color: #A1A1A6">${hs?.meta}</span></div>
`)}
</div>
</div>
` : null}

${v.dHabits ? html`
<div style="display: flex; flex-direction: column; gap: 14px">
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px 18px; display: flex; align-items: center; gap: 16px">
<svg width="72" height="72" viewBox="0 0 72 72" role="img" aria-label="Виконано за день">
<circle cx="36" cy="36" r="30" fill="none" stroke=${v.th?.c3} stroke-width="8"></circle>
<circle cx="36" cy="36" r="30" fill="none" stroke=${v.th?.ac} stroke-width="8" stroke-dasharray=${v.dayDash} stroke-linecap="round" transform="rotate(-90 36 36)"></circle>
<text x="36" y="41" text-anchor="middle" fill="#F5F5F7" font-size="15" font-weight="700">${v.dayPct}%</text>
</svg>
<div style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">${v.dayDone} з ${v.dayTotal} виконано</span><span style="font-size: 13px; color: #A99DFF; font-weight: 600">Серія: 7 днів поспіль</span><span style="font-size: 12px; color: #8E8E93">Близько 25 хв на день</span></div>
</div>
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px 18px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Вода</span><span style="font-size: 13px; color: #A1A1A6"><span style="color: ${v.th?.ac}; font-weight: 700">${v.waterL}</span> з 2.5 л</span></div>
<div style="display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 4px">
${(v.glasses || []).map((gl) => html`
<button onClick=${gl?.set} aria-label=${gl?.aria} style="height: 44px; border-radius: 8px; border: 1.5px solid ${gl?.border}; background: ${gl?.bg}; padding: 0"></button>
`)}
</div>
<span style="font-size: 12px; color: #8E8E93">Одна клітинка — склянка 250 мл. Вода зменшує набряк обличчя.</span>
</div>
${(v.daily || []).map((dy) => html`
<button onClick=${dy?.toggle} style="display: flex; align-items: center; gap: 14px; min-height: 64px; padding: 10px 16px; border-radius: 18px; border: 1px solid ${v.th?.c2}; background: ${v.th?.card}; color: ${dy?.color}; text-align: left">
<span style="flex: none; width: 26px; height: 26px; border-radius: 8px; border: 2px solid ${dy?.box}; background: ${dy?.fill}; display: flex; align-items: center; justify-content: center"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7 L6 10 L11 4" stroke="#000000" stroke-width="2.2" fill="none" stroke-linecap="round"></path></svg></span>
<span style="flex: 1; display: flex; flex-direction: column; gap: 3px"><span style="font-size: 15px; font-weight: 600; text-decoration: ${dy?.strike}">${dy?.name}</span><span style="font-size: 12px; color: #8E8E93; line-height: 1.4">${dy?.how}</span></span>
<span style="font-size: 12px; color: #A99DFF; font-weight: 600">${dy?.time}</span>
</button>
`)}
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px 18px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Досягнення</span><span style="font-size: 13px; color: #A1A1A6">${v.achDone} з ${v.achTotal}</span></div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">
${(v.achievements || []).map((ac) => html`
<div style="border-radius: 16px; background: ${ac?.bg}; padding: 12px 6px; display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center">
<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="none" stroke=${ac?.color} stroke-width="2"></circle><path d=${ac?.icon} stroke=${ac?.color} stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg>
<span style="font-size: 12px; font-weight: 600; color: ${ac?.text}; line-height: 1.3">${ac?.name}</span>
<span style="font-size: 11px; color: #8E8E93">${ac?.state}</span>
</div>
`)}
</div>
</div>
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px 18px; display: flex; flex-direction: column; gap: 4px">
<div style="font-size: 15px; font-weight: 600; margin-bottom: 6px">Нагадування</div>
${(v.reminders || []).map((rm) => html`
<button onClick=${rm?.toggle} role="switch" aria-checked=${rm?.on} style="display: flex; align-items: center; gap: 12px; min-height: 52px; border: 0; background: transparent; color: #F5F5F7; text-align: left; padding: 0">
<span style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 14px; font-weight: 500">${rm?.name}</span><span style="font-size: 12px; color: #8E8E93">${rm?.when}</span></span>
<span style="flex: none; width: 48px; height: 28px; border-radius: 14px; background: ${rm?.track}; display: flex; align-items: center; justify-content: ${rm?.justify}; padding: 3px; box-sizing: border-box"><span style="width: 22px; height: 22px; border-radius: 11px; background: #F5F5F7"></span></span>
</button>
`)}
</div>
</div>
` : null}
</div>
` : null}

${v.tabCoach ? html`
<div style="display: flex; flex-direction: column; gap: 14px">
<h2 style="margin: 0; font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 22px; font-weight: 800">Тренер</h2>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 14px; background: ${v.th?.card}">
${(v.modes || []).map((md) => html`
<button onClick=${md?.go} style="height: 44px; border: 0; border-radius: 10px; background: ${md?.bg}; color: ${md?.color}; font-size: 13px; font-weight: 600; line-height: 1.2">${md?.label}</button>
`)}
</div>
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px 18px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; justify-content: space-between; align-items: center">
<span style="font-size: 14px; color: #A1A1A6">Вага</span>
<div style="display: flex; align-items: center; gap: 8px">
<button onClick=${v.wMinus} aria-label="Зменшити вагу" style="width: 44px; height: 36px; border-radius: 10px; border: 1px solid ${v.th?.c3}; background: ${v.th?.c2}; color: #F5F5F7; font-size: 18px">−</button>
<span style="min-width: 64px; text-align: center; font-size: 16px; font-weight: 700">${v.weight} кг</span>
<button onClick=${v.wPlus} aria-label="Збільшити вагу" style="width: 44px; height: 36px; border-radius: 10px; border: 1px solid ${v.th?.c3}; background: ${v.th?.c2}; color: #F5F5F7; font-size: 18px">+</button>
</div>
</div>
<div style="display: flex; justify-content: space-between; align-items: center">
<div style="display: flex; flex-direction: column; gap: 2px"><span style="font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 28px; font-weight: 800; color: ${v.th?.ac}">${v.kcal}</span><span style="font-size: 12px; color: #A1A1A6">ккал на день · твоя норма</span></div>
<div style="display: flex; gap: 8px">
<button onClick=${v.kMinus} aria-label="Мінус 100 ккал" style="width: 52px; height: 44px; border-radius: 12px; border: 1px solid ${v.th?.c3}; background: ${v.th?.c2}; color: #F5F5F7; font-size: 13px; font-weight: 600">−100</button>
<button onClick=${v.kPlus} aria-label="Плюс 100 ккал" style="width: 52px; height: 44px; border-radius: 12px; border: 1px solid ${v.th?.c3}; background: ${v.th?.c2}; color: #F5F5F7; font-size: 13px; font-weight: 600">+100</button>
</div>
</div>
<div style="font-size: 12px; line-height: 1.4; color: ${v.kcalNoteColor}">${v.kcalNote}</div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">
${(v.mode?.macros || []).map((mc) => html`
<div style="background: ${v.th?.c2}; border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 17px; font-weight: 700">${mc?.g} г</span><span style="font-size: 12px; color: #A1A1A6">${mc?.name}</span></div>
`)}
</div>
<p style="margin: 0; font-size: 13px; line-height: 1.5; color: #A1A1A6"><span style="color: #F5F5F7; font-weight: 600">Зал: </span>${v.mode?.train}</p>
</div>
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px 18px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Вага</span><span style="font-size: 13px; color: ${v.wTrendColor}; font-weight: 700">${v.wTrend}</span></div>
<svg width="306" height="130" viewBox="0 0 306 130" role="img" aria-label="Графік ваги за тижнями">
<path d="M10 20 H296 M10 60 H296 M10 100 H296" stroke=${v.th?.c2} stroke-width="1"></path>
<polyline points=${v.wPts} fill="none" stroke="#8B7CF6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"></polyline>
${(v.wDots || []).map((wd) => html`
<circle cx=${wd?.x} cy=${wd?.y} r="4" fill=${v.th?.bg} stroke="#A99DFF" stroke-width="2"></circle>
<text x=${wd?.x} y=${wd?.ty} text-anchor="middle" fill="#F5F5F7" font-size="10" font-weight="600">${wd?.v}</text>
<text x=${wd?.x} y="124" text-anchor="middle" fill="#8E8E93" font-size="10">${wd?.d}</text>
`)}
</svg>
<button onClick=${v.logWeight} style="height: 44px; border-radius: 12px; border: 1.5px solid #3D3566; background: transparent; color: #F5F5F7; font-size: 14px; font-weight: 600">${v.logLabel}</button>
</div>
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px 18px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">З’їдено сьогодні</span><span style="font-size: 13px; color: #A1A1A6">лишилось <span style="color: ${v.th?.ac}; font-weight: 700">${v.kcalLeft}</span> ккал</span></div>
${(v.eatenBars || []).map((eb) => html`
<div style="display: flex; flex-direction: column; gap: 5px">
<div style="display: flex; justify-content: space-between; font-size: 13px"><span>${eb?.name}</span><span style="color: #A1A1A6">${eb?.val} / ${eb?.max}</span></div>
<div style="height: 6px; border-radius: 3px; background: ${v.th?.c2}"><div style="height: 6px; border-radius: 3px; background: ${eb?.color}; width: ${eb?.w}%"></div></div>
</div>
`)}
<div style="display: flex; flex-wrap: wrap; gap: 8px">
${(v.foods || []).map((fd) => html`
<button onClick=${fd?.add} style="min-height: 40px; padding: 0 12px; border-radius: 12px; border: 1px solid ${v.th?.c3}; background: ${v.th?.c2}; color: #F5F5F7; font-size: 13px">+ ${fd?.name}</button>
`)}
</div>
<button onClick=${v.resetFood} style="align-self: flex-start; min-height: 36px; border: 0; background: transparent; color: #A99DFF; font-size: 13px; padding: 0">Очистити день</button>
</div>
<div style="background: ${v.th?.card}; border: 1px solid ${v.th?.line}; border-radius: 24px; padding: 16px; display: flex; flex-direction: column; gap: 10px">
${(v.chat || []).map((cm) => html`
<div style="display: flex; justify-content: ${cm?.justify}">
<div style="max-width: 82%; padding: 10px 14px; border-radius: 16px; background: ${cm?.bg}; color: ${cm?.color}; font-size: 14px; line-height: 1.45">${cm?.text}</div>
</div>
`)}
</div>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
${(v.chips || []).map((ch) => html`
<button onClick=${ch?.ask} style="min-height: 40px; padding: 0 14px; border-radius: 20px; border: 1.5px solid #3D3566; background: transparent; color: #F5F5F7; font-size: 13px; font-weight: 500">${ch?.q}</button>
`)}
</div>
<p style="margin: 0; font-size: 12px; line-height: 1.5; color: #8E8E93">Тренер працює без інтернету на готових відповідях. Поради загальні й не замінюють лікаря чи дієтолога.</p>
</div>
` : null}

</div>
<div style="min-height: 68px; flex: none; border-top: 1px solid ${v.th?.c2}; background: ${v.th?.card0}; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); padding-bottom: max(8px, env(safe-area-inset-bottom)); box-sizing: border-box">
${(v.tabs || []).map((tb) => html`
<button onClick=${tb?.go} style="border: 0; background: transparent; color: ${tb?.color}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 11px; font-weight: 600">
<span style="width: 52px; height: 30px; border-radius: 15px; background: ${tb?.pill}; display: flex; align-items: center; justify-content: center"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d=${tb?.icon} stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>
${tb?.label}
</button>
`)}
</div>
` : null}

${v.infoOn ? html`
<div style="position: absolute; inset: 0; z-index: 25; display: flex; flex-direction: column; justify-content: flex-end">
<button onClick=${v.closeInfo} aria-label="Закрити" style="position: absolute; inset: 0; border: 0; padding: 0; background: rgba(0,0,0,0.65)"></button>
<div class="scroll" style="position: relative; background: ${v.th?.card}; border-top: 1px solid ${v.th?.line}; border-radius: 28px 28px 0 0; padding: 12px 20px 26px; display: flex; flex-direction: column; gap: 12px; max-height: 790px; overflow-y: auto; box-sizing: border-box">
<div style="align-self: center; width: 40px; height: 5px; border-radius: 3px; background: ${v.th?.dim}"></div>
<div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px"><div style="display: flex; flex-direction: column; gap: 3px"><span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; color: ${v.th?.ac}">ВПРАВА ${v.info?.num} · ${v.info?.dur}</span><span style="font-size: 22px; font-weight: 900; letter-spacing: -0.02em; line-height: 1.15">${v.info?.name}</span></div><button onClick=${v.closeInfo} aria-label="Закрити" style="width: 36px; height: 36px; flex-shrink: 0; border-radius: 18px; border: 0; background: ${v.th?.c2}; color: #F5F5F7; font-size: 16px; padding: 0">✕</button></div>
<div style="position: relative; height: 230px; border-radius: 22px; background: ${v.th?.c2}; display: flex; align-items: center; justify-content: center">
<span style="position: absolute; left: 12px; top: 12px; height: 26px; padding: 0 10px; border-radius: 13px; background: ${v.th?.acSoft}; color: ${v.th?.ac}; font-size: 11px; font-weight: 800; display: flex; align-items: center">${v.info?.cue}</span>
<svg width="210" height="210" viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" rx="36" fill="transparent"></rect><path d="M26 200 C32 168 62 154 100 154 C138 154 168 168 174 200 Z" fill="#2E3644"></path><path d="M82 154 L100 174 L118 154" fill="none" stroke="#1F2530" stroke-width="4" stroke-linejoin="round"></path><path d="M84 118 L84 158 Q100 168 116 158 L116 118 Z" fill="#E9B997"></path><path d="M84 126 Q100 142 116 126 L116 138 Q100 150 84 138 Z" fill="#C98E6C" opacity="0.55"></path><path class=${v.info?.zNeck} d="M84 122 L84 158 Q100 166 116 158 L116 122" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round"></path><g class="fig-head ${v.info?.head}"><ellipse cx="61" cy="92" rx="7" ry="12" fill="#C98E6C"></ellipse><ellipse cx="139" cy="92" rx="7" ry="12" fill="#C98E6C"></ellipse><path d="M62 80 C62 46 80 34 100 34 C120 34 138 46 138 80 C138 104 132 122 118 132 C110 138 105 140 100 140 C95 140 90 138 82 132 C68 122 62 104 62 80 Z" fill="#E9B997"></path><path d="M66 104 C72 122 86 136 100 140 C114 136 128 122 134 104 C130 124 116 139 100 142 C84 139 70 124 66 104 Z" fill="#C98E6C" opacity="0.7"></path><path d="M58 86 C52 40 80 20 104 22 C132 24 150 44 142 86 C140 70 136 58 128 50 C114 60 88 60 72 52 C64 62 60 72 58 86 Z" fill="#2A1C14"></path><path d="M73 74 Q83 68 93 72 M107 72 Q117 68 127 74" fill="none" stroke="#2A1C14" stroke-width="4" stroke-linecap="round"></path><g class="fig-part ${v.info?.eyes}"><ellipse cx="84" cy="84" rx="7.5" ry="4.2" fill="#F7F3EE"></ellipse><circle cx="84" cy="84" r="3.2" fill="#3B2A20"></circle></g><g class="fig-part ${v.info?.eyes}"><ellipse cx="116" cy="84" rx="7.5" ry="4.2" fill="#F7F3EE"></ellipse><circle cx="116" cy="84" r="3.2" fill="#3B2A20"></circle></g><path d="M100 86 L95 104 Q100 109 105 104" fill="none" stroke="#C98E6C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse class="fig-part ${v.info?.cheekL}" cx="74" cy="110" rx="12" ry="10" fill="#E8A48E" stroke="#C98E6C" stroke-width="1.5"></ellipse><ellipse class="fig-part ${v.info?.cheekR}" cx="126" cy="110" rx="12" ry="10" fill="#E8A48E" stroke="#C98E6C" stroke-width="1.5"></ellipse><g class="fig-part ${v.info?.mouth}"><ellipse cx="100" cy="121" rx="11" ry="4.2" fill="#B8665E"></ellipse><ellipse cx="100" cy="121" rx="8" ry="1.6" fill="#4A1616"></ellipse></g><path class=${v.info?.zJaw} d="M65 102 C71 124 86 138 100 141 C114 138 129 124 135 102" fill="none" stroke=${v.th?.ac} stroke-width="4.5" stroke-linecap="round"></path><ellipse class=${v.info?.zChin} cx="100" cy="140" rx="17" ry="8" fill=${v.th?.ac} fill-opacity="0.3" stroke=${v.th?.ac} stroke-width="2.5"></ellipse><path class=${v.info?.zCheek} d="M66 100 Q76 92 88 98 M134 100 Q124 92 112 98" fill="none" stroke=${v.th?.ac} stroke-width="4.5" stroke-linecap="round"></path><path class=${v.info?.zFace} d="M62 80 C62 46 80 34 100 34 C120 34 138 46 138 80 C138 104 132 122 118 132 C110 138 105 140 100 140 C95 140 90 138 82 132 C68 122 62 104 62 80 Z" fill="none" stroke=${v.th?.ac} stroke-width="3" stroke-dasharray="6 6"></path></g><g class="fig-part ${v.info?.hands}"><rect x="60" y="127" width="6" height="21" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="66" y="123" width="6" height="25" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="72" y="124" width="6" height="24" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="78" y="128" width="6" height="20" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="59" y="140" width="26" height="40" rx="9" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="84" y="146" width="7" height="16" rx="3.5" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2" transform="rotate(-25 87 158)"></rect><rect x="116" y="127" width="6" height="21" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="122" y="123" width="6" height="25" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="128" y="124" width="6" height="24" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="134" y="128" width="6" height="20" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="115" y="140" width="26" height="40" rx="9" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="110" y="146" width="7" height="16" rx="3.5" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2" transform="rotate(25 113 158)"></rect></g><path class=${v.info?.aLR} d="M56 24 Q100 6 144 24 M56 24 l3 -11 M56 24 l11 3 M144 24 l-3 -11 M144 24 l-11 3" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path class=${v.info?.aUp} d="M178 132 V66 M178 66 l-9 11 M178 66 l9 11" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path class=${v.info?.aDown} d="M178 66 V132 M178 132 l-9 -11 M178 132 l9 -11" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path class=${v.info?.aTilt} d="M146 30 A70 70 0 0 1 180 92 M180 92 l-11 -6 M180 92 l3 -12 M54 30 A70 70 0 0 0 20 92 M20 92 l11 -6 M20 92 l-3 -12" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path></svg>
</div>
<div style="display: flex; gap: 8px; flex-wrap: wrap"><span style="height: 28px; padding: 0 12px; border-radius: 14px; background: ${v.th?.c2}; font-size: 12px; color: #A1A1A6; display: flex; align-items: center">Працює: <span style="color: #F5F5F7; font-weight: 700; margin-left: 4px">${v.info?.target}</span></span></div>
<span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; color: #8E8E93">ЯК РОБИТИ</span>
${(v.info?.steps || []).map((is) => html`
<div style="display: flex; gap: 12px; align-items: flex-start"><span style="width: 26px; height: 26px; flex-shrink: 0; border-radius: 13px; background: ${v.th?.ac}; color: #000000; font-size: 13px; font-weight: 900; display: flex; align-items: center; justify-content: center">${is?.n}</span><span style="font-size: 14px; line-height: 1.45; color: #F5F5F7; padding-top: 3px">${is?.text}</span></div>
`)}
<div style="display: flex; gap: 10px; padding: 12px 14px; border-radius: 16px; background: #2A1418; border: 1px solid #4A2028"><span style="color: #FF8FA3; font-weight: 900">!</span><span style="font-size: 13px; line-height: 1.45; color: #F2C9D0">${v.info?.mistake}</span></div>
<button onClick=${v.closeInfo} class="btn-gold" style="height: 52px; border: 0; border-radius: 16px; background: ${v.th?.ac}; color: #000000; font-size: 16px; font-weight: 700; flex-shrink: 0">Зрозуміло</button>
</div>
</div>
` : null}
${v.menuOn ? html`
<div style="position: absolute; inset: 0; z-index: 30; display: flex; flex-direction: column; justify-content: flex-end">
<button onClick=${v.closeMenu} aria-label="Закрити меню" style="position: absolute; inset: 0; border: 0; padding: 0; background: rgba(0,0,0,0.6)"></button>
<div style="position: relative; background: ${v.th?.card}; border-top: 1px solid ${v.th?.line}; border-radius: 28px 28px 0 0; padding: 12px 20px 30px; display: flex; flex-direction: column; gap: 14px; max-height: 760px; overflow-y: auto; box-sizing: border-box" class="scroll">
<div style="align-self: center; width: 40px; height: 5px; border-radius: 3px; background: ${v.th?.dim}"></div>
<div style="display: flex; justify-content: space-between; align-items: center"><span style="font-size: 22px; font-weight: 900; letter-spacing: -0.02em">Меню</span><button onClick=${v.closeMenu} aria-label="Закрити" style="width: 36px; height: 36px; border-radius: 18px; border: 0; background: ${v.th?.c2}; color: #F5F5F7; font-size: 16px; padding: 0">✕</button></div>
<span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93">Тема під настрій</span>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
${(v.themeCards || []).map((tc) => html`
<button class="tswatch" onClick=${tc?.pick} aria-label="Тема ${tc?.name}" style="position: relative; overflow: hidden; height: 74px; border-radius: 18px; border: 1.5px solid ${tc?.border}; background: ${tc?.bg}; padding: 10px 12px; display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; text-align: left; box-sizing: border-box">
<span style="position: absolute; right: -26px; top: -26px; width: 70px; height: 70px; border-radius: 35px; background: ${tc?.ac}; opacity: 0.22; filter: blur(14px)"></span>
<span style="display: flex; gap: 4px"><span style="width: 14px; height: 14px; border-radius: 7px; background: ${tc?.ac}"></span><span style="width: 14px; height: 14px; border-radius: 7px; background: ${tc?.card}; border: 1px solid #333338"></span></span>
<span style="display: flex; flex-direction: column"><span style="font-size: 14px; font-weight: 800; color: #F5F5F7">${tc?.name}</span><span style="font-size: 11px; color: ${tc?.ac}; font-weight: 700">${tc?.mood}${tc?.check}</span></span>
</button>
`)}
</div>
<span style="font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #8E8E93; margin-top: 4px">Скан і тест</span>
<button onClick=${v.rescan} style="height: 52px; border-radius: 16px; border: 1px solid ${v.th?.line}; background: ${v.th?.c2}; color: #F5F5F7; font-size: 15px; font-weight: 700; display: flex; align-items: center; justify-content: space-between; padding: 0 16px">Новий скан обличчя<span style="color: ${v.th?.ac}">→</span></button>
<button onClick=${v.restartAll} style="height: 52px; border-radius: 16px; border: 1px solid ${v.th?.line}; background: ${v.th?.c2}; color: #F5F5F7; font-size: 15px; font-weight: 700; display: flex; align-items: center; justify-content: space-between; padding: 0 16px">Пройти тест і скан з початку<span style="color: ${v.th?.ac}">→</span></button>
<span style="font-size: 12px; color: #8E8E93; line-height: 1.4">У прев’ю застосунок відкривається одразу з демо-результатом, щоб не чекати на скан щоразу.</span>
</div>
</div>
` : null}
${v.wkOn ? html`
<div style="position: absolute; inset: 0; background: ${v.th?.bg}; display: flex; flex-direction: column; padding: 56px 22px 34px; box-sizing: border-box; gap: 16px; z-index: 5">
<div style="display: flex; align-items: center; justify-content: space-between">
<button onClick=${v.closeWorkout} aria-label="Закрити тренування" style="width: 44px; height: 44px; border-radius: 12px; border: 1px solid ${v.th?.c3}; background: ${v.th?.card}; color: #F5F5F7; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3 L13 13 M13 3 L3 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg></button>
<span style="font-size: 14px; color: #A1A1A6">День ${v.selDay} · ${v.wkStep}</span>
<span style="width: 44px"></span>
</div>
<div style="display: grid; grid-template-columns: ${v.exBarsCols}; gap: 4px">
${(v.wkBars || []).map((wb) => html`
<div style="height: 4px; border-radius: 2px; background: ${wb?.bg}"></div>
`)}
</div>
${v.wkDone ? html`
<div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; text-align: center">
<svg width="96" height="110" viewBox="0 0 52 60" aria-hidden="true"><path class="flame" d="M26 2 C30 14 44 20 44 38 a18 18 0 0 1 -36 0 C8 28 13 22 18 18 C18 27 22 30 26 30 C26 20 22 12 26 2 Z" fill="#FF8A3D"></path><path class="flame" d="M26 30 C29 36 34 39 34 45 a8 8 0 0 1 -16 0 C18 40 22 37 26 30 Z" fill="#FFD166"></path></svg>
<span style="font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 26px; font-weight: 800">День ${v.selDay} пройдено</span>
<span style="font-size: 15px; color: #A1A1A6">${v.exCount} вправ · ${v.exMin} хв. Вогник горить: +1 день до серії.</span>
<button onClick=${v.finishWorkout} class="btn-gold" style="width: 100%; height: 56px; margin-top: 12px; border: 0; border-radius: 16px; background: ${v.th?.ac}; color: #000000; font-size: 17px; font-weight: 700">Готово</button>
</div>
` : null}
${v.wkActive ? html`
<div style="flex: 1; display: flex; flex-direction: column; gap: 16px">
<span style="font-size: 12px; color: #A99DFF; text-align: center; font-weight: 600; letter-spacing: 0.06em; min-height: 16px">${v.wkTop}</span>
<div style="height: 250px; border-radius: 26px; background: ${v.wkCardBg}; display: flex; align-items: center; justify-content: center; position: relative">
<span style="position: absolute; left: 12px; top: 12px; height: 26px; padding: 0 10px; border-radius: 13px; background: ${v.th?.acSoft}; color: ${v.th?.ac}; font-size: 11px; font-weight: 800; display: flex; align-items: center">${v.wkCue}</span>
<svg width="230" height="230" viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" rx="36" fill="transparent"></rect><path d="M26 200 C32 168 62 154 100 154 C138 154 168 168 174 200 Z" fill="#2E3644"></path><path d="M82 154 L100 174 L118 154" fill="none" stroke="#1F2530" stroke-width="4" stroke-linejoin="round"></path><path d="M84 118 L84 158 Q100 168 116 158 L116 118 Z" fill="#E9B997"></path><path d="M84 126 Q100 142 116 126 L116 138 Q100 150 84 138 Z" fill="#C98E6C" opacity="0.55"></path><path class=${v.wkEx?.zNeck} d="M84 122 L84 158 Q100 166 116 158 L116 122" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round"></path><g class="fig-head ${v.wkEx?.head}"><ellipse cx="61" cy="92" rx="7" ry="12" fill="#C98E6C"></ellipse><ellipse cx="139" cy="92" rx="7" ry="12" fill="#C98E6C"></ellipse><path d="M62 80 C62 46 80 34 100 34 C120 34 138 46 138 80 C138 104 132 122 118 132 C110 138 105 140 100 140 C95 140 90 138 82 132 C68 122 62 104 62 80 Z" fill="#E9B997"></path><path d="M66 104 C72 122 86 136 100 140 C114 136 128 122 134 104 C130 124 116 139 100 142 C84 139 70 124 66 104 Z" fill="#C98E6C" opacity="0.7"></path><path d="M58 86 C52 40 80 20 104 22 C132 24 150 44 142 86 C140 70 136 58 128 50 C114 60 88 60 72 52 C64 62 60 72 58 86 Z" fill="#2A1C14"></path><path d="M73 74 Q83 68 93 72 M107 72 Q117 68 127 74" fill="none" stroke="#2A1C14" stroke-width="4" stroke-linecap="round"></path><g class="fig-part ${v.wkEx?.eyes}"><ellipse cx="84" cy="84" rx="7.5" ry="4.2" fill="#F7F3EE"></ellipse><circle cx="84" cy="84" r="3.2" fill="#3B2A20"></circle></g><g class="fig-part ${v.wkEx?.eyes}"><ellipse cx="116" cy="84" rx="7.5" ry="4.2" fill="#F7F3EE"></ellipse><circle cx="116" cy="84" r="3.2" fill="#3B2A20"></circle></g><path d="M100 86 L95 104 Q100 109 105 104" fill="none" stroke="#C98E6C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse class="fig-part ${v.wkEx?.cheekL}" cx="74" cy="110" rx="12" ry="10" fill="#E8A48E" stroke="#C98E6C" stroke-width="1.5"></ellipse><ellipse class="fig-part ${v.wkEx?.cheekR}" cx="126" cy="110" rx="12" ry="10" fill="#E8A48E" stroke="#C98E6C" stroke-width="1.5"></ellipse><g class="fig-part ${v.wkEx?.mouth}"><ellipse cx="100" cy="121" rx="11" ry="4.2" fill="#B8665E"></ellipse><ellipse cx="100" cy="121" rx="8" ry="1.6" fill="#4A1616"></ellipse></g><path class=${v.wkEx?.zJaw} d="M65 102 C71 124 86 138 100 141 C114 138 129 124 135 102" fill="none" stroke=${v.th?.ac} stroke-width="4.5" stroke-linecap="round"></path><ellipse class=${v.wkEx?.zChin} cx="100" cy="140" rx="17" ry="8" fill=${v.th?.ac} fill-opacity="0.3" stroke=${v.th?.ac} stroke-width="2.5"></ellipse><path class=${v.wkEx?.zCheek} d="M66 100 Q76 92 88 98 M134 100 Q124 92 112 98" fill="none" stroke=${v.th?.ac} stroke-width="4.5" stroke-linecap="round"></path><path class=${v.wkEx?.zFace} d="M62 80 C62 46 80 34 100 34 C120 34 138 46 138 80 C138 104 132 122 118 132 C110 138 105 140 100 140 C95 140 90 138 82 132 C68 122 62 104 62 80 Z" fill="none" stroke=${v.th?.ac} stroke-width="3" stroke-dasharray="6 6"></path></g><g class="fig-part ${v.wkEx?.hands}"><rect x="60" y="127" width="6" height="21" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="66" y="123" width="6" height="25" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="72" y="124" width="6" height="24" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="78" y="128" width="6" height="20" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="59" y="140" width="26" height="40" rx="9" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="84" y="146" width="7" height="16" rx="3.5" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2" transform="rotate(-25 87 158)"></rect><rect x="116" y="127" width="6" height="21" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="122" y="123" width="6" height="25" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="128" y="124" width="6" height="24" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="134" y="128" width="6" height="20" rx="3" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="115" y="140" width="26" height="40" rx="9" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2"></rect><rect x="110" y="146" width="7" height="16" rx="3.5" fill="#E9B997" stroke="#C98E6C" stroke-width="1.2" transform="rotate(25 113 158)"></rect></g><path class=${v.wkEx?.aLR} d="M56 24 Q100 6 144 24 M56 24 l3 -11 M56 24 l11 3 M144 24 l-3 -11 M144 24 l-11 3" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path class=${v.wkEx?.aUp} d="M178 132 V66 M178 66 l-9 11 M178 66 l9 11" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path class=${v.wkEx?.aDown} d="M178 66 V132 M178 132 l-9 -11 M178 132 l9 -11" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path class=${v.wkEx?.aTilt} d="M146 30 A70 70 0 0 1 180 92 M180 92 l-11 -6 M180 92 l3 -12 M54 30 A70 70 0 0 0 20 92 M20 92 l11 -6 M20 92 l-3 -12" fill="none" stroke=${v.th?.ac} stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path></svg>
${v.wkReady ? html`
<span style="position: absolute; font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 96px; font-weight: 800; color: #F5F5F7">${v.wkT}</span>
` : null}
</div>
<span style="font-size: 15px; font-weight: 700; text-align: center; letter-spacing: 0.04em">${v.wkTitle}</span>
${v.wkRest ? html`
<span style="font-size: 13px; color: #A1A1A6; text-align: center; line-height: 1.45">${v.wkHow}</span>
` : null}
${v.wkPlay ? html`
<div style="display: flex; flex-direction: column; gap: 6px">
${(v.wkSteps || []).map((ws) => html`
<div style="display: flex; gap: 10px; align-items: flex-start; padding: 7px 10px; border-radius: 12px; background: ${ws?.bg}; opacity: ${ws?.op}"><span style="width: 20px; height: 20px; flex-shrink: 0; border-radius: 10px; background: ${ws?.dot}; color: #000000; font-size: 11px; font-weight: 900; display: flex; align-items: center; justify-content: center">${ws?.n}</span><span style="font-size: 13px; line-height: 1.35; color: #F5F5F7">${ws?.text}</span></div>
`)}
</div>
` : null}
<span style="font-family: Inter, sans-serif; letter-spacing: -0.02em; font-size: 44px; font-weight: 800; text-align: center">${v.wkClock}</span>
${v.wkRest ? html`
<div style="display: flex; gap: 12px; justify-content: center">
<button onClick=${v.addRest} style="height: 48px; padding: 0 22px; border-radius: 14px; border: 1.5px solid #3D3566; background: transparent; color: #F5F5F7; font-size: 15px; font-weight: 600">+20 с</button>
<button onClick=${v.wkNext} style="height: 48px; padding: 0 22px; border-radius: 14px; border: 0; background: #F5F5F7; color: #000000; font-size: 15px; font-weight: 700">Пропустити</button>
</div>
` : null}
${v.wkPlay ? html`
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); height: 60px; border-radius: 18px; background: ${v.th?.card}; overflow: hidden">
<button onClick=${v.wkPrev} aria-label="Попередня вправа" style="border: 0; background: transparent; color: #F5F5F7; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M13 4 L7 10 L13 16" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"></path></svg></button>
<button onClick=${v.wkPause} aria-label=${v.wkPauseAria} style="border: 0; background: ${v.th?.c2}; color: ${v.th?.ac}; display: flex; align-items: center; justify-content: center"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d=${v.wkPauseIcon} fill="currentColor"></path></svg></button>
<button onClick=${v.wkNext} aria-label="Наступна вправа" style="border: 0; background: transparent; color: #F5F5F7; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4 L13 10 L7 16" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"></path></svg></button>
</div>
` : null}
</div>
` : null}
</div>
` : null}
</div>`;
class DCLogic extends PC {
  render() { return html`${view(this.renderVals())}${this.extras ? this.extras() : null}`; }
}

class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { screen: 'main', theme: 'gold', menu: false, exInfo: null, q: 0, goals: [], answers: {}, scanning: false, scanStep: 0, res: 'now', day: { 0: true, 4: true }, mode: 'cut', chat: [], weight: 75, kcal: null, eaten: [0, 0, 0, 0], water: 3, ...this.demoData(), rem: { 5: false }, dseg: 'ex', prog: 'jaw', allDays: false, progN: { chin: 2, jaw: 13, cheek: 0, skin: 4, posture: 6, depuff: 0 }, selDay: 14, todayDone: false, photoToday: false, calSel: 15, wk: null, report: 'dec', tab: 'results', shape: 'oval', hair: 0, target: false, done: {} };
  }
  // demo history for the design preview (the real app starts empty)
  demoData() {
    const pad = (n) => String(n).padStart(2, '0'), now = new Date();
    const key = (o) => { const d = new Date(now); d.setDate(d.getDate() - o); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
    const days = {};
    for (let o = 1; o <= 40; o++) if (o !== 11 && o % 9 !== 0) days[key(o)] = { m: o === 4 ? 12 : 6, g: 'jaw', p: o % 2 === 0 };
    const M = (a) => ['Пропорції обличчя', 'Симетрія', 'Очі і брови', 'Щелепа і підборіддя', 'Губи і ніс', 'Шкіра (приблизно)'].map((n, i) => [n, a[i]]);
    const scans = [[42, 6.6, [7.4, 7.8, 7.1, 6.8, 7.2, 5.8]], [28, 6.8, [7.5, 7.8, 7.3, 6.9, 7.2, 6.1]], [14, 7.0, [7.6, 7.8, 7.4, 7.0, 7.3, 6.3]], [1, 7.2, [7.6, 7.8, 7.5, 7.1, 7.3, 6.4]]]
      .map(([o, v, a]) => ({ d: key(o) + 'T12:00:00.000Z', v, m: M(a) }));
    const photos = Object.keys(days).filter((k) => days[k].p).sort().map((d) => ({ d, t: '' }));
    const wLog = [42, 35, 28, 21, 14, 7].map((o, i) => [key(o), [78.4, 77.9, 77.1, 76.6, 75.8, 75.3][i]]);
    return { days, scans, photos, wLog };
  }
  componentWillUnmount() { clearTimeout(this.timer); clearInterval(this.iv); }
  fmt(sec) { return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
  programs() {
    const X = (name, dur, target, cue, steps, mistake, fx) => {
      const z = fx.zone || '', a = fx.arrow || '';
      return { name, dur, target, cue, steps, mistake, how: steps.join(' '), head: 'a-none', mouth: 'm-still', eyes: 'e-open', cheekL: 'hide', cheekR: 'hide', hands: 'hide', ...fx,
        zJaw: z === 'jaw' ? 'zone' : 'hide', zChin: z === 'chin' ? 'zone' : 'hide', zCheek: z === 'cheek' ? 'zone' : 'hide', zNeck: z === 'neck' ? 'zone' : 'hide', zFace: z === 'face' ? 'zone' : 'hide',
        aLR: a === 'lr' ? 'arw' : 'hide', aUp: a === 'up' ? 'arw' : 'hide', aDown: a === 'down' ? 'arw' : 'hide', aTilt: a === 'tilt' ? 'arw' : 'hide' };
    };
    const turn = X('Повороти голови', 60, 'Шия, лінія щелепи', 'вліво ↔ вправо', ['Сядь рівно, плечі опусти й розслаб.', 'Повільно поверни голову вліво до упору і затримайся на 2 секунди.', 'Так само вправо. Рухайся плавно весь час.'], 'Не крути плечима: рухається тільки голова.', { head: 'a-turn', zone: 'neck', arrow: 'lr' });
    const lion = X('Лев', 60, 'Шия, підборіддя', 'рот широко + язик вниз', ['Вдихни носом і дивись прямо.', 'Широко відкрий рот, висунь язик до підборіддя й напруж шию.', 'Тримай 5 секунд, розслабся і повтори.'], 'Не закидай голову назад.', { mouth: 'm-open', eyes: 'e-wide', zone: 'chin' });
    const puffs = X('Надування щік по черзі', 60, 'Щоки, губи', 'повітря ліва ↔ права', ['Набери повітря і щільно стисни губи.', 'Переганяй повітря в ліву щоку, потім у праву.', 'По 2 секунди на щоку, 10–15 разів.'], 'Не випускай повітря крізь губи.', { cheekL: 'c-puffL', cheekR: 'c-puffR', zone: 'cheek', arrow: 'lr' });
    const smile = X('Очі та вилиці', 60, 'Вилиці, м’язи очей', 'вилиці вгору', ['Посміхнись широко з закритим ротом.', 'Примруж очі так, щоб вилиці піднялися вгору.', 'Тримай 3 секунди, розслабся. Повтори.'], 'Не мружся надто сильно, щоб не з’явились зморшки біля очей.', { mouth: 'm-smile', eyes: 'e-squint', cheekL: 'c-lift', cheekR: 'c-lift', zone: 'cheek', arrow: 'up' });
    const tuck = X('Підборіддя назад', 60, 'Глибокі м’язи шиї', 'підборіддя назад', ['Сядь рівно і дивись прямо перед собою.', 'Не опускаючи голову, посунь підборіддя назад, ніби робиш подвійне підборіддя.', 'Тримай 2 секунди і повернись. 15 повторів.'], 'Голова не нахиляється вниз, рух тільки назад.', { head: 'a-tuck', zone: 'neck' });
    const up = X('Лімфодренаж вгору', 30, 'Шия, відтік рідини', 'долоні вгору', ['Поклади пальці на ключиці.', 'Легко веди долонями вгору вздовж шиї до кутів щелепи.', 'Повторюй плавно, натиск як погладжування.'], 'Не тисни сильно і не розтягуй шкіру.', { hands: 'h-up', zone: 'neck', arrow: 'up' });
    const down = X('Лімфодренаж вниз', 30, 'Шия, менше набряку', 'долоні вниз', ['Поклади долоні під вуха, біля кутів щелепи.', 'Повільно веди долонями вниз по шиї до ключиць.', 'Повтори 10 разів.'], 'Рух тільки згори вниз, не туди-сюди.', { hands: 'h-down', zone: 'neck', arrow: 'down' });
    const ceiling = X('Погляд у стелю', 60, 'Шия, зона під підборіддям', 'підборіддя вгору', ['Сядь рівно, плечі вниз.', 'Повільно підніми підборіддя й подивись у стелю.', 'Відчуй натяг під підборіддям, тримай 5 секунд.'], 'Не закидай голову різко, рухайся плавно.', { head: 'a-lift', zone: 'chin', arrow: 'up' });
    const kiss = X('Поцілунок у стелю', 60, 'Зона під підборіддям', 'губи трубочкою вгору', ['Закинь голову назад і дивись у стелю.', 'Витягни губи вперед трубочкою, ніби цілуєш стелю.', 'Тримай 5 секунд, розслабся. 10 повторів.'], 'Плечі не піднімай, вони розслаблені.', { head: 'a-lift', mouth: 'm-kiss', zone: 'chin', arrow: 'up' });
    const jut = X('Нижня щелепа вперед', 60, 'Жувальні м’язи, підборіддя', 'щелепа вперед', ['Сядь рівно, трохи підніми підборіддя.', 'Висунь нижню щелепу вперед, щоб нижні зуби були попереду верхніх.', 'Тримай 5 секунд і повернись. 10 повторів.'], 'Якщо щелепа клацає або болить, пропусти цю вправу.', { head: 'a-jut', zone: 'jaw' });
    const oi = X('Звуки «О» та «І»', 60, 'Губи, м’язи навколо рота', '«О» → «І»', ['Перебільшено скажи «О», губи вперед.', 'Потім широко «І», розтягуючи губи в сторони.', 'Чергуй у повільному темпі весь час.'], 'Шия розслаблена, працює тільки обличчя.', { mouth: 'm-o', zone: 'jaw' });
    const chinMassage = X('Масаж під підборіддям', 30, 'Зона під підборіддям', 'від центру до вух', ['Зігни пальці й поклади кісточки під підборіддя.', 'Веди від центру підборіддя в сторони до вух.', 'Повтори 10 разів із легким натиском.'], 'Без болю: натиск легкий, шкіра не тягнеться.', { hands: 'h-up', head: 'a-lift', zone: 'chin' });
    const fish = X('Риб’ячі губи', 60, 'Щоки, вилиці', 'щоки всередину', ['Втягни щоки всередину.', 'Витягни губи вперед, як у риби.', 'Спробуй посміхнутись у цій позі, тримай 5 секунд.'], 'Не затримуй дихання, дихай носом.', { mouth: 'm-kiss', zone: 'cheek' });
    const cheekSmile = X('Посмішка з напругою', 60, 'Вилиці', 'вилиці вгору', ['Зімкни губи.', 'Посміхнись якомога ширше і підніми вилиці вгору.', 'Тримай 5 секунд, розслабся. 10 повторів.'], 'Зуби не стискай, щелепа розслаблена.', { mouth: 'm-smile', cheekL: 'c-lift', cheekR: 'c-lift', zone: 'cheek', arrow: 'up' });
    const ao = X('Звуки «А» та «О»', 60, 'Щоки, губи', '«А» → «О»', ['Широко відкрий рот на «А».', 'Потім витягни губи вперед на «О».', 'Чергуй повільно, відчуваючи роботу щік.'], 'Не кричи: звук можна вимовляти беззвучно.', { mouth: 'm-o', zone: 'cheek' });
    const lift = X('Підйом вилиць пальцями', 60, 'Вилиці', 'посмішка проти пальців', ['Поклади пальці на вилиці.', 'Посміхайся, ніби піднімаєш вилиці під пальцями.', 'Пальці дають легкий опір. 10 разів по 3 секунди.'], 'Не тягни шкіру пальцями вгору, вони лише тримають.', { hands: 'h-up', mouth: 'm-smile', cheekL: 'c-lift', cheekR: 'c-lift', zone: 'cheek' });
    const cheekMassage = X('Масаж вилиць', 30, 'Вилиці, тонус шкіри', 'від носа до вух', ['Поклади пальці біля крил носа.', 'Веди вздовж вилиць до вух із легким натиском.', 'Повтори 10 разів.'], 'Руки чисті, на шкірі крем або олія, щоб не тягнути.', { hands: 'h-up', zone: 'cheek', arrow: 'lr' });
    const tilt = X('Нахил вуха до плеча', 60, 'Бічні м’язи шиї', 'вухо до плеча', ['Сядь рівно, плечі опусти.', 'Повільно нахили голову, ведучи вухо до плеча.', 'По 15 секунд на кожен бік.'], 'Плече не піднімай назустріч вуху.', { head: 'a-tilt', zone: 'neck', arrow: 'tilt' });
    const water = X('Прохолодне вмивання', 30, 'Шкіра, набряк', 'прохолодна вода', ['Набери в долоні прохолодну воду.', 'Плесни на обличчя 10–15 разів.', 'Промокни рушником, не розтирай.'], 'Вода прохолодна, не крижана.', { hands: 'h-up', zone: 'face' });
    return {
      chin: { name: 'Без подвійного підборіддя', tag: 'ПІДБОРІДДЯ', days: 30, accent: '#6FD3E0', bg: '#13202A', ex: [ceiling, kiss, jut, tuck, oi, down, chinMassage] },
      jaw: { name: 'Чітка щелепа', tag: 'ЩЕЛЕПА', days: 30, accent: this.T.ac, bg: this.T.acDeep, ex: [turn, lion, puffs, smile, tuck, up, down] },
      cheek: { name: 'Виразні вилиці', tag: 'ВИЛИЦІ', days: 30, accent: '#FFB067', bg: '#241A14', ex: [fish, cheekSmile, puffs, ao, lift, cheekMassage, down] },
      skin: { name: 'Сяюча шкіра', tag: 'ШКІРА', days: 21, accent: '#F39BC4', bg: '#22141C', ex: [water, cheekMassage, lift, chinMassage, smile, down] },
      posture: { name: 'Постава і шия', tag: 'ПОСТАВА', days: 21, accent: '#A99DFF', bg: '#1B1828', ex: [tuck, tilt, turn, ceiling, jut, down] },
      depuff: { name: 'Ранок без набряку', tag: 'НАБРЯК', days: 14, accent: '#8FE3A6', bg: '#14211A', ex: [water, down, up, cheekMassage, turn, puffs] }
    };
  }
  addPhoto(thumb) {
    const d = new Date(), k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const days = this.state.days || {}, e = days[k] || {};
    const photos = (this.state.photos || []).filter((x) => x.d !== k).concat([{ d: k, t: thumb || '' }]).slice(-60);
    this.setState({ days: { ...days, [k]: { ...e, p: true } }, photos, calSel: d.getDate() });
  }
  exercises(p) { return this.programs()[p || this.state.prog].ex; }
  tick() {
    const w = this.state.wk;
    if (!w || w.paused || w.phase === 'done') return;
    if (w.t > 1) this.setState({ wk: { ...w, t: w.t - 1 } });
    else this.advance();
  }
  advance() {
    const w = this.state.wk, EX = this.exercises();
    if (w.phase === 'ready') this.setState({ wk: { ...w, phase: 'ex', t: EX[w.i].dur } });
    else if (w.phase === 'ex') this.setState({ wk: w.i >= EX.length - 1 ? { ...w, phase: 'done' } : { ...w, phase: 'rest', t: 20 } });
    else if (w.phase === 'rest') this.setState({ wk: { ...w, phase: 'ex', i: w.i + 1, t: EX[w.i + 1].dur } });
  }
  skip(d) {
    const w = this.state.wk, EX = this.exercises();
    if (!w) return;
    if (d > 0) {
      if (w.phase === 'ready' || w.phase === 'rest') return this.advance();
      if (w.i >= EX.length - 1) return this.setState({ wk: { ...w, phase: 'done' } });
      return this.setState({ wk: { ...w, phase: 'ex', i: w.i + 1, t: EX[w.i + 1].dur } });
    }
    const i = Math.max(0, w.i - (w.phase === 'ex' ? 1 : 0));
    this.setState({ wk: { ...w, phase: 'ex', i, t: EX[i].dur } });
  }

  th() {
    const id = this.state.theme || 'gold';
    if (this._thId === id && this._th) return this._th;
    const T = this.themes().find((t) => t.id === id) || this.themes()[0];
    const hx = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    const mix = (a, b, t) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('').toUpperCase(); };
    const ac = T.ac, tn = T.tint;
    this._th = { id, ac, bg: T.bg, card: mix('#111113', ac, tn), c2: mix('#1C1C1F', ac, tn), line: mix('#1E1E21', ac, tn * 1.3), c3: mix('#2A2A2E', ac, tn * 1.3), dim: mix('#333338', ac, tn), card0: mix('#0A0A0B', ac, tn),
      acSoft: mix('#000000', ac, 0.17), acSoft2: mix('#000000', ac, 0.23), acDeep: mix('#000000', ac, 0.12), acMid: mix('#000000', ac, 0.56), acDim: mix('#2A2A2A', ac, 0.3), acLight: mix(ac, '#FFFFFF', 0.45) };
    this._thId = id;
    return this._th;
  }
  get T() { return this.th(); }
  themes() {
    return [
      { id: 'gold', name: 'Золото', mood: 'Фокус', ac: '#F5C451', bg: '#000000', tint: 0 },
      { id: 'neon', name: 'Неон', mood: 'Енергія', ac: '#C6F36B', bg: '#030502', tint: 0.035 },
      { id: 'ocean', name: 'Океан', mood: 'Спокій', ac: '#5AC8FA', bg: '#01050A', tint: 0.05 },
      { id: 'violet', name: 'Аметист', mood: 'Натхнення', ac: '#A78BFA', bg: '#05030B', tint: 0.05 },
      { id: 'fire', name: 'Вогонь', mood: 'Драйв', ac: '#FF6B4A', bg: '#080302', tint: 0.04 },
      { id: 'rose', name: 'Сакура', mood: 'Легкість', ac: '#FF8CC6', bg: '#080307', tint: 0.045 },
      { id: 'mint', name: 'М’ята', mood: 'Свіжість', ac: '#4FE3B0', bg: '#010605', tint: 0.045 },
      { id: 'mono', name: 'Графіт', mood: 'Мінімал', ac: '#E8E8ED', bg: '#000000', tint: 0 }
    ];
  }
  renderVals() {
    const s = this.state;
    const C = 2 * Math.PI * 70;
    const goalOpts = ['Покращити якість шкіри', 'Чіткіша лінія щелепи', 'Зачіска під форму обличчя', 'Брови і погляд', 'Схуднути в обличчі', 'Стиль і одяг', 'Постава і фігура', 'Посмішка і зуби'];
    const questions = [
      { title: 'Що хочеш покращити?', hint: 'Обери все, що для тебе важливо. План складеться з цих напрямків.', options: goalOpts, multi: true },
      { title: 'Як часто ти доглядаєш за шкірою?', hint: 'Чесна відповідь допоможе дати реалістичний план.', options: ['Ніколи', 'Іноді', 'Щодня вмиваюсь', 'Маю повний догляд'] },
      { title: 'Скільки часу на тиждень готовий приділяти?', hint: 'План підлаштується під твій ритм.', options: ['1–2 години', '3–5 годин', '6–10 годин', 'Скільки треба'] }
    ];
    const cur = questions[s.q];
    const question = { title: cur.title, hint: cur.hint, options: cur.options.map((label, i) => {
      const on = cur.multi ? s.goals.includes(i) : s.answers[s.q] === i;
      return {
        label, border: on ? this.T.ac : this.T.c3, bg: on ? this.T.acSoft : this.T.card, fill: on ? this.T.ac : 'transparent', radius: cur.multi ? '6px' : '11px',
        pick: () => {
          if (cur.multi) {
            const goals = on ? s.goals.filter((g) => g !== i) : [...s.goals, i];
            this.setState({ goals });
          } else {
            const answers = { ...s.answers, [s.q]: i };
            if (s.q < 2) this.setState({ answers, q: s.q + 1 });
            else this.setState({ answers, screen: 'scan' });
          }
        }
      };
    }) };
    const nG = s.goals.length;
    const metrics = [
      ['Шкіра', 6.4, 8.5], ['Щелепа і підборіддя', 7.1, 8.0], ['Симетрія', 7.8, 8.0],
      ['Очі і брови', 7.5, 8.4], ['Волосся', 6.8, 8.8], ['Пропорції обличчя', 7.6, 7.9]
    ].map(([name, score, pot]) => ({ name, score: score.toFixed(1), pot: pot.toFixed(1), w: score * 10, potW: pot * 10 }));
    const good = this.T.ac, mid = '#A99DFF';
    const measures = [
      { name: 'Третини обличчя', value: '32 / 34 / 34%', color: good, note: 'Лоб, середина, низ. Ідеал близько 33/33/33.' },
      { name: 'Кантальний нахил', value: '+4°', color: good, note: 'Кут від внутрішнього до зовнішнього кутика ока. Позитивний виглядає бадьоріше.' },
      { name: 'Ширина щелепи ÷ вилиць', value: '0.88', color: good, note: 'Ближче до 0.85–0.95 дає чіткий нижній контур.' },
      { name: 'Ширина ÷ висота середини (FWHR)', value: '1.87', color: mid, note: 'Ширина вилиць до висоти від брів до губи. Середнє 1.8–2.0.' },
      { name: 'Симетрія ліва/права', value: '92%', color: good, note: 'Різниця між дзеркальними точками. Вище 90% це дуже добре.' },
      { name: 'Відстань між очима', value: '0.46', color: mid, note: 'Відносно ширини обличчя. Норма 0.44–0.48.' }
    ];
    const profile = [
      { name: 'Гоніальний кут щелепи', value: '124°', color: good, note: 'Кут між гілкою і тілом щелепи. 120–130° виглядає чітко.' },
      { name: 'Виступання підборіддя', value: '−2 мм', color: mid, note: 'Відносно вертикалі від нижньої губи. 0 мм ідеально, трохи позаду це норма.' },
      { name: 'Шийно-підборідний кут', value: '112°', color: mid, note: 'Лінія під підборіддям до шиї. 105–120°. Покращується поставою і схудненням.' },
      { name: 'Носо-лобовий кут', value: '134°', color: good, note: 'Перехід від лоба до носа. Норма 115–135°.' },
      { name: 'Носо-губний кут', value: '98°', color: good, note: 'Між носом і верхньою губою. Норма 90–105°.' },
      { name: 'E-лінія губ', value: '−3 мм', color: good, note: 'Губи відносно лінії від кінчика носа до підборіддя. Норма −2…−4 мм.' }
    ];
    const shapes = {
      oval: { label: 'Овальна', rule: 'збалансоване обличчя, тож підходить майже все. Краще тримати лоб відкритим і додавати текстуру зверху.', avoid: 'важкий прямий чубок на лоб, який ховає пропорції.',
        hairs: [['Текстурний кроп', 'Коротко з боків, текстура зверху', 94, 'Текстура зверху додає об’єму, а короткі скроні підкреслюють вилиці.'], ['Квіф', 'Об’єм уперед і вгору', 90, 'Підйом над лобом відкриває погляд і трохи витягує силует.'], ['Класичний сайд-парт', 'Охайний, на бік', 86, 'Підкреслює симетрію обличчя і пасує до ділового стилю.']] },
      square: { label: 'Квадратна', rule: 'сильна щелепа і широкий лоб. Варто трохи пом’якшити кути текстурою або довжиною.', avoid: 'дуже рівні геометричні форми і об’єм з боків.',
        hairs: [['Текстурний квіф', 'М’який об’єм зверху', 92, 'Текстура зверху врівноважує масивну щелепу.'], ['Середня довжина хвилею', 'Волосся до 10 см', 87, 'Хвилі пом’якшують кути обличчя.'], ['Кроп з фейдом', 'Коротко, з чіткою лінією', 84, 'Підкреслює щелепу, якщо хочеш маскулінніший вигляд.']] },
      round: { label: 'Кругла', rule: 'ширина ≈ довжина. Потрібна висота зверху і короткі боки, щоб візуально витягнути обличчя.', avoid: 'об’єм з боків, чубок на лоб і стрижки «під горщик».',
        hairs: [['Помпадур', 'Високий об’єм назад', 93, 'Висота зверху додає обличчю довжини.'], ['Андеркат з квіфом', 'Дуже коротко з боків', 90, 'Короткі боки звужують силует.'], ['Фейд з проділом', 'Асиметричний пробір', 85, 'Асиметрія ламає круглі лінії.']] },
      oblong: { label: 'Видовжена', rule: 'довжина сильно більша за ширину. Краще не додавати висоти, а прикрити частину лоба.', avoid: 'високі квіфи і помпадури, дуже короткі боки.',
        hairs: [['Французький кроп', 'Коротка бахрома на лоб', 92, 'Бахрома візуально зменшує довжину обличчя.'], ['Середня довжина', 'Об’єм з боків', 88, 'Ширина з боків врівноважує довжину.'], ['Низький сайд-парт', 'Без висоти зверху', 84, 'Тримає силует компактним.']] },
      heart: { label: 'Серце', rule: 'широкий лоб і вузьке підборіддя. Потрібно звузити верх і додати маси внизу.', avoid: 'короткі боки з великим об’ємом зверху.',
        hairs: [['Довгий чубок набік', 'Прикриває частину лоба', 91, 'Косий чубок звужує лоб.'], ['Середня довжина', 'Волосся до вилиць', 87, 'Додає ширини в нижній частині.'], ['Текстурна бахрома', 'Легка, рвана', 83, 'Розбиває широку лінію лоба.']] },
      diamond: { label: 'Ромб', rule: 'найширші вилиці, вузькі лоб і підборіддя. Додай повноти біля лоба й підборіддя.', avoid: 'дуже короткі боки, що ще більше виділяють вилиці.',
        hairs: [['Бахрома', 'Повнота на лобі', 91, 'Додає ширини лобу.'], ['Зачесане назад з текстурою', 'Середня довжина', 87, 'Врівноважує широкі вилиці.'], ['Середня довжина', 'Волосся за вухами', 84, 'Пом’якшує кути вилиць.']] }
    };
    const hairPaths = ['M18 30 C18 16 46 16 46 30 L44 26 L40 29 L36 25 L32 29 L28 25 L24 29 L20 26 Z', 'M18 32 C16 14 40 10 48 22 C42 20 36 22 34 26 C30 22 24 24 20 30 Z', 'M18 32 C18 16 46 16 46 32 C40 22 30 20 24 24 L22 30 Z'];
    const sh = shapes[s.shape];
    const hairData = sh.hairs.map(([name, tag, match, why], i) => ({ name, tag, match, why, path: hairPaths[i] }));
    const hairs = hairData.map((h, i) => ({ ...h, border: s.hair === i ? this.T.ac : this.T.c3, pick: () => this.setState({ hair: i }) }));
    const shapeBtns = Object.keys(shapes).map((k) => ({ label: shapes[k].label, border: s.shape === k ? this.T.ac : this.T.c3, bg: s.shape === k ? this.T.acSoft : this.T.card, color: s.shape === k ? this.T.ac : '#A1A1A6', pick: () => this.setState({ shape: k, hair: 0 }) }));
    const shapeChips = Object.keys(shapes).map((k) => ({ label: shapes[k].label, border: k === 'oval' ? this.T.ac : this.T.c3, color: k === 'oval' ? this.T.ac : '#8E8E93' }));
    const weeksData = [
      { label: 'Тижні 1–2: база', tasks: ['Вмивання зранку і ввечері + SPF 30 щодня', 'Стрижка «текстурний кроп» у барбера', '8 годин сну, 2 л води'] },
      { label: 'Тижні 3–6: рельєф', tasks: ['Силові тренування 3 рази на тиждень', 'Корекція брів у майстра', 'Постава: 10 хв вправ щодня'] },
      { label: 'Тижні 7–8: фініш', tasks: ['Повторний скан і порівняння', 'Оновити гардероб під твій тип кольору', 'Фото «до/після»'] }
    ];
    let total = 0, doneN = 0;
    const weeks = weeksData.map((w, wi) => ({ label: w.label, tasks: w.tasks.map((text, ti) => {
      const k = wi + '-' + ti; const d = !!s.done[k]; total++; if (d) doneN++;
      return { text, color: d ? '#8E8E93' : '#F5F5F7', box: d ? this.T.ac : '#3D3566', fill: d ? this.T.ac : 'transparent', strike: d ? 'line-through' : 'none',
        toggle: () => this.setState({ done: { ...s.done, [k]: !d } }) };
    }) }));
    const tabDefs = [
      ['results', 'Аналіз', 'M4 20 V12 M10 20 V6 M16 20 V14 M22 20 V9'],
      ['hair', 'Зачіски', 'M5 14 C5 6 19 6 19 14 M7 11 L9 8 M12 10 L12 6 M17 11 L15 8 M8 14 C8 20 16 20 16 14'],
      ['plan', 'План', 'M5 4 H19 V20 H5 Z M9 9 L11 11 L15 7 M9 15 H15'],
      ['daily', 'Щодня', 'M12 3 V5 M12 19 V21 M3 12 H5 M19 12 H21 M12 8 A4 4 0 1 0 12.01 8 M6 6 L7.5 7.5 M16.5 16.5 L18 18'],
      ['coach', 'Тренер', 'M4 9 V15 M7 7 V17 M17 7 V17 M20 9 V15 M7 12 H17']
    ];
    // dates + real history
    const pad = (n) => String(n).padStart(2, '0');
    const key = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    const fromKey = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
    const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
    const now = new Date(), tKey = key(now);
    const MG = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
    const MN = ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'];
    const WD = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
    const dLabel = (k) => { const d = fromKey(k); return d.getDate() + ' ' + MG[d.getMonth()]; };
    const dShort = (k) => { const d = fromKey(k); return d.getDate() + '.' + pad(d.getMonth() + 1); };
    const days = s.days || {};
    const dm = (d) => (days[key(d)] || {}).m || 0;
    const dp = (d) => !!(days[key(d)] || {}).p;
    // progress (scans)
    const scanList = (s.scans || []).slice(-6);
    const sv = scanList.map((x) => x.v);
    const sLo = sv.length ? Math.floor((Math.min(...sv) - 0.3) * 2) / 2 : 6.5, sHi = sv.length ? Math.max(sLo + 1, Math.ceil((Math.max(...sv) + 0.3) * 2) / 2) : 7.5;
    const px = (i) => 40 + i * (240 / Math.max(1, scanList.length - 1)), py = (v) => 110 - ((v - sLo) / (sHi - sLo)) * 90;
    const chartPts = scanList.map((x, i) => px(i).toFixed(0) + ',' + py(x.v).toFixed(0)).join(' ');
    const chartDots = scanList.map((x, i) => ({ x: px(i).toFixed(0), y: py(x.v).toFixed(0), ty: (py(x.v) - 12).toFixed(0), v: x.v.toFixed(1), d: dShort(x.d.slice(0, 10)) }));
    const chartAx = [sHi, (sHi + sLo) / 2, sLo].map((v) => v.toFixed(1));
    const sFirst = scanList.length ? (s.scans || [])[0] : null, sLast = scanList.length ? scanList[scanList.length - 1] : null;
    const scoreGain = sFirst && sLast && (s.scans || []).length > 1 ? sLast.v - sFirst.v : null;
    const scanDays = sFirst && sLast ? Math.max(1, Math.round((new Date(sLast.d) - new Date(sFirst.d)) / 864e5)) : 0;
    const scoreTrend = scoreGain == null ? 'потрібно 2 скани' : (scoreGain >= 0 ? '+' : '−') + Math.abs(scoreGain).toFixed(1) + ' за ' + scanDays + ' дн';
    const mOf = (x) => Object.fromEntries((x && x.m) || []);
    const mA = mOf(sFirst), mB = mOf(sLast);
    const deltas = (s.scans || []).length > 1 ? Object.keys(mB).filter((k) => k in mA).map((name) => { const a = mA[name], b = mB[name], d = b - a;
      return { name, from: a.toFixed(1), to: b.toFixed(1), diff: (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d).toFixed(1), color: d > 0 ? this.T.ac : d < 0 ? '#FF9A8B' : '#8E8E93' }; }) : [];
    let conclusion = 'Зроби ще один скан через тиждень у тому ж світлі. Тоді тут з’явиться, що змінилось.';
    if (deltas.length) { const by = [...deltas].sort((a, b) => parseFloat(b.to) - parseFloat(b.from) - (parseFloat(a.to) - parseFloat(a.from)));
      const top = by[0], low = by[by.length - 1];
      conclusion = (parseFloat(top.to) > parseFloat(top.from) ? 'найбільше покращилось: ' + top.name.toLowerCase() + ' (' + top.diff + '). ' : 'поки без помітних змін, це нормально для перших тижнів. ') + 'Найбільше уваги варто дати: ' + low.name.toLowerCase() + '.'; }
    const photos = s.photos || [];
    const diary = photos.slice(-7).map((ph) => ({ img: ph.t, has: !!ph.t, label: dShort(ph.d), border: ph.d === tKey ? this.T.ac : 'transparent' }));
    const firstImg = s.firstThumb || '', lastImg = (s.scan && s.scan.thumb) || '';
    const firstLabel = sFirst ? 'Перший скан · ' + dShort(sFirst.d.slice(0, 10)) : 'Перший скан', lastLabel = sLast ? 'Останній · ' + dShort(sLast.d.slice(0, 10)) : 'Сьогодні';
    const resSegs = [['now', 'Зараз'], ['progress', 'Прогрес']].map(([id, label]) => ({ label, bg: s.res === id ? this.T.c3 : 'transparent', color: s.res === id ? '#F5F5F7' : '#8E8E93', go: () => this.setState({ res: id }) }));
    // daily
    const dailyData = [
      ['Ранковий догляд', 'Вмивання, зволоження, SPF 30', '3 хв'],
      ['Постава біля стіни', 'Потилиця, лопатки й таз торкаються стіни, 3 × 1 хв', '4 хв'],
      ['Вправи для шиї', 'Притягування підборіддя назад, 3 × 15', '5 хв'],
      ['Масаж обличчя', 'Лімфодренаж від центру до вух, зменшує набряк', '3 хв'],
      ['Вода', '2–3 л протягом дня, менше солі ввечері', '—'],
      ['Кроки', '8 000 кроків або 30 хв ходьби', '—'],
      ['Вечірній догляд', 'Вмивання і зволоження, ретинол 2 рази на тиждень', '4 хв'],
      ['Сон', '7–9 годин, без телефону за 30 хв до сну', '—']
    ];
    let dD = 0;
    const daily = dailyData.map(([name, how, time], i) => { const d = !!s.day[i]; if (d) dD++;
      return { name, how, time, color: d ? '#8E8E93' : '#F5F5F7', box: d ? this.T.ac : '#3D3566', fill: d ? this.T.ac : 'transparent', strike: d ? 'line-through' : 'none', toggle: () => this.setState({ day: { ...s.day, [i]: !d } }) }; });
    const dayPct = Math.round((dD / dailyData.length) * 100);
    const Cd = 2 * Math.PI * 30;
    // coach
    const W = s.weight;
    const modeData = {
      bulk: { label: 'Набір\n(балк)', goal: 'набір маси', kcal: 2900, prot: 2.0, fat: 1.0, train: '4 силові на тиждень, 6–10 повторів, додавай вагу щотижня. Кардіо 2 × 20 хв для серця.' },
      cut: { label: 'Сушка\n(кат)', goal: 'сушка', kcal: 2100, prot: 2.2, fat: 0.8, train: 'Тримай силові 3–4 рази на тиждень, щоб не втрачати м’язи, плюс 8–10 тис. кроків. Худни на 0.5–0.7 кг на тиждень.' },
      keep: { label: 'Підтримка', goal: 'підтримка форми', kcal: 2600, prot: 1.8, fat: 0.9, train: '3 силові на тиждень на все тіло і 2 кардіо по 30 хв.' }
    };
    const m0 = modeData[s.mode];
    // maintenance ~ 34.7 kcal/kg; mode offsets
    const maint = Math.round(W * 34.7 / 50) * 50;
    const recK = maint + (s.mode === 'bulk' ? 300 : s.mode === 'cut' ? -500 : 0);
    const kcal = s.kcal ?? recK;
    const pG = Math.round(W * m0.prot);
    const fG = Math.max(Math.round(W * 0.6), Math.round((kcal * 0.25) / 9));
    const cG = Math.max(0, Math.round((kcal - pG * 4 - fG * 9) / 4));
    const mode = { ...m0, macros: [{ name: 'білки', g: pG }, { name: 'жири', g: fG }, { name: 'вуглеводи', g: cG }] };
    const diff = kcal - maint;
    let kcalNote = 'Рекомендовано для режиму: ' + recK + ' ккал. Білок рахується від ваги, жири 25%, решта вуглеводи.', kcalNoteColor = '#8E8E93';
    if (diff < -800) { kcalNote = 'Дефіцит понад 800 ккал: ризик втратити м’язи і зіпсувати шкіру. Краще ' + recK + '.'; kcalNoteColor = '#FF9A8B'; }
    else if (diff > 600) { kcalNote = 'Профіцит понад 600 ккал: набиратимеш більше жиру, ніж м’язів, і обличчя «попливе». Краще ' + recK + '.'; kcalNoteColor = '#FF9A8B'; }
    const modes = Object.keys(modeData).map((k) => ({ label: modeData[k].label.replace('\n', ' '), bg: s.mode === k ? this.T.ac : 'transparent', color: s.mode === k ? '#000000' : '#A1A1A6', go: () => this.setState({ mode: k, chat: [], kcal: null }) }));
    const foodData = [['Курка 150 г', 248, 46, 5, 0], ['Рис 200 г', 260, 5, 1, 57], ['3 яйця', 215, 19, 15, 1], ['Протеїн', 120, 24, 2, 3], ['Вівсянка 80 г', 300, 10, 6, 50], ['Банан', 105, 1, 0, 27]];
    const eaten = s.eaten;
    const foods = foodData.map(([name, k, p, f, c]) => ({ name, add: () => this.setState({ eaten: [eaten[0] + k, eaten[1] + p, eaten[2] + f, eaten[3] + c] }) }));
    const bar = (name, v, max, unit) => ({ name, val: v + unit, max: max + unit, w: Math.min(100, Math.round((v / max) * 100)), color: v > max ? '#FF9A8B' : this.T.ac });
    const eatenBars = [bar('Калорії', eaten[0], kcal, ''), bar('Білки', eaten[1], pG, ' г'), bar('Жири', eaten[2], fG, ' г'), bar('Вуглеводи', eaten[3], cG, ' г')];
    // ---- face workout program ----
    const EX = this.exercises();
    const PR = this.programs(), P = PR[s.prog];
    const N = s.progN[s.prog];
    const exMin = Math.round(EX.reduce((a, e) => a + e.dur, 0) / 60);
    const progCards = Object.keys(PR).map((k) => { const pr = PR[k], on = k === s.prog, n = s.progN[k];
      const mins = Math.round(pr.ex.reduce((a, e) => a + e.dur, 0) / 60);
      return { name: pr.name, tag: pr.tag, accent: pr.accent, meta: n + '/' + pr.days + ' днів · ' + mins + ' хв на день', pct: Math.round((n / pr.days) * 100), border: on ? pr.accent : 'transparent', bg: pr.bg,
        pick: () => this.setState({ prog: k, selDay: Math.min(pr.days, s.progN[k] + 1) }) }; });
    const startWk = () => { clearInterval(this.iv); this.setState({ wk: { i: 0, phase: 'ready', t: 10, paused: false } }); this.iv = setInterval(() => this.tick(), 1000); };
    const lo = s.allDays ? 1 : Math.max(1, N - 1), hi = s.allDays ? P.days : Math.min(P.days, N + 4);
    const dayRows = [];
    for (let n = lo; n <= hi; n++) { const done = n <= N, current = n === N + 1, locked = n > N + 1, sel = n === s.selDay;
      dayRows.push({ n, done, current, locked, bg: current ? this.T.acDeep : sel ? '#1F1D26' : 'transparent', color: locked ? '#5A5A60' : '#F5F5F7',
        pick: () => { if (!locked) this.setState({ selDay: n }); }, start: () => { this.setState({ selDay: n }); startWk(); } }); }
    const exList = EX.map((e, i) => ({ ...e, name: e.name.toUpperCase(), dur: this.fmt(e.dur), open: () => this.setState({ exInfo: i }) }));
    const IE = s.exInfo != null ? EX[s.exInfo] : null;
    const IF = IE || EX[0];
    const info = { ...IF, num: ((s.exInfo || 0) + 1) + ' з ' + EX.length, dur: this.fmt(IF.dur), steps: IF.steps.map((text, i) => ({ n: i + 1, text })) };
    const dayChips = Array.from({ length: P.days }, (_, i) => { const n = i + 1, done = n <= N, sel = n === s.selDay, locked = n > N + 1;
      return { n, aria: 'День ' + n + (done ? ', пройдено' : ''), border: sel ? this.T.ac : this.T.c3, bg: done ? this.T.acSoft2 : this.T.card, color: locked ? '#5A5A60' : done ? this.T.ac : '#F5F5F7', pick: () => { if (!locked) this.setState({ selDay: n }); } }; });
    const dSegs = [['ex', 'Вправи'], ['cal', 'Календар'], ['habits', 'Звички']].map(([id, label]) => ({ label, bg: s.dseg === id ? this.T.c3 : 'transparent', color: s.dseg === id ? '#F5F5F7' : '#8E8E93', go: () => this.setState({ dseg: id }) }));
    // calendar (current month, real data)
    const progName = (g) => (PR[g] ? PR[g].name : 'Тренування');
    const todayDone = dm(now) > 0, photoToday = dp(now);
    let streak = 0; for (let d = todayDone ? new Date(now) : addD(now, -1); dm(d) > 0; d = addD(d, -1)) streak++;
    const allKeys = Object.keys(days).filter((k) => days[k].m > 0).sort();
    let bestStreak = 0; { let run = 0, prev = null; allKeys.forEach((k) => { const d = fromKey(k); run = prev && key(addD(prev, 1)) === k ? run + 1 : 1; prev = d; bestStreak = Math.max(bestStreak, run); }); }
    const Y = now.getFullYear(), Mo = now.getMonth(), TODAY = now.getDate(), dimN = new Date(Y, Mo + 1, 0).getDate();
    const off = (new Date(Y, Mo, 1).getDay() + 6) % 7;
    const calSelN = Math.min(dimN, s.calSel || TODAY);
    const calCells = Array.from({ length: Math.ceil((off + dimN) / 7) * 7 }, (_, i) => { const n = i - off + 1; const valid = n >= 1 && n <= dimN; const d = new Date(Y, Mo, n);
      const w = valid && dm(d) > 0, p = valid && dp(d), today = n === TODAY, sel = n === calSelN, future = n > TODAY;
      return { n: valid ? n : '', vis: valid ? 'visible' : 'hidden', aria: n + ' ' + MG[Mo], bg: w ? this.T.acSoft2 : 'transparent', color: future ? '#5A5A60' : w ? this.T.ac : '#F5F5F7',
        border: sel ? '#A99DFF' : today ? '#F5F5F7' : 'transparent', dot: p ? '#A99DFF' : 'transparent', pick: () => { if (valid) this.setState({ calSel: n }); } }; });
    const cdD = new Date(Y, Mo, calSelN), cE = days[key(cdD)] || {};
    const photosSorted = photos.map((ph) => ph.d).sort();
    const lastPhotoKey = photosSorted[photosSorted.length - 1] || null;
    const photoDue = !lastPhotoKey || (now - fromKey(lastPhotoKey)) / 864e5 >= 1.5;
    let calText;
    if (calSelN > TODAY) calText = 'Заплановано: «' + P.name + '», ' + exMin + ' хв.';
    else if (calSelN === TODAY && !cE.m) calText = 'Сьогодні тренування ще не зроблено.' + (cE.p ? ' Фото збережено.' : photoDue ? ' Також час для фото прогресу.' : '');
    else calText = (cE.m ? 'Тренування «' + progName(cE.g) + '», ' + cE.m + ' хв.' : 'Без тренування.') + (cE.p ? ' Фото прогресу збережено.' : '');
    const calSel = { title: calSelN + ' ' + MG[Mo] + (calSelN === TODAY ? ' · сьогодні' : ''), text: calText };
    const calTitle = MN[Mo] + ' ' + Y;
    const pc = photoToday;
    const photoChanges = [['Фото прогресу', String(photos.length)], ['Перше фото', photosSorted.length ? dLabel(photosSorted[0]) : '—'],
      ['Зміна балу за скани', scoreGain == null ? '—' : (scoreGain >= 0 ? '+' : '−') + Math.abs(scoreGain).toFixed(1)], ['Днів з тренуваннями', String(allKeys.length)]]
      .map(([name, v]) => ({ name, v, color: this.T.ac }));
    const history = allKeys.slice(-4).reverse().map((k) => ({ title: progName(days[k].g) + ' · ' + days[k].m + ' хв', date: dLabel(k), meta: days[k].p ? 'і фото прогресу' : 'тренування' }));
    const last7 = Array.from({ length: 7 }, (_, i) => addD(now, i - 6));
    const streakWeek = last7.map((d, i) => { const ok = dm(d) > 0; const today = i === 6;
      return { d: WD[d.getDay()], bg: ok ? '#3A2414' : 'transparent', border: ok ? '#FF8A3D' : today ? '#F5F5F7' : this.T.dim, fill: ok ? '#FF8A3D' : this.T.dim, color: today ? '#F5F5F7' : '#8E8E93' }; });
    const minBars = last7.map((d, i) => { const m = dm(d), hh = Math.min(90, Math.max(4, m * 7));
      return { h: hh, y: 100 - hh, x: 14 + i * 42, label: WD[d.getDay()], v: m ? m + '' : '', color: m ? this.T.ac : this.T.c3, ty: 94 - hh }; });
    const monthKeys = Object.keys(days).filter((k) => k.startsWith(Y + '-' + pad(Mo + 1)));
    const monthMin = monthKeys.reduce((a, k) => a + (days[k].m || 0), 0);
    const mWork = monthKeys.filter((k) => days[k].m > 0).length, mPhoto = monthKeys.filter((k) => days[k].p).length;
    const totalPhotos = Object.keys(days).filter((k) => days[k].p).length;
    // rank (за дисципліну)
    const XP = allKeys.length * 50 + totalPhotos * 30 + streak * 10 + (s.scans || []).length * 40;
    const RANKS = [['Новачок', 0, '#8E8E93', 'I'], ['Учень', 300, '#5AA9FF', 'II'], ['Боєць', 800, '#3DDC97', 'III'], ['Атлет', 1300, '#A78BFA', 'IV'], ['Еліта', 2000, this.T.ac, 'V'], ['Ascended', 3000, '#FF5C7A', 'VI']];
    let ri = 0; RANKS.forEach((r, i) => { if (XP >= r[1]) ri = i; });
    const rNext = RANKS[ri + 1];
    const rPct = rNext ? Math.round(((XP - RANKS[ri][1]) / (rNext[1] - RANKS[ri][1])) * 100) : 100;
    const RC = 2 * Math.PI * 40;
    const rank = { name: RANKS[ri][0], upper: RANKS[ri][0].toUpperCase(), color: RANKS[ri][2], roman: RANKS[ri][3], xp: XP, pct: rPct,
      dash: (RC * rPct / 100).toFixed(1) + ' ' + RC.toFixed(1), nextText: rNext ? 'ще ' + (rNext[1] - XP) + ' до «' + rNext[0] + '»' : 'максимальний ранг' };
    const rankLadder = RANKS.map((r, i) => ({ name: r[0], roman: r[3], color: i <= ri ? r[2] : this.T.dim, bg: i === ri ? r[2] + '33' : 'transparent', text: i === ri ? r[2] : '#8E8E93', op: i <= ri + 1 ? 1 : 0.55 }));
    // boss of the month
    const BOSSES = ['Набряк', 'Подвійне підборіддя', 'Тьмяна шкіра', 'Сутулість'];
    const bName = BOSSES[Mo % BOSSES.length];
    const bMax = 1000, wDmg = mWork * 40, pDmg = mPhoto * 15, hDmg = s.water >= 8 ? 20 : 0;
    const bHp = Math.max(0, bMax - wDmg - pDmg - hDmg);
    const boss = { title: 'БОС: ' + MN[Mo].toUpperCase(), name: bHp ? bName : bName + ' переможено', hp: bHp, max: bMax, pct: Math.round(bHp / bMax * 100), op: bHp ? 1 : 0.3,
      sub: bHp ? 'Тренування −40 HP · фото −15 · 8 склянок води −20' : 'Нагорода: +200 XP і значок «Мисливець»',
      left: (dimN - TODAY) + ' дн. до кінця місяця',
      hits: [{ v: wDmg ? '−' + wDmg : '0', label: 'тренування', color: this.T.ac }, { v: pDmg ? '−' + pDmg : '0', label: 'фото', color: '#A99DFF' }, { v: hDmg ? '−' + hDmg : '0', label: 'вода сьогодні', color: '#5AA9FF' }] };
    // heatmap: 12 weeks ending this week
    const hStart = addD(addD(now, -((now.getDay() + 6) % 7)), -77);
    let hActive = 0, hBest = 0, hRun = 0, hMin = 0;
    const cells = [];
    for (let j = 0; j < 84; j++) {
      const d = addD(hStart, j), k = key(d), future = k > tKey, isToday = k === tKey, m = dm(d);
      if (m) { hActive++; hRun++; hMin += m; hBest = Math.max(hBest, hRun); } else if (!future && !isToday) hRun = 0;
      cells.push({ bg: future ? 'transparent' : m >= 12 ? this.T.ac : m ? this.T.acMid : this.T.c2, border: isToday ? '#F5F5F7' : future ? this.T.c2 : 'transparent', tip: dLabel(k) + ': ' + m + ' хв' });
    }
    const hMonths = [...new Set([0, 28, 56, 83].map((j) => ['січ', 'лют', 'бер', 'квіт', 'трав', 'черв', 'лип', 'серп', 'вер', 'жовт', 'лист', 'груд'][addD(hStart, j).getMonth()]))].join(' · ');
    const heat = { cells, active: hActive, months: hMonths, stats: [{ v: hActive, label: 'днів з вправами' }, { v: hBest, label: 'найдовша серія' }, { v: hMin + ' хв', label: 'всього' }] };
    // monthly report (offline template, real data)
    const rep = s.report === 'prev' ? 'prev' : 'cur';
    const pm = new Date(Y, Mo - 1, 1);
    const repSegs = [['prev', MN[pm.getMonth()]], ['cur', MN[Mo]]].map(([id, label]) => ({ label, bg: rep === id ? this.T.c3 : 'transparent', color: rep === id ? '#F5F5F7' : '#8E8E93', go: () => this.setState({ report: id }) }));
    const rY = rep === 'cur' ? Y : pm.getFullYear(), rM = rep === 'cur' ? Mo : pm.getMonth();
    const rPre = rY + '-' + pad(rM + 1), rDays = rep === 'cur' ? TODAY : new Date(rY, rM + 1, 0).getDate();
    const rKeys = Object.keys(days).filter((k) => k.startsWith(rPre));
    const rWork = rKeys.filter((k) => days[k].m > 0).sort(), rPhotos = rKeys.filter((k) => days[k].p).length;
    let rBest = 0; { let run = 0, prev = null; rWork.forEach((k) => { run = prev && key(addD(fromKey(prev), 1)) === k ? run + 1 : 1; prev = k; rBest = Math.max(rBest, run); }); }
    const rScans = (s.scans || []).filter((x) => x.d.startsWith(rPre));
    const rGain = rScans.length > 1 ? rScans[rScans.length - 1].v - rScans[0].v : null;
    const repPct = Math.round(rWork.length / Math.max(1, rDays) * 100);
    const report = { title: MN[rM] + ': ' + repPct + '% днів з вправами',
      stats: [{ v: String(rWork.length), label: 'тренувань з ' + rDays, color: this.T.ac }, { v: String(rBest), label: 'найдовша серія', color: '#FF8A3D' }, { v: String(rPhotos), label: 'фото прогресу', color: '#A99DFF' }, { v: rGain == null ? '—' : (rGain >= 0 ? '+' : '−') + Math.abs(rGain).toFixed(1), label: 'зміна балу', color: '#3DDC97' }],
      lines: !rKeys.length && !rScans.length ? [{ icon: '→', text: 'За цей місяць ще немає даних. Почни з 6 хвилин вправ сьогодні.', bg: this.T.acSoft, color: this.T.ac }] : [
        { icon: '↑', text: repPct >= 80 ? 'Дисципліна на рівні: ' + repPct + '% днів. Так тримати.' : 'Вправи були в ' + repPct + '% днів. Мета на місяць: 80%.', bg: '#123222', color: '#3DDC97' },
        rep === 'cur' ? { icon: '!', text: todayDone ? 'Сьогодні вправи зроблено, серія росте.' : 'Сьогодні ще без вправ. 6 хвилин збережуть серію.', bg: '#3A2414', color: '#FF8A3D' } : { icon: '!', text: rPhotos < 10 ? 'Фото було мало (' + rPhotos + '). Фото кожні 2 дні точніше показує прогрес.' : 'Фото регулярні, так тримати.', bg: '#3A2414', color: '#FF8A3D' },
        { icon: '→', text: rNext ? 'До рангу «' + rNext[0] + '» ще ' + (rNext[1] - XP) + ' XP.' : 'Максимальний ранг уже твій.', bg: this.T.acSoft, color: this.T.ac }] };

    // player
    const wk = s.wk;
    const wkEx = wk ? EX[wk.i] : EX[0];
    const nextEx = wk && wk.i < EX.length - 1 ? EX[wk.i + 1] : null;
    const phase = wk ? wk.phase : 'ready';
    const wkBars = EX.map((_, i) => ({ bg: wk && (i < wk.i || (i === wk.i && (phase === 'rest' || phase === 'done'))) ? this.T.ac : wk && i === wk.i ? '#8B7CF6' : this.T.c3 }));
    const paused = wk && wk.paused;
    const stepI = !wk || phase === 'ready' ? 0 : Math.min(2, Math.floor((wkEx.dur - wk.t) / (wkEx.dur / 3)));
    const wkSteps = wkEx.steps.map((text, i) => ({ n: i + 1, text, bg: i === stepI ? this.T.acSoft : 'transparent', dot: i === stepI ? this.T.ac : '#5A5A60', op: i === stepI ? 1 : 0.6 }));
    // weight chart (real entries [dateKey, kg])
    const wLog = (s.wLog || []).slice(-8);
    const wVals = wLog.map((x) => x[1]);
    const wMin = (wVals.length ? Math.min(...wVals) : W) - 1, wMax = (wVals.length ? Math.max(...wVals) : W) + 1;
    const wx = (i) => 26 + i * (260 / Math.max(1, wLog.length - 1)), wy = (v) => 104 - ((v - wMin) / (wMax - wMin)) * 84;
    const wPts = wLog.map(([, v], i) => wx(i).toFixed(0) + ',' + wy(v).toFixed(0)).join(' ');
    const wDots = wLog.map(([d, v], i) => ({ x: wx(i).toFixed(0), y: wy(v).toFixed(0), ty: (wy(v) - 9).toFixed(0), v: v.toFixed(1), d: /^\d{4}-/.test(d) ? dShort(d) : d }));
    const wDiff = wLog.length > 1 ? wLog[wLog.length - 1][1] - wLog[0][1] : 0;
    const wSpanD = wLog.length > 1 && /^\d{4}-/.test(wLog[0][0]) ? Math.max(1, Math.round((fromKey(wLog[wLog.length - 1][0]) - fromKey(wLog[0][0])) / 864e5)) : 0;
    const wTrend = wLog.length > 1 ? (wDiff > 0 ? '+' : '') + wDiff.toFixed(1) + ' кг за ' + wSpanD + ' дн' : 'запиши вагу кілька разів';
    const wGood = s.mode === 'bulk' ? wDiff > 0 : s.mode === 'cut' ? wDiff < 0 : Math.abs(wDiff) < 1;
    const loggedToday = (s.wLog || []).some((x) => x[0] === tKey);
    // achievements
    const wAll = s.wLog || [];
    const wLost = wAll.length > 1 ? wAll[0][1] - wAll[wAll.length - 1][1] : 0;
    const achData = [
      ['Перший скан', (s.scans || []).length > 0, 'M11 17 L15 21 L23 13', 'зроби скан'],
      ['3 дні поспіль', bestStreak >= 3, 'M17 9 V17 L22 20', 'ще ' + Math.max(0, 3 - streak) + ' дн'],
      ['7 днів поспіль', bestStreak >= 7, 'M12 22 L17 10 L22 22 M14 18 H20', 'ще ' + Math.max(0, 7 - streak) + ' дн'],
      ['+0.5 бала', scoreGain != null && scoreGain >= 0.5, 'M10 21 L15 16 L18 19 L24 12', scoreGain == null ? 'потрібно 2 скани' : 'ще ' + Math.max(0, 0.5 - scoreGain).toFixed(1)],
      ['30 днів поспіль', bestStreak >= 30, 'M17 9 V17 L22 20', 'ще ' + Math.max(0, 30 - streak) + ' дн'],
      ['Мінус 5 кг', wLost >= 5, 'M11 17 H23', wAll.length > 1 ? 'ще ' + Math.max(0, 5 - wLost).toFixed(1) + ' кг' : 'запиши вагу']
    ];
    const achievements = achData.map(([name, ok, icon, left]) => ({ name, icon, color: ok ? this.T.ac : '#3D3566', text: ok ? '#F5F5F7' : '#8E8E93', bg: ok ? this.T.acSoft : this.T.c2, state: ok ? 'отримано' : left }));
    // reminders
    const remData = [['Вода', 'кожні 2 год, 9:00–21:00'], ['Ранковий догляд', 'щодня о 8:00'], ['Вечірній догляд', 'щодня о 22:00'], ['Тренування', 'пн, ср, пт о 18:00'], ['Фото прогресу', 'кожні 2 дні о 10:00'], ['Новий скан', 'раз на 2 тижні']];
    const reminders = remData.map(([name, when], i) => { const on = s.rem[i] !== false; return { name, when, on: on ? 'true' : 'false', track: on ? this.T.ac : this.T.dim, justify: on ? 'flex-end' : 'flex-start', toggle: () => this.setState({ rem: { ...s.rem, [i]: !on } }) }; });
    const glasses =Array.from({ length: 10 }, (_, i) => ({ aria: 'Випито склянок: ' + (i + 1), border: i < s.water ? '#8B7CF6' : this.T.c3, bg: i < s.water ? '#8B7CF6' : 'transparent', set: () => this.setState({ water: s.water === i + 1 ? i : i + 1 }) }));
    const answers = {
      'Що їсти на сніданок?': { bulk: 'Вівсянка на молоці з бананом і арахісовою пастою плюс 3 яйця. Це приблизно 900 ккал і 40 г білка.', cut: 'Омлет з 3 яєць з овочами і скибка цільнозернового хліба. Близько 400 ккал і 30 г білка, довго тримає ситість.', keep: 'Грецький йогурт з ягодами і гранолою плюс 2 яйця. Близько 550 ккал і 35 г білка.' },
      'Чого не їсти?': { bulk: 'Не набирай на фастфуді: багато жиру, мало білка, і обличчя «пливе». Обмеж солодкі напої та алкоголь.', cut: 'Уникай рідких калорій (соки, газування, алкоголь), солоних снеків і пізньої їжі. Сіль і алкоголь дають набряк обличчя.', keep: 'Мінімум фастфуду й алкоголю, менше солі ввечері, щоб зранку обличчя не було набряклим.' },
      'Скільки білка?': { all: 'Тобі треба близько ' + pG + ' г білка на день (' + m0.prot + ' г на кг ваги). Розбий на 4 прийоми по ' + Math.round(pG / 4) + ' г: м’ясо, риба, яйця, сир, йогурт.' },
      'Що перед залом?': { all: 'За 1–2 год до тренування: рис або вівсянка плюс курка чи йогурт. За 30 хв можна банан. Навіть на сушці не тренуйся голодним.' },
      'Як побачити щелепу?': { all: 'Чіткість щелепи найбільше залежить від відсотка жиру. Тримай дефіцит 300–500 ккал, спи 7–9 год, менше солі й алкоголю, і роби вправи на поставу шиї.' },
      'Як прибрати набряк?': { all: 'Набряк дають сіль, алкоголь і недосип. Пий 2–3 л води, зранку вмивайся холодною водою і роби масаж обличчя від центру до вух.' }
    };
    const chips = Object.keys(answers).map((q) => ({ q, ask: () => {
      const a = answers[q][s.mode] || answers[q].all;
      this.setState({ chat: [...s.chat, { from: 'me', text: q }, { from: 'coach', text: a }].slice(-6) });
    } }));
    const greet = { from: 'coach', text: 'Привіт! Я твій тренер. Режим: ' + m0.goal + '. Обери питання нижче.' };
    const chat = [greet, ...s.chat].map((c) => ({ text: c.text, justify: c.from === 'me' ? 'flex-end' : 'flex-start', bg: c.from === 'me' ? this.T.ac : this.T.c2, color: c.from === 'me' ? '#000000' : '#F5F5F7' }));
    const tabs = tabDefs.map(([id, label, icon]) => ({ label, icon, pill: s.tab === id ? this.T.acSoft : 'transparent', color: s.tab === id ? this.T.ac : '#8E8E93', go: () => this.setState({ tab: id }) }));
    return {
      isWelcome: s.screen === 'welcome', isQuiz: s.screen === 'quiz', isScan: s.screen === 'scan', isMain: s.screen === 'main',
      start: () => this.setState({ screen: 'quiz', q: 0 }),
      back: () => s.q > 0 ? this.setState({ q: s.q - 1 }) : this.setState({ screen: 'welcome' }),
      qNum: s.q + 1, qProgress: Math.round(((s.q + 1) / 3) * 100), question,
      isMulti: !!cur.multi,
      nextLabel: nG ? 'Далі · обрано ' + nG : 'Обери хоча б одну ціль',
      nextBg: nG ? this.T.ac : this.T.acDim,
      nextQ: () => { if (nG) this.setState({ q: 1 }); },
      goalsText: String(nG),
      scanning: s.scanning,
      isFront: s.scanStep === 0, isSide: s.scanStep === 1,
      scanSteps: ['1. Анфас', '2. Профіль'].map((label, i) => ({ label, bar: i <= s.scanStep ? this.T.ac : this.T.c3, color: i <= s.scanStep ? '#F5F5F7' : '#8E8E93' })),
      scanTitle: s.scanStep === 0 ? 'Фото анфас' : 'Фото збоку',
      scanHint: s.scanStep === 0 ? 'Дивись прямо в камеру при денному світлі, без окулярів і з прибраним з обличчя волоссям.' : 'Повернись боком (60–90°). Голова рівно, підборіддя не опускай, волосся за вухом.',
      scanBorder: s.scanning ? this.T.ac : this.T.c3,
      scanStatus: s.scanning ? (s.scanStep === 0 ? 'Шукаю 478 точок і рахую пропорції…' : 'Рахую кути щелепи, підборіддя і носа…') : (s.scanStep === 1 ? 'Анфас готово. Залишився профіль.' : ''),
      scanBtnLabel: s.scanning ? 'Сканую…' : (s.scanStep === 0 ? 'Сканувати анфас' : 'Сканувати профіль'),
      scanBtnBg: s.scanning ? this.T.acMid : this.T.ac,
      doScan: () => {
        if (s.scanning) return;
        this.setState({ scanning: true });
        this.timer = setTimeout(() => this.setState(s.scanStep === 0 ? { scanning: false, scanStep: 1 } : { scanning: false, screen: 'main', tab: 'results' }), 2400);
      },
      profile, scoreText: '7.2', potText: '8.6', shapeLabel: 'Овальна', shapeFact1: 'Довжина ÷ ширина = 1.48.', shapeFact1b: 'Для овальної норма 1.4–1.6.', shapeFact2: 'Лоб ≈ вилиці, а щелепа на 12% вужча.', shapeFact3: 'Підборіддя заокруглене, без гострого кута.', camOn: false, pickFile: () => {},
      scoreDash: (C * 0.72).toFixed(1) + ' ' + C.toFixed(1),
      potDash: (C * 0.86).toFixed(1) + ' ' + C.toFixed(1),
      metrics, measures, shapeChips, shapeBtns, hairs, hairSel: hairData[s.hair] || hairData[0],
      shapeRule: sh.label + ': ' + sh.rule, shapeAvoid: sh.avoid,
      tabResults: s.tab === 'results', tabHair: s.tab === 'hair', tabPlan: s.tab === 'plan', tabDaily: s.tab === 'daily', tabCoach: s.tab === 'coach',
      resNow: s.res === 'now', resProgress: s.res === 'progress', resSegs, chartPts, chartDots, deltas,
      daily, dayDone: dD, dayTotal: dailyData.length, dayPct, dayDash: (Cd * dD / dailyData.length).toFixed(1) + ' ' + Cd.toFixed(1),
      modes, mode, chips, chat, kcal, kcalNote, kcalNoteColor, weight: W, eatenBars, foods, glasses,
      kcalLeft: Math.max(0, kcal - eaten[0]), waterL: (s.water * 0.25).toFixed(2).replace(/0$/, ''),
      kMinus: () => this.setState({ kcal: Math.max(1200, kcal - 100) }), kPlus: () => this.setState({ kcal: Math.min(5000, kcal + 100) }),
      wMinus: () => this.setState({ weight: Math.max(40, W - 1) }), wPlus: () => this.setState({ weight: Math.min(160, W + 1) }),
      resetFood: () => this.setState({ eaten: [0, 0, 0, 0] }),
      dSegs, dEx: s.dseg === 'ex', dCal: s.dseg === 'cal', dHabits: s.dseg === 'habits',
      selDay: s.selDay, daysDone: N, dayChips, exList, infoOn: !!IE, info, closeInfo: () => this.setState({ exInfo: null }), wkSteps, wkCue: phase === 'rest' && nextEx ? 'далі: ' + nextEx.cue : wkEx.cue,
      startLabel: s.selDay <= N ? 'Повторити день ' + s.selDay : 'Почати',
      startWorkout: startWk, dayRows, streakWeek, minBars, rank, rankLadder, boss, heat, repSegs, report, th: this.T, menuOn: !!s.menu, openMenu: () => this.setState({ menu: true }), closeMenu: () => this.setState({ menu: false }),
      themeCards: this.themes().map((t) => ({ name: t.name, mood: t.mood, ac: t.ac, bg: t.bg === '#000000' ? '#0B0B0C' : t.bg, card: t.ac + '22', border: t.id === this.T.id ? t.ac : '#2A2A2E', check: t.id === this.T.id ? ' · обрано' : '', pick: () => this.setState({ theme: t.id }) })),
      rescan: () => this.setState({ menu: false, screen: 'scan', scanStep: 0, scanning: false }),
      restartAll: () => this.setState({ menu: false, screen: 'welcome', q: 0, goals: [], answers: {}, scanStep: 0, scanning: false }), monthMin, calTitle, bestStreak, streakText: streak + ' ' + (streak % 10 === 1 && streak % 100 !== 11 ? 'день' : [2, 3, 4].includes(streak % 10) && ![12, 13, 14].includes(streak % 100) ? 'дні' : 'днів'), chartAxHi: chartAx[0], chartAxMid: chartAx[1], chartAxLo: chartAx[2], scoreTrend, conclusion, diary, firstImg, lastImg, firstLabel, lastLabel, hasFirstImg: !!firstImg, hasLastImg: !!lastImg, progAccent: P.accent,
      toggleAllDays: () => this.setState({ allDays: !s.allDays }), allDaysLabel: s.allDays ? 'Згорнути' : 'Усі ' + P.days + ' днів',
      calCells, calSel, streak, photoChanges, history,
      photoDue: pc ? 'зроблено сьогодні' : 'час для фото', photoDueColor: pc ? this.T.ac : '#FF9A8B',
      snapLabel: pc ? 'Фото зроблено, порівняння оновлено' : 'Зробити фото прогресу', snapBg: pc ? this.T.acDim : this.T.ac,
      snapPhoto: () => this.addPhoto(null), lastPhoto: lastPhotoKey ? dLabel(lastPhotoKey) : '—', firstPhoto: photosSorted.length ? dLabel(photosSorted[0]) : '—',
      wkOn: !!wk, wkDone: phase === 'done', wkActive: phase !== 'done', wkReady: phase === 'ready', wkRest: phase === 'rest', wkPlay: phase !== 'rest',
      wkBars, wkEx: phase === 'rest' && nextEx ? nextEx : wkEx, wkT: wk ? wk.t : 10,
      wkStep: (wk ? Math.min(wk.i + 1, EX.length) : 1) + ' з ' + EX.length,
      wkTop: phase === 'ready' ? 'ПРИГОТУЙСЯ' : phase === 'rest' ? (nextEx ? 'ДАЛІ ' + (wk.i + 2) + '/' + EX.length + ': ' + nextEx.name.toUpperCase() : '') : '',
      wkTitle: phase === 'rest' ? 'Відпочинок' : wkEx.name.toUpperCase(),
      wkHow: phase === 'rest' ? 'Розслаб обличчя і шию, дихай рівно.' : wkEx.how,
      wkClock: this.fmt(wk ? (phase === 'ready' ? wkEx.dur : wk.t) : 0),
      wkCardBg: phase === 'rest' ? this.T.card : this.T.c2,
      wkPauseIcon: paused ? 'M6 4 L18 11 L6 18 Z' : 'M5 4 H9 V18 H5 Z M13 4 H17 V18 H13 Z', wkPauseAria: paused ? 'Продовжити' : 'Пауза',
      wkPause: () => this.setState({ wk: { ...wk, paused: !paused } }),
      wkNext: () => this.skip(1), wkPrev: () => this.skip(-1),
      addRest: () => this.setState({ wk: { ...wk, t: wk.t + 20 } }),
      closeWorkout: () => { clearInterval(this.iv); this.setState({ wk: null }); },
      finishWorkout: () => { clearInterval(this.iv); const first = s.selDay === N + 1; const e = days[tKey] || {}; this.setState({ wk: null, progN: { ...s.progN, [s.prog]: first ? N + 1 : N }, days: { ...days, [tKey]: { ...e, m: (e.m || 0) + exMin, g: s.prog } }, selDay: first ? Math.min(P.days, s.selDay + 1) : s.selDay }); },
      progCards, progName: P.name.toUpperCase(), progDays: P.days, exCount: EX.length, exMin, exBarsCols: 'repeat(' + EX.length + ', minmax(0, 1fr))',
      wPts, wDots, wTrend, wTrendColor: wGood ? this.T.ac : '#FF9A8B',
      logWeight: () => this.setState({ wLog: loggedToday ? (s.wLog || []).filter((x) => x[0] !== tKey) : [...(s.wLog || []), [tKey, W]] }), logLabel: loggedToday ? 'Записано сьогодні (скасувати)' : 'Записати вагу сьогодні: ' + W + ' кг',
      achievements, achDone: achData.filter((a) => a[1]).length, achTotal: achData.length, reminders,
      takePhoto: () => this.addPhoto(null),
      noTarget: !s.target, hasTarget: s.target,
      upload: () => this.setState({ target: true }),
      weeks, planPct: Math.round((doneN / total) * 100), tabs
    };
  }
}

const App = mountExtras(Component);
render(html`<${App} />`, document.getElementById('app'));
