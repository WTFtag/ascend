// Ascend face analysis: turns MediaPipe Face Landmarker points (478) into proportions,
// a face-shape guess and 1–10 scores. Everything runs on the phone.
// Scores are a heuristic built from proportion norms, not an absolute truth.

const D = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const r1 = (v) => Math.round(v * 10) / 10;
const r2 = (v) => Math.round(v * 100) / 100;
const deg = (rad) => (rad * 180) / Math.PI;
const angleAt = (a, o, b) => {
  const v1 = { x: a.x - o.x, y: a.y - o.y }, v2 = { x: b.x - o.x, y: b.y - o.y };
  const c = (v1.x * v2.x + v1.y * v2.y) / (Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y));
  return deg(Math.acos(clamp(c, -1, 1)));
};

// band score: inside [lo, hi] → top score, falls off by `tol` per 2.2 points
const band = (v, lo, hi, tol) => {
  const d = v < lo ? lo - v : v > hi ? v - hi : 0;
  return clamp(9.6 - (2.2 * d) / tol, 4, 9.6);
};
const grade = (v, lo, hi, tol) => {
  const d = v < lo ? lo - v : v > hi ? v - hi : 0;
  return d === 0 ? 'good' : d <= tol ? 'mid' : 'low';
};

function toPx(lm, w, h) {
  return lm.map((p) => ({ x: p.x * w, y: p.y * h, z: p.z * w }));
}

function deroll(P) {
  const roll = Math.atan2(P[263].y - P[33].y, P[263].x - P[33].x);
  const c = Math.cos(-roll), s = Math.sin(-roll), o = P[168];
  return P.map((p) => ({ x: o.x + (p.x - o.x) * c - (p.y - o.y) * s, y: o.y + (p.x - o.x) * s + (p.y - o.y) * c, z: p.z }));
}

function skinTexture(canvas, P) {
  // mean absolute Laplacian on two cheek patches, normalised by brightness
  try {
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const size = Math.max(12, Math.round(D(P[234], P[454]) * 0.09));
    let acc = 0, n = 0, bright = 0;
    for (const idx of [205, 425]) {
      const cx = Math.round(P[idx].x), cy = Math.round(P[idx].y);
      const img = ctx.getImageData(cx - size, cy - size, size * 2, size * 2);
      const W = size * 2, g = new Float32Array(W * W);
      for (let i = 0; i < W * W; i++) g[i] = 0.299 * img.data[i * 4] + 0.587 * img.data[i * 4 + 1] + 0.114 * img.data[i * 4 + 2];
      for (let y = 1; y < W - 1; y++) for (let x = 1; x < W - 1; x++) {
        const i = y * W + x;
        acc += Math.abs(4 * g[i] - g[i - 1] - g[i + 1] - g[i - W] - g[i + W]); bright += g[i]; n++;
      }
    }
    return n ? (acc / n) / Math.max(30, bright / n) : null;
  } catch (e) { return null; }
}

// sagittal (side) points: from a side photo if detected, else from the 3D depth of the front scan
function sagittal(front, side) {
  if (side) {
    const S = toPx(side.lm, side.w, side.h);
    const facingLeft = S[1].x < S[234].x && S[1].x < S[454].x;
    const sg = (i) => ({ x: facingLeft ? -S[i].x : S[i].x, y: S[i].y });
    const iris = side.lm.length > 472 ? Math.max(D(S[469], S[471]), D(S[474], S[476])) : 0;
    const nearSide = S[234].z < S[454].z ? { jaw: 172, ear: 132 } : { jaw: 397, ear: 361 };
    return { sg, iris, nearSide, source: 'side' };
  }
  const P = toPx(front.lm, front.w, front.h);
  const sg = (i) => ({ x: -P[i].z, y: P[i].y });
  const iris = front.lm.length > 472 ? (D(P[469], P[471]) + D(P[474], P[476])) / 2 : 0;
  return { sg, iris, nearSide: { jaw: 172, ear: 132 }, source: 'front3d' };
}

