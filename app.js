"use strict";
const TEXT = {
  ar: {
    title: "تجربة شقي يونك", reset: "إعادة", pause: "إيقاف الموجات", play: "تشغيل الموجات", other: "English",
    benchCap: "منظر علوي للتجربة، رسم توضيحي وليس بمقياس حقيقي.",
    patternCap: "الهدب على الشاشة، وتحتها منحني الشدة. الموضع بالمليمتر.",
    spacing: "البعد بين هدبين مضيئين متتاليين", wavelength: "الطول الموجي λ", gap: "البعد بين الشقين d",
    distance: "بعد الشاشة عن الشقين L", width: "عرض الشق الواحد a", ask: "أسئلة للصف",
    laser: "ليزر", slits: "الشقان", screen: "الشاشة",
    q: ["ماذا يحدث للهدب إذا قل البعد بين الشقين؟", "أي لون يعطي هدباً أكثر تباعداً: الأحمر أم البنفسجي؟", "إذا تضاعف بعد الشاشة، كم يصبح Δy؟"],
  },
  en: {
    title: "Young's Double Slit", reset: "Reset", pause: "Pause waves", play: "Play waves", other: "العربية",
    benchCap: "The setup seen from above. Illustration only, not to scale.",
    patternCap: "Fringes on the screen, with the intensity curve below. Position in millimetres.",
    spacing: "Distance between neighbouring bright fringes", wavelength: "Wavelength λ", gap: "Slit separation d",
    distance: "Distance to screen L", width: "Width of each slit a", ask: "Questions for the class",
    laser: "Laser", slits: "Slits", screen: "Screen",
    q: ["What happens to the fringes when the slits move closer together?", "Which colour gives wider fringes: red or violet?", "If the screen distance doubles, what happens to Δy?"],
  },
};
const START = { wl: 630, gap: 0.25, dist: 2, width: 0.04 };
const HALF = 30; // the screen shows -30 mm to +30 mm
const $ = (id) => document.getElementById(id);
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let lang = "ar", running = !still, phase = 0, last = 0;
const s = { ...START };

const at = (mm) => Physics.intensity(mm / 1e3, s.wl * 1e-9, s.dist, s.gap / 1e3, s.width / 1e3);
const rgb = (k = 1) => `rgb(${Physics.wavelengthToRGB(s.wl).map((c) => Math.round(c * k)).join(",")})`;

function prepare(canvas) {
  const r = Math.min(window.devicePixelRatio || 1, 2), w = canvas.clientWidth, h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r)) {
    canvas.width = Math.round(w * r); canvas.height = Math.round(h * r);
  }
  const c = canvas.getContext("2d");
  c.setTransform(r, 0, 0, r, 0, 0);
  c.clearRect(0, 0, w, h);
  c.font = '15px "Segoe UI","Noto Sans Arabic",Tahoma,sans-serif';
  c.textAlign = "center";
  c.direction = "ltr"; // keeps minus signs on the left in Arabic
  return [c, w, h];
}

function drawBench() {
  const [c, w, h] = prepare($("bench")), t = TEXT[lang];
  const top = 34, mid = (h + top) / 2, slitX = w * 0.27;
  const screenX = slitX + w * (0.34 + 0.16 * (s.dist - 1));
  const half = 12 + s.gap * 70, wave = 9 + (s.wl - 400) / 30, off = phase * wave;

  c.fillStyle = "#8d8e92"; c.fillRect(w * 0.03, mid - 18, w * 0.09, 36);
  c.fillStyle = rgb(0.45); c.fillRect(w * 0.12, mid - half - 5, slitX - w * 0.12, 2 * half + 10);
  c.strokeStyle = rgb(); c.lineWidth = 2;
  for (let x = w * 0.12 + off; x < slitX; x += wave) {
    c.beginPath(); c.moveTo(x, mid - half - 5); c.lineTo(x, mid + half + 5); c.stroke();
  }
  c.save();
  c.beginPath(); c.rect(slitX, top, screenX - slitX, h - top); c.clip();
  c.lineWidth = 1.5; c.globalAlpha = 0.6;
  const reach = Math.hypot(screenX - slitX, h);
  for (const y of [mid - half, mid + half])
    for (let r = off; r < reach; r += wave) { c.beginPath(); c.arc(slitX, y, r, -Math.PI / 2, Math.PI / 2); c.stroke(); }
  c.restore();

  c.fillStyle = "#d6d5cf";
  c.fillRect(slitX - 4, top, 8, mid - half - 5 - top);
  c.fillRect(slitX - 4, mid - half + 5, 8, 2 * half - 10);
  c.fillRect(slitX - 4, mid + half + 5, 8, h - mid - half - 5);
  for (let y = top; y < h; y++) {
    c.fillStyle = rgb(Math.sqrt(at(((y - mid) / (h - mid)) * HALF)));
    c.fillRect(screenX, y, 12, 1.5);
  }
  c.strokeStyle = "#d6d5cf"; c.lineWidth = 1; c.strokeRect(screenX, top, 12, h - top - 1);
  c.fillStyle = "#f1f0ec";
  c.fillText(t.laser, w * 0.075, 22); c.fillText(t.slits, slitX, 22); c.fillText(t.screen, screenX + 6, 22);
}

