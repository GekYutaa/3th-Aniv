/* SCRIPT.JS — semua gerakan, permainan, suara, dan kejutan.
   Tulisan dan foto diganti di isi.js, gambar di gambar.js, warna dan ukuran di style.css. */
'use strict';

/* =============== ALAT BANTU =============== */
const $ = id => document.getElementById(id);
const semua = (q, r = document) => [...r.querySelectorAll(q)];
const acak = (a, b) => a + Math.random() * (b - a);
const pilih = a => a[Math.floor(Math.random() * a.length)];
const jepit = (v, a, b) => Math.max(a, Math.min(b, v));
const tunggu = ms => new Promise(r => setTimeout(r, ms));
const tengah = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HURUF_JUDUL = '"Cherry Bomb One",ui-rounded,"Arial Rounded MT Bold","Comic Sans MS",sans-serif', HURUF_TULIS = 'Caveat,"Segoe Print","Bradley Hand",cursive'; // font cadangan kalau internet mati
const mandiri = self === top; // true kalau dibuka langsung di browser, bukan di dalam halaman lain
let L = innerWidth, T = innerHeight;
// kanvas di HP lama belum punya roundRect
if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) { this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); };

const KUNCI = 'tiga-putaran';
const data = { buka: false, cap: [], rahasia: [], lap: [], tahun: 0, tamat: false };
try { Object.assign(data, JSON.parse(localStorage.getItem(KUNCI)) || {}); } catch { }
const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(data)); } catch { } };

const FOTO = Object.fromEntries(ISI.foto.map(f => [f.file, f]));
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const [jY, jM, jD] = ISI.jadian.split('-').map(Number);
const T0 = Date.UTC(jY, jM - 1, jD);
const HARI = 864e5;
const tglIndo = s => { const [y, m, d] = s.split('-').map(Number); return `${d} ${BULAN[m - 1]} ${y}`; };
const hariKe = s => { const [y, m, d] = s.split('-').map(Number); return Math.round((Date.UTC(y, m - 1, d) - T0) / HARI) + 1; };
const angka = n => Math.round(n).toLocaleString('id-ID');
const wita = () => new Date(Date.now() + 288e5); // jam Bali, dibaca lewat getUTC...

/* =============== SUARA =============== */
const Bunyi = (() => {
  let ac, utama, gMusik, derau, lagu, hidup = true, jadwal = 0, ketuk = 0, jam = 0;
  const terus = {};
  const N = n => { const m = /([A-G])(\d)/.exec(n); return 440 * 2 ** (({ C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 })[m[1]] / 12 + (+m[2] - 4)); };
  const SKALA = ['C5', 'D5', 'E5', 'G5', 'A5', 'C6', 'D6', 'E6', 'G6', 'A6'].map(N);
  // melodi kotak musik, 6 ketukan tiap baris
  const LAGU = ['E5 - G5 - C6 -', 'B5 - A5 - E5 -', 'A5 - C6 - A5 G5', 'G5 - - - D5 -', 'G5 - B5 - E6 -', 'D6 - C6 - A5 -', 'F5 - A5 - G5 F5', 'G5 - - - - -',
    'C6 - G5 - E5 -', 'A5 - C6 - B5 A5', 'A5 - F5 - C6 -', 'B5 - - - G5 -', 'E5 - G5 - B5 -', 'C6 - E6 - D6 C6', 'D6 - A5 - F5 -', 'G5 - B5 - D6 -'].map(b => b.split(' '));
  const AKOR = ['C3 G4 E4', 'A2 E4 C4', 'F2 A3 C4', 'G2 B3 D4', 'E2 G3 B3', 'A2 E4 C4', 'D3 F4 A3', 'G2 B3 D4'].map(b => b.split(' ').map(N));

  function siap() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const k = ac.createDynamicsCompressor(); k.connect(ac.destination);
      utama = ac.createGain(); utama.gain.value = hidup ? 1 : 0; utama.connect(k);
      gMusik = ac.createGain(); gMusik.gain.value = .6; gMusik.connect(utama);
      derau = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = derau.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch { ac = null; }
  }
  function nada(f, { t = 0, d = .4, v = .2, tipe = 'sine', ke, out } = {}) {
    if (!ac || !hidup) return;
    const s = ac.currentTime + Math.max(0, t), o = ac.createOscillator(), g = ac.createGain();
    o.type = tipe; o.frequency.setValueAtTime(f, s); if (ke) o.frequency.exponentialRampToValueAtTime(ke, s + d);
    g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(v, s + .012); g.gain.exponentialRampToValueAtTime(.0001, s + d);
    o.connect(g).connect(out || utama); o.start(s); o.stop(s + d + .05);
  }
  function desis({ t = 0, d = .2, v = .2, f = 1200, ke, q = 1, tipe = 'bandpass' } = {}) {
    if (!ac || !hidup) return;
    const s = ac.currentTime + t, n = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain();
    n.buffer = derau; n.loop = true; b.type = tipe; b.Q.value = q; b.frequency.setValueAtTime(f, s); if (ke) b.frequency.exponentialRampToValueAtTime(ke, s + d);
    g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.0001, s + d);
    n.connect(b).connect(g).connect(utama); n.start(s, Math.random()); n.stop(s + d + .03);
  }
  // suara yang berlanjut selama ditahan: mesin roket, gosokan, embusan
  function sinambung(nama, v, f = 400) {
    if (!ac) return;
    let s = terus[nama];
    if (!s) { if (v <= 0) return; const n = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = derau; n.loop = true; b.type = nama === 'gosok' ? 'bandpass' : 'lowpass'; g.gain.value = 0; n.connect(b).connect(g).connect(utama); n.start(); s = terus[nama] = { b, g }; }
    s.g.gain.setTargetAtTime(v, ac.currentTime, .05); s.b.frequency.setTargetAtTime(f, ac.currentTime, .05);
  }
  function putar() {
    if (jadwal < ac.currentTime) jadwal = ac.currentTime + .06;
    while (jadwal < ac.currentTime + .5) {
      const t = jadwal - ac.currentTime, bar = Math.floor(ketuk / 6) % 16, i = ketuk % 6, m = LAGU[bar][i], [b, x, y] = AKOR[bar % 8];
      if (m !== '-') { nada(N(m), { t, d: 1.3, v: .15, out: gMusik }); nada(N(m) * 4, { t, d: .25, v: .02, out: gMusik }); }
      if (i === 0) nada(b, { t, d: 1.4, v: .16, tipe: 'triangle', out: gMusik });
      if (i === 2 || i === 4) { nada(x, { t, d: .6, v: .045, out: gMusik }); nada(y, { t, d: .6, v: .045, out: gMusik }); }
      jadwal += .3; ketuk++;
    }
  }
  function musik(ya = true) {
    if (ISI.lagu) { lagu ??= Object.assign(new Audio(ISI.lagu), { loop: true, volume: .7 }); ya && hidup ? lagu.play().catch(() => { }) : lagu.pause(); return; }
    clearInterval(jam); jam = 0; if (ya && ac && hidup) jam = setInterval(() => { if (!document.hidden) putar(); }, 140);
  }
  return {
    siap, musik,
    jeda(v) { if (!ac) return; v ? ac.suspend() : ac.resume(); if (lagu && hidup) v ? lagu.pause() : lagu.play().catch(() => { }); },
    get hidup() { return hidup; },
    atur(v) { hidup = v; siap(); if (utama) utama.gain.setTargetAtTime(v ? 1 : 0, ac.currentTime, .05); musik(v); },
    klik: () => nada(700, { d: .06, v: .1, ke: 950 }),
    pop: () => nada(420, { d: .13, v: .22, ke: 980 }),
    ding: (i = 0, v = .18) => { const f = SKALA[((i % 10) + 10) % 10]; nada(f, { d: .9, v }); nada(f * 2, { d: .4, v: v * .25 }); },
    hore: () => [0, 2, 3, 5, 7].forEach((n, i) => nada(SKALA[n], { t: i * .09, d: .8, v: .18 })),
    salah: () => { nada(300, { d: .18, v: .18, ke: 210, tipe: 'triangle' }); nada(230, { t: .17, d: .3, v: .18, ke: 140, tipe: 'triangle' }); },
    deg: (v = 1) => { nada(120, { d: .12, v: .5 * v, ke: 55 }); nada(104, { t: .17, d: .14, v: .38 * v, ke: 48 }); },
    jepret: () => { desis({ d: .05, v: .35, f: 3200 }); desis({ t: .1, d: .07, v: .28, f: 1900 }); },
    kertas: () => desis({ d: .17, v: .2, f: 3600, ke: 1500, q: .7 }),
    cap: () => { nada(150, { d: .2, v: .7, ke: 52, tipe: 'triangle' }); desis({ d: .09, v: .4, f: 520, q: .6 }); },
    desing: () => desis({ d: .5, v: .13, f: 400, ke: 2600, q: 1.2 }),
    ledak: () => { desis({ d: .7, v: .26, f: 900, ke: 90, q: .5, tipe: 'lowpass' }); nada(acak(500, 900), { t: .05, d: .5, v: .05 }); },
    tiup: () => desis({ d: .5, v: .3, f: 900, ke: 260, q: .6 }),
    ketik: () => desis({ d: .025, v: .05, f: 4300 }),
    sinambung
  };
})();

/* =============== EFEK: partikel, tirai hati =============== */
const jejakHati = new Path2D(HATI), jejakBintang = new Path2D(bintangPath(0, 0, 1, .5)), jejakKelopak = new Path2D('M0-1C.8-.5.7.6 0 1-.7.6-.8-.5 0-1z'), jejakTopi = new Path2D('M0-.7 1.4-.1 0 .5-1.4-.1zM-.75.25v.5q.75.4 1.5 0v-.5L0 .6z');
const Efek = (() => {
  const c = $('cEfek'), x = c.getContext('2d');
  let bit = [], tirai = null, kotor = false, skala = 1;
  const PESTA = ['#ff7272', '#ffcf5c', '#62b0ff', '#7fdcb9', '#fff2db', '#ff9ac0'];
  const ukur = () => { skala = Math.min(devicePixelRatio || 1, 2); c.width = L * skala; c.height = T * skala; };
  function satu(o) { if (bit.length < 900) bit.push({ j: 'titik', vx: 0, vy: 0, g: 0, d: .985, u: 5, s: acak(0, 6.3), vs: acak(-.12, .12), l: 1, dl: .016, w: '#ffcf5c', ...o }); }
  function semburan(px, py, { n = 24, warna = PESTA, kuat = 6, jenis = ['hati', 'bintang', 'titik'], g = .12, naik = 0, dl = .016, u = [5, 11] } = {}) {
    if (tenang) n = Math.min(n, 12);
    for (let i = 0; i < n; i++) { const a = acak(0, 6.283), v = acak(.25, 1) * kuat; satu({ j: pilih(jenis), x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v - naik, g, u: acak(...u), dl: dl * acak(.7, 1.3), w: pilih(warna) }); }
  }
  function hujan({ jenis = ['pita'], n = 90, warna = PESTA, lama = 1800, u = [6, 10], g = .03 } = {}) {
    if (tenang) n = Math.min(n, 20);
    for (let i = 0; i < n; i++) setTimeout(() => satu({ j: pilih(jenis), x: acak(0, L), y: -20, vx: acak(-1, 1), vy: acak(1.5, 3.5), g, d: .995, u: acak(...u), dl: .0045, w: pilih(warna) }), acak(0, lama));
  }
  // kembang api: titiknya menyebar mengikuti bentuk
  function kembangApi(px, py, bentuk = 'hati', warna = PESTA) {
    const w = pilih(warna), n = tenang ? 16 : 54, k = jepit(Math.min(L, T) / 130, 2.6, 5.2); Bunyi.ledak();
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.283; let vx, vy;
      if (bentuk === 'hati') { vx = 16 * Math.sin(a) ** 3 / 16; vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16; }
      else if (bentuk === 'bintang') { const r = .55 + .45 * Math.cos(a * 5) ** 2; vx = Math.sin(a) * r; vy = -Math.cos(a) * r; }
      else { vx = Math.cos(a) * acak(.9, 1); vy = Math.sin(a) * acak(.9, 1); }
      satu({ j: i % 3 ? 'titik' : 'bintang', x: px, y: py, vx: vx * k, vy: vy * k, g: .018, d: .968, u: acak(4, 7), dl: .0115, w });
      if (i % 2) satu({ x: px, y: py, vx: vx * k * .55, vy: vy * k * .55, g: .018, d: .968, u: 3.4, dl: .015, w: '#fff' });
    }
  }
  function gambar(ms, dt) {
    if (!bit.length && !tirai) { if (kotor) { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); kotor = false; } return; }
    kotor = true; x.setTransform(skala, 0, 0, skala, 0, 0); x.clearRect(0, 0, L, T);
    bit = bit.filter(b => (b.l -= b.dl * dt) > 0 && b.y < T + 60);
    for (const b of bit) {
      b.vy += b.g * dt; const r = b.d ** dt; b.vx *= r; b.vy *= r; b.x += b.vx * dt; b.y += b.vy * dt; b.s += b.vs * dt;
      x.globalAlpha = Math.min(1, b.l * 2.2); x.fillStyle = b.w;
      if (b.j === 'titik') { x.beginPath(); x.arc(b.x, b.y, b.u * .5, 0, 7); x.fill(); continue; }
      if (b.j === 'asap') { x.globalAlpha = b.l * .75; x.beginPath(); x.arc(b.x, b.y, b.u * (1.7 - b.l * .7), 0, 7); x.fill(); continue; }
      x.save(); x.translate(b.x, b.y);
      if (b.j === 'pita') { x.rotate(b.s); x.scale(1, Math.cos(b.s * 2.3)); x.fillRect(-b.u * .5, -b.u * .8, b.u, b.u * 1.6); }
      else if (b.j === 'hati') { x.rotate(Math.sin(b.s) * .5); x.scale(b.u, b.u); x.fill(jejakHati); }
      else { x.rotate(b.s); x.scale(b.u, b.u); x.fill(b.j === 'bintang' ? jejakBintang : b.j === 'topi' ? jejakTopi : jejakKelopak); }
      x.restore();
    }
    x.globalAlpha = 1;
    if (tirai) {
      tirai.t += ms; const S = Math.hypot(L, T) * 2.1; x.fillStyle = tirai.w;
      if (tirai.t < 460) { const s = Math.max(.01, (tirai.t / 460) ** 2.6 * S); x.save(); x.translate(tirai.x, tirai.y); x.scale(s, s); x.fill(jejakHati); x.restore(); }
      else {
        if (tirai.tukar) { const f = tirai.tukar; tirai.tukar = null; tirai.t = 460; f(); }
        const p = (tirai.t - 460) / 560;
        if (p >= 1) { const f = tirai.usai; tirai = null; f?.(); }
        else { const s = Math.max(.01, p ** 2.2 * S), q = new Path2D(); q.rect(0, 0, L, T); q.addPath(jejakHati, new DOMMatrix([s, 0, 0, s, L / 2, T / 2])); x.fill(q, 'evenodd'); }
      }
    }
  }
  return { ukur, satu, semburan, hujan, kembangApi, gambar, PESTA, get sibuk() { return !!tirai; }, tirai(px, py, w, tukar, usai) { tirai = { x: px, y: py, w, tukar, usai, t: 0 }; } };
})();

/* =============== LANGIT BERBINTANG =============== */
const WARNA_LANGIT = [[0, '#10164f', '#1d2880', '#3a49a8'], [.3, '#17226e', '#3b43ae', '#8f66cc'], [.6, '#2650b6', '#9a68c0', '#ff8f95'], [.85, '#3f78d4', '#f48aa0', '#ffc07a'], [1, '#5aa2ec', '#ffb3a0', '#ffe7a8']];
const campur = (a, b, p) => 'rgb(' + [1, 3, 5].map(i => { const q = parseInt(a.substr(i, 2), 16); return Math.round(q + (parseInt(b.substr(i, 2), 16) - q) * p); }).join(',') + ')';
const Langit = (() => {
  const c = $('cLangit'), x = c.getContext('2d'); let b = [], warp = 0, jatuh = null, tunda = 4000, fajar = 0, bersih = true;
  function ukur() {
    const s = Math.min(devicePixelRatio || 1, 2); c.width = L * s; c.height = T * s; x.setTransform(s, 0, 0, s, 0, 0);
    b = Array.from({ length: Math.min(190, L * T / 4600) }, (_, i) => ({ x: acak(0, L), y: acak(0, T), r: acak(.7, 2), p: acak(0, 6.3), z: acak(.3, 1), k: i % 13 === 0, a: acak(0, 6.283), q: acak(0, 1) }));
  }
  function gambar(t, ms, dt) {
    if (!adegan[kini]?.langit) { if (!bersih) { x.clearRect(0, 0, L, T); bersih = true; } return; }
    bersih = false; x.clearRect(0, 0, L, T); x.fillStyle = '#fff2db'; x.strokeStyle = '#fff2db';
    const px = (Tikus.x / L - .5) * -18, py = (Tikus.y / T - .5) * -18, terang = 1 - fajar * .75;
    if (warp > .02) { // bintang melesat dari tengah
      const R = Math.hypot(L, T) * .6;
      for (const s of b) { s.q += .012 * dt * (.4 + warp * 2.4); if (s.q > 1) { s.q = 0; s.a = acak(0, 6.283); } const q = s.q ** 2.2 * R, w = q * (1 + warp * .35), cs = Math.cos(s.a), sn = Math.sin(s.a); x.globalAlpha = Math.min(1, s.q * 1.6); x.lineWidth = s.r * 1.3; x.beginPath(); x.moveTo(L / 2 + cs * q, T / 2 + sn * q); x.lineTo(L / 2 + cs * w, T / 2 + sn * w); x.stroke(); }
      warp *= .985 ** dt; x.globalAlpha = 1; return;
    }
    for (const s of b) {
      const a = (.4 + .5 * Math.sin(t / 700 + s.p)) * terang, X = s.x + px * s.z, Y = s.y + py * s.z; if (a <= .03) continue; x.globalAlpha = a;
      if (s.k) { x.save(); x.translate(X, Y); x.scale(6.5 * (.8 + a * .4), 6.5 * (.8 + a * .4)); x.beginPath(); x.moveTo(0, -1); x.quadraticCurveTo(.12, -.12, 1, 0); x.quadraticCurveTo(.12, .12, 0, 1); x.quadraticCurveTo(-.12, .12, -1, 0); x.quadraticCurveTo(-.12, -.12, 0, -1); x.fill(); x.restore(); }
      else { x.beginPath(); x.arc(X, Y, s.r, 0, 7); x.fill(); }
    }
    if (!tenang && (tunda -= ms) < 0 && !jatuh) { jatuh = { x: acak(L * .1, L * .9), y: acak(0, T * .3), v: acak(9, 14), l: 1, m: Math.random() < .5 ? 1 : -1 }; tunda = acak(3500, 8000); }
    if (jatuh) { jatuh.x += jatuh.v * jatuh.m * dt; jatuh.y += jatuh.v * .55 * dt; jatuh.l -= .018 * dt; if (jatuh.l <= 0) jatuh = null; else { x.globalAlpha = jatuh.l * terang; x.lineWidth = 2.4; x.lineCap = 'round'; x.beginPath(); x.moveTo(jatuh.x, jatuh.y); x.lineTo(jatuh.x - jatuh.v * 8 * jatuh.m, jatuh.y - jatuh.v * 4.4); x.stroke(); } }
    x.globalAlpha = 1;
  }
  return { ukur, gambar, melesat() { warp = tenang ? 0 : 1; }, fajar(v) { // warna langit dari malam (0) sampai pagi (1)
    fajar = v; const i = Math.max(1, WARNA_LANGIT.findIndex(k => k[0] >= v)), a = WARNA_LANGIT[i - 1], b = WARNA_LANGIT[i], p = (v - a[0]) / (b[0] - a[0]);
    [1, 2, 3].forEach(n => $('langit').style.setProperty('--l' + n, campur(a[n], b[n], p)));
  } };
})();
const Tikus = { x: L / 2, y: T / 2, t: -1e4 }; // posisi jari atau mouse terakhir

