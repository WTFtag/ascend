// Camera + MediaPipe Face Landmarker, fully on-device (wasm and model are served from this site).
import { FaceLandmarker, FilesetResolver } from './mp/vision_bundle.mjs';

let lmPromise = null;
export function getLandmarker() {
  if (!lmPromise) {
    lmPromise = (async () => {
      const files = await FilesetResolver.forVisionTasks(new URL('./mp', import.meta.url).href);
      const opts = (delegate) => ({
        baseOptions: { modelAssetPath: new URL('./models/face_landmarker.task', import.meta.url).href, delegate },
        runningMode: 'IMAGE', numFaces: 1
      });
      try { return await FaceLandmarker.createFromOptions(files, opts('GPU')); }
      catch (e) { return await FaceLandmarker.createFromOptions(files, opts('CPU')); }
    })();
    lmPromise.catch(() => { lmPromise = null; });
  }
  return lmPromise;
}

export class Scanner {
  constructor() { this.active = false; this.stream = null; this.video = null; this.onLive = null; this.busy = false; }

  async start(video) {
    if (this.active) return true;
    this.active = true; this.video = video; this.error = null;
    getLandmarker().catch((e) => { this.error = e; });
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 1280 } }, audio: false });
      if (!this.active) { this.stop(); return false; }
      video.srcObject = this.stream;
      await video.play().catch(() => {});
      this.loop();
      return true;
    } catch (e) {
      this.error = e;
      return false;
    }
  }

  stop() {
    this.active = false;
    clearTimeout(this.t);
    if (this.stream) this.stream.getTracks().forEach((t) => t.stop());
    this.stream = null;
    if (this.video) this.video.srcObject = null;
    this.video = null;
  }

  async loop() {
    if (!this.active) return;
    const v = this.video;
    if (v && v.videoWidth && !this.busy && !this.frozen) {
      try {
        const lm = await getLandmarker();
        const r = lm.detect(v);
        const pts = r.faceLandmarks && r.faceLandmarks[0];
        this.drawPoints(pts, v.videoWidth, v.videoHeight, 0.55);
        if (this.onLive) this.onLive(!!pts);
      } catch (e) { /* model still loading */ }
    }
    this.t = setTimeout(() => this.loop(), 450);
  }

  grab() {
    const v = this.video;
    if (!v || !v.videoWidth) throw new Error('Камера ще не готова');
    const c = document.createElement('canvas');
    c.width = v.videoWidth; c.height = v.videoHeight;
    c.getContext('2d').drawImage(v, 0, 0);
    return c;
  }

  async fromFile(file) {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
      const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      return c;
    } finally { URL.revokeObjectURL(url); }
  }

  async detect(canvas) {
    this.busy = true;
    try {
      const lm = await getLandmarker();
      const r = lm.detect(canvas);
      return (r.faceLandmarks && r.faceLandmarks[0]) || null;
    } finally { this.busy = false; }
  }

  // draw landmark dots over the (mirrored, object-fit: cover) video
  drawPoints(pts, vw, vh, alpha = 1) {
    const cv = document.getElementById('ascend-overlay');
    if (!cv) return;
    const dpr = window.devicePixelRatio || 1;
    const cw = cv.clientWidth, ch = cv.clientHeight;
    if (cv.width !== Math.round(cw * dpr)) { cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr); }
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    if (!pts) return;
    const s = Math.max(cw / vw, ch / vh), ox = (cw - vw * s) / 2, oy = (ch - vh * s) / 2;
    const ac = getComputedStyle(document.documentElement).getPropertyValue('--ac-live').trim() || '#F5C451';
    ctx.fillStyle = ac; ctx.globalAlpha = alpha;
    for (let i = 0; i < pts.length; i += alpha < 1 ? 3 : 1) {
      ctx.beginPath(); ctx.arc(ox + pts[i].x * vw * s, oy + pts[i].y * vh * s, alpha < 1 ? 1 : 1.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  thumb(canvas, w = 240) {
    const k = w / canvas.width, c = document.createElement('canvas');
    c.width = w; c.height = Math.round(canvas.height * k);
    c.getContext('2d').drawImage(canvas, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.7);
  }
}