function drawPattern() {
  const [c, w, h] = prepare($("pattern")), band = h * 0.42, base = h - 28, tall = base - band - 14;
  // Average several samples per pixel so that narrow fringes stay even.
  const v = Array.from({ length: Math.ceil(w) }, (_, x) => {
    let sum = 0;
    for (let i = 0; i < 4; i++) sum += at((((x + (i + 0.5) / 4) / w) * 2 - 1) * HALF);
    return sum / 4;
  });
  v.forEach((k, x) => { c.fillStyle = rgb(Math.sqrt(k)); c.fillRect(x, 0, 1.5, band); });
  c.strokeStyle = rgb(); c.lineWidth = 2; c.beginPath();
  v.forEach((k, x) => c.lineTo(x, base - k * tall)); c.stroke();
  c.strokeStyle = "#77787c"; c.lineWidth = 1; c.beginPath(); c.moveTo(0, base); c.lineTo(w, base); c.stroke();
  c.fillStyle = "#d6d5cf";
  for (let mm = -20; mm <= 20; mm += 10) {
    const x = ((mm / HALF + 1) / 2) * w;
    c.fillRect(x, base, 1, 5); c.fillText(String(mm), x, h - 6);
  }
}

function update() {
  const dy = Physics.fringeSpacing(s.wl * 1e-9, s.dist, s.gap / 1e3) * 1e3;
  $("dy").textContent = dy.toFixed(2) + " mm";
  $("oL").textContent = s.wl + " nm";
  $("oD").textContent = s.gap.toFixed(2) + " mm";
  $("oS").textContent = s.dist.toFixed(1) + " m";
  $("oA").textContent = s.width.toFixed(3) + " mm";
  for (const id in START) $(id).value = s[id];
  drawBench(); drawPattern();
}

function setLanguage(next) {
  lang = next;
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t.title;
  document.querySelectorAll("[data-t]").forEach((e) => { e.textContent = t[e.dataset.t]; });
  $("bench").setAttribute("aria-label", t.benchCap);
  $("pattern").setAttribute("aria-label", t.patternCap);
  $("questions").replaceChildren(...t.q.map((q) => Object.assign(document.createElement("li"), { textContent: q })));
  $("lang").textContent = t.other;
  $("pause").textContent = running ? t.pause : t.play;
  update();
}

function frame(now) {
  if (!running) return;
  if (now - last > 32) { // about 30 frames a second is enough for weak boards
    phase = (phase + Math.min(now - last, 100) / 900) % 1;
    last = now; drawBench();
  }
  requestAnimationFrame(frame);
}

for (const id in START) $(id).addEventListener("input", (e) => { s[id] = Number(e.target.value); update(); });
$("reset").onclick = () => { Object.assign(s, START); update(); };
$("lang").onclick = () => setLanguage(lang === "ar" ? "en" : "ar");
$("pause").onclick = () => {
  running = !running;
  $("pause").textContent = running ? TEXT[lang].pause : TEXT[lang].play;
  if (running) { last = performance.now(); requestAnimationFrame(frame); }
};
window.addEventListener("resize", update);
setLanguage("ar");
requestAnimationFrame(frame);