/* =============== PINDAH ADEGAN, LAPISAN, KABAR =============== */
const adegan = {}; let kini = 'kunci';
function masuk(nama) {
  $(kini).classList.remove('aktif'); adegan[kini].keluar?.();
  const dari = kini; kini = nama; const el = $(nama); el.classList.add('aktif'); document.body.dataset.adegan = nama;
  $('hKembali').hidden = !(nama in NAMA); $('hPaspor').hidden = nama !== 'peta';
  adegan[nama].masuk?.(dari); el.querySelector('[tabindex="-1"]')?.focus({ preventScroll: true });
}
function pindah(nama, px = L / 2, py = T / 2, usai) {
  if (Efek.sibuk) return; Bunyi.desing();
  if (tenang) { masuk(nama); usai?.(); return; }
  Efek.tirai(px, py, adegan[nama].warna || '#ff7272', () => masuk(nama), usai);
}
let lapisKini = null, fokusLama = null;
function buka(id) { if (lapisKini) tutup(); lapisKini = id; document.body.dataset.lapis = id; fokusLama = document.activeElement; $(id).hidden = false; $('dunia').inert = true; setTimeout(() => $(id).querySelector('button:not(.tutupX),textarea,button')?.focus({ preventScroll: true }), 30); }
function tutup() { if (!lapisKini) return; $(lapisKini).hidden = true; lapisKini = null; delete document.body.dataset.lapis; $('dunia').inert = false; fokusLama?.isConnected && fokusLama.focus({ preventScroll: true }); }
const bolehTutup = () => lapisKini && lapisKini !== 'lCerita';
semua('.lapis').forEach(l => { l.addEventListener('click', e => { if (e.target === l && bolehTutup()) tutup(); }); l.querySelector('.tutupX')?.addEventListener('click', tutup); });
addEventListener('keydown', e => { if (e.key === 'Escape') { if (bolehTutup()) tutup(); else if (!lapisKini && kini in NAMA) pindah('peta'); } });

let jamKabar; function kabar(teks, lama = 4200) { const k = $('kabar'); k.textContent = teks; k.classList.add('ada'); clearTimeout(jamKabar); jamKabar = setTimeout(() => k.classList.remove('ada'), lama); }
const RAHASIA = ['bulan', 'komet', 'ufo', 'kacamata', 'roket', 'langit', 'tanggal'];
function rahasia(id, teks) {
  const baru = !data.rahasia.includes(id); if (baru) { data.rahasia.push(id); simpan(); }
  kabar(teks + (baru ? ` (kejutan ${data.rahasia.length} dari ${RAHASIA.length})` : ''), 5600); Bunyi.hore(); Efek.semburan(L / 2, T * .8, { n: 40, kuat: 9, naik: 4 });
  if (baru && data.rahasia.length === RAHASIA.length) setTimeout(() => { kabar('Semua kejutan ketemu! Kamu memang paling teliti kalau soal aku.', 6500); Efek.hujan({ jenis: ['hati'], n: 120, warna: ['#ff7272', '#ff9ac0', '#fff2db'] }); }, 6000);
}
// tekan dan tahan: jalan(p) dipanggil terus dengan p 0..1
function tahan(el, { lama = 1500, jalan, selesai: usai, singkat }) {
  let p = 0, pegang = false, beku = false, n = 0;
  const mulai = e => { if (beku || (e.type === 'keydown' && (e.repeat || !/^( |Enter)$/.test(e.key)))) return; e.preventDefault(); pegang = true; try { el.setPointerCapture?.(e.pointerId); } catch { } };
  const lepas = e => { if (e.type === 'keyup' && !/^( |Enter)$/.test(e.key)) return; if (pegang && p < .3 && !beku) { singkat?.(++n); if (n >= 4) p = .999; } pegang = n >= 4 ? pegang : false; };
  el.addEventListener('pointerdown', mulai); el.addEventListener('keydown', mulai);
  ['pointerup', 'pointercancel', 'keyup', 'blur'].forEach(v => el.addEventListener(v, lepas)); el.addEventListener('contextmenu', e => e.preventDefault());
  return { ulang() { p = 0; beku = false; pegang = false; n = 0; }, gerak(ms) { if (beku) return; const q = p; p = jepit(p + (pegang ? ms / lama : -ms / lama * 1.6), 0, 1); if (p !== q || pegang) jalan?.(p, pegang); if (p >= 1) { beku = true; pegang = false; usai(); } } };
}

/* =============== FOTO: polaroid dan tampilan besar =============== */
const ket = f => f.tgl ? `${tglIndo(f.tgl)}, hari ke-${hariKe(f.tgl)}` : '';
const gbr = (f, malas = true) => `<img src="img/${f.file}.jpg" alt="${f.judul}" style="object-position:${f.pos || '50% 50%'}" ${malas ? 'loading="lazy"' : ''} draggable="false">`;
const polaKecil = n => n === 'wisuda' ? `<figure class="pola"><div class="pFoto wisuda"><svg viewBox="0 0 200 200" aria-hidden="true"><path d="M0 0h200v200H0z" fill="#33409e"/><path d="M0 150q100-40 200 0v50H0z" fill="#4353bd"/>${[[30, 40], [168, 34], [150, 70], [46, 84]].map(([x, y]) => `<path d="${bintangPath(x, y, 6, 2.6, 4)}" fill="#ffcf5c"/>`).join('')}<g fill="none" stroke="#fff2db" stroke-width="3.5" stroke-dasharray="2 8" stroke-linecap="round"><circle cx="72" cy="118" r="26"/><circle cx="128" cy="118" r="26"/><path d="M30 190q8-42 42-42t42 42M86 190q8-42 42-42t42 42"/></g>${topiToga(72, 92, .56)}${topiToga(128, 92, .56)}</svg></div><figcaption>Untuk foto wisuda kita</figcaption></figure>` : `<figure class="pola"><div class="pFoto">${gbr(FOTO[n], false)}</div><figcaption>${FOTO[n].judul}</figcaption></figure>`;
let vDaftar = [], vI = 0;
function lihatFoto(daftar, i) { vDaftar = daftar; vI = i; vTampil(0); buka('lFoto'); }
function vTampil(arah) {
  const f = vDaftar[vI], w = $('vFoto');
  w.innerHTML = `<div class="vKartu"><div class="vDepan"><img src="img/${f.file}.jpg" alt="${f.judul}"><b>${f.judul}</b><small>${ket(f)}</small></div><div class="vBelakang"><p>${f.catatan}</p>${hiasBelakang()}</div></div>`;
  if (arah && !tenang) w.firstChild.animate([{ transform: `translateX(${arah * 70}%) rotate(${arah * 12}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,1.3,.4,1)' });
  $('vBalik').textContent = 'Baca catatan'; $('vMundur').hidden = $('vMaju').hidden = vDaftar.length < 2;
}
const hiasBelakang = () => `<svg viewBox="0 0 100 30" aria-hidden="true">${hatiSvg(30, 16, 8, '#ff7272')}${hatiSvg(52, 13, 11, '#ff9ac0')}${hatiSvg(74, 17, 7, '#62b0ff')}</svg>`;
const vPutar = () => { const k = $('vFoto').firstChild, b = k.classList.toggle('balik'); $('vBalik').textContent = b ? 'Lihat foto' : 'Baca catatan'; Bunyi.kertas(); };
const vGeser = d => { vI = (vI + d + vDaftar.length) % vDaftar.length; vTampil(d); Bunyi.kertas(); };
$('vBalik').onclick = vPutar; $('vMaju').onclick = () => vGeser(1); $('vMundur').onclick = () => vGeser(-1);
{ let x0 = null; const w = $('vFoto'); w.addEventListener('pointerdown', e => { x0 = e.clientX; }); w.addEventListener('pointerup', e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 50 && vDaftar.length > 1) vGeser(d < 0 ? 1 : -1); else if (Math.abs(d) < 8) vPutar(); }); }
addEventListener('keydown', e => { if (lapisKini === 'lFoto' && vDaftar.length > 1) { if (e.key === 'ArrowRight') vGeser(1); if (e.key === 'ArrowLeft') vGeser(-1); } });

/* =============== CERITA PENUTUP + CAP PASPOR =============== */
function selesai(nama) {
  if (lapisKini) return; const c = ISI.cerita[nama], sudah = data.cap.includes(nama), b = $('cTombol');
  $('cJudul').textContent = c.judul; $('cIsi').textContent = c.isi; $('cFoto').innerHTML = c.foto.map(polaKecil).join(''); $('cCap').innerHTML = '';
  b.textContent = sudah ? 'Kembali ke orbit' : 'Cap paspor'; b.disabled = false; buka('lCerita'); Bunyi.hore(); Efek.hujan({ n: 70 });
  b.onclick = async () => {
    b.disabled = true;
    if (!sudah) {
      $('cCap').innerHTML = capSvg(nama); Bunyi.desing(); await tunggu(tenang ? 0 : 260); Bunyi.cap(); guncang(document.querySelector('.cerita'), 7);
      const [x, y] = tengah($('cCap')); Efek.semburan(x, y, { n: 34, kuat: 7, warna: ['#d8455c', '#ff7272', '#ffcf5c'] }); data.cap.push(nama); simpan(); hud(); await tunggu(1000);
    }
    tutup(); pindah('peta');
  };
}
const capSvg = n => `<div class="cap"><i>${lambang(n)}</i><span>${NAMA[n]}</span></div>`;
function guncang(el, k = 6, lama = 380) { if (!tenang) el.animate(Array.from({ length: 9 }, (_, i) => ({ translate: i === 8 ? '0 0' : `${acak(-k, k) * (1 - i / 9)}px ${acak(-k, k) * (1 - i / 9)}px` })), { duration: lama }); }
function hud() { $('hJumlah').textContent = data.cap.length; }

/* =============== PASPOR =============== */
function bukaPaspor() {
  $('aSampul').innerHTML = `<div class="pasFoto">${gbr(FOTO.studio, false)}</div><div><h2>Paspor antariksa</h2><dl><dt>Penumpang</dt><dd>${ISI.dari} dan ${ISI.untuk}</dd><dt>Berangkat</dt><dd>${tglIndo(ISI.jadian)}</dd><dt>Tujuan</dt><dd>Masa depan, berdua</dd></dl></div>`;
  $('aCap').innerHTML = `<div class="capKisi">${Object.keys(NAMA).map((n, i) => data.cap.includes(n) ? `<div style="rotate:${[-7, 5, -3, 8, -5, 3, -8, 6, -2][i]}deg">${capSvg(n)}</div>` : `<div class="capKosong">${NAMA[n]}</div>`).join('')}</div><p>${data.cap.length} dari 9 planet dikunjungi. Kejutan tersembunyi: ${data.rahasia.length} dari ${RAHASIA.length}.</p><div class="bintangR">${RAHASIA.map(r => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${bintangPath(12, 13, 11, 5.6)}" fill="${data.rahasia.includes(r) ? '#ffb52e' : '#e2d3bd'}"/></svg>`).join('')}</div><button id="aUlangi">Ulangi dari awal</button>`;
  $('aUlangi').onclick = () => { try { localStorage.removeItem(KUNCI); } catch { } location.reload(); };
  buka('lPaspor'); Bunyi.kertas();
}

/* =============== 1. KUNCI =============== */
const NAMA = { ketemu: 'Pertemuan', kamera: 'Kamera', toples: 'Toples bintang', kepingan: 'Kepingan', jungkat: 'Jungkat-jungkit', terbang: 'Terbang', revisi: 'Revisi', gosok: 'Kartu gosok', surat: 'Surat' };
adegan.kunci = (() => {
  const TH = Array.from({ length: 8 }, (_, i) => jY - 3 + i), RODA = [['Tanggal', Array.from({ length: 31 }, (_, i) => i + 1), 1], ['Bulan', BULAN, 1.75], ['Tahun', TH, 1.2]], TI = 48;
  $('kRoda').innerHTML = RODA.map(([n, isi, w], k) => `<div class="roda" style="flex:${w}"><ul id="roda${k}" tabindex="0" role="listbox" aria-label="${n}">${isi.map((v, i) => `<li role="option" id="r${k}_${i}">${v}</li>`).join('')}</ul></div>`).join('');
  const ul = [0, 1, 2].map(i => $('roda' + i)), nilai = [-1, -1, -1];
  const baca = (k, bunyi = true) => { const i = jepit(Math.round(ul[k].scrollTop / TI), 0, RODA[k][1].length - 1); if (i !== nilai[k]) { ul[k].children[nilai[k]]?.removeAttribute('aria-selected'); nilai[k] = i; ul[k].children[i].setAttribute('aria-selected', 'true'); ul[k].setAttribute('aria-activedescendant', `r${k}_${i}`); if (bunyi) Bunyi.klik(); } };
  const ke = (k, i, halus = true) => ul[k].scrollTo({ top: i * TI, behavior: halus && !tenang ? 'smooth' : 'instant' });
  ul.forEach((u, k) => {
    u.addEventListener('scroll', () => baca(k), { passive: true });
    u.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); ke(k, jepit(nilai[k] + d, 0, RODA[k][1].length - 1)); } });
    let y0 = null, s0 = 0, g = 0; // seret pakai mouse
    u.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; y0 = e.clientY; s0 = u.scrollTop; g = 0; });
    addEventListener('pointermove', e => { if (y0 === null) return; g = Math.max(g, Math.abs(e.clientY - y0)); if (g > 4) { u.style.scrollSnapType = 'none'; u.scrollTop = s0 - (e.clientY - y0); } });
    addEventListener('pointerup', () => { if (y0 === null) return; y0 = null; if (g > 4) { ke(k, nilai[k]); setTimeout(() => u.style.scrollSnapType = '', 380); } });
    u.addEventListener('click', e => { if (g <= 4 && e.target.tagName === 'LI') ke(k, [...u.children].indexOf(e.target)); });
  });
  let salah = 0, tahap = 0, pegang;
  const B = $('kTombol');
  $('kS').innerHTML = orang('s', { pose: 'lambai' }); $('kT').innerHTML = orang('t'); $('kRoket').innerHTML = roket({ penumpang: false });
  async function cek() {
    Bunyi.siap(); Bunyi.musik();
    if (nilai[0] === jD - 1 && nilai[1] === jM - 1 && TH[nilai[2]] === jY) {
      tahap = 1; B.disabled = true; $('kRoda').classList.add('benar'); $('kPesan').textContent = 'Kodenya benar! Semua naik ke roket.'; Bunyi.hore(); Efek.semburan(...tengah($('kRoda')), { n: 60, kuat: 8 });
      suasana($('kS'), 'senang'); suasana($('kT'), 'senang'); await tunggu(500);
      const [rx, ry] = tengah($('kRoket'));
      for (const id of ['kS', 'kT']) { const [x, y] = tengah($(id)), dx = rx - x, dy = ry - y - 20; Bunyi.pop(); $(id).animate([{ transform: 'none' }, { transform: `translate(${dx * .5}px,${dy - 90}px) scale(.8)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.15)`, opacity: .2 }], { duration: tenang ? 10 : 720, easing: 'ease-in-out', fill: 'forwards' }); await tunggu(260); }
      await tunggu(560); $('kRoket').innerHTML = roket(); $('kRoket').animate([{ scale: 1 }, { scale: '1.12 .9' }, { scale: 1 }], { duration: 360 });
      B.disabled = false; B.textContent = 'Tahan untuk meluncur'; $('kPesan').textContent = 'Tekan dan tahan tombolnya sampai roketnya lepas landas.'; tahap = 2; pegang = tahan(B, { lama: 1900, jalan: getarMesin, selesai: luncur, singkat: n => { $('kPesan').textContent = n < 3 ? 'Jangan dilepas dulu, tahan terus.' : 'Oke, aku bantu. Sekali lagi.'; } });
    } else {
      $('kPesan').textContent = ISI.salah[Math.min(salah, ISI.salah.length - 1)]; salah++; Bunyi.salah(); guncang($('kRoda'), 12); suasana($('kS'), pilih(['manyun', 'kaget'])); suasana($('kT'), 'kaget');
      const [x, y] = [tengah($('kRoket'))[0], $('kRoket').getBoundingClientRect().bottom - 20]; Efek.semburan(x, y, { n: 12, jenis: ['asap'], warna: ['#dfe6ff', '#aab4f0'], kuat: 3, g: -.03, u: [8, 18] }); setTimeout(() => { if (tahap === 0) { suasana($('kS'), 'biasa'); suasana($('kT'), 'biasa'); } }, 1700);
    }
  }
  B.addEventListener('click', () => { if (tahap === 0) cek(); });
  function getarMesin(p, pg) {
    B.style.setProperty('--p', p); B.textContent = !pg ? 'Tahan untuk meluncur' : p < .34 ? '3' : p < .67 ? '2' : '1'; Bunyi.sinambung('mesin', p * .5, 120 + p * 500);
    const r = $('kRoket'); r.style.translate = tenang ? '' : `${acak(-4, 4) * p}px ${acak(-3, 3) * p}px`; r.style.setProperty('--api', .4 + p * 1.1);
    if (pg && Math.random() < .3 + p * .5) { const b = r.getBoundingClientRect(); Efek.satu({ j: 'asap', x: b.left + b.width / 2 + acak(-20, 20), y: b.bottom - 14, vx: acak(-3, 3) * (1 + p), vy: acak(-.6, .4), g: -.02, u: acak(8, 20 + p * 14), dl: .02, w: pilih(['#fff2db', '#dfe6ff', '#ffd9a8']) }); }
  }
  async function luncur() {
    tahap = 3; B.disabled = true; $('kPanggung').style.zIndex = 4; B.textContent = 'Berangkat!'; B.style.setProperty('--p', 1); $('kPesan').textContent = 'Pegangan yang erat!'; Bunyi.sinambung('mesin', .7, 900); guncang($('kunci'), 14, 1200);
    const r = $('kRoket'), b = r.getBoundingClientRect(); r.animate([{ transform: 'none' }, { transform: `translateY(-${T * 1.25}px)` }], { duration: tenang ? 50 : 1500, easing: 'cubic-bezier(.7,0,.95,.5)', fill: 'forwards' });
    for (let i = 0; i < 46; i++) setTimeout(() => { const q = r.getBoundingClientRect(); Efek.satu({ j: 'asap', x: b.left + b.width / 2 + acak(-24, 24), y: Math.min(b.bottom, q.bottom) - 6, vx: acak(-5, 5), vy: acak(0, 2), g: -.015, u: acak(12, 34), dl: .014, w: pilih(['#fff2db', '#dfe6ff', '#ffcf9a']) }); }, i * 24);
    await tunggu(tenang ? 100 : 1150); Bunyi.sinambung('mesin', 0); data.buka = true; simpan(); pindah('bintang', L / 2, 40);
  }
  return { langit: true, warna: '#1b2472', masuk() { if (nilai[0] < 0) { ke(0, 0, false); ke(1, 0, false); ke(2, TH.length - 1, false); [0, 1, 2].forEach(k => baca(k, false)); } }, gerak(t, ms) { pegang?.gerak(ms); } };
})();