export function analyze(front, side, labels = {}) {
  const P = deroll(toPx(front.lm, front.w, front.h));
  const faceW = D(P[234], P[454]);
  const faceH = D(P[10], P[152]);
  const jawW = D(P[172], P[397]);
  const foreW = D(P[54], P[284]);
  const ratio = faceH / faceW, jawR = jawW / faceW, foreR = foreW / faceW;

  // face shape
  let shape = 'oval';
  if (ratio > 1.3) shape = 'oblong';
  else if (ratio < 1.03 && jawR > 0.76) shape = 'round';
  else if (ratio < 1.12 && jawR > 0.82) shape = 'square';
  else if (foreR > 0.88 && jawR < 0.72) shape = 'heart';
  else if (foreR < 0.78 && jawR < 0.74) shape = 'diamond';

  // thirds (top is the upper forehead in the photo, not the hairline)
  const mid = P[2].y - P[9].y, low = P[152].y - P[2].y;
    const midLow = mid / low;

  // canthal tilt (outer corner higher = positive)
  const tiltR = deg(Math.atan2(P[133].y - P[33].y, P[133].x - P[33].x));
  const tiltL = deg(Math.atan2(P[362].y - P[263].y, P[263].x - P[362].x));
  const tilt = (tiltR + tiltL) / 2;

  // symmetry around the midline
  const mx = [168, 1, 152, 9, 0, 17].reduce((a, i) => a + P[i].x, 0) / 6;
  const pairs = [[33, 263], [133, 362], [61, 291], [234, 454], [172, 397], [129, 358], [105, 334], [159, 386]];
  const asym = pairs.reduce((a, [l, r]) => a + Math.abs((mx - P[l].x) - (P[r].x - mx)) + Math.abs(P[l].y - P[r].y), 0) / pairs.length / faceW;
  const sym = clamp(100 - asym * 250, 70, 99);

  const fwhr = faceW / Math.max(1, P[0].y - P[9].y);
  const eyeW = (D(P[33], P[133]) + D(P[362], P[263])) / 2;
  const icd = D(P[133], P[362]);
  const eyeR = icd / eyeW;
  const lipR = (P[17].y - P[14].y) / Math.max(1, P[13].y - P[0].y);
  const noseR = D(P[129], P[358]) / icd;
  const tex = front.canvas ? skinTexture(front.canvas, toPx(front.lm, front.w, front.h)) : null;

  // profile
  const sa = sagittal(front, side);
  const g = sa.sg;
  const mmPerPx = sa.iris > 2 ? 11.7 / sa.iris : 140 / faceW;
  const hasSide = sa.source === 'side';
  const nasofrontal = angleAt(g(9), g(168), g(1));
  const nasolabial = angleAt(g(1), g(2), g(0));
  // E-line: lips relative to nose tip → chin; negative = behind the line
  const n1 = g(1), c1 = g(175), l1 = g(17);
  const xLine = n1.x + (c1.x - n1.x) * ((l1.y - n1.y) / ((c1.y - n1.y) || 1));
  const eLine = (l1.x - xLine) * mmPerPx; // positive = lip in front of the line
  const chinProj = (g(175).x - g(17).x) * mmPerPx;
  const gonial = angleAt(g(sa.nearSide.ear), g(sa.nearSide.jaw), g(152));

  // category scores
  const cat = {
    prop: (band(midLow, 0.9, 1.1, 0.12) + band(ratio, 1.05, 1.25, 0.1) + band(fwhr, 1.75, 2.05, 0.15)) / 3,
    sym: band(sym, 88, 100, 5),
    eyes: (band(tilt, 2, 8, 4) + band(eyeR, 1.15, 1.5, 0.15)) / 2,
    jaw: hasSide ? (band(jawR, 0.7, 0.85, 0.06) + band(gonial, 115, 132, 8) + band(chinProj, -4, 2, 4)) / 3 : band(jawR, 0.7, 0.85, 0.06),
    lips: (band(lipR, 1.3, 2.0, 0.4) + band(noseR, 0.9, 1.15, 0.2) + band(nasolabial, 90, 110, 10)) / 3,
    skin: tex == null ? 7 : clamp(9.4 - tex * 18, 5, 9.4)
  };
  const W = { prop: 0.22, sym: 0.2, eyes: 0.18, jaw: 0.2, lips: 0.12, skin: 0.08 };
  const overall = Object.keys(W).reduce((a, k) => a + cat[k] * W[k], 0);
  const score = r1(clamp(overall, 4.5, 9.5));
  const gain = { jaw: 0.4, skin: 0.6, prop: 0.05, sym: 0.05, eyes: 0.1, lips: 0.1 };
  const potential = r1(clamp(score + 0.3 + Object.keys(W).reduce((a, k) => a + (9.6 - cat[k]) * gain[k] * W[k], 0), score + 0.3, 9.7));

  const metrics = [
    ['Пропорції обличчя', cat.prop, 'prop'], ['Симетрія', cat.sym, 'sym'], ['Очі і брови', cat.eyes, 'eyes'],
    ['Щелепа і підборіддя', cat.jaw, 'jaw'], ['Губи і ніс', cat.lips, 'lips'], ['Шкіра (приблизно)', cat.skin, 'skin']
  ].map(([name, v, k]) => [name, r1(v), r1(Math.min(9.7, v + (9.6 - v) * (gain[k] + 0.15)))]);

  const M = (name, value, g8, note) => ({ name, value, grade: g8, note });
  const sgn = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
  const measures = [
    M('Середня ÷ нижня третина', Math.round(mid / (mid + low) * 100) + ' / ' + Math.round(low / (mid + low) * 100) + '%', grade(midLow, 0.9, 1.1, 0.12), 'Від брів до носа і від носа до підборіддя. Гармонійно близько 50/50.'),
    M('Кантальний нахил', sgn(Math.round(tilt)) + '°', grade(tilt, 2, 8, 4), 'Кут від внутрішнього до зовнішнього кутика ока. Позитивний виглядає бадьоріше.'),
    M('Ширина щелепи ÷ вилиць', r2(jawR).toFixed(2), grade(jawR, 0.7, 0.85, 0.06), 'Ширина в кутах щелепи до ширини вилиць. 0.70–0.85 дає чіткий нижній контур.'),
    M('Ширина ÷ висота середини (FWHR)', r2(fwhr).toFixed(2), grade(fwhr, 1.75, 2.05, 0.15), 'Ширина вилиць до висоти від брів до губи. Середнє 1.8–2.0.'),
    M('Симетрія ліва/права', Math.round(sym) + '%', grade(sym, 88, 100, 5), 'Різниця між дзеркальними точками. Вище 88% — дуже добре, ідеально симетричних облич не буває.'),
    M('Відстань між очима ÷ ширина ока', r2(eyeR).toFixed(2), grade(eyeR, 1.15, 1.5, 0.15), 'Відстань між внутрішніми кутиками до ширини ока. Норма 1.15–1.5 за точками скану.'),
    M('Довжина ÷ ширина обличчя', r2(ratio).toFixed(2), grade(ratio, 1.05, 1.25, 0.1), 'Визначає форму обличчя разом з шириною щелепи і лоба.'),
    M('Губи: нижня ÷ верхня', r2(lipR).toFixed(2), grade(lipR, 1.3, 2.0, 0.4), 'Гармонійно 1.3–2.0.')
  ];
  const approx = hasSide ? '' : ' Оцінено з 3D-скану анфас, тому приблизно.';
  const noSide = { value: '—', grade: 'mid', note: 'Профіль не розпізнано. Перескануй збоку при денному світлі, щоб було видно ніс і підборіддя.' };
  const profile = [
    hasSide ? M('Гоніальний кут щелепи', Math.round(gonial) + '°', grade(gonial, 115, 132, 8), 'Кут між гілкою і тілом щелепи. 115–130° виглядає чітко.') : { name: 'Гоніальний кут щелепи', ...noSide },
    hasSide ? M('Виступання підборіддя', sgn(Math.round(chinProj)) + ' мм', grade(chinProj, -4, 2, 4), 'Відносно нижньої губи. Від −4 до +2 мм — норма.') : { name: 'Виступання підборіддя', ...noSide },
    M('Носо-лобовий кут', Math.round(nasofrontal) + '°', grade(nasofrontal, 115, 140, 10), 'Перехід від лоба до носа. Норма 115–135°.' + approx),
    M('Носо-губний кут', Math.round(nasolabial) + '°', grade(nasolabial, 90, 110, 10), 'Між носом і верхньою губою. Норма 90–105°.' + approx),
    M('E-лінія губ', sgn(Math.round(eLine)) + ' мм', grade(eLine, -5, -1, 3), 'Губи відносно лінії від кінчика носа до підборіддя. Норма −2…−4 мм.' + approx)
  ];

  return { score, potential, shape, metrics, measures, profile, profileSource: sa.source, raw: { ratio, jawR, foreR, tilt, sym, fwhr, eyeR, lipR, noseR, tex } };
}

// Is the face looking straight at the camera? Returns null if fine, or a hint to fix.
export function frontalCheck(lm) {
  const yaw = (lm[1].x - lm[234].x) / Math.max(1e-6, lm[454].x - lm[1].x);
  const roll = Math.abs(deg(Math.atan2(lm[263].y - lm[33].y, lm[263].x - lm[33].x)));
  const pitch = (lm[1].y - lm[168].y) / Math.max(1e-6, lm[152].y - lm[1].y);
  if (yaw < 0.8 || yaw > 1.25) return 'Голова повернута вбік. Подивись прямо в камеру і спробуй ще раз.';
  if (roll > 8) return 'Голова нахилена. Тримай її рівно і спробуй ще раз.';
  if (pitch < 0.45 || pitch > 1.1) return 'Підборіддя задране або опущене. Тримай голову рівно.';
  return null;
}