/* =============== 2. NAMA DARI BINTANG =============== */
adegan.bintang = (() => {
  const c = $('bKanvas'), x = c.getContext('2d'); let w = 0, h = 0, N = 0, P = [], bentuk = 0, rapat = 4, tekan = null, hitam = 0, rahasiaKe = false, sejak = 0;
  const TULISAN = [['Tiga tahun, tiga kali mengitari matahari', 'Ketuk langitnya, bintangnya bisa berubah.'], ['Satu hati, dua astronot', 'Ketuk lagi. Masih ada bentuk lain.'], ['Tiga putaran, tiga planet tiap putaran', 'Di tengahnya ada matahari yang sedang tidur. Bangunkan, ya.'], ['Sayang kamu, seluas ini', 'Ini cuma muncul kalau langitnya ditahan.']];
  const W = [['#fff2db', '#ffcf5c', '#ff9d9d'], ['#ff7272', '#ff9ac0', '#ffd0c4'], ['#62b0ff', '#ffcf5c', '#bfe0ff'], ['#ffcf5c', '#fff2db', '#ff9ac0']];
  function titik(k) { // ambil koordinat dari tulisan atau bentuk yang digambar di kanvas tersembunyi
    const o = document.createElement('canvas'), q = o.getContext('2d', { willReadFrequently: true }); o.width = w; o.height = h; q.fillStyle = '#fff'; q.textAlign = 'center'; q.textBaseline = 'middle'; const cy = h * .4, tinggi = w < 720, F = HURUF_JUDUL;
    if (k === 1) { q.translate(w / 2, cy); const s = Math.min(w * .34, h * .27); q.scale(s, s); q.fill(jejakHati); }
    else if (k === 2) { q.font = `${Math.min(w * .9, h * .62)}px ${F}`; q.fillText('3', w / 2, cy); }
    else { const b = k === 3 ? ['SAYANG', 'KAMU'] : tinggi ? [ISI.dari, '&', ISI.untuk] : [`${ISI.dari} & ${ISI.untuk}`], s = k === 3 ? Math.min(w * .21, h * .2) : tinggi ? Math.min(w * .225, h * .14) : Math.min(w * .125, h * .3); q.font = `${s}px ${F}`; b.forEach((t, i) => q.fillText(t, w / 2, cy + (i - (b.length - 1) / 2) * s * 1.02)); }
    const d = q.getImageData(0, 0, w, h).data, ada = (a, b) => d[(Math.floor(b) * w + Math.floor(a)) * 4 + 3] > 120, r = []; let luas = 0;
    for (let b = 0; b < h; b += 3) for (let a = 0; a < w; a += 3) if (ada(a, b)) luas += 9;
    const g = rapat = Math.max(1.6, Math.sqrt(luas / N));
    for (let b = 0; b < h; b += g) for (let a = 0; a < w; a += g) if (ada(a, b)) r.push([a + acak(-.4, .4), b + acak(-.4, .4)]);
    return r;
  }
  function ubah(k, awal) {
    bentuk = k; const q = titik(k); if (!q.length) return; for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; }
    P.forEach((p, i) => { const s = q[i % q.length]; p.tx = s[0]; p.ty = s[1]; p.w = W[k][i % 7 === 0 ? 1 : i % 5 === 0 ? 2 : 0]; if (!awal && !tenang) { const a = acak(0, 6.283), v = acak(2, 13); p.vx += Math.cos(a) * v; p.vy += Math.sin(a) * v; } p.t = awal ? 0 : acak(0, 14); });
    $('bJudul').textContent = TULISAN[k][0]; $('bPesan').textContent = TULISAN[k][1];
  }
  function siap() { const s = Math.min(devicePixelRatio || 1, 2); w = Math.round(c.clientWidth); h = Math.round(c.clientHeight); if (!w) return; c.width = w * s; c.height = h * s; x.setTransform(s, 0, 0, s, 0, 0); N = Math.round(jepit(w * h / 190, 1400, 2700)); P = Array.from({ length: N }, () => ({ x: w / 2, y: h * .4, vx: acak(-16, 16), vy: acak(-16, 16), r: acak(.62, .95), p: acak(0, 6.3), t: 0 })); ubah(bentuk === 3 ? 0 : bentuk, true); }
  const S = $('bintang');
  S.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; tekan = { x: e.clientX, y: e.clientY }; hitam = 0; rahasiaKe = false; });
  S.addEventListener('pointermove', e => { if (tekan) { tekan.x = e.clientX; tekan.y = e.clientY; } });
  const lepas = () => { if (!tekan) return; tekan = null; if (!rahasiaKe) { Bunyi.ding(bentuk + 2); ubah((bentuk + 1) % 3); } };
  addEventListener('pointerup', () => { if (kini === 'bintang') lepas(); }); addEventListener('pointercancel', () => tekan = null);
  $('bLanjut').onclick = e => pindah('peta', ...tengah(e.target));
  return {
    langit: true, warna: '#fff2db', ukur: siap,
    masuk() { Langit.melesat(); Langit.fajar(0); bentuk = 0; siap(); document.fonts?.load('80px "Cherry Bomb One"').then(() => { if (kini === 'bintang' && bentuk === 0) ubah(0, true); }).catch(() => { }); },
    gerak(t, ms, dt) {
      x.clearRect(0, 0, w, h); if (tekan) { hitam += ms; if (hitam > 1300 && !rahasiaKe) { rahasiaKe = true; const { x: a, y: b } = tekan; P.forEach(p => { const q = acak(0, 6.283), v = acak(8, 26); p.x = a; p.y = b; p.vx = Math.cos(q) * v; p.vy = Math.sin(q) * v; }); ubah(3, true); Efek.kembangApi(a, b, 'hati'); rahasia('langit', 'Langitnya ditahan, jadinya jujur.'); } }
      const aktif = tekan || t - Tikus.t < 700, mx = tekan ? tekan.x : Tikus.x, my = tekan ? tekan.y : Tikus.y, sedot = tekan && hitam > 260 && !rahasiaKe;
      for (const p of P) {
        const dx = p.x - mx, dy = p.y - my, q = dx * dx + dy * dy;
        if (sedot) { const l = Math.sqrt(q) + 1; p.vx -= dx / l * 1.5 * dt - dy / l * .7; p.vy -= dy / l * 1.5 * dt + dx / l * .7; }
        else { if (aktif && q < 5200 && q > 1) { const l = Math.sqrt(q), f = (72 - l) / 72 * 2.6 * dt; p.vx += dx / l * f; p.vy += dy / l * f; } if (p.t > 0) p.t -= dt; else { p.vx += (p.tx - p.x) * .013 * dt; p.vy += (p.ty - p.y) * .013 * dt; } }
        const r = .87 ** dt; p.vx *= r; p.vy *= r; p.x += p.vx * dt; p.y += p.vy * dt;
        const u = p.r * rapat; x.globalAlpha = .8 + .2 * Math.sin(t / 420 + p.p); x.fillStyle = p.w; x.fillRect(p.x - u / 2, p.y - u / 2, u, u);
      } x.globalAlpha = 1;
    }
  };
})();

/* =============== 3. PETA ORBIT =============== */
const TAHUN = [
  { nama: 'Tahun pertama', judul: 'Bertemu dan jatuh cinta', henti: ['ketemu', 'kamera', 'toples'], w: '#ff7272' },
  { nama: 'Tahun kedua', judul: 'Saling menerima', henti: ['kepingan', 'jungkat', 'terbang'], w: '#ffcf5c' },
  { nama: 'Tahun ketiga', judul: 'Selangkah lagi wisuda', henti: ['revisi', 'gosok', 'surat'], w: '#62b0ff' }];
const tahunSelesai = i => TAHUN[i].henti.every(h => data.cap.includes(h));
adegan.peta = (() => {
  const SUDUT = [-90, 34, 146]; let O = { cx: 0, cy: 0, rx: 1, ry: 1, u: 90 }, sr = -40, sibuk = false, kali = 0, matM = 0, lewat = 9000, giliran = 0, balon = null;
  const di = a => { const r = a * Math.PI / 180; return [O.cx + Math.cos(r) * O.rx, O.cy + Math.sin(r) * O.ry]; };
  const hariIstimewa = () => { const n = wita(); return n.getUTCMonth() === jM - 1 && n.getUTCDate() === jD; };
  function tata() {
    const p = $('pPanggung'), w = p.clientWidth, h = p.clientHeight; if (!w) return; const u = jepit(Math.min(w / 3.3, h / 4), 76, 172);
    O = { cx: w / 2, cy: h / 2 - u * .06, rx: Math.min(w / 2 - u * .62, h * .92, 430), ry: h / 2 - u * .78, u }; const su = Math.min(O.rx * 1.12, O.ry * 1.06, 230); O.su = su;
    $('pMatahari').style.cssText = `left:${O.cx}px;top:${O.cy}px;width:${su}px;height:${su}px`;
    $('pOrbit').setAttribute('viewBox', `0 0 ${w} ${h}`);
    const cincin = [0, 1, 2].map(i => data.lap.length > i ? `<ellipse class="cincin" cx="${O.cx}" cy="${O.cy}" rx="${O.rx * (.54 + i * .11)}" ry="${O.ry * (.5 + i * .12)}" stroke="${TAHUN[i].w}"/>` : '').join('');
    $('pOrbit').innerHTML = `${cincin}<ellipse class="jalur" cx="${O.cx}" cy="${O.cy}" rx="${O.rx}" ry="${O.ry}" stroke="${TAHUN[data.tahun].w}"/>`;
    semua('.henti', $('pHenti')).forEach((b, i) => { const [x, y] = di(SUDUT[i]); b.style.left = x + 'px'; b.style.top = y + 'px'; b.style.setProperty('--u', u + 'px'); }); taruh();
  }
  function taruh() { const [x, y] = di(sr), [a, b] = di(sr + 2), r = $('pRoket'); r.style.width = O.u * .56 + 'px'; r.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${Math.atan2(b - y, a - x) * 180 / Math.PI + 90}deg)`; }
  function isi(animasi) {
    const th = TAHUN[data.tahun], lanjut = th.henti.find(h => !data.cap.includes(h)), hr = hariIstimewa();
    $('pTahun').textContent = hr ? `Hari ini genap ${wita().getUTCFullYear() - jY} tahun!` : th.nama; $('pJudul').textContent = th.judul;
    $('pHenti').innerHTML = th.henti.map((h, i) => `<button class="henti${h === lanjut ? ' berikut' : ''}${data.cap.includes(h) ? ' sudah' : ''}" data-h="${h}" data-i="${i}" style="--d:${i * .12}s">${benda(h)}<span>${NAMA[h]}</span>${data.cap.includes(h) ? `<i class="tanda">${lambang(h)}</i>` : ''}</button>`).join('');
    $('pHenti').classList.toggle('muncul', !!animasi);
    $('pTab').innerHTML = TAHUN.map((t, i) => `<button class="${i === data.tahun ? 'pilih' : ''}" data-i="${i}" style="--w:${t.w}" aria-pressed="${i === data.tahun}"><i>${tahunSelesai(i) ? '<svg viewBox="0 0 24 24"><path d="M5 13l5 5 9-11"/></svg>' : i + 1}</i>${t.nama}</button>`).join('');
    const n = data.cap.length; $('pMatahari').innerHTML = matahari(n >= 9 ? 3 : n >= 6 ? 2 : n >= 3 ? 1 : 0, data.kacamata); $('pMatahari').classList.toggle('siap', n >= 9); Langit.fajar(n / 9 * .85); tata();
  }
  const terbangKe = (tuju, lama) => new Promise(ok => { const a0 = sr; let d = ((tuju - a0) % 360 + 360) % 360; if (d < 8) d += 360; const t0 = performance.now(); if (tenang) { sr = tuju; taruh(); return ok(); } Bunyi.sinambung('mesin', .22, 500);
    const f = t => { const p = jepit((t - t0) / lama, 0, 1), e = p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2; sr = a0 + d * e; taruh(); const b = $('pPanggung').getBoundingClientRect(), [x, y] = di(sr - 7); Efek.satu({ j: Math.random() < .5 ? 'hati' : 'bintang', x: b.left + x, y: b.top + y, vx: acak(-.6, .6), vy: acak(-.6, .6), u: acak(4, 8), dl: .022, w: pilih(['#ff7272', '#ffcf5c', '#fff2db']) }); if (p < 1 && kini === 'peta') requestAnimationFrame(f); else { sr = tuju; Bunyi.sinambung('mesin', 0); ok(); } }; requestAnimationFrame(f); });
  function bicara(teks, tombol) {
    balon?.remove(); $('kabar').classList.remove('ada'); balon = document.createElement('div'); balon.className = 'balon atas pBalon'; balon.textContent = teks; balon.style.top = (L < 620 ? O.cy + O.ry * 1.02 : O.cy + O.su * .4) + 'px'; if (tombol) { const b = document.createElement('button'); b.textContent = tombol[0]; b.onclick = tombol[1]; balon.append(b); }
    $('pPanggung').append(balon); const s = balon; setTimeout(() => s.remove(), tombol ? 7000 : 4200);
  }
  $('pHenti').onclick = async e => { const b = e.target.closest('.henti'); if (!b || sibuk || Efek.sibuk) return; sibuk = true; Bunyi.pop(); await terbangKe(SUDUT[b.dataset.i], 1100); b.animate([{ scale: 1 }, { scale: 1.25 }, { scale: 1 }], 300); pindah(b.dataset.h, ...tengah(b)); sibuk = false; };
  $('pTab').onclick = e => { const b = e.target.closest('button'); if (b && !sibuk) { data.tahun = +b.dataset.i; simpan(); Bunyi.ding(data.tahun * 2); isi(true); } };
  $('pMatahari').onclick = () => {
    const n = data.cap.length, jam = wita().getUTCHours(); if (n >= 9) return pindah('akhir', ...tengah($('pMatahari'))); matM++; Bunyi.pop(); $('pMatahari').animate([{ scale: 1 }, { scale: '1.12 .92' }, { scale: '.95 1.06' }, { scale: 1 }], 420);
    if (matM === 5) { data.kacamata = true; simpan(); isi(); return rahasia('kacamata', 'Mataharinya pakai kacamata. Silau, soalnya ada kamu.'); }
    if (matM === 2 || matM > 5) return bicara(`Kunjungi ${9 - n} planet lagi, baru aku bangun.`, ['Bangunkan sekarang', () => pindah('akhir', ...tengah($('pMatahari')))]);
    bicara(pilih(jam >= 22 || jam < 4 ? ['Kok belum tidur? Aku saja masih merem.', 'Lima menit lagi, ya.'] : ['Hoaaam. Lima menit lagi, ya.', 'Ssst, mataharinya masih tidur.', 'Kunjungi planetnya dulu, nanti aku bangun.']));
  };
  $('pRoket').onclick = async () => { if (sibuk) return; sibuk = true; await terbangKe(sr, 1700); sibuk = false; if (++kali === 1 || !data.rahasia.includes('roket')) rahasia('roket', 'Tuadi nyetir, Shintya pegang peta. Nyasar pun asal berdua.'); };
  $('pRoket').innerHTML = roket(); $('pBulan').innerHTML = bulanSvg(); $('pBulan').onclick = () => { $('pBulan').animate([{ rotate: '0deg' }, { rotate: '-24deg' }, { rotate: '18deg' }, { rotate: '0deg' }], 700); rahasia('bulan', 'Bulannya bilang, kamu ganteng malam ini.'); };
  $('pKomet').innerHTML = kometSvg(); $('pKomet').onclick = () => { $('pKomet').getAnimations().forEach(a => a.cancel()); rahasia('komet', 'Kometnya ketangkap! Kamu boleh minta satu permintaan ke aku.'); };
  $('pUfo').innerHTML = ufoSvg(); $('pUfo').onclick = () => { const [x, y] = tengah($('pUfo')); Efek.semburan(x, y, { n: 30, warna: ['#9be88a', '#b8a8ff', '#ffe489'] }); $('pUfo').getAnimations().forEach(a => a.cancel()); rahasia('ufo', 'Aliennya nanya: sudah makan belum?'); };
  const melintas = (el, balik) => { const w = $('pPanggung').clientWidth, h = $('pPanggung').clientHeight, y = acak(h * .02, h * .2); el.animate(balik ? [{ transform: `translate(${w + 160}px,${y + 40}px) rotate(-6deg)` }, { transform: `translate(${w * .6}px,${y + 90}px) rotate(5deg)` }, { transform: `translate(${w * .3}px,${y + 20}px) rotate(-5deg)` }, { transform: `translate(-200px,${y + 70}px) rotate(4deg)` }] : [{ transform: `translate(-200px,${y}px)` }, { transform: `translate(${w + 200}px,${y + h * .42}px)` }], { duration: balik ? 11000 : 8000 }); };
  return {
    langit: true, warna: '#26348f', ukur: tata,
    async masuk(dari) {
      const i = Object.keys(NAMA).indexOf(dari); if (i >= 0) { data.tahun = Math.floor(i / 3); sr = SUDUT[i % 3] + 44; } hud(); isi(dari === 'bintang' || dari === 'akhir'); lewat = 7000;
      if (dari === 'bintang') { if (hariIstimewa()) setTimeout(() => { Efek.hujan({ n: 160 }); kabar('Hari ini hari kita! Selamat anniversary, sayang.', 6000); Bunyi.hore(); }, 900); else setTimeout(() => { if (kini === 'peta' && !data.cap.length) bicara('Zzz... pilih satu planet dulu, ya.'); }, 1300); }
      if (dari in NAMA && data.cap.includes(dari) && tahunSelesai(data.tahun) && !data.lap.includes(data.tahun)) {
        sibuk = true; await tunggu(900); data.lap.push(data.tahun); simpan(); const sisa = TAHUN.findIndex((_, k) => !tahunSelesai(k));
        kabar(['Satu putaran selesai!', 'Dua putaran selesai!', 'Tiga putaran selesai!'][data.lap.length - 1], 3800); Bunyi.hore(); await terbangKe(sr, 2300); isi(); Efek.hujan({ n: 80 }); await tunggu(700);
        if (sisa >= 0) { data.tahun = sisa; simpan(); isi(true); } else { bicara('Aku sudah bangun! Sini, ketuk aku.'); } sibuk = false;
      }
    },
    gerak(t, ms) { if (!tenang && (lewat -= ms) < 0) { melintas(giliran++ % 2 ? $('pUfo') : $('pKomet'), giliran % 2 === 0); lewat = acak(13000, 19000); } if (!sibuk) { sr += ms * .0012; taruh(); } }
  };
})();

/* =============== MESIN WAKTU =============== */
function umur() {
  const n = wita(); let y = n.getUTCFullYear() - jY, m = n.getUTCMonth() - (jM - 1), d = n.getUTCDate() - jD;
  if (d < 0) { m--; d += new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), 0)).getUTCDate(); } if (m < 0) { y--; m += 12; }
  return { y, m, d, j: n.getUTCHours(), i: n.getUTCMinutes(), s: n.getUTCSeconds(), ms: n - T0 };
}
const HITUNG = {
  'Matahari terbit': u => `${angka(Math.floor(u.ms / HARI))} matahari terbit, dan aku masih mau lihat yang berikutnya sama kamu.`,
  'Malam Minggu': u => { const a = new Date(T0).getUTCDay(), k = (6 - a + 7) % 7; return `${angka(Math.floor((u.ms / HARI - k) / 7) + 1)} malam Minggu.`; },
  'Purnama': u => `Sekitar ${angka(Math.floor((u.ms / HARI + .644) / 29.5306))} bulan purnama.`,
  'Detik': u => `${angka(Math.floor(u.ms / 1000))} detik, dan masih bertambah.`,
  'Detak jantung': u => `Sekitar ${angka(Math.floor(u.ms / 6e10 * 80))} juta detak jantung. Yang waktu deg-degan nggak dihitung.`
};
let wMode = null;
function detik() {
  const u = umur(), p = v => String(v).padStart(2, '0'); $('pWaktuTeks').textContent = `${u.y} tahun ${u.m} bulan ${u.d} hari`;
  if (lapisKini !== 'lWaktu') return;
  $('wAngka').innerHTML = [[u.y, 'tahun'], [u.m, 'bulan'], [u.d, 'hari']].map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join('') + `<em>${p(u.j)}:${p(u.i)}:${p(u.s)}</em>`; if (wMode) $('wHasil').textContent = HITUNG[wMode](u);
}
$('wUbah').innerHTML = Object.keys(HITUNG).map(k => `<button data-k="${k}">${k}</button>`).join('');
$('wUbah').onclick = e => { const b = e.target.closest('button'); if (!b) return; wMode = b.dataset.k; semua('button', $('wUbah')).forEach(q => q.classList.toggle('pilih', q === b)); Bunyi.ding(Object.keys(HITUNG).indexOf(wMode) + 1); detik(); };
$('pWaktu').onclick = () => { buka('lWaktu'); detik(); Bunyi.pop(); };
$('wTanggal').textContent = tglIndo(ISI.jadian); $('wTanggal').onclick = () => rahasia('tanggal', 'Tanggal favoritku sepanjang masa.');

/* =============== TAHUN 1: PLANET PERTEMUAN =============== */
adegan.ketemu = (() => {
  const P = $('tPanggung'), PL = $('tPlanet'), S = $('tS'); let rot = 0, v = 0, pegang = null, usai = false, deg = 0, R = 110, pesan = '', tuju = null;
  const ISIP = [['kelapa', 34], ['kopi', 64], ['bunga', 90], ['motor', 116], ['sawah', 146], ['gapura', 212], ['penjor', 240], ['kampus', 268], ['lampu', 298], ['bunga', 324]];
  function susun() {
    const k = idBaru('pl'); PL.innerHTML = `<svg class="cakram" viewBox="0 0 200 200" aria-hidden="true"><clipPath id="${k}"><circle cx="100" cy="100" r="100"/></clipPath><circle cx="100" cy="100" r="100" fill="#7fdcb9"/><g clip-path="url(#${k})"><path d="M-10 60q60-40 90-10t80 0 60 40-40 60-90 30-80 50-60-60z" fill="#5fcaa5"/><circle cx="60" cy="118" r="17" fill="#45b390"/><circle cx="57" cy="115" r="13" fill="#6fd4b0"/><circle cx="140" cy="76" r="12" fill="#45b390"/><circle cx="138" cy="74" r="9" fill="#6fd4b0"/><circle cx="112" cy="160" r="14" fill="#45b390"/><circle cx="110" cy="157" r="10.5" fill="#6fd4b0"/><circle cx="150" cy="130" r="6" fill="#45b390"/><circle cx="84" cy="44" r="7" fill="#45b390"/></g></svg>` + ISIP.map(([n, a]) => `<div class="tItem" style="--a:${a}deg">${tempat(n)}</div>`).join('') + `<div class="tItem orangT" style="--a:180deg">${orang('t')}</div>`; S.innerHTML = orang('s');
  }
  function ukur() { const w = P.clientWidth, h = P.clientHeight; if (!w) return; R = jepit(Math.min(w * .285, h * .235), 74, 178); P.style.setProperty('--R', R + 'px'); }
  const beda = () => ((180 + rot + 180) % 360 + 360) % 360 - 180; // jarak sudut Tuadi ke atas, -180..180
  const tulis = s => { if (s !== pesan) { pesan = s; $('tPesan').textContent = s; } };
  const sudutDi = e => { const [x, y] = tengah(PL); return Math.atan2(e.clientY - y, e.clientX - x) * 180 / Math.PI; };
  P.addEventListener('pointerdown', e => { if (usai) return; pegang = { a: sudutDi(e) }; v = 0; try { P.setPointerCapture(e.pointerId); } catch { } });
  P.addEventListener('pointermove', e => { if (!pegang) return; const a = sudutDi(e); let d = a - pegang.a; if (d > 180) d -= 360; if (d < -180) d += 360; rot += d; v = v * .5 + d * .5; pegang.a = a; });
  ['pointerup', 'pointercancel'].forEach(n => P.addEventListener(n, () => pegang = null));
  P.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && !usai) { e.preventDefault(); v = jepit(v + d * 1.6, -5, 5); } });
  async function bertemu() {
    usai = true; pegang = null; const s = beda() >= 0 ? 1 : -1; tuju = rot - beda() + s * 17; v = 0; S.style.setProperty('--a', -s * 17 + 'deg'); S.classList.remove('jalan'); suasana(S, 'kaget'); suasana(PL.querySelector('.orangT'), 'kaget'); tulis('Eh?'); Bunyi.deg(1.2); await tunggu(650);
    suasana(S, 'cinta'); suasana(PL.querySelector('.orangT'), 'cinta'); S.classList.add('lompat'); PL.querySelector('.orangT').classList.add('lompat'); tulis('Akhirnya ketemu juga!'); Bunyi.hore(); const [x, y] = tengah(S); Efek.kembangApi(x + s * 30, y - 20, 'hati', ['#ff7272']); for (let i = 0; i < 5; i++) setTimeout(() => Efek.semburan(x + s * 30, y - 20, { n: 14, jenis: ['hati'], warna: ['#ff7272', '#ff9ac0', '#fff2db'], kuat: 5, naik: 3 }), i * 260); await tunggu(2300); if (kini === 'ketemu') selesai('ketemu');
  }
  return {
    langit: true, warna: '#7fdcb9', ukur,
    masuk() { usai = false; rot = acak(-14, 14); v = 0; tuju = null; pesan = ''; S.style.setProperty('--a', '0deg'); S.className = ''; susun(); ukur(); tulis('Geser untuk memutar planetnya sampai kita bertemu.'); $('tDetak').innerHTML = hatiSvgKecil(); },
    gerak(t, ms, dt) {
      if (tuju !== null) rot += (tuju - rot) * (1 - .88 ** dt); else if (!pegang) { rot += v * dt; v *= .965 ** dt; }
      PL.style.transform = `rotate(${rot}deg)`; if (usai) return; const j = Math.abs(beda()), jalan = Math.abs(v) > .25; S.classList.toggle('jalan', jalan);
      deg -= ms; if (deg < 0) { const q = 1 - j / 180; deg = 1250 - q * 960; Bunyi.deg(.25 + q * .9); $('tDetak').style.setProperty('--b', 1 + q * .8); $('tDetak').animate([{ scale: 1 }, { scale: 1.25 + q * .5 }, { scale: 1 }], { duration: 260 + (1 - q) * 200 }); }
      if (j < 21 && Math.abs(v) < 9) return void bertemu(); if (Math.abs(rot) > 30) tulis(j > 125 ? 'Masih jauh. Putar terus.' : j > 65 ? 'Kayaknya ada yang mendekat.' : 'Deg... deg... deg...'); if (j < 65 && j >= 21) suasana(S, 'kaget'); else suasana(S, 'biasa');
    }
  };
})();
const hatiSvgKecil = () => `<svg viewBox="-1.2 -1.1 2.4 2.2"><path d="${HATI}" fill="#ff7272"/></svg>`;

/* =============== TAHUN 1: KAMERA KENANGAN =============== */
adegan.kamera = (() => {
  let n = 0, kartu = null, cuci = 0, sibuk = false, seret = null, jam; const TARGET = 5, F = ISI.foto;
  $('mKamera').innerHTML = kameraSvg();
  const kecil = (f, i) => { const b = document.createElement('button'); b.className = 'gantung'; b.style.setProperty('--r', [-5, 4, -2, 6, -4, 3][i % 6] + 'deg'); b.innerHTML = `<i></i>${gbr(f)}`; b.setAttribute('aria-label', f.judul); b.onclick = () => lihatFoto(F.slice(0, n), i); return b; };
  function gantung(langsung) {
    if (!kartu) return; const k = kartu, i = k.i; kartu = null; clearTimeout(jam); const b = kecil(F[i], i), a = k.el.getBoundingClientRect(); $('mTali').append(b); $('mTali').scrollTo({ left: 1e5, behavior: tenang ? 'instant' : 'smooth' });
    if (langsung || tenang) { k.el.remove(); return; } b.style.visibility = 'hidden'; const c = k.el; c.style.cssText = `position:fixed;left:${a.left}px;top:${a.top}px;width:${a.width}px;margin:0;transform:none;z-index:30`; c.classList.remove('keluar'); c.classList.add('jadi'); document.body.append(c);
    setTimeout(() => { const z = b.getBoundingClientRect(), s = z.width / a.width; c.animate([{ transform: 'none' }, { transform: `translate(${z.left - a.left}px,${z.top - a.top}px) scale(${s}) rotate(-6deg)` }], { duration: 420, easing: 'cubic-bezier(.5,-.2,.3,1)', fill: 'forwards' }).onfinish = () => { c.remove(); b.style.visibility = ''; b.classList.add('ayun'); Bunyi.pop(); }; }, 60);
  }
  async function cetak() {
    if (sibuk || n >= F.length) return; sibuk = true; gantung(); const f = F[n], i = n++; Bunyi.jepret(); $('mKamera').classList.remove('jepret'); void $('mKamera').offsetWidth; $('mKamera').classList.add('jepret'); const kl = document.createElement('div'); kl.className = 'kilat'; document.body.append(kl); setTimeout(() => kl.remove(), 420);
    const el = document.createElement('div'); el.className = 'pola cetak'; el.innerHTML = `<div class="pFoto">${gbr(f, false)}<i class="gelapF"></i></div><b>${f.judul}</b><small>${ket(f)}</small>`; await tunggu(200); if (kini !== 'kamera') return; $('mCelah').replaceChildren(el); el.classList.add('keluar'); Bunyi.sinambung('gosok', .06, 900); setTimeout(() => Bunyi.sinambung('gosok', 0), 1000);
    cuci = 0; kartu = { el, i }; $('mPesan').textContent = 'Goyangkan fotonya biar cepat jadi.'; await tunggu(tenang ? 50 : 1000); sibuk = false; $('mCetak').textContent = n >= F.length ? 'Semua sudah dicetak' : 'Cetak lagi'; $('mCetak').disabled = n >= F.length;
    if (n >= TARGET) { $('mCap').hidden = false; $('mSisa').hidden = n >= F.length; $('mCetak').classList.add('krem'); }
  }
  async function sisa() { $('mSisa').hidden = true; sibuk = true; gantung(); await tunggu(500); while (n < F.length && kini === 'kamera') { const i = n++; const b = kecil(F[i], i); $('mTali').append(b); b.classList.add('ayun', 'jatuh'); $('mTali').scrollLeft = 1e5; Bunyi.ding(i); await tunggu(130); } sibuk = false; $('mPesan').textContent = 'Lengkap! Geser talinya dan ketuk foto untuk membaca catatannya.'; $('mCetak').textContent = 'Semua sudah dicetak'; $('mCetak').disabled = true; Efek.hujan({ n: 60 }); }
  $('mCetak').onclick = cetak; $('mSisa').onclick = sisa; $('mCap').onclick = () => selesai('kamera');
  let kl = 0; $('mKamera').onclick = () => { if (++kl % 4 === 3) { $('mKamera').classList.toggle('kedip'); kabar('Kameranya kedip. Katanya kalian fotogenik.'); Bunyi.pop(); } else cetak(); };
  const C = $('mCelah'); // goyangkan foto supaya gambarnya muncul
  C.addEventListener('pointerdown', e => { if (!kartu || !e.target.closest('.pola')) return; seret = { x: e.clientX, y: e.clientY, l: e.clientX, m: 0 }; kartu.el.classList.remove('keluar'); try { C.setPointerCapture(e.pointerId); } catch { } });
  C.addEventListener('pointermove', e => { if (!seret || !kartu) return; const d = Math.abs(e.clientX - seret.l); seret.m += d; seret.l = e.clientX; cuci += d * .0022; kartu.el.style.transform = `translate(${e.clientX - seret.x}px,${(e.clientY - seret.y) * .5}px) rotate(${jepit((e.clientX - seret.x) * .12, -16, 16)}deg)`; });
  const lepas = () => { if (!seret) return; const m = seret.m; seret = null; if (!kartu) return; if (m < 6 && cuci >= 1) return gantung(); kartu.el.animate([{ transform: kartu.el.style.transform }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.3,1.6,.5,1)' }); kartu.el.style.transform = ''; }; ['pointerup', 'pointercancel'].forEach(v => C.addEventListener(v, lepas));
  return {
    warna: '#ff9a8a',
    masuk() { sibuk = false; seret = null; kartu = null; $('mCelah').innerHTML = ''; if (!$('mTali').children.length || n === 0) { n = 0; $('mTali').innerHTML = ''; } },
    keluar() { clearTimeout(jam); if (kartu) gantung(true); Bunyi.sinambung('gosok', 0); },
    gerak(t, ms) { if (!kartu || cuci >= 1.2) return; cuci += ms / 3600; const g = kartu.el.querySelector('.gelapF'); g.style.opacity = jepit(1 - cuci, 0, 1); if (cuci >= 1) { cuci = 2; g.remove(); kartu.el.classList.add('jadi'); Bunyi.ding(kartu.i); const [x, y] = tengah(kartu.el); Efek.semburan(x, y, { n: 16, jenis: ['bintang'], warna: ['#ffcf5c', '#fff2db'], kuat: 5 }); $('mPesan').textContent = n < TARGET ? `Jadi! ${TARGET - n} foto lagi untuk capnya.` : 'Cap paspornya sudah siap. Mau cetak terus juga boleh.'; if (!seret) jam = setTimeout(() => gantung(), 2600); } }
  };
})();

/* =============== TAHUN 1: TOPLES BINTANG =============== */
adegan.toples = (() => {
  const c = $('oKanvas'), x = c.getContext('2d'); let w = 0, h = 0, J = { x: 0, y: 0, a: 80, b: 100, r: 13 }, B = [], loncat = null, seret = null, urut = [], jumlah = 0, guncangan = 0, tx = 0, ty = 0; const TARGET = 5, W = [['#ffcf5c', '#f0a93a'], ['#ff7272', '#d8455c'], ['#62b0ff', '#2f74d6'], ['#7fdcb9', '#3fae8f'], ['#ff9ac0', '#dd6694'], ['#fff2db', '#dcc39c']];
  const kocokUrut = () => { urut = ISI.alasan.map((_, i) => i).filter(i => i !== ISI.alasan.length - 1).sort(() => Math.random() - .5); urut.push(ISI.alasan.length - 1); }; // alasan terakhir selalu jadi penutup
  function isi() { B = Array.from({ length: ISI.alasan.length - jumlah % ISI.alasan.length }, (_, i) => { const px = J.x + acak(-.7, .7) * J.a, py = J.y + acak(-.6, .7) * J.b; return { x: px, y: py, ox: px, oy: py, s: acak(0, 6.3), w: W[i % 6], m: i % 3 === 0 }; }); }
  function ukur() { const s = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight; if (!w) return; c.width = w * s; c.height = h * s; x.setTransform(s, 0, 0, s, 0, 0); const b = Math.min(h * .29, w * .4, 200), a = b * .74; J = { a, b, r: a * .175, x: w / 2, y: h - b - h * .05, x0: w / 2, y0: h - b - h * .05 }; tx = J.x0; ty = J.y0; isi(); }
  function ambil(px, py) {
    if (loncat) return; if (!B.length) { kocokUrut(); jumlah = 0; isi(); kabar('Toplesnya aku isi lagi. Sayangnya memang nggak habis-habis.'); return; }
    let k = 0, m = 1e9; B.forEach((b, i) => { const d = Math.hypot(b.x - (px ?? J.x), b.y - (py ?? J.y - J.b)); if (d < m) { m = d; k = i; } }); const b = B.splice(k, 1)[0]; loncat = { ...b, t: 0, x0: b.x, y0: b.y }; $('oKertas').classList.remove('buka'); Bunyi.pop();
  }
  function bukaKertas() {
    const i = urut[jumlah++ % urut.length]; $('oKertas').innerHTML = `<p></p><small></small>`; $('oKertas').firstChild.textContent = ISI.alasan[i]; $('oKertas').lastChild.textContent = `Alasan ${jumlah} dari ${ISI.alasan.length}`; $('oKertas').style.setProperty('--k', loncat.w[0]); void $('oKertas').offsetWidth; $('oKertas').classList.add('buka'); Bunyi.kertas(); Bunyi.ding(jumlah); const [a, b] = tengah($('oKertas')); Efek.semburan(a, b, { n: 18, jenis: ['bintang'], warna: [loncat.w[0], '#fff2db'] }); loncat = null;
    if (jumlah >= TARGET) $('oCap').hidden = false; $('oPesan').textContent = jumlah < TARGET ? `Ambil ${TARGET - jumlah} lagi untuk capnya.` : B.length ? 'Capnya sudah siap. Sisanya boleh dibaca semua.' : 'Toplesnya habis. Sayangnya nggak.';
  }
  const kocok = (k = 1) => { guncangan = 26 * k; };
  const P = $('oPanggung'); P.addEventListener('pointerdown', e => { const r = c.getBoundingClientRect(); seret = { x: e.clientX, y: e.clientY, m: 0, jx: tx - J.x0, jy: ty - J.y0, px: e.clientX - r.left, py: e.clientY - r.top }; try { P.setPointerCapture(e.pointerId); } catch { } });
  P.addEventListener('pointermove', e => { if (!seret) return; const dx = e.clientX - seret.x, dy = e.clientY - seret.y; seret.m = Math.max(seret.m, Math.hypot(dx, dy)); if (seret.m > 8) { tx = J.x0 + jepit(seret.jx + dx, -w / 2 + J.a, w / 2 - J.a); ty = J.y0 + jepit(seret.jy + dy, -h * .22, h * .04); } });
  P.addEventListener('pointerup', () => { if (seret && seret.m <= 8) ambil(seret.px, seret.py); seret = null; tx = J.x0; ty = J.y0; }); P.addEventListener('pointercancel', () => { seret = null; tx = J.x0; ty = J.y0; });
  $('oAmbil').onclick = () => ambil(); $('oCap').onclick = () => selesai('toples');
  // kalau dibuka langsung di HP, toplesnya bisa dikocok dengan menggoyangkan HP
  let gerakAktif = false; const goyang = e => { const a = e.acceleration || {}; if (kini === 'toples' && Math.hypot(a.x || 0, a.y || 0, a.z || 0) > 13) kocok(1.2); };
  $('oKocok').onclick = async () => { kocok(1.3); if (mandiri && !gerakAktif && window.DeviceMotionEvent) { gerakAktif = true; try { if (!DeviceMotionEvent.requestPermission || await DeviceMotionEvent.requestPermission() === 'granted') addEventListener('devicemotion', goyang); } catch { } } };
  function bintang(b, r) { x.save(); x.translate(b.x, b.y); x.rotate(b.s); x.scale(r * 1.22, r * 1.22); x.lineJoin = 'round'; x.lineWidth = .42; x.strokeStyle = x.fillStyle = b.w[0]; const p = bintangLunak; x.stroke(p); x.fill(p); x.fillStyle = b.w[1]; x.globalAlpha *= .55; x.fill(sisiBintang); x.globalAlpha = 1; if (b.m) { x.fillStyle = '#1c1546'; x.beginPath(); x.arc(-.24, .02, .1, 0, 7); x.arc(.24, .02, .1, 0, 7); x.fill(); x.lineWidth = .09; x.strokeStyle = '#1c1546'; x.beginPath(); x.arc(0, .12, .16, .3, 2.84); x.stroke(); } x.restore(); }
  const bintangLunak = new Path2D(bintangPath(0, 0, .82, .47)), sisiBintang = new Path2D('M0-.82.27-.38.780-.25.450.150.480.660 0 .470z');
  function langkah() {
    const { a, b, r } = J, dasar = J.y + b - r - 3, k = a * .42; // k: lengkung sudut bawah
    for (const s of B) { const vx = (s.x - s.ox) * .985, vy = (s.y - s.oy) * .985; s.ox = s.x; s.oy = s.y; s.x += vx; s.y += vy + .32; }
    for (let i = 0; i < 6; i++) {
      for (let p = 0; p < B.length; p++) for (let q = p + 1; q < B.length; q++) { const A = B[p], C = B[q], dx = C.x - A.x, dy = C.y - A.y, d2 = dx * dx + dy * dy, m = r * 2; if (d2 < m * m && d2 > .01) { const d = Math.sqrt(d2), f = (m - d) / d * .5; A.x -= dx * f; A.y -= dy * f; C.x += dx * f; C.y += dy * f; } }
      for (const s of B) { const kiri = J.x - a + r + 3, kanan = J.x + a - r - 3; if (s.x < kiri) s.x = kiri; if (s.x > kanan) s.x = kanan; if (s.y > dasar) s.y = dasar; const atas = J.y - b + r + 4; if (s.y < atas) s.y = atas; if (s.y > dasar - k + r) { const cx = s.x < J.x ? kiri + k - r : kanan - k + r, cy = dasar - k + r; if ((s.x < J.x) === (s.x < cx) && (s.x > J.x) === (s.x > cx)) { const dx = s.x - cx, dy = s.y - cy, d = Math.hypot(dx, dy), m = k - r; if (d > m && d > 0) { s.x = cx + dx / d * m; s.y = cy + dy / d * m; } } } }
    } for (const s of B) s.s += (s.x - s.ox) * .05;
  }
  return {
    langit: true, warna: '#b8a8ff', ukur,
    masuk() { if (!urut.length) kocokUrut(); ukur(); loncat = null; seret = null; $('oKertas').className = ''; $('oKertas').innerHTML = ''; },
    gerak(t, ms, dt) {
      if (guncangan > .3) { J.x += Math.sin(t / 26) * guncangan * .5; J.y += Math.cos(t / 21) * guncangan * .3 - guncangan * .12; guncangan *= .93 ** dt; if (Math.random() < .3) Bunyi.klik(); } J.x += (tx - J.x) * (1 - .7 ** dt); J.y += (ty - J.y) * (1 - .7 ** dt);
      for (let i = 0; i < Math.min(3, Math.max(1, Math.round(dt))); i++) langkah(); x.clearRect(0, 0, w, h); const { a, b } = J, X = J.x, Y = J.y, k = a * .42, kemiringan = jepit((tx - J.x) * .004, -.2, .2);
      x.save(); x.translate(X, Y + b); x.rotate(kemiringan); x.translate(-X, -Y - b); x.globalAlpha = .25; x.fillStyle = '#0b0f3d'; x.beginPath(); x.ellipse(X, Y + b + 6, a * 1.05, a * .15, 0, 0, 7); x.fill(); x.globalAlpha = 1;
      const badan = new Path2D(`M${X - a} ${Y - b + 26}q0-26 24-26h${a * 2 - 48}q24 0 24 26V${Y + b - k}q0 ${k}-${k} ${k}H${X - a + k}q-${k} 0-${k}-${k}z`); x.fillStyle = '#dff1ff33'; x.fill(badan); for (const s of B) bintang(s, J.r); x.fillStyle = '#ffffff1f'; x.fill(badan); x.lineWidth = 5; x.strokeStyle = '#ffffffc0'; x.stroke(badan);
      x.lineCap = 'round'; x.lineWidth = 9; x.strokeStyle = '#ffffffb0'; x.beginPath(); x.moveTo(X - a + 19, Y - b + 46); x.lineTo(X - a + 19, Y + b * .3); x.stroke(); x.lineWidth = 6; x.beginPath(); x.moveTo(X - a + 19, Y + b * .44); x.lineTo(X - a + 19, Y + b * .52); x.stroke();
      const tutupY = loncat ? -46 : 0; x.save(); x.translate(X, Y - b - 6 + tutupY); x.rotate(loncat ? .22 : 0); x.fillStyle = '#e9a063'; x.beginPath(); x.roundRect(-a * .84, -20, a * 1.68, 24, 9); x.fill(); x.fillStyle = '#c97c43'; x.beginPath(); x.roundRect(a * .3, -20, a * .54, 24, 9); x.fill(); x.restore();
      const Ly = Y + b * .3; x.fillStyle = '#fff2db'; x.save(); x.translate(X, Ly); x.rotate(-.05); x.beginPath(); x.roundRect(-a * .62, -17, a * 1.24, 38, 8); x.fill(); x.fillStyle = '#1c1546'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 20px ' + HURUF_TULIS; x.font = `700 ${20 * a * 1.1 / x.measureText('Alasan aku sayang kamu').width}px ${HURUF_TULIS}`; x.fillText('Alasan aku sayang kamu', 0, 3); x.restore(); x.restore();
      if (loncat) { loncat.t += ms / 640; const p = Math.min(1, loncat.t), kr = $('oKertas').getBoundingClientRect(), cr = c.getBoundingClientRect(), ax = w / 2, ay = kr.top - cr.top + kr.height / 2, q = 1 - p; const mx = X, my = Y - b - 90; loncat.x = q * q * loncat.x0 + 2 * q * p * mx + p * p * ax; loncat.y = q * q * loncat.y0 + 2 * q * p * my + p * p * ay; loncat.s += .2 * dt; bintang(loncat, J.r * (1 + p * 1.5)); if (p >= 1) bukaKertas(); }
    }
  };
})();

/* =============== TAHUN 2: KEPINGAN (PUZZLE) =============== */
adegan.kepingan = (() => {
  const P = $('gPanggung'), K = 3, foto = new Image(); let B = 300, s = 100, tb = 22, papan, keping = [], z = 5, sisi, pegang = null, usai = false, bx = 0, by = 0;
  function tepi(q, l, t) { if (!t) return q.lineTo(l, 0); const h = -t * l * .25; q.lineTo(l * .37, 0); q.bezierCurveTo(l * .46, h * .04, l * .27, h * .98, l * .5, h); q.bezierCurveTo(l * .73, h * .98, l * .54, h * .04, l * .63, 0); q.lineTo(l, 0); }
  function bentuk(q, r, k) { q.beginPath(); q.save(); q.translate(tb, tb); q.moveTo(0, 0); tepi(q, s, sisi.h[r][k] * -1); q.translate(s, 0); q.rotate(Math.PI / 2); tepi(q, s, sisi.v[r][k + 1]); q.translate(s, 0); q.rotate(Math.PI / 2); tepi(q, s, sisi.h[r + 1][k]); q.translate(s, 0); q.rotate(Math.PI / 2); tepi(q, s, sisi.v[r][k] * -1); q.closePath(); q.restore(); }
  function buat() {
    const w = P.clientWidth, h = P.clientHeight; if (!w) return; const lebar = w > h * 1.15; B = Math.floor(Math.min(lebar ? w * .42 : w - 36, lebar ? h - 16 : h * .56, 460) / K) * K; s = B / K; tb = Math.ceil(s * .27); bx = (w - B) / 2; by = lebar ? (h - B) / 2 : 4; const D = Math.min(devicePixelRatio || 1, 2);
    const rnd = () => Math.random() < .5 ? 1 : -1; sisi = { h: Array.from({ length: K + 1 }, (_, r) => Array.from({ length: K }, () => r % K ? rnd() : 0)), v: Array.from({ length: K }, () => Array.from({ length: K + 1 }, (_, k) => k % K ? rnd() : 0)) };
    P.innerHTML = `<div id="gPapan" style="left:${bx}px;top:${by}px;width:${B}px;height:${B}px"><svg viewBox="0 0 100 100" aria-hidden="true">${hatiSvg(50, 51, 33, '#e8b45a', 'opacity=".5"')}</svg></div>`; papan = P.firstChild; keping = []; z = 5; usai = false;
    const [, pv] = (FOTO.bangkuhati.pos || '50% 50%').split(' ').map(parseFloat), iw = foto.naturalWidth, sy = (foto.naturalHeight - iw) * pv / 100, slot = Array.from({ length: K * K }, (_, i) => i).sort(() => Math.random() - .5);
    for (let r = 0; r < K; r++) for (let k = 0; k < K; k++) {
      const el = document.createElement('canvas'), u = s + tb * 2, q = el.getContext('2d'); el.width = u * D; el.height = u * D; el.style.width = el.style.height = u + 'px'; el.className = 'keping'; q.scale(D, D);
      q.save(); bentuk(q, r, k); q.clip(); q.drawImage(foto, 0, sy, iw, iw, tb - k * s, tb - r * s, B, B); q.restore(); bentuk(q, r, k); q.lineWidth = 2.4; q.strokeStyle = '#ffffff90'; q.stroke(); q.lineWidth = 1; q.strokeStyle = '#1c154655'; q.stroke();
      const n = slot[r * K + k], px = lebar ? (n % 2 ? bx + B + 14 + acak(0, Math.max(4, w - bx - B - u - 24)) : acak(6, Math.max(8, bx - u - 14))) : 4 + (n % 5) * ((w - u - 8) / 4), py = lebar ? acak(4, h - u - 4) : by + B - tb * .6 + (n < 5 ? 0 : 1) * Math.min(s * .92, h - by - B - u + tb * .6) + acak(-3, 3);
      const p = { el, x: jepit(px, -tb * .5, w - u + tb * .5), y: jepit(py, 0, h - u + tb * .5), tx: bx + k * s - tb, ty: by + r * s - tb, a: acak(-14, 14), pas: false }; el.style.zIndex = z++; keping.push(p); P.append(el); atur(p); if (!tenang) el.animate([{ opacity: 0, scale: .3 }, { opacity: 1, scale: 1 }], { duration: 420, delay: n * 60, fill: 'backwards', easing: 'cubic-bezier(.3,1.6,.5,1)' });
    }
  }
  const atur = p => p.el.style.transform = `translate(${p.x}px,${p.y}px) rotate(${p.a}deg)`;
  function pasang(p, halus) { p.pas = true; if (halus) p.el.animate([{ transform: p.el.style.transform }, { transform: `translate(${p.tx}px,${p.ty}px)` }], { duration: 380, easing: 'cubic-bezier(.3,1.3,.5,1)' }); p.x = p.tx; p.y = p.ty; p.a = 0; p.el.style.zIndex = 1; p.el.classList.add('pas'); atur(p); const n = keping.filter(q => q.pas).length; Bunyi.pop(); Bunyi.ding(n); const r = P.getBoundingClientRect(); Efek.semburan(r.left + p.tx + tb + s / 2, r.top + p.ty + tb + s / 2, { n: 10, jenis: ['hati'], warna: ['#ff7272', '#fff2db'], kuat: 4 }); $('gPesan').textContent = n < 9 ? `${9 - n} keping lagi.` : 'Pas semua!'; if (n === 9) tuntas(); }
  async function tuntas() { usai = true; await tunggu(400); papan.classList.add('utuh'); keping.forEach((p, i) => p.el.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(1.5)' }, { filter: 'brightness(1)' }], { duration: 420, delay: i * 60 })); Bunyi.hore(); const [x, y] = tengah(papan); Efek.kembangApi(x, y, 'hati', ['#ff7272']); await tunggu(1900); if (kini === 'kepingan') selesai('kepingan'); }
  P.addEventListener('pointerdown', e => { const p = keping.find(q => q.el === e.target); if (!p || p.pas || usai) return; const r = P.getBoundingClientRect(); // lewati bagian kosong di pinggir keping
    const lx = e.clientX - r.left, ly = e.clientY - r.top, dekat = keping.filter(q => !q.pas).map(q => ({ q, d: Math.hypot(q.x + tb + s / 2 - lx, q.y + tb + s / 2 - ly), z: +q.el.style.zIndex })).filter(o => o.d < s * .62).sort((a, b) => b.z - a.z)[0]; const k = dekat ? dekat.q : p; pegang = { p: k, dx: lx - k.x, dy: ly - k.y }; k.a = 0; k.el.style.zIndex = ++z; k.el.classList.add('angkat'); Bunyi.klik(); try { P.setPointerCapture(e.pointerId); } catch { } });
  P.addEventListener('pointermove', e => { if (!pegang) return; const r = P.getBoundingClientRect(), p = pegang.p; p.x = jepit(e.clientX - r.left - pegang.dx, -tb, P.clientWidth - s - tb); p.y = jepit(e.clientY - r.top - pegang.dy, -tb, P.clientHeight - s - tb); atur(p); });
  ['pointerup', 'pointercancel'].forEach(n => P.addEventListener(n, () => { if (!pegang) return; const p = pegang.p; pegang = null; p.el.classList.remove('angkat'); if (Math.hypot(p.x - p.tx, p.y - p.ty) < s * .34) pasang(p, true); }));
  $('gBantu').onclick = () => { const p = keping.find(q => !q.pas); if (p && !usai) pasang(p, true); };
  return { warna: '#ffd873', ukur() { if (!usai && foto.complete) buat(); }, masuk() { $('gPesan').textContent = 'Seret tiap keping ke tempatnya.'; if (foto.src) buat(); else { foto.onload = buat; foto.src = 'img/bangkuhati.jpg'; } } };
})();

/* =============== TAHUN 2: JUNGKAT-JUNGKIT =============== */
adegan.jungkat = (() => {
  let i = 0, beda = 0, a = 0, va = 0, tuju = 0, sibuk = false, usai = false;
  document.querySelector('.jAwan').innerHTML = [0, 1, 2].map(() => awanSvg()).join('');
  function tanya() { const q = ISI.siapa[i], el = $('jTanya'); el.textContent = q.tanya; if (!tenang) el.animate([{ scale: .7, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 360, easing: 'cubic-bezier(.3,1.6,.5,1)' }); $('jPilihS').disabled = $('jPilihT').disabled = false; suasana($('jS'), 'biasa'); suasana($('jT'), 'biasa'); }
  async function jawab(w) {
    if (sibuk || usai) return; sibuk = true; $('jPilihS').disabled = $('jPilihT').disabled = true; const akhir = i === ISI.siapa.length - 1, el = $(w === 's' ? 'jS' : 'jT'), lain = $(w === 's' ? 'jT' : 'jS'); beda += w === 's' ? -1 : 1; Bunyi.pop();
    const [x, y] = tengah(el), berat = document.createElement('div'); berat.className = 'berat'; berat.innerHTML = hatiSvgKecil(); berat.style.left = x + 'px'; berat.style.top = y + 'px'; document.body.append(berat); await berat.animate([{ transform: `translate(-50%,-${y + 80}px)` }, { transform: 'translate(-50%,-60%)' }], { duration: tenang ? 10 : 480, easing: 'cubic-bezier(.6,0,.9,.5)' }).finished; berat.remove(); Bunyi.cap(); Efek.semburan(x, y, { n: 16, jenis: ['hati'], warna: ['#ff7272', '#ff9ac0'] });
    tuju = akhir ? 0 : jepit((w === 's' ? -1 : 1) * (7 + Math.abs(beda) * 2.2), -16, 16); va += w === 's' ? -2.2 : 2.2; suasana(el, akhir ? 'cinta' : pilih(['manyun', 'kaget', 'senang'])); suasana(lain, akhir ? 'cinta' : 'senang'); if (!tenang) lain.firstElementChild.animate([{ translate: '0 0' }, { translate: '0 -60px' }, { translate: '0 0' }], { duration: 620, easing: 'ease-out' });
    const b = $('jBalon'); b.textContent = ISI.siapa[i][w]; b.hidden = false; b.className = 'balon'; const pr = $('jPanggung').getBoundingClientRect(), er = el.getBoundingClientRect(), kx = er.left - pr.left + er.width / 2, bw = b.offsetWidth, bx = jepit(kx - bw / 2, 10, pr.width - bw - 10); b.style.left = bx + 'px'; b.style.top = Math.max(4, er.top - pr.top - b.offsetHeight - er.height * .12) + 'px'; b.style.setProperty('--ekor', jepit(kx - bx, 26, bw - 26) + 'px'); await tunggu(akhir ? 2600 : 2100); if (kini !== 'jungkat') return; b.hidden = true; i++;
    if (akhir) { usai = true; $('jTanya').textContent = 'Lihat, jungkat-jungkitnya seimbang.'; Efek.kembangApi(...tengah($('jPapan')), 'hati', ['#ff5c6e']); Bunyi.hore(); await tunggu(1700); if (kini === 'jungkat') selesai('jungkat'); } else { sibuk = false; tanya(); }
  }
  $('jPilihS').onclick = () => jawab('s'); $('jPilihT').onclick = () => jawab('t'); $('jPilihS').textContent = ISI.dari; $('jPilihT').textContent = ISI.untuk;
  return { warna: '#9fd8ff', masuk() { i = 0; beda = 0; a = 0; va = 0; tuju = 0; sibuk = false; usai = false; $('jBalon').hidden = true; $('jS').innerHTML = orang('s', { pose: 'duduk' }); $('jT').innerHTML = orang('t', { pose: 'duduk' }); tanya(); }, gerak(t, ms, dt) { va += (tuju - a) * .022 * dt; va *= .94 ** dt; a += va * dt; $('jPapan').style.transform = `rotate(${a}deg)`; } };
})();

/* =============== TAHUN 2: TERBANG BARENG =============== */
adegan.terbang = (() => {
  const c = $('fKanvas'), x = c.getContext('2d'); let w = 0, h = 0, D = [], main = false, jarak = 0, panjang = 1, laju = 200, skor = 0, target = 30, ry = 0, ty = 0, rx = 0, kx = 0, kr = 90, kebal = 0, magnet = 0, lat = [], tombol = {}, gagal = 0, mantap = 0, tamat = false; const A = { batu: null, awan: null };
  const HURUF = { 3: ['11110', '00001', '00001', '01110', '00001', '00001', '11110'], S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'], T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'], h: ['00000', '01010', '11111', '11111', '01110', '00100', '00000'] };
  function rute() {
    D = []; const g = jepit(h * .056, 28, 44), m = h * .54, am = h * .2; let X = w * 1.15; const t = (dx, y, j = 'hati') => D.push({ x: X + dx, y: jepit(y, 90, h - 50), j, p: acak(0, 6) }), sela = f => { X += w * f; };
    const rintang = (dx, j, y) => D.push({ x: X + dx, y: y ?? acak(h * .24, h * .84), j, p: acak(0, 6), v: j === 'batu' ? acak(20, 70) : 0 });
    for (let i = 0; i < 13; i++) t(i * g * 1.2, m + Math.sin(i * .55) * am); X += g * 15.6; rintang(w * .12, 'awan', h * .34); sela(.3);
    for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283, R = g * 3.1; t(R + 16 * Math.sin(a) ** 3 / 16 * R, m - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16 * R); } t(g * 3.1, m, 'magnet'); X += g * 6.2; sela(.22); rintang(0, 'batu', h * .3); rintang(w * .16, 'awan', h * .74); sela(.32);
    for (let i = 0; i < 10; i++) { t(i * g * 1.2, m - am * .8); t(i * g * 1.2, m + am * .8); } rintang(g * 5, 'awan', m); X += g * 12; sela(.26); rintang(0, 'batu'); sela(.24);
    const huruf = k => { HURUF[k].forEach((b, r) => [...b].forEach((v, q) => { if (v === '1') t(q * g * .98, m + (r - 3) * g * .98); })); X += g * 6.2; }; huruf('3'); sela(.2); rintang(0, 'awan', h * .3); rintang(w * .1, 'batu', h * .7); sela(.32); t(0, m, 'magnet'); sela(.12);
    huruf('S'); huruf('h'); huruf('T'); sela(.4); D.push({ x: X + w * .1, y: m, j: 'tujuan', p: 0 }); panjang = X + w * .1 - rx;
  }
  function ukur() { const s = Math.min(devicePixelRatio || 1, 2), lw = w, lh = h; w = c.clientWidth; h = c.clientHeight; if (!w) return; c.width = w * s; c.height = h * s; x.setTransform(s, 0, 0, s, 0, 0); rx = w * (w < 700 ? .2 : .24); laju = jepit(w * .34, 185, 340); lat = Array.from({ length: 46 }, () => ({ x: acak(0, w), y: acak(0, h), z: acak(.12, .5) })); if (main && (lw !== w || lh !== h)) rute(); if (!main) { ry = ty = h * .5; } }
  function layar(judul, pesan, tbl) { $('fMulai').hidden = false; $('fJudul').textContent = judul; $('fPesan').textContent = pesan; $('fMain').textContent = tbl; }
  function mulai() { main = true; tamat = false; jarak = 0; skor = 0; kebal = 0; magnet = 0; mantap = 0; ry = ty = h * .5; rute(); $('fMulai').hidden = true; tulis(); Bunyi.pop(); }
  const tulis = () => { $('fAngka').textContent = skor; $('fTarget').textContent = `dari ${target}`; $('fSkor').classList.toggle('cukup', skor >= target); };
  async function sampai() {
    main = false; tamat = true; const b = skor >= target; await tunggu(1500); if (kini !== 'terbang') return; if (b) { Bunyi.hore(); Efek.kembangApi(w * .6, h * .4, 'hati', ['#ff7272']); Efek.hujan({ jenis: ['hati'], n: 60, warna: ['#ff7272', '#ff9ac0', '#fff2db'] }); await tunggu(1500); if (kini === 'terbang') selesai('terbang'); layar('Terbang bareng', `Tadi terkumpul ${skor} hati. Mau terbang lagi?`, 'Terbang lagi'); }
    else { gagal++; const lama = target; target = Math.max(12, target - 8); layar('Hampir!', `Baru ${skor} dari ${lama} hati. Targetnya aku turunkan jadi ${target}, ya.`, 'Coba lagi'); }
  }
  $('fMain').onclick = mulai; $('fHati').innerHTML = hatiSvgKecil(); $('fRoket').innerHTML = roket();
  const S = $('terbang'), arah = e => { if (main) ty = jepit(e.clientY, 70, h - 40); }; S.addEventListener('pointermove', arah); S.addEventListener('pointerdown', arah);
  addEventListener('keydown', e => { if (kini === 'terbang' && main && /^Arrow(Up|Down)$/.test(e.key)) { tombol[e.key] = 1; e.preventDefault(); } }); addEventListener('keyup', e => delete tombol[e.key]);
  function lukis(o, X, t) {
    const y = o.y + Math.sin(t / 420 + o.p) * 4; x.save(); x.translate(X, y);
    if (o.j === 'hati') { x.rotate(Math.sin(t / 500 + o.p) * .18); x.scale(13, 13); x.fillStyle = '#ff6478'; x.fill(jejakHati); x.fillStyle = '#ffb3bd'; x.beginPath(); x.ellipse(-.42, -.42, .17, .26, .6, 0, 7); x.fill(); }
    else if (o.j === 'magnet') { x.scale(1.15 + Math.sin(t / 200) * .1, 1.15 + Math.sin(t / 200) * .1); x.fillStyle = '#ffcf5c55'; x.beginPath(); x.arc(0, 0, 30, 0, 7); x.fill(); x.rotate(t / 900); x.scale(19, 19); x.fillStyle = '#ffcf5c'; x.fill(jejakBintang); }
    else if (o.j === 'batu') { x.rotate(t / 700 + o.p); x.fillStyle = '#c3b4d6'; x.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, r = 27 * (i % 2 ? .86 : 1.05); x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } x.fill(); x.fillStyle = '#9484ad'; x.beginPath(); x.arc(-8, -6, 7, 0, 7); x.arc(10, 6, 5, 0, 7); x.arc(-3, 13, 4, 0, 7); x.fill(); }
    else if (o.j === 'awan') { x.fillStyle = '#aeb8ea'; x.beginPath(); x.arc(-26, 6, 20, 0, 7); x.arc(0, -8, 27, 0, 7); x.arc(28, 5, 20, 0, 7); x.roundRect(-42, 2, 86, 24, 12); x.fill(); x.fillStyle = '#8b96d3'; x.beginPath(); x.roundRect(-40, 15, 82, 11, 6); x.fill(); x.fillStyle = '#1c1546'; x.beginPath(); x.arc(-9, -4, 3.4, 0, 7); x.arc(10, -4, 3.4, 0, 7); x.fill(); x.strokeStyle = '#1c1546'; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(-15, -13); x.lineTo(-5, -9); x.moveTo(16, -13); x.lineTo(6, -9); x.moveTo(-5, 9); x.quadraticCurveTo(0, 4, 6, 9); x.stroke(); }
    else if (o.j === 'tujuan') { const R = jepit(h * .16, 60, 120); x.fillStyle = '#ffb35c'; x.beginPath(); x.arc(R * .9, 0, R, 0, 7); x.fill(); x.fillStyle = '#e8864a'; x.beginPath(); x.ellipse(R * .7, -R * .3, R * .34, R * .1, 0, 0, 7); x.ellipse(R * 1.1, R * .3, R * .4, R * .11, 0, 0, 7); x.fill(); x.fillStyle = '#fff2db'; x.fillRect(R * .86, -R * 1.62, 5, R * .66); x.fillStyle = '#ff7272'; x.beginPath(); x.moveTo(R * .86, -R * 1.62); x.lineTo(R * 1.5, -R * 1.42); x.lineTo(R * .86, -R * 1.2); x.fill(); }
    x.restore();
  }
  return {
    warna: '#ffb35c', ukur,
    masuk() { main = false; tamat = false; target = gagal ? target : 30; ukur(); layar('Terbang bareng', 'Geser jari ke atas dan ke bawah. Kumpulkan 30 hati, hindari awan galak dan batu. Bintang kuning menarik semua hati di dekat kita.', 'Terbang'); skor = 0; tulis(); $('fJalan').firstChild.style.width = 0; },
    keluar() { main = false; Bunyi.sinambung('mesin', 0); },
    gerak(t, ms, dt) {
      const p = main || tamat ? jepit(jarak / panjang, 0, 1) : 0, g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1a2270'); g.addColorStop(1, '#4353bd'); x.fillStyle = g; x.fillRect(0, 0, w, h); if (p > 0) { x.globalAlpha = p; const f = x.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4a78d8'); f.addColorStop(.6, '#ff9a86'); f.addColorStop(1, '#ffd08a'); x.fillStyle = f; x.fillRect(0, 0, w, h); x.globalAlpha = 1; }
      const v = main ? laju * ms / 1000 : ms * .03; x.fillStyle = '#fff2db'; for (const s of lat) { s.x -= v * s.z; if (s.x < -4) { s.x = w + 4; s.y = acak(0, h); } x.globalAlpha = (1 - p * .7) * (.3 + s.z); x.beginPath(); x.arc(s.x, s.y, .8 + s.z * 2.6, 0, 7); x.fill(); } x.globalAlpha = 1;
      for (const [f, wr, tg] of [[.22, '#ffffff14', .2], [.42, '#ffffff22', .12]]) { x.fillStyle = wr; x.beginPath(); x.moveTo(0, h); const o = (main || tamat ? jarak : t * .03) * f; for (let a = 0; a <= w + 20; a += 20) x.lineTo(a, h * (1 - tg) - Math.sin((a + o) / 90) * h * .03 - Math.sin((a + o) / 37) * h * .012); x.lineTo(w, h); x.fill(); }
      if (tombol.ArrowUp) ty = jepit(ty - 8 * dt, 70, h - 40); if (tombol.ArrowDown) ty = jepit(ty + 8 * dt, 70, h - 40); const ly = ry; if (!tamat) ry += ((main ? ty : h * .5 + Math.sin(t / 700) * 12) - ry) * (1 - .86 ** dt);
      if (main) {
        jarak += v; kebal -= ms; magnet -= ms; Bunyi.sinambung('mesin', .05, 420); $('fJalan').firstChild.style.width = p * 100 + '%'; const b = c.getBoundingClientRect();
        D = D.filter(o => {
          const X = o.x - jarak; if (X < -90) return false; if (X > w + 140) return true; if (o.v) o.y += Math.sin(t / 600 + o.p) * o.v * ms / 1000; const dx = X - rx, dy = o.y - ry, d = Math.hypot(dx, dy); if (magnet > 0 && o.j === 'hati' && d < 210 && dx > -80) { o.x -= dx * .13 * dt; o.y -= dy * .13 * dt; }
          if (o.j === 'hati' && d < 44) { skor++; mantap++; tulis(); Bunyi.ding(mantap % 10, .11); Efek.semburan(b.left + X, b.top + o.y, { n: 5, jenis: ['hati'], warna: ['#ff7272', '#ffb3bd'], kuat: 3, u: [3, 7] }); return false; }
          if (o.j === 'magnet' && d < 54) { magnet = 5200; Bunyi.hore(); Efek.semburan(b.left + X, b.top + o.y, { n: 20, jenis: ['bintang'], warna: ['#ffcf5c'] }); return false; }
          if ((o.j === 'batu' || o.j === 'awan') && d < 50 && kebal <= 0) { kebal = 1500; mantap = 0; const h0 = Math.min(3, skor); skor -= h0; tulis(); Bunyi.salah(); guncang(S, 9); $('fRoket').firstElementChild.animate([{ rotate: '0deg' }, { rotate: '360deg' }], 600); Efek.semburan(b.left + rx, b.top + ry, { n: 6 + h0 * 3, jenis: ['hati'], warna: ['#9a93b8', '#ff7272'], kuat: 6 }); }
          if (o.j === 'tujuan' && X < rx + jepit(h * .16, 60, 120) * .4 + 60) { sampai(); } return true;
        });
        if (Math.random() < .5 * dt) Efek.satu({ j: 'titik', x: b.left + rx - 44, y: b.top + ry + acak(-7, 7), vx: -acak(2, 5), vy: acak(-.6, .6), u: acak(4, 9), dl: .04, w: pilih(['#ffcf5c', '#ff9d4a', '#fff2db']) });
      }
      if (magnet > 0 && main) { x.strokeStyle = '#ffcf5c'; x.globalAlpha = .35 + .2 * Math.sin(t / 90); x.lineWidth = 3; x.beginPath(); x.arc(rx, ry, 62 + Math.sin(t / 130) * 6, 0, 7); x.stroke(); x.globalAlpha = 1; } if (main || tamat) for (const o of D) { const X = o.x - jarak; if (X > -120 && X < w + 220) lukis(o, X, t); }
      const pl = tamat && D.find(o => o.j === 'tujuan'), R = jepit(h * .16, 60, 120); if (pl) { kx += (pl.x - jarak + R * .5 - kx) * (1 - .95 ** dt); ry += (pl.y - R * 1.02 - 30 - ry) * (1 - .9 ** dt); kr += (0 - kr) * (1 - .95 ** dt); } else { kx = rx; kr = 90 + jepit((ry - ly) * 3.2, -26, 26); }
      $('fRoket').style.transform = `translate(${kx}px,${ry}px) translate(-50%,-50%) rotate(${kr}deg) scale(${w < 700 ? 1 : 1.25})`; $('fRoket').style.opacity = kebal > 0 && main ? .55 + .4 * Math.sin(t / 50) : 1;
    }
  };
})();

/* =============== TAHUN 3: GUNUNG REVISI =============== */
adegan.revisi = (() => {
  let sisa = 0, tahap = 0, topi = [], cap; const M = ISI.revisi, TT = $('rTumpuk');
  semua('.rLap').forEach(e => e.innerHTML = laptopSvg()); document.querySelector('.rDinding').innerHTML = dindingSvg();
  const lembar = (i, atas) => `<div class="lembar" style="--n:${i};--r:${[-2, 1.5, -1, 2.4, -2.6, .8][i % 6]}deg">${atas ? `<b>Skripsi</b><span>${M[M.length - 1 - i] || ''}</span><hr><hr><hr>` : ''}</div>`;
  function tumpuk() { TT.innerHTML = Array.from({ length: sisa }, (_, i) => lembar(i, i === sisa - 1)).join(''); $('rBar').firstChild.style.width = (1 - sisa / M.length) * 100 + '%'; }
  function pengesahan() { TT.innerHTML = '<div class="lembar sah" style="--n:0;--r:-1deg"><b>Lembar pengesahan</b><hr><hr><i id="rKotak"></i></div>'; $('rPesan').textContent = 'Tinggal satu tanda tangan lagi. Ketuk untuk memberi cap.'; tahap = 1; }
  async function ketuk() {
    if (tahap === 0) {
      const el = TT.lastElementChild; if (!el) return; const k = document.createElement('div'), r = el.getBoundingClientRect(), kiri = Math.random() < .5 ? -1 : 1; sisa--; k.className = 'lembarTerbang'; k.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; k.append(el.cloneNode(true)); k.firstChild.style.setProperty('--n', 0); k.firstChild.innerHTML += '<u>REVISI</u>'; document.body.append(k); Bunyi.cap(); setTimeout(Bunyi.kertas, 140); tumpuk(); TT.animate([{ scale: '1 1' }, { scale: '1.05 .93' }, { scale: '1 1' }], 200);
      k.animate([{ transform: 'none' }, { transform: 'scale(1.08)', offset: .2 }, { transform: `translate(${kiri * acak(.5, .9) * L}px,${-acak(.2, .6) * T}px) rotate(${kiri * acak(180, 520)}deg)`, opacity: .5 }], { duration: tenang ? 60 : 950, easing: 'cubic-bezier(.3,0,.6,1)' }).onfinish = () => k.remove();
      const p = sisa / M.length, m = p > .66 ? 'capek' : p > .33 ? 'manyun' : p > 0 ? 'biasa' : 'kaget'; suasana($('rS'), m); suasana($('rT'), m); $('rPesan').textContent = sisa ? `${sisa} revisi lagi.` : ''; if (!sisa) { tahap = -1; await tunggu(350); pengesahan(); }
    } else if (tahap === 1) {
      tahap = 2; $('rKotak').innerHTML = '<em>ACC</em>'; await tunggu(tenang ? 0 : 240); Bunyi.cap(); guncang($('revisi'), 12); Efek.semburan(...tengah($('rKotak')), { n: 50, kuat: 9 }); suasana($('rS'), 'senang'); suasana($('rT'), 'senang'); $('rPesan').textContent = 'ACC! Skripsinya selesai!'; Bunyi.hore(); await tunggu(1300); if (kini !== 'revisi') return;
      $('rS').innerHTML = orang('s', { helm: false, baju: 'toga', m: 'senang' }); $('rT').innerHTML = orang('t', { helm: false, baju: 'toga', m: 'senang' }); $('revisi').classList.add('wisuda'); topi = [];
      for (const id of ['rS', 'rT']) { const b = document.createElement('button'); b.className = 'topiL polos'; b.setAttribute('aria-label', 'Lempar topi toga'); b.innerHTML = `<svg viewBox="-70 -40 140 90">${topiToga(0, 0, 1)}</svg>`; $(id).append(b); const o = { b, y: 0, v: 0, r: 0, n: 0 }; b.onclick = () => lempar(o); topi.push(o); } $('rPesan').textContent = 'Ketuk topinya untuk melempar. Yang tinggi!'; Efek.hujan({ jenis: ['topi', 'pita'], n: 70, u: [8, 14] });
    }
  }
  let lemparan = 0; function lempar(o) { if (o.y < -4) { o.v -= 7; } else o.v = -acak(15, 20); Bunyi.pop(); const [x, y] = tengah(o.b); Efek.semburan(x, y, { n: 22, jenis: ['pita', 'bintang'], naik: 4 }); if (++lemparan === 2) { clearTimeout(cap); cap = setTimeout(() => { if (kini === 'revisi') selesai('revisi'); }, 2600); } }
  TT.onclick = ketuk;
  return { warna: '#6fd0d8', masuk() { clearTimeout(cap); lemparan = 0; tahap = 0; topi = []; sisa = M.length; $('revisi').classList.remove('wisuda'); $('rS').innerHTML = orang('s', { helm: false, baju: 'santai', m: 'capek' }); $('rT').innerHTML = orang('t', { helm: false, baju: 'santai', m: 'capek' }); $('rPesan').textContent = 'Ketuk tumpukannya sampai habis. Semangat!'; tumpuk(); }, keluar() { clearTimeout(cap); }, gerak(t, ms, dt) { for (const o of topi) { if (o.v || o.y < 0) { o.v += .55 * dt; o.y += o.v * dt; o.r += o.v * 1.6 * dt; if (o.y >= 0) { o.y = 0; o.v = 0; o.r = 0; Bunyi.klik(); } o.b.style.transform = `translate(-50%,${o.y}px) rotate(${o.r}deg)`; } } } };
})();

/* =============== TAHUN 3: KARTU GOSOK =============== */
adegan.gosok = (() => {
  const P = $('sPanggung'); let i = 0, cv, x, kisi, turun = null, buka1 = false, w = 0, h = 0; const GX = 16, GY = 10;
  const GBR = [() => `<div class="duaan">${orang('s', { helm: false, baju: 'santai', m: 'cinta' })}${orang('t', { helm: false, baju: 'santai', m: 'cinta' })}</div>`, () => `<div class="motorV">${tempat('motor')}${tempat('kelapa')}</div>`, () => `<div class="duaan satu">${orang('s', { helm: false, baju: 'santai', m: 'manyun' })}</div>`];
  function kartu() {
    if (i >= ISI.voucher.length) return habis(); buka1 = false; const v = ISI.voucher[i]; P.innerHTML = `<div class="gKartu" style="--c:${['#ffcf5c', '#8fd8ff', '#ffb3c7'][i % 3]};--c2:${['#f0a93a', '#5aa9ee', '#ee7f9f'][i % 3]}"><div class="gIsi">${GBR[i % 3]()}<div><small>Voucher ${i + 1} dari ${ISI.voucher.length}</small><h3></h3><p></p></div></div><canvas></canvas></div>`; P.querySelector('h3').textContent = v.judul; P.querySelector('p').textContent = v.isi; lapisi(); if (!tenang) P.firstChild.animate([{ transform: 'translateY(60%) rotate(8deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.3,1.4,.5,1)' }); $('sBuka').hidden = false; $('sBuka').textContent = 'Buka tanpa menggosok';
  }
  function lapisi() {
    cv = P.querySelector('canvas'); const s = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; if (!w) return; cv.width = w * s; cv.height = h * s; x = cv.getContext('2d'); x.scale(s, s); kisi = new Uint8Array(GX * GY); const g = x.createLinearGradient(0, 0, w, h); ['#cfd6f5', '#aab4e6', '#e7dcf8', '#b9c6f0', '#d9e4fb'].forEach((q, k) => g.addColorStop(k / 4, q)); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#ffffff70'; for (let a = 0; a < 9; a++) for (let b = 0; b < 6; b++) { x.save(); x.translate((a + (b % 2) * .5) * w / 8, b * h / 5); x.scale(8, 8); x.fill((a + b) % 2 ? jejakHati : jejakBintang); x.restore(); } x.fillStyle = '#33409e'; x.font = `${jepit(w * .085, 24, 38)}px ${HURUF_JUDUL}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Gosok di sini', w / 2, h / 2);
  }
  function gosokan(e) { const r = cv.getBoundingClientRect(), px = (e.clientX - r.left) * w / r.width, py = (e.clientY - r.top) * h / r.height; x.globalCompositeOperation = 'destination-out'; x.lineCap = 'round'; x.lineWidth = Math.max(38, w * .13); x.beginPath(); x.moveTo(turun?.x ?? px, turun?.y ?? py); x.lineTo(px + .1, py); x.stroke(); turun = { x: px, y: py }; const q = x.lineWidth / 2; for (let a = 0; a < GX; a++) for (let b = 0; b < GY; b++) if (Math.hypot((a + .5) * w / GX - px, (b + .5) * h / GY - py) < q) kisi[b * GX + a] = 1; if (Math.random() < .5) Efek.satu({ j: 'pita', x: e.clientX, y: e.clientY, vx: acak(-2, 2), vy: acak(-2, 1), g: .16, u: acak(3, 6), dl: .03, w: pilih(['#cfd6f5', '#aab4e6', '#fff']) }); Bunyi.sinambung('gosok', .16, acak(1800, 2800)); if (kisi.reduce((s, v) => s + v, 0) > GX * GY * .56) terbuka(); }
  async function terbuka() { if (buka1) return; buka1 = true; turun = null; Bunyi.sinambung('gosok', 0); cv.classList.add('hilang'); Bunyi.hore(); Efek.semburan(...tengah(P.firstChild), { n: 46, kuat: 9 }); $('sPesan').textContent = 'Dapat! Simpan baik-baik.'; $('sBuka').textContent = i < ISI.voucher.length - 1 ? 'Kartu berikutnya' : 'Simpan semua'; }
  async function lanjut() { if (!buka1) return terbuka(); const k = P.firstChild, m = document.createElement('div'); m.className = 'gMini'; m.style.setProperty('--c', k.style.getPropertyValue('--c')); m.textContent = ISI.voucher[i].judul; Bunyi.kertas(); if (!tenang) await k.animate([{ transform: 'none' }, { transform: 'translateY(70%) scale(.3)', opacity: 0 }], { duration: 320, easing: 'ease-in' }).finished; $('sRak').append(m); i++; $('sPesan').textContent = 'Gosok kartunya pakai jari. Ada hadiah dari Shintya.'; kartu(); }
  function habis() { P.innerHTML = ''; $('sBuka').hidden = true; setTimeout(() => { if (kini === 'gosok') selesai('gosok'); }, 350); }
  P.addEventListener('pointerdown', e => { if (buka1 || e.target !== cv) return; turun = null; gosokan(e); turun ??= {}; try { cv.setPointerCapture(e.pointerId); } catch { } }); P.addEventListener('pointermove', e => { if (turun && !buka1) gosokan(e); }); ['pointerup', 'pointercancel'].forEach(n => P.addEventListener(n, () => { turun = null; Bunyi.sinambung('gosok', 0); })); $('sBuka').onclick = lanjut;
  return { warna: '#ff8fb0', ukur() { if (!buka1 && P.querySelector('canvas')) lapisi(); }, masuk() { i = 0; $('sRak').innerHTML = ''; $('sPesan').textContent = 'Gosok kartunya pakai jari. Ada hadiah dari Shintya.'; (document.fonts?.load('30px "Cherry Bomb One"') || Promise.resolve()).catch(() => { }).finally(() => { if (kini === 'gosok') kartu(); }); }, keluar() { Bunyi.sinambung('gosok', 0); } };
})();

/* =============== TAHUN 3: SURAT =============== */
adegan.surat = (() => {
  const T1 = ['Nggak', 'Eits, nggak kena', 'Yakin?', 'Pikir lagi, deh', 'Salah pencet, ya?', 'Hampir!', 'Oke, aku nyerah']; let lari = 0, nyerah = 0, seg, ketik, usai = false, kelopak = 0, ikut = true; const N = $('uTidak');
  function kabur(e) {
    if (lari >= 7) return; e?.preventDefault(); lari++; Bunyi.pop(); suasana($('uS'), ['kaget', 'manyun', 'manyun', 'capek', 'kaget', 'manyun', 'senang'][lari - 1]); $('uYa').style.scale = 1 + lari * .07;
    if (lari === 7) { nyerah = performance.now(); N.style.cssText = ''; N.classList.remove('lari'); N.classList.replace('krem', 'koral'); N.textContent = 'Sayang banget juga'; $('uYa').style.scale = 1; return; } N.textContent = T1[lari]; N.classList.add('lari'); const k = $('uTanya').getBoundingClientRect(), y = $('uYa').getBoundingClientRect(), w = N.offsetWidth, h = N.offsetHeight; let a, b, n = 0; do { a = acak(14, k.width - w - 14); b = acak(70, k.height - h - 24); n++; } while (n < 40 && (a < y.right - k.left + 26 && a + w > y.left - k.left - 26 && b < y.bottom - k.top + 22 && b + h > y.top - k.top - 22)); N.style.left = a + 'px'; N.style.top = b + 'px';
  }
  N.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') kabur(); }); N.addEventListener('pointerdown', e => { if (lari < 7) kabur(e); }); N.addEventListener('click', e => { if (lari >= 7) { if (performance.now() - nyerah > 450) ya(); } else if (e.detail === 0) kabur(); });
  async function ya() { if (usai) return; suasana($('uS'), 'cinta'); Bunyi.hore(); Efek.kembangApi(L / 2, T * .4, 'hati', ['#ff7272', '#ff9ac0']); Efek.hujan({ jenis: ['hati'], n: 50, warna: ['#ff9ac0', '#fff2db', '#ff7272'] }); usai = true; await tunggu(1300); if (kini !== 'surat') return; $('uTanya').hidden = true; $('uAmplop').hidden = false; $('uAmplop').firstElementChild.style.opacity = 1; $('uBungkus').className = 'datang'; Bunyi.desing(); seg.ulang(); }
  $('uYa').onclick = ya; $('uSurat').innerHTML = amplopSvg(); $('uSegel').innerHTML = segelSvg();
  seg = tahan($('uSegel'), { lama: 1300, jalan(p, pg) { $('uSegel').style.setProperty('--p', p); $('uSegel').style.translate = tenang ? '' : `${acak(-3, 3) * p}px ${acak(-3, 3) * p}px`; if (pg && Math.random() < .2) Bunyi.klik(); }, async selesai() { Bunyi.cap(); const [x, y] = tengah($('uSegel')); Efek.semburan(x, y, { n: 40, warna: ['#d42c4b', '#f2647a', '#a81a3b'], jenis: ['hati', 'pita'], kuat: 8 }); $('uBungkus').className = 'terbuka'; $('uAmplop').firstElementChild.style.opacity = 0; Bunyi.kertas(); await tunggu(tenang ? 100 : 1500); if (kini === 'surat') baca(); } });
  function baca() {
    $('uAmplop').hidden = true; $('uBaca').hidden = false; $('uKaki').hidden = false; $('uSemua').hidden = false; $('uCap').hidden = true; const K = $('uKertas'), B = $('uBaca'); K.innerHTML = ''; B.scrollTop = 0; ikut = true; B.focus?.(); if (tenang || data.cap.includes('surat')) return penuh(); let i = 0, j = 0, p = null;
    ketik = setInterval(() => { if (!p) { p = document.createElement('p'); K.append(p); } j++; p.textContent = ISI.surat[i].slice(0, j); if (j % 3 === 0) Bunyi.ketik(); if (ikut) B.scrollTop = B.scrollHeight; if (j >= ISI.surat[i].length) { i++; j = 0; p = null; if (i >= ISI.surat.length) penuh(true); } }, 34);
  }
  $('uBaca').addEventListener('wheel', () => ikut = false, { passive: true }); $('uBaca').addEventListener('touchmove', () => ikut = false, { passive: true });
  function penuh(alami) { clearInterval(ketik); $('uKertas').innerHTML = ''; ISI.surat.forEach(s => { const p = document.createElement('p'); p.textContent = s; $('uKertas').append(p); }); balasan(); $('uSemua').hidden = true; $('uCap').hidden = false; if (!alami) $('uBaca').scrollTop = 0; else { $('uBaca').scrollTop = $('uBaca').scrollHeight; Efek.hujan({ jenis: ['hati'], n: 40, warna: ['#ff7272', '#ff9ac0'] }); } }
  function balasan() { // tulisan balasan dibuka di WhatsApp, penerimanya dipilih sendiri
    const d = document.createElement('div'); d.className = 'balasan'; d.innerHTML = '<label for="iBalas">Mau balas suratnya?</label><textarea id="iBalas" rows="3" placeholder="Tulis balasanmu di sini"></textarea><a class="tbl biru" target="_blank" rel="noopener">Kirim lewat WhatsApp</a>'; const t = d.querySelector('textarea'), a = d.querySelector('a'); try { t.value = localStorage.getItem(KUNCI + '-balasan') || ''; } catch { } const atur = () => { a.href = 'https://wa.me/?text=' + encodeURIComponent(t.value.trim() || `Suratnya sudah aku baca. Aku juga sayang kamu, ${ISI.dari}.`); try { localStorage.setItem(KUNCI + '-balasan', t.value); } catch { } }; t.oninput = atur; atur(); $('uKertas').append(d);
  }
  $('uSemua').onclick = () => penuh(); $('uCap').onclick = () => selesai('surat');
  return { warna: '#f0788e', masuk() { usai = false; lari = 0; clearInterval(ketik); $('uTanya').hidden = false; $('uAmplop').hidden = true; $('uBaca').hidden = true; $('uKaki').hidden = true; N.style.cssText = ''; N.className = 'tbl krem'; N.textContent = T1[0]; $('uYa').style.scale = 1; $('uS').innerHTML = orang('s', { helm: false, baju: 'santai' }); }, keluar() { clearInterval(ketik); }, gerak(t, ms) { seg.gerak(ms); if (!$('uBaca').hidden && !tenang && (kelopak -= ms) < 0) { kelopak = 520; Efek.satu({ j: 'kelopak', x: acak(0, L), y: -14, vx: acak(-.6, .9), vy: acak(1, 1.8), g: .004, d: 1, u: acak(6, 11), dl: .0032, w: pilih(['#ffc2cf', '#ff9ab0', '#fff2db']) }); } } };
})();

/* =============== AKHIR =============== */
adegan.akhir = (() => {
  let jenis = 'stroberi', hias = 0, tahap = 0, tiup, svg, lampu = 0, urutL = 0, api = 0, mic = null; const BENTUK = ['hati', 'bintang', 'lingkaran', 'hati'];
  function siapkanKue() {
    $('aPanggung').innerHTML = `<svg id="aSvg" viewBox="0 0 520 430" role="img" aria-label="Kue dua tingkat">${kueSvg()}<g id="aTempel"></g><g id="aLil"></g></svg>`; svg = $('aSvg'); hias = 0; tahap = 0; $('aHias').hidden = false; $('aHias').innerHTML = Object.entries(HIASAN).map(([n, s]) => `<button data-n="${n}" aria-label="${n}" aria-pressed="${n === jenis}"><svg viewBox="-20 -20 40 40" aria-hidden="true">${s}</svg></button>`).join('');
    svg.addEventListener('click', e => { if (tahap) return; const m = svg.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); if (!e.target.closest('.areaKue') && !e.target.closest('#aTempel')) { if (!hias) $('aPesan').textContent = 'Ketuk tepat di kuenya, ya.'; return; } tempel(p.x, p.y); Efek.semburan(e.clientX, e.clientY, { n: 6, kuat: 3 }); });
    $('aJudul').textContent = 'Hias kue kita dulu'; $('aPesan').textContent = 'Pilih hiasan, lalu ketuk kuenya.'; $('aLilin').hidden = false; $('aTiup').hidden = true; $('aMic').hidden = true;
  }
  function tempel(px, py) { hias++; Bunyi.pop(); Bunyi.ding(hias); const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('transform', `translate(${px} ${py}) rotate(${acak(-18, 18)}) scale(1.25)`); g.innerHTML = `<g class="nempel">${HIASAN[jenis]}</g>`; $('aTempel').append(g); if (hias === 4) $('aPesan').textContent = 'Cantik! Tambah lagi, atau langsung nyalakan lilinnya.'; }
  $('aHias').onclick = e => { const b = e.target.closest('button'); if (!b) return; jenis = b.dataset.n; Bunyi.klik(); semua('button', $('aHias')).forEach(q => q.setAttribute('aria-pressed', q === b)); };
  $('aLilin').onclick = async () => { if (tahap) return; tahap = 1; $('aLilin').hidden = true; $('aHias').hidden = true; $('akhir').classList.add('redup'); $('aJudul').textContent = 'Ucapkan harapan dalam hati'; $('aPesan').textContent = 'Satu lilin untuk tiap tahun kita.'; if (hias < 3) for (const [a, b] of [[180, 330], [262, 345], [342, 328], [226, 222], [300, 220]]) { jenis = pilih(Object.keys(HIASAN)); tempel(a, b); await tunggu(110); }
    for (let i = 0; i < 3; i++) { $('aLil').insertAdjacentHTML('beforeend', lilinSvg(196 + i * 64, 152, i)); Bunyi.ding(i * 2 + 1); await tunggu(420); } tahap = 2; $('aPesan').textContent = 'Kalau sudah, tiup lilinnya sampai padam semua.'; $('aTiup').hidden = false; $('aMic').hidden = !(mandiri && isSecureContext && navigator.mediaDevices?.getUserMedia); tiup.ulang(); };
  function padam(p) { semua('.lilin', svg).forEach((l, i) => { l.style.setProperty('--m', p); if (p > (i + 1) * .32 && !l.classList.contains('mati')) { l.classList.add('mati'); Bunyi.tiup(); const [x, y] = tengah(l.querySelector('.nyala')); Efek.semburan(x, y, { n: 8, jenis: ['asap'], warna: ['#ffffff88'], kuat: 1.5, g: -.06, u: [5, 12], dl: .02 }); } }); }
  tiup = tahan($('aTiup'), { lama: 2000, jalan(p, pg) { if (tahap !== 2) return; Bunyi.sinambung('tiup', pg ? .12 + p * .12 : 0, 500 + p * 500); $('aTiup').style.setProperty('--p', p); $('akhir').classList.toggle('angin', pg); padam(p); if (pg && Math.random() < .5) { const r = svg.getBoundingClientRect(); Efek.satu({ x: r.left - 10, y: r.top + r.height * acak(.08, .3), vx: acak(8, 14), vy: acak(-1, .6), u: acak(3, 6), dl: .035, w: '#ffffff' }); } }, selesai: terbit, singkat() { $('aPesan').textContent = 'Napasnya kurang panjang. Tahan tombolnya terus.'; } });
  $('aMic').onclick = async () => { // meniup sungguhan, hanya aktif kalau web dibuka langsung di browser
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false } }), ac = new (window.AudioContext || webkitAudioContext)(), an = ac.createAnalyser(); an.fftSize = 512; ac.createMediaStreamSource(st).connect(an); const d = new Uint8Array(an.fftSize); let p = 0; $('aMic').textContent = 'Mic aktif, tiup sekarang'; mic = { henti() { st.getTracks().forEach(t => t.stop()); ac.close(); mic = null; }, gerak(ms) { an.getByteTimeDomainData(d); let s = 0; for (const v of d) s += (v - 128) ** 2; const k = Math.sqrt(s / d.length); p = jepit(p + (k > 17 ? ms / 1300 : -ms / 2600), 0, 1); $('akhir').classList.toggle('angin', k > 17); padam(p); if (p >= .97) { mic.henti(); terbit(); } } };
    } catch { $('aMic').hidden = true; $('aPesan').textContent = 'Mic-nya belum diizinkan. Tahan tombol tiup saja, ya.'; }
  };
  async function terbit() {
    if (tahap >= 3) return; tahap = 3; mic?.henti(); padam(1); Bunyi.sinambung('tiup', 0); $('akhir').classList.remove('angin'); $('aTiup').hidden = $('aMic').hidden = true; $('aPesan').textContent = ''; $('aJudul').textContent = 'Lihat ke luar'; await tunggu(1100); if (kini !== 'akhir') return; pagi(true);
  }
  function pagi(ramai) {
    tahap = 4; $('akhir').classList.remove('redup'); $('akhir').classList.add('pagi'); $('aKue').hidden = true; $('aAkhir').hidden = false; Langit.fajar(1); $('aSelamat').textContent = ISI.akhir.judul; $('aTutup').textContent = ISI.akhir.isi; Bunyi.hore(); lampu = 1500; urutL = 0; data.tamat = true; simpan(); if (ramai) for (let i = 0; i < (tenang ? 2 : 9); i++) setTimeout(() => { if (kini === 'akhir') Efek.kembangApi(acak(L * .15, L * .85), acak(T * .12, T * .42), BENTUK[i % 4]); }, 500 + i * 420);
  }
  function lampion(teks, milik) {
    const e = document.createElement('button'); e.className = 'lampion' + (milik ? ' milik' : ''); const w = pilih([['#ff9d4a', '#e0693c'], ['#ff7f6b', '#d8455c'], ['#ffc14d', '#e8923a']]); e.innerHTML = `${lampionSvg(...w)}<span></span>`; e.lastChild.textContent = teks; const x0 = milik ? .5 : [.23, .77, .5, .79, .21][urutL % 5]; e.style.left = x0 * 100 + '%'; $('aLampion').append(e); const s = acak(8, Math.min(34, L * .035)) * (Math.random() < .5 ? -1 : 1);
    e.animate([{ transform: 'translate(-50%,30px)', opacity: 0 }, { transform: `translate(calc(-50% + ${s}px),-${T * .22}px)`, opacity: 1, offset: .22 }, { transform: `translate(calc(-50% - ${s}px),-${T * .6}px)`, opacity: 1, offset: .62 }, { transform: `translate(calc(-50% + ${s}px),-${T * 1.15}px)`, opacity: 1 }], { duration: milik ? 17000 : 21000, easing: 'linear' }).onfinish = () => e.remove(); e.onclick = ev => { ev.stopPropagation(); Bunyi.ding(4); const [x, y] = tengah(e); Efek.semburan(x, y, { n: 20, jenis: ['hati'], warna: ['#ff7272', '#ffcf5c'] }); kabar(teks); };
  }
  $('akhir').addEventListener('pointerdown', e => {
    if (tahap !== 4 || e.target.closest('button')) return; const k = ['.bS', '.bT'].map(q => document.querySelector(q)), i = k.findIndex(q => { const r = q.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; });
    if (i < 0) return Efek.kembangApi(e.clientX, e.clientY, BENTUK[api++ % 4]); k.forEach((q, n) => { suasana(q, 'cinta'); q.animate([{ transform: 'none' }, { transform: `translateX(${n ? -13 : 13}%) rotate(${n ? -9 : 9}deg)`, offset: .3 }, { transform: `translateX(${n ? -13 : 13}%) rotate(${n ? -9 : 9}deg)`, offset: .75 }, { transform: 'none' }], { duration: 1800, easing: 'ease-in-out' }); }); setTimeout(() => k.forEach(q => suasana(q, 'senang')), 1900); celoteh(k[i].firstElementChild);
  });
  $('aTerbang').onclick = () => { buka('lHarapan'); try { $('iHarapan').value = localStorage.getItem(KUNCI + '-harapan') || ''; } catch { } $('iHarapan').focus(); }; $('iHarapan').oninput = () => { try { localStorage.setItem(KUNCI + '-harapan', $('iHarapan').value); } catch { } };
  $('fHarapan').onsubmit = e => { e.preventDefault(); const t = $('iHarapan').value.trim(); if (!t) { $('iHarapan').focus(); return; } $('iHarapan').value = ''; try { localStorage.removeItem(KUNCI + '-harapan'); } catch { } tutup(); lampion(t, true); Bunyi.hore(); kabar('Harapanmu sudah terbang. Aku aminkan.'); };
  $('aUlang').onclick = e => pindah('peta', ...tengah(e.target));
  $('aHati').onclick = () => { const BARIS = [[1, 2, 4, 5], [0, 1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5], [2, 3, 4], [3]], P = []; BARIS.forEach((b, r) => b.forEach(k => P.push([k, r]))); const F = [...ISI.foto].filter(f => !['redup', 'malam'].includes(f.file)).slice(0, P.length); $('hMosaik').innerHTML = P.map(([k, r], i) => F[i] ? `<button data-i="${i}" style="left:${k / 7 * 100}%;top:${r / 5 * 100}%;--dx:${acak(-L, L)}px;--dy:${acak(-T, T)}px;--dr:${acak(-200, 200)}deg;--d:${i * .06}s" aria-label="${F[i].judul}">${gbr(F[i], false)}</button>` : '').join(''); $('hMosaik').onclick = e => { const b = e.target.closest('button'); if (b) lihatFoto(F, +b.dataset.i); }; buka('lHati'); Bunyi.desing(); setTimeout(Bunyi.hore, 900); };
  $('aPagi').innerHTML = `<div class="aSurya">${matahari(3)}</div><svg class="bk b1" viewBox="0 0 1000 300" preserveAspectRatio="none"><path d="M0 170Q180 20 360 130 520 10 700 110q160-70 300 40v150H0z" fill="#e88a86"/></svg><svg class="bk b2" viewBox="0 0 1000 300" preserveAspectRatio="none"><path d="M0 120q240-80 480 0t520-20v200H0z" fill="#58b98c"/><path d="M0 150q240-80 480 0t520-20M0 186q240-80 480 0t520-20M0 224q240-80 480 0t520-20" fill="none" stroke="#8fe0a8" stroke-width="7"/></svg><div class="aBangku">${bangkuHati()}<div class="bS">${orang('s', { helm: false, baju: 'santai', pose: 'duduk', m: 'senang' })}</div><div class="bT">${orang('t', { helm: false, baju: 'santai', pose: 'duduk', m: 'senang' })}</div></div><svg class="bk b3" viewBox="0 0 1000 200" preserveAspectRatio="none"><path d="M0 60q250-60 500-10t500-10v160H0z" fill="#3a9c78"/></svg>`;
  const ulangKue = () => { $('akhir').className = 'adegan aktif'; $('aLampion').innerHTML = ''; $('aKue').hidden = false; $('aAkhir').hidden = true; Langit.fajar(.5); siapkanKue(); };
  $('aKecil').innerHTML = `<svg viewBox="0 0 520 430" aria-hidden="true">${kueSvg()}${[0, 1, 2].map(i => lilinSvg(196 + i * 64, 152, i)).join('')}</svg>`; $('aKecil').onclick = e => { e.stopPropagation(); Bunyi.pop(); ulangKue(); };
  return { langit: true, warna: '#ffb347', masuk() { if (data.tamat) { $('akhir').className = 'adegan aktif'; $('aLampion').innerHTML = ''; pagi(false); } else ulangKue(); }, keluar() { mic?.henti(); Bunyi.sinambung('tiup', 0); }, gerak(t, ms) { tiup.gerak(ms); mic?.gerak(ms); if (tahap === 4 && !document.hidden && (lampu -= ms) < 0) { lampion(ISI.harapan[urutL % ISI.harapan.length]); urutL++; lampu = tenang ? 9000 : 4600; } } };
})();

/* =============== KARAKTER BISA DIKETUK DI MANA SAJA =============== */
let balonO;
function celoteh(o) { // o: gambar karakter yang diketuk
  const w = o.dataset.w, r = o.getBoundingClientRect(), k = ISI.celoteh[w]; Bunyi.pop(); Efek.semburan(r.left + r.width / 2, r.top + r.height * .3, { n: 12, jenis: ['hati'], warna: ['#ff7272', '#ff9ac0', '#fff2db'], kuat: 5, naik: 2 });
  if (!tenang) o.animate([{ translate: '0 0' }, { translate: '0 -16%', scale: '1.04 .97' }, { translate: '0 0' }, { translate: '0 -6%' }, { translate: '0 0' }], { duration: 640, easing: 'ease-out' });
  balonO?.remove(); const b = balonO = document.createElement('div'); b.className = 'balon celoteh'; const i = (+o.dataset.c || 0) % k.length; o.dataset.c = i + 1; b.textContent = k[i]; document.body.append(b); const kx = r.left + r.width / 2, bw = b.offsetWidth, x = jepit(kx - bw / 2, 10, L - bw - 10); b.style.left = x + 'px'; b.style.top = Math.max(8, r.top - b.offsetHeight - 14) + 'px'; b.style.setProperty('--ekor', jepit(kx - x, 26, bw - 26) + 'px'); setTimeout(() => b.remove(), 2600);
}
document.addEventListener('click', e => { const o = e.target.closest?.('.orang'); if (o && !e.target.closest('button,#tPanggung,.gKartu') && !lapisKini) { const m = o.dataset.m || 'biasa'; suasana(o, 'senang'); celoteh(o); setTimeout(() => { if (o.dataset.m === 'senang') suasana(o, m); }, 1500); } });

/* =============== TOMBOL TETAP, LAYAR, JANTUNG WEB =============== */
document.addEventListener('visibilitychange', () => Bunyi.jeda(document.hidden));
$('hKembali').onclick = e => pindah('peta', ...tengah(e.currentTarget));
$('hPaspor').onclick = bukaPaspor;
$('hMusik').onclick = () => { const v = !Bunyi.hidup; Bunyi.atur(v); $('hMusik').setAttribute('aria-pressed', v); };
addEventListener('pointerdown', () => { Bunyi.siap(); if (kini !== 'kunci') Bunyi.musik(true); }, { once: true });
addEventListener('pointermove', e => { Tikus.x = e.clientX; Tikus.y = e.clientY; Tikus.t = performance.now(); if (!tenang && kini !== 'gosok' && Math.random() < .35) Efek.satu({ j: Math.random() < .3 ? 'hati' : 'titik', x: e.clientX, y: e.clientY, vx: acak(-.5, .5), vy: acak(-.2, .8), u: acak(3, 6), dl: .035, w: pilih(['#ffcf5c', '#ff9ac0', '#fff2db']) }); }, { passive: true });
addEventListener('pointerdown', e => { Tikus.x = e.clientX; Tikus.y = e.clientY; if (kini !== 'gosok') Efek.semburan(e.clientX, e.clientY, { n: 5, jenis: ['hati'], warna: ['#ff7272', '#ff9ac0', '#ffcf5c'], kuat: 3, u: [4, 8], dl: .03 }); }, { passive: true });
function ukurSemua() { L = innerWidth; T = innerHeight; const r = document.documentElement.style; r.setProperty('--vw', L / 100 + 'px'); r.setProperty('--vh', T / 100 + 'px'); Efek.ukur(); Langit.ukur(); adegan[kini].ukur?.(); }
let jamUkur, uL = 0, uT = 0; const pengamat = new ResizeObserver(() => { if (innerWidth === uL && Math.abs(innerHeight - uT) < 2) return; clearTimeout(jamUkur); jamUkur = setTimeout(() => { if (document.activeElement?.tagName === 'TEXTAREA' && innerWidth === uL) return; uL = innerWidth; uT = innerHeight; ukurSemua(); }, 120); }); // papan ketik HP tidak mengubah tata letak
uL = innerWidth; uT = innerHeight; ukurSemua(); pengamat.observe(document.documentElement);
let lalu = performance.now();
function denyut(t) { const ms = Math.min(50, Math.max(1, t - lalu)), dt = ms / 16.667; lalu = t; Langit.gambar(t, ms, dt); adegan[kini].gerak?.(t, ms, dt); Efek.gambar(ms, dt); requestAnimationFrame(denyut); }
setInterval(detik, 1000); detik(); hud(); $('tegak').firstChild.innerHTML = orang('s', { m: 'kaget' });
// sudah pernah dibuka: langsung ke orbit, tanpa memasukkan tanggal lagi
if (data.buka) masuk('peta'); else { document.body.dataset.adegan = 'kunci'; adegan.kunci.masuk(); }
requestAnimationFrame(denyut);
