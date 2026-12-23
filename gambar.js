/* GAMBAR.JS — semua ilustrasi (SVG) dibuat dengan kode di sini.
   Cahaya selalu datang dari kiri atas: tiap bentuk punya warna dasar, sisi teduh, dan sisi terang. */

const WARNA = {
  malam: '#1b2472', tinta: '#1c1546', krem: '#fff2db', kremTeduh: '#ecd3b0',
  koral: '#ff7272', koralTua: '#d8455c', biru: '#62b0ff', biruTua: '#2f74d6',
  emas: '#ffcf5c', jeruk: '#ff9d4a', mint: '#7fdcb9', mintTua: '#3fae8f', lilac: '#b8a8ff'
};
let nomorId = 0;
const idBaru = p => p + (++nomorId);

const HATI = 'M0 .92C-1.05.18-1.12-.48-.78-.78-.46-1.05-.13-.92 0-.6.13-.92.46-1.05.78-.78 1.12-.48 1.05.18 0 .92z';
const hatiSvg = (x, y, s, c, extra = '') => `<path d="${HATI}" transform="translate(${x} ${y}) scale(${s})" fill="${c}" ${extra}/>`;
const bintangPath = (x, y, R, r = R * .5, n = 5, rot = -90) => {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = (rot + i * 180 / n) * Math.PI / 180, q = i % 2 ? r : R;
    d += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1);
  }
  return d + 'z';
};
const kamboja = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<path d="M0 0C-7-5-7-15 0-17 7-15 6-5 0 0z" fill="#fffaf0" transform="rotate(${a})"/><path d="M0 0C-3-3-3-8 0-9 3-8 3-3 0 0z" fill="#ffc94d" transform="rotate(${a})"/>`).join('')}</g>`;

/* ---------- KARAKTER ---------- */
const ORANG = {
  s: { kulit: '#edb98f', teduh: '#d99b73', aksen: '#ff7272', aksenTua: '#d8455c', bibir: '#d5485c', baju: '#d23b50', bajuTua: '#a92a43', celana: '#7f8d5a' },
  t: { kulit: '#cf9569', teduh: '#b47a53', aksen: '#62b0ff', aksenTua: '#2f74d6', bibir: '#8f4637', baju: '#332c5c', bajuTua: '#231d45', celana: '#c7a67a' }
};
const RAMBUT = '#231a40', RAMBUT2 = '#4d3f7c';

// wajah: suasana = biasa | senang | cinta | kaget | capek | tidur | manyun | kedip
function wajah(w, m = 'biasa') {
  const o = ORANG[w], e = [80, 120], y = 94;
  const mata = {
    biasa: e.map(x => `<g class="mt"><ellipse cx="${x}" cy="${y}" rx="5.6" ry="7.2" fill="#1c1238"/><circle cx="${x - 1.8}" cy="${y - 2.8}" r="2.3" fill="#fff"/></g>`).join(''),
    senang: e.map(x => `<path d="M${x - 8} ${y + 3}q8-11 16 0" fill="none" stroke="#1c1238" stroke-width="4" stroke-linecap="round"/>`).join(''),
    cinta: e.map(x => hatiSvg(x, y, 9, '#e8334f')).join(''),
    kaget: e.map(x => `<circle cx="${x}" cy="${y}" r="8" fill="#fff"/><circle cx="${x}" cy="${y}" r="4.4" fill="#1c1238"/>`).join(''),
    capek: e.map(x => `<path d="M${x - 7} ${y}h14" stroke="#1c1238" stroke-width="4" stroke-linecap="round"/><path d="M${x - 5} ${y + 7}q5 3 10 0" fill="none" stroke="${o.teduh}" stroke-width="2.4" stroke-linecap="round"/>`).join(''),
    tidur: e.map(x => `<path d="M${x - 7} ${y}q7 7 14 0" fill="none" stroke="#1c1238" stroke-width="3.6" stroke-linecap="round"/>`).join(''),
    manyun: e.map(x => `<g class="mt"><ellipse cx="${x}" cy="${y}" rx="5.4" ry="6.6" fill="#1c1238"/><circle cx="${x - 1.6}" cy="${y - 2.4}" r="2.1" fill="#fff"/></g>`).join(''),
    kedip: `<path d="M72 ${y + 2}q8-9 16 0" fill="none" stroke="#1c1238" stroke-width="4" stroke-linecap="round"/><ellipse cx="120" cy="${y}" rx="5.6" ry="7.2" fill="#1c1238"/><circle cx="118" cy="${y - 2.8}" r="2.3" fill="#fff"/>`
  }[m];
  const mulut = {
    biasa: `<path d="M91 108q9 8 18 0" fill="none" stroke="${o.bibir}" stroke-width="3.6" stroke-linecap="round"/>`,
    senang: `<path d="M88 106q12 17 24 0z" fill="#8c2238"/><path d="M94 112q6 5 12 0l-3 3q-3 2-6 0z" fill="#ff8c9a"/>`,
    cinta: `<path d="M88 106q12 17 24 0z" fill="#8c2238"/><path d="M94 112q6 5 12 0l-3 3q-3 2-6 0z" fill="#ff8c9a"/>`,
    kaget: `<ellipse cx="100" cy="111" rx="5" ry="6.5" fill="#8c2238"/>`,
    capek: `<path d="M90 112q5-5 10 0t10 0" fill="none" stroke="${o.bibir}" stroke-width="3.4" stroke-linecap="round"/>`,
    tidur: `<path d="M95 109q5 5 10 0" fill="none" stroke="${o.bibir}" stroke-width="3.4" stroke-linecap="round"/>`,
    manyun: `<path d="M94 112q6-6 12 0" fill="none" stroke="${o.bibir}" stroke-width="3.8" stroke-linecap="round"/>`,
    kedip: `<path d="M89 107q11 12 22-1" fill="none" stroke="${o.bibir}" stroke-width="3.8" stroke-linecap="round"/>`
  }[m];
  const alisY = { kaget: -6, capek: 1, manyun: 1 }[m] || 0, miring = { capek: 4, manyun: 4 }[m] || 0, tebal = w === 't' ? 4.4 : 3;
  const alis = `<path d="M71 ${81 + alisY + miring}q8-5 17-${1 + miring / 2}M129 ${81 + alisY + miring}q-8-5-17-${1 + miring / 2}" fill="none" stroke="${RAMBUT}" stroke-width="${tebal}" stroke-linecap="round"/>`;
  return `${alis}${mata}<ellipse cx="69" cy="107" rx="8" ry="5" fill="#ff7a72" opacity=".5"/><ellipse cx="131" cy="107" rx="8" ry="5" fill="#ff7a72" opacity=".5"/>${mulut}${m === 'capek' ? '<path d="M147 70c6 8 6 13 0 14-6-1-6-6 0-14z" fill="#8fd3ff"/>' : ''}`;
}

function kepala(w, m) {
  const o = ORANG[w], k = idBaru('k');
  const muka = `<path d="M57 88C57 63 76 50 100 50s43 13 43 38c0 27-19 43-43 43S57 115 57 88z"`;
  if (w === 's') return `
    <path d="M100 32C60 32 45 60 46 92c0 20-5 34-14 42 16 10 36 7 46-6h44c10 13 30 16 46 6-9-8-14-22-14-42 1-32-14-60-54-60z" fill="${RAMBUT}"/>
    <path d="M40 131c8-8 12-20 12-38" fill="none" stroke="${RAMBUT2}" stroke-width="3.4" stroke-linecap="round"/>
    <clipPath id="${k}">${muka}/></clipPath>${muka} fill="${o.kulit}"/><path d="M118 40c22 30 14 72-22 94h60V40z" fill="${o.teduh}" opacity=".45" clip-path="url(#${k})"/>
    <g class="wajah">${wajah(w, m)}</g>
    <path d="M101 38C72 38 50 58 52 100c9-3 13-14 17-22 14-3 27-14 32-31z" fill="${RAMBUT}"/><path d="M99 38c29 0 51 20 49 62-9-3-13-14-17-22-14-3-27-14-32-31z" fill="${RAMBUT}"/>
    <path d="M66 64q9-14 26-18" fill="none" stroke="${RAMBUT2}" stroke-width="4" stroke-linecap="round"/>
    ${kamboja(146, 66, .95)}`;
  return `
    <path d="M100 34c-34 0-50 22-49 50 1 12 4 18 7 22h84c3-4 6-10 7-22 1-28-15-50-49-50z" fill="${RAMBUT}"/>
    <circle cx="57" cy="96" r="9" fill="${o.kulit}"/><circle cx="143" cy="96" r="9" fill="${o.teduh}"/>
    <clipPath id="${k}">${muka}/></clipPath>${muka} fill="${o.kulit}"/><path d="M118 40c22 30 14 72-22 94h60V40z" fill="${o.teduh}" opacity=".5" clip-path="url(#${k})"/>
    <g class="wajah">${wajah(w, m)}</g>
    <path d="M54 92C46 58 66 34 92 34c4-8 14-10 18-4 6-5 14-1 13 6 20 6 31 26 24 56-4-7-7-12-11-17-7 6-22 7-36-1 2-3 3-6 3-9-9 10-26 15-38 13-5 4-8 9-11 14z" fill="${RAMBUT}"/>
    <path d="M68 58q9-13 25-15M116 46q12 4 18 15" fill="none" stroke="${RAMBUT2}" stroke-width="4" stroke-linecap="round"/>`;
}

/* orang('s'|'t', {m: suasana, helm, baju: 'astro'|'santai'|'toga', pose: 'berdiri'|'lambai'|'duduk', topi}) */
function orang(w, { m = 'biasa', helm = true, baju = 'astro', pose = 'berdiri', topi = false, kelas = '' } = {}) {
  const o = ORANG[w], b = idBaru('b'), astro = baju === 'astro', toga = baju === 'toga';
  const kain = astro ? WARNA.krem : toga ? '#2b2550' : o.baju, teduh = astro ? WARNA.kremTeduh : toga ? '#1c1739' : o.bajuTua;
  const tangan = astro ? o.aksen : o.kulit, tanganT = astro ? o.aksenTua : o.teduh, kaki = astro ? WARNA.krem : toga ? '#2b2550' : o.celana, sepatu = astro ? o.aksen : '#fff', sepatuT = astro ? o.aksenTua : '#d9d2e8';
  const duduk = pose === 'duduk';
  const kakiSvg = duduk
    ? `<g><path d="M80 200v24M120 200v24" stroke="${kaki}" stroke-width="25" stroke-linecap="round"/><ellipse cx="78" cy="238" rx="17" ry="11" fill="${sepatu}"/><ellipse cx="122" cy="238" rx="17" ry="11" fill="${sepatu}"/><path d="M63 242q15 8 31 0M107 242q15 8 31 0" stroke="${sepatuT}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`
    : `<g class="kakiL"><path d="M83 204v22" stroke="${kaki}" stroke-width="25" stroke-linecap="round"/><path d="M66 236q0-14 16-14t15 14v4q0 4-5 4H71q-5 0-5-4z" fill="${sepatu}"/><path d="M66 239h31v1q0 4-5 4H71q-5 0-5-4z" fill="${sepatuT}"/></g>
       <g class="kakiR"><path d="M117 204v22" stroke="${teduh}" stroke-width="25" stroke-linecap="round"/><path d="M103 236q0-14 15-14t16 14v4q0 4-5 4h-21q-5 0-5-4z" fill="${sepatu}"/><path d="M103 239h31v1q0 4-5 4h-21q-5 0-5-4z" fill="${sepatuT}"/></g>`;
  const badan = 'M58 180c0-26 16-42 42-42s42 16 42 42v14c0 18-16 27-42 27s-42-9-42-27z';
  const detail = astro
    ? `<rect x="82" y="172" width="36" height="25" rx="8" fill="#dfe6ff"/><path d="M82 190h36v-1c0 5-3 8-8 8H90c-5 0-8-3-8-8z" fill="#b9c4f2"/>${w === 's' ? hatiSvg(93, 184, 6.5, o.aksen) : `<path d="${bintangPath(93, 184.5, 7.5, 3.6)}" fill="#ffb52e"/>`}<circle cx="107" cy="181" r="2.8" fill="${WARNA.emas}"/><circle cx="107" cy="189" r="2.8" fill="${WARNA.mint}"/>`
    : toga
      ? `<path d="M82 140l18 34 18-34 8 5-20 52h-12l-20-52z" fill="${w === 's' ? '#e23f55' : '#3f86e6'}"/><path d="M82 140l18 34 18-34" fill="none" stroke="#ffcf5c" stroke-width="3.5"/>`
      : w === 's'
        ? `<path d="M84 140l16 22 16-22z" fill="${o.kulit}"/><path d="M84 139l16 23 16-23" fill="none" stroke="${o.bajuTua}" stroke-width="4.5" stroke-linejoin="round"/><circle cx="100" cy="176" r="2.6" fill="#ffd9c9"/><circle cx="100" cy="190" r="2.6" fill="#ffd9c9"/>`
        : `<path d="M72 146q28 22 56 0" fill="none" stroke="#4a4280" stroke-width="9" stroke-linecap="round"/><path d="M90 158v20M110 158v16" stroke="#cfc6f2" stroke-width="3" stroke-linecap="round"/><path d="M86 188h9M99 188h5M108 188h7M90 195h7M101 195h11" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`;
  const lengan = (sisi, angkat) => {
    const L = sisi === 'L', d = angkat ? (L ? 'M66 164Q40 166 20 140' : 'M134 164Q160 166 180 140') : duduk ? (L ? 'M66 164Q52 184 70 200' : 'M134 164Q148 184 130 200') : (L ? 'M66 163Q48 174 44 196' : 'M134 163Q152 174 156 196');
    const [hx, hy] = angkat ? (L ? [15, 132] : [185, 132]) : duduk ? (L ? [75, 203] : [125, 203]) : (L ? [43, 201] : [157, 201]);
    return `<g class="lengan${sisi}"><path d="${d}" fill="none" stroke="${L ? kain : teduh}" stroke-width="22" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="11.5" fill="${L ? tangan : tanganT}"/></g>`;
  };
  const kaca = helm ? `
    <circle cx="100" cy="84" r="72" fill="#bfe0ff" opacity=".17"/><circle cx="100" cy="84" r="72" fill="none" stroke="#fff" stroke-width="4.5" opacity=".85"/>
    <path d="M44 74a58 58 0 0 1 26-38" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".85"/><circle cx="80" cy="29" r="4" fill="#fff" opacity=".85"/>
    <circle cx="28" cy="92" r="11" fill="${o.aksen}"/><circle cx="172" cy="92" r="11" fill="${o.aksenTua}"/>
    <path d="M100 12V0" stroke="#fff" stroke-width="4.5"/>${w === 's' ? hatiSvg(100, -8, 10, o.aksen) : `<path d="${bintangPath(100, -8, 12, 6)}" fill="${WARNA.emas}"/>`}` : '';
  const topiSvg = topi ? topiToga(100, 40, 1) : '';
  return `<svg class="orang ${kelas}" data-w="${w}" viewBox="0 -22 200 272" aria-hidden="true">
    ${astro ? `<rect x="54" y="150" width="92" height="62" rx="22" fill="${o.aksenTua}"/>` : ''}
    ${kakiSvg}
    ${pose === 'lambai' ? '' : lengan('R', false)}
    ${astro ? '' : `<path d="M86 120h28v32q-14 12-28 0z" fill="${o.teduh}"/>`}
    <clipPath id="${b}"><path d="${badan}"/></clipPath><path d="${badan}" fill="${kain}"/><path d="M112 130c26 30 18 70-16 96h60v-96z" fill="${teduh}" clip-path="url(#${b})" ${astro ? '' : 'opacity=".8"'}/>
    ${detail}${lengan('L', false)}${pose === 'lambai' ? lengan('R', true) : ''}
    ${astro ? `<ellipse cx="100" cy="145" rx="42" ry="11" fill="${o.aksenTua}"/><ellipse cx="100" cy="142" rx="42" ry="10" fill="${o.aksen}"/>` : ''}
    <g class="kepala">${kepala(w, m)}${topiSvg}${kaca}</g></svg>`;
}
const suasana = (el, m) => { const g = el && el.querySelector('.wajah'), s = el && (el.dataset.w ? el : el.querySelector('[data-w]')); if (g && s && s.dataset.m !== m) { s.dataset.m = m; g.innerHTML = wajah(s.dataset.w, m); } };

const topiToga = (x, y, s) => `<g class="topi" transform="translate(${x} ${y}) scale(${s})"><path d="M-34-2v16q34 16 68 0V-2z" fill="#1c1739"/><path d="M0-30 62-8 0 14-62-8z" fill="#352d63"/><path d="M0 14 62-8v5L0 19-62-3v-5z" fill="#1c1739"/><path d="M0-8 46 2v24" fill="none" stroke="#ffcf5c" stroke-width="3.6" stroke-linecap="round"/><path d="M41 24h10l3 18H38z" fill="#ffcf5c"/></g>`;

/* ---------- ROKET (menghadap atas) ---------- */
function roket({ penumpang = true, api = true } = {}) {
  const a = idBaru('r'), w = idBaru('w');
  const isi = penumpang ? `<g transform="translate(70 79) scale(.37)">${kepala('t', 'senang')}</g><g transform="translate(34 79) scale(.37)">${kepala('s', 'senang')}</g>` : '';
  return `<svg class="roket" viewBox="0 0 180 280" aria-hidden="true">
    ${api ? '<g class="api"><path d="M62 206c-6 34 10 58 28 72 18-14 34-38 28-72z" fill="#ff8a3c"/><path d="M72 206c-3 24 7 40 18 50 11-10 21-26 18-50z" fill="#ffd66b"/><path d="M81 206c-1 14 4 24 9 30 5-6 10-16 9-30z" fill="#fff8e2"/></g>' : ''}
    <path d="M44 128C16 146 6 176 10 212l38-20zM136 128c28 18 38 48 34 84l-38-20z" fill="#ff7272"/><path d="M136 128c28 18 38 48 34 84l-14-8c2-30-4-54-20-76z" fill="#d8455c"/>
    <clipPath id="${a}"><path d="M90 6c44 38 60 104 44 198H46C30 110 46 44 90 6z"/></clipPath>
    <g clip-path="url(#${a})"><path d="M0 0h180v220H0z" fill="#fff2db"/><path d="M112 0c26 60 28 140 8 220h60V0z" fill="#ecd3b0"/><path d="M0 0h180v50Q90 74 0 50z" fill="#ff7272"/><path d="M104 0c10 20 17 40 20 60q30-4 56-12V0z" fill="#d8455c"/><path d="M0 184q90 20 180 0v40H0z" fill="#62b0ff"/><path d="M124 190q30-2 56-8v40h-62z" fill="#2f74d6"/></g>
    <path d="M62 40c5-10 11-18 18-24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>
    <circle cx="90" cy="108" r="45" fill="#ffcf5c"/><path d="M90 63a45 45 0 0 1 0 90 60 60 0 0 0 0-90z" fill="#e9a63a"/><circle cx="90" cy="108" r="37" fill="#26348f"/>
    <clipPath id="${w}"><circle cx="90" cy="108" r="37"/></clipPath><g clip-path="url(#${w})">${isi}<circle cx="90" cy="108" r="37" fill="#bfe0ff" opacity=".13"/></g>
    <path d="M62 98a30 30 0 0 1 14-18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/></svg>`;
}

/* ---------- MATAHARI: tahap 0 tidur, 1 mengantuk, 2 bangun, 3 bahagia ---------- */
function matahari(tahap = 0, kacamata = false) {
  const g = idBaru('g'), c = idBaru('c');
  const sinar = Array.from({ length: 14 }, (_, i) => `<path d="M-9-${i % 2 ? 92 : 90}Q0-${i % 2 ? 128 : 116} 9-${i % 2 ? 92 : 90}z" transform="translate(150 150) rotate(${i * 360 / 14})"/>`).join('');
  const mata = [
    '<path d="M112 146q12 11 24 0M164 146q12 11 24 0" fill="none" stroke="#7a2f1c" stroke-width="6" stroke-linecap="round"/>',
    '<path d="M112 147q12 9 24 0" fill="none" stroke="#7a2f1c" stroke-width="6" stroke-linecap="round"/><ellipse cx="176" cy="147" rx="7" ry="9" fill="#7a2f1c"/><path d="M164 141h24" stroke="#ffb347" stroke-width="8"/><circle cx="174" cy="147" r="2.6" fill="#fff"/>',
    '<g class="mt"><ellipse cx="124" cy="146" rx="8" ry="11" fill="#7a2f1c"/><circle cx="121" cy="142" r="3.4" fill="#fff"/><ellipse cx="176" cy="146" rx="8" ry="11" fill="#7a2f1c"/><circle cx="173" cy="142" r="3.4" fill="#fff"/></g>',
    '<path d="M112 150q12-15 24 0M164 150q12-15 24 0" fill="none" stroke="#7a2f1c" stroke-width="7" stroke-linecap="round"/>'][tahap];
  const mulut = ['<path d="M144 168q6 5 12 0" fill="none" stroke="#7a2f1c" stroke-width="5" stroke-linecap="round"/>', '<ellipse cx="150" cy="172" rx="8" ry="10" fill="#7a2f1c"/>', '<path d="M134 166q16 15 32 0" fill="none" stroke="#7a2f1c" stroke-width="6" stroke-linecap="round"/>', '<path d="M130 164q20 30 40 0z" fill="#7a2f1c"/><path d="M140 177q10 7 20 0-4 6-10 6t-10-6z" fill="#ff8c7a"/>'][tahap];
  const topi = tahap === 0 ? '<path d="M92 108C100 60 150 44 196 66c26 10 36 30 34 50-12-18-26-24-40-22-30-12-66-8-98 14z" fill="#5c6fe0"/><path d="M150 58c24-6 60 4 74 30 6 12 7 20 6 28-10-16-24-24-40-22-8-3-16-5-24-6z" fill="#4353bd"/><path d="M88 114q50-34 106-14" fill="none" stroke="#fff2db" stroke-width="15" stroke-linecap="round"/><circle cx="231" cy="122" r="12" fill="#fff2db"/>' : '';
  const kc = kacamata ? '<g class="kc"><path d="M96 134h108" stroke="#1c1546" stroke-width="7"/><path d="M98 132h48q0 32-24 32t-24-32zM154 132h48q0 32-24 32t-24-32z" fill="#1c1546"/><path d="M106 138l12 14M162 138l12 14" stroke="#7d8dff" stroke-width="5" stroke-linecap="round"/></g>' : '';
  return `<svg class="matahari" viewBox="0 0 300 300" aria-hidden="true"><defs><radialGradient id="${g}" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ffe489"/><stop offset=".55" stop-color="#ffc14d"/><stop offset="1" stop-color="#ff9440"/></radialGradient></defs>
    <circle cx="150" cy="150" r="138" fill="#ffb14a" opacity=".14"/><g class="sinar" fill="#ffb347">${sinar}</g><circle cx="150" cy="150" r="88" fill="url(#${g})"/>
    <ellipse cx="104" cy="166" rx="13" ry="8" fill="#ff7a55" opacity=".55"/><ellipse cx="196" cy="166" rx="13" ry="8" fill="#ff7a55" opacity=".55"/><g class="muka">${mata}${mulut}</g>${topi}${kc}</svg>`;
}

/* ---------- PLANET KECIL + BENDANYA (untuk peta) ---------- */
function planetKecil(c, t, garis) {
  const k = idBaru('p');
  return `<clipPath id="${k}"><circle cx="70" cy="98" r="44"/></clipPath><circle cx="70" cy="98" r="44" fill="${c}"/><g clip-path="url(#${k})">${garis || ''}<path d="M78 50c26 24 26 72 0 96h60V50z" fill="${t}" opacity=".55"/></g><path d="M36 88a36 36 0 0 1 18-24" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>`;
}
const pita = (c, ys) => ys.map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="9" rx="4.5" fill="${c}"/>`).join('');
const BENDA = {
  ketemu: () => planetKecil('#7fdcb9', '#2f9c86', pita('#5cc8a4', [[26, 104, 36], [70, 118, 40], [84, 92, 30]])) + `<path d="M34 62q36-26 72 0" fill="none" stroke="#fff" stroke-width="3.5" stroke-dasharray="1 9" stroke-linecap="round"/><g transform="translate(14 22) scale(.2)">${kepala('s', 'senang')}</g><g transform="translate(86 22) scale(.2)">${kepala('t', 'senang')}</g>${hatiSvg(70, 40, 11, '#ff5c6e')}`,
  kamera: () => planetKecil('#ff9a8a', '#d8455c', pita('#ff7c74', [[30, 110, 46], [80, 100, 28]])) + `<rect x="34" y="24" width="72" height="46" rx="12" fill="#fff2db"/><path d="M34 52h72v6q0 12-12 12H46q-12 0-12-12z" fill="#ecd3b0"/><rect x="42" y="16" width="22" height="12" rx="5" fill="#ffcf5c"/><circle cx="70" cy="46" r="17" fill="#33409e"/><circle cx="70" cy="46" r="10" fill="#62b0ff"/><circle cx="66" cy="42" r="3.6" fill="#fff"/><circle cx="97" cy="34" r="4" fill="#ff7272"/>`,
  toples: () => planetKecil('#b8a8ff', '#6c58c9', pita('#9c8af0', [[28, 100, 30], [66, 120, 42]])) + `<rect x="44" y="6" width="52" height="13" rx="6" fill="#e9a063"/><path d="M42 22h56q8 6 8 16v24q0 12-14 12H48q-14 0-14-12V38q0-10 8-16z" fill="#dff1ff" opacity=".45"/>${[[50, 62, '#ffcf5c'], [66, 60, '#ff7272'], [83, 63, '#7fdcb9'], [58, 47, '#62b0ff'], [76, 47, '#ffcf5c'], [90, 50, '#ff9ac0']].map(([x, y, c]) => `<path d="${bintangPath(x, y, 9.5, 5)}" fill="${c}"/>`).join('')}<path d="M42 34v26" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".85"/>`,
  kepingan: () => planetKecil('#ffd873', '#e08a35', pita('#ffc24e', [[30, 96, 40], [76, 114, 32]])) + `<g transform="translate(37 8)"><path d="M0 8q0-6 6-6h14c-5 11 15 11 12 0h14q6 0 6 6v15c11-5 11 15 0 12v17q0 6-6 6H32c3-12-17-12-12 0H6q-6 0-6-6V35c-11 3-11-17 0-12z" fill="#ff7272" transform="translate(7 1) rotate(5)"/><path d="M34 3h12q6 0 6 6v14c11-5 11 15 0 12v17q0 6-6 6H34c10-18 10-38 0-55z" fill="#d8455c" opacity=".6" transform="translate(7 1) rotate(5)"/></g>${hatiSvg(70, 40, 9, '#fff2db')}`,
  jungkat: () => planetKecil('#8ecbff', '#3b7fd9', pita('#6fb6f7', [[28, 112, 40], [74, 98, 34]])) + `<path d="M70 34 88 62H52z" fill="#ffcf5c"/><path d="M70 34 88 62H72z" fill="#e9a63a"/><rect x="14" y="30" width="112" height="9" rx="4.5" fill="#fff2db" transform="rotate(-9 70 34)"/><g transform="translate(6 16) scale(.18)">${kepala('s', 'senang')}</g><g transform="translate(98 -3) scale(.18)">${kepala('t', 'kaget')}</g>`,
  terbang: () => `<ellipse cx="70" cy="100" rx="68" ry="15" fill="none" stroke="#ffe3a6" stroke-width="8" transform="rotate(-12 70 100)"/>` + planetKecil('#ffb35c', '#e0693c', pita('#ff9d4a', [[30, 94, 38], [70, 116, 40]])) + `<path d="M4 113c-2 11 40 7 75-1s58-22 55-32" fill="none" stroke="#ffe3a6" stroke-width="8" stroke-linecap="round"/><g transform="translate(46 -6) rotate(38 35 40) scale(.27)">${roket({ penumpang: false }).replace(/<\/?svg[^>]*>/g, '')}</g>${hatiSvg(24, 34, 8, '#ff7272')}${hatiSvg(12, 54, 6, '#ff7272')}`,
  revisi: () => planetKecil('#6fd0d8', '#2a7fa0', pita('#54b9c6', [[28, 104, 34], [72, 116, 36]])) + `<path d="M40 64l60-4 2 9-60 4zM38 54l60 3-1 9-60-3z" fill="#ecd3b0"/><path d="M42 44l58-3 2 11-58 3z" fill="#fff2db"/><path d="M50 49h30" stroke="#b9a68b" stroke-width="3" stroke-linecap="round"/>${topiToga(70, 26, .62)}`,
  gosok: () => planetKecil('#ff8fb0', '#c43f73', pita('#ff739c', [[30, 100, 34], [70, 118, 40]])) + `<g transform="rotate(-8 70 42)"><path d="M26 20h88v13a9 9 0 0 0 0 18v13H26V51a9 9 0 0 0 0-18z" fill="#ffcf5c"/><path d="M84 20h30v13a9 9 0 0 0 0 18v13H84z" fill="#e9a63a"/><path d="M84 24v36" stroke="#fff2db" stroke-width="3" stroke-dasharray="5 5"/>${hatiSvg(56, 42, 13, '#ff5c6e')}<path d="${bintangPath(99, 42, 9, 4.5)}" fill="#fff2db"/></g>`,
  surat: () => planetKecil('#f0788e', '#a32c52', pita('#e25a76', [[28, 98, 40], [74, 114, 34]])) + `<g transform="rotate(6 70 40)"><rect x="28" y="16" width="84" height="54" rx="6" fill="#ffe2b4"/><path d="M28 66 62 42h16l34 24q0 4-6 4H34q-6 0-6-4z" fill="#ffd08a"/><path d="M30 18h80q-4 6-34 30-6 4-12 0-30-24-34-30z" fill="#ffbe6e"/>${hatiSvg(70, 46, 11, '#e2334f')}</g>`
};
const benda = n => `<svg viewBox="0 -6 140 152" aria-hidden="true">${BENDA[n]()}</svg>`;

// lambang satu warna untuk stempel paspor
const LAMBANG = {
  ketemu: '<path d="M4 14C2 9 6 5 9 8c3-3 7 1 5 6l-5 5zM14.500 9c2-2 6 1 5 5l-4.5 5-2-2 3-3c1-2 0-4-1.5-5z"/>',
  kamera: '<path d="M4 7h3l2-2h6l2 2h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm8 2.500a3.700 3.7 0 1 0 0 7.4 3.7 3.7 0 0 0 0-7.400z" fill-rule="evenodd"/>',
  toples: `<path d="${bintangPath(12, 12.5, 9, 4.3)}"/>`,
  kepingan: '<path d="M4 6h5c-2-4 5-4 3 0h6v5c4-2 4 5 0 3v6h-6c2-4-5-4-3 0H4v-6c4 2 4-5 0-3z"/>',
  jungkat: '<path d="M12 11l5 9H7zM2 12l19-6 .7 2.2-19 6z"/><circle cx="5" cy="8.5" r="2.5"/><circle cx="18" cy="4" r="2.5"/>',
  terbang: '<path d="M20 3c-6 0-10 3-12 7l-4 1 3 3-1 4 4-1 3 3 1-4c4-2 7-6 6-13zm-5.5 7a1.800 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.600z" fill-rule="evenodd"/>',
  revisi: '<path d="M12 4l10 4.5-10 4.500L2 8.500zM6 12.500l6 2.7 6-2.700V17c-3 3-9 3-12 0zM20.500 10h1.300v7h-1.300z"/>',
  gosok: '<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4zm9 10.500c5-3.5 3-7 0-5-3-2-5 1.5 0 5z" fill-rule="evenodd"/>',
  surat: '<path d="M3 6h18l-9 7zM3 8.500V18h18V8.500l-9 7z"/>'
};
const lambang = n => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${LAMBANG[n]}</svg>`;

/* ---------- BENDA DI PLANET PERTEMUAN (alasnya di y=100) ---------- */
const TEMPAT = {
  kelapa: '<path d="M46 102c0-28 2-44 12-62l8 3c-8 16-10 32-9 59z" fill="#c98f5e"/><path d="M52 102c0-28 2-42 11-60l3 1c-8 16-10 32-9 59z" fill="#a86f45"/><path d="M62 40C46 24 28 26 18 40c14-4 28-4 44 0zM62 40c-4-20-18-30-34-26 14 4 24 12 34 26zM62 40c2-22 16-30 32-24-14 4-24 12-32 24zM62 40c16-14 34-10 42 6-14-6-26-8-42-6z" fill="#4fc79a"/><path d="M62 40c2-22 16-30 32-24-14 4-24 12-32 24zM62 40c16-14 34-10 42 6-14-6-26-8-42-6z" fill="#35a57f"/><circle cx="60" cy="46" r="5" fill="#8a5a36"/><circle cx="69" cy="46" r="5" fill="#74492a"/>',
  kopi: '<path d="M24 100V52h72v48z" fill="#fff2db"/><path d="M70 52h26v48H70z" fill="#ecd3b0"/><path d="M16 54 26 30h68l10 24q-6 8-14 0-8 8-15 0-7 8-15 0-7 8-15 0-7 8-15 0-8 8-14 0z" fill="#ff7272"/><path d="M75 54q7 8 15 0 8 8 14 0L94 30H74zM45 54q7 8 15 0L58 30H44z" fill="#fff2db" opacity=".85"/><rect x="34" y="64" width="30" height="20" rx="3" fill="#62b0ff"/><path d="M74 66h14v34H74z" fill="#a86f45"/><path d="M42 80v-8h12v8q-6 5-12 0z" fill="#fff"/><path d="M45 69q3-3 0-6M51 69q3-3 0-6" stroke="#fff" stroke-width="2" fill="none"/>',
  motor: '<circle cx="28" cy="86" r="14" fill="#1c1546"/><circle cx="28" cy="86" r="6" fill="#dfe6ff"/><circle cx="90" cy="86" r="14" fill="#1c1546"/><circle cx="90" cy="86" r="6" fill="#dfe6ff"/><path d="M14 72q2-16 20-14l14 2 10 16h16l8-34h8l4 24q12 2 14 16H76l-2 6H46q0-12-12-16z" fill="#ff7272"/><path d="M58 76h16l8-34h8l4 24q12 2 14 16H76l-2 6H50z" fill="#d8455c"/><path d="M20 58h30q4 0 4-5t-4-5H26q-8 0-6 10z" fill="#1c1546"/><path d="M82 40l-8-4M90 42l8-6" stroke="#1c1546" stroke-width="5" stroke-linecap="round"/><circle cx="92" cy="54" r="5" fill="#ffe489"/>',
  gapura: '<path d="M12 102V76h6V60h5V44h6V30l12-14v86z" fill="#e58a5a"/><path d="M34 22l7-6v86H30z" fill="#c26a42"/><path d="M12 76h29M18 60h23M23 44h18" stroke="#ffd9a8" stroke-width="4"/><path d="M108 102V76h-6V60h-5V44h-6V30L79 16v86z" fill="#c26a42"/><path d="M108 76H79M102 60H79M97 44H79" stroke="#ffd9a8" stroke-width="4"/>',
  kampus: '<path d="M14 102V58h92v44z" fill="#fff2db"/><path d="M66 58h40v44H66z" fill="#ecd3b0"/><path d="M8 60 60 32l52 28z" fill="#5c6fe0"/><path d="M60 32l52 28H62z" fill="#4353bd"/><path d="M60 32V12" stroke="#1c1546" stroke-width="3.5"/><path d="M61 12h22l-6 6 6 6H61z" fill="#ff7272"/><path d="M50 102V80q10-10 20 0v22z" fill="#a86f45"/><rect x="22" y="70" width="18" height="16" rx="3" fill="#62b0ff"/><rect x="80" y="70" width="18" height="16" rx="3" fill="#62b0ff"/><circle cx="60" cy="50" r="6" fill="#ffcf5c"/>',
  penjor: '<path d="M54 102C50 60 52 26 76 14c12-5 24 0 28 14" fill="none" stroke="#d9b45e" stroke-width="5" stroke-linecap="round"/><path d="M104 28v18M98 20l-2 16M84 14l-4 15M70 18l-8 12M60 32l-11 8M55 48l-11 6M53 64l-11 5" stroke="#ffe7a8" stroke-width="5" stroke-linecap="round"/><path d="M98 46h12l-6 14z" fill="#ff7272"/><circle cx="104" cy="44" r="5" fill="#ffcf5c"/><path d="M42 74h22l-3 12H45z" fill="#fff2db"/>',
  sawah: '<path d="M4 102q14-18 56-18t56 18z" fill="#6fd79a"/><path d="M60 84q42 0 56 18H76z" fill="#48b981"/><path d="M14 97q46-14 92 0" fill="none" stroke="#c9f2b0" stroke-width="4"/><g stroke="#4fc27d" stroke-width="4" stroke-linecap="round" fill="none"><path d="M30 88q-2-14-10-18M30 88q0-16 4-22M52 84q-2-16-10-22M52 84q1-16 8-22M78 84q-2-14-8-20M78 84q2-14 10-18"/></g><g fill="#ffd66b"><circle cx="20" cy="69" r="3.5"/><circle cx="35" cy="64" r="3.5"/><circle cx="42" cy="61" r="3.5"/><circle cx="61" cy="61" r="3.5"/><circle cx="69" cy="63" r="3.5"/><circle cx="89" cy="65" r="3.5"/></g>',
  bunga: `<path d="M60 102V60" stroke="#35a57f" stroke-width="6" stroke-linecap="round"/><path d="M60 88q-20 0-24-16 20-2 24 16zM60 80q18-2 22-16-20-2-22 16z" fill="#4fc79a"/>${kamboja(60, 46, 1.9)}`,
  lampu: '<path d="M60 102V34" stroke="#4353bd" stroke-width="7" stroke-linecap="round"/><path d="M46 102h28l-6-10H52z" fill="#33409e"/><circle cx="60" cy="26" r="26" fill="#ffe489" opacity=".28"/><circle cx="60" cy="26" r="15" fill="#ffe489"/><path d="M60 11a15 15 0 0 1 0 30 20 20 0 0 0 0-30z" fill="#ffc14d"/>'
};
const tempat = n => `<svg viewBox="0 0 120 104" aria-hidden="true">${TEMPAT[n]}</svg>`;

/* ---------- KAMERA ---------- */
const kameraSvg = () => `<svg viewBox="0 0 300 220" aria-hidden="true"><path d="M34 44q0-16 16-16h200q16 0 16 16v100H34z" fill="#fff2db"/><path d="M196 28h54q16 0 16 16v100h-62c10-40 8-80-8-116z" fill="#ecd3b0"/><path d="M34 104h232v16H34z" fill="#ff7272"/><path d="M34 112h232v4H34z" fill="#ffcf5c"/><path d="M34 120h232v4H34z" fill="#7fdcb9"/><path d="M22 140h256q8 0 8 8v44q0 16-16 16H30q-16 0-16-16v-44q0-8 8-8z" fill="#ffc9b0"/><path d="M212 140h66q8 0 8 8v44q0 16-16 16h-66c10-22 12-46 8-68z" fill="#f0a58c"/><rect x="50" y="184" width="200" height="12" rx="6" fill="#5b2a3c"/>
  <rect x="54" y="42" width="52" height="34" rx="9" fill="#33409e"/><path d="M60 50l12-4h12l-20 24h-4z" fill="#8fa5ff"/><rect x="214" y="44" width="34" height="24" rx="7" fill="#33409e"/><circle cx="231" cy="56" r="7" fill="#62b0ff"/>
  <circle cx="150" cy="92" r="52" fill="#33409e"/><path d="M150 40a52 52 0 0 1 0 104 74 74 0 0 0 0-104z" fill="#232c78"/><circle cx="150" cy="92" r="40" fill="#fff"/><g class="iris"><circle cx="150" cy="92" r="26" fill="#62b0ff"/><circle cx="150" cy="92" r="15" fill="#1c1546"/><circle cx="142" cy="83" r="7" fill="#fff"/><circle cx="158" cy="100" r="3.5" fill="#fff"/></g><path class="kelopak" d="M108 92a42 42 0 0 1 84 0z" fill="#ff9d8a"/>
  <ellipse cx="82" cy="164" rx="13" ry="7" fill="#ff7a72" opacity=".6"/><ellipse cx="218" cy="164" rx="13" ry="7" fill="#ff7a72" opacity=".6"/><path d="M136 158q14 12 28 0" fill="none" stroke="#5b2a3c" stroke-width="5" stroke-linecap="round"/></svg>`;

/* ---------- AMPLOP, KUE, BANGKU HATI, LAMPION, UFO, KOMET, BULAN ---------- */
const amplopSvg = () => `<svg viewBox="0 0 400 290" aria-hidden="true"><path d="M0 62h400v212q0 16-16 16H16q-16 0-16-16z" fill="#e79f58"/><g class="isiSurat"><path d="M34 36h332v236H34z" fill="#fffaf0"/><path d="M64 74h180M64 104h260M64 134h230" stroke="#e3cfae" stroke-width="7" stroke-linecap="round"/></g><path d="M0 62l182 128q18 12 36 0L400 62v212q0 16-16 16H16q-16 0-16-16z" fill="#ffd596"/><path d="M400 62v212q0 16-16 16H210c80-60 140-140 190-228z" fill="#f5bd74"/><path d="M4 284 176 168q24-14 48 0l172 116q-4 6-12 6H16q-8 0-12-6z" fill="#ffe2b4"/><g class="tutup"><path d="M0 62h400L222 204q-22 16-44 0z" fill="#ffc67e"/><path d="M220 62h180L222 204q-14 10-28 6 32-70 26-148z" fill="#f2ac60"/></g></svg>`;
const segelSvg = () => `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 6c10 0 14 8 24 8s14 8 20 16 10 14 8 24 2 14-4 24-14 12-20 20-16 6-26 10-16-4-26-6-14-8-18-18-8-14-6-26 0-16 8-24 12-12 20-20 10-8 20-8z" fill="#d42c4b"/><path d="M84 14c10 0 14 8 20 16s10 14 8 24 2 14-4 24-14 12-20 20-16 6-26 10c26-26 34-62 22-94z" fill="#a81a3b"/><circle cx="60" cy="60" r="36" fill="none" stroke="#f2647a" stroke-width="4"/>${hatiSvg(60, 62, 21, '#ff8c9a')}</svg>`;
const kueSvg = () => {
  const tingkat = (cx, y, rx, h, c, t, n) => {
    const ry = rx * .13, id = idBaru('t'), badan = `M${cx - rx} ${y}v${h}a${rx} ${ry} 0 0 0 ${rx * 2} 0v${-h}z`;
    let d = `M${cx - rx} ${y}`;                                     // lelehan krim mengikuti lengkung depan
    const titik = i => { const a = Math.PI * (1 - i / n); return [cx + Math.cos(a) * rx, y + Math.sin(a) * ry]; };
    for (let i = 0; i < n; i++) { const [x1, y1] = titik(i), [x2, y2] = titik(i + 1), p = [30, 46, 24, 40][i % 4], m = (x1 + x2) / 2; d += `C${x1} ${y1 + p * 1.3} ${x2} ${y2 + p * 1.3} ${x2} ${y2 + 6}`; }
    return `<clipPath id="${id}"><path d="${badan}"/></clipPath><path d="${badan}" fill="${c}"/><path d="M${cx + rx * .42} ${y - 20}q${rx * .12} ${h * .6} 0 ${h + 70}h${rx}v${-h - 90}z" fill="${t}" clip-path="url(#${id})"/><path d="M${cx - rx + 14} ${y + 60}v${h - 74}" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/>
      <path d="${d}L${cx + rx} ${y}A${rx} ${ry} 0 0 0 ${cx - rx} ${y}z" fill="#fff6e6"/><ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fffdf6"/><path d="M${cx + rx * .5} ${y + ry * .86}A${rx} ${ry} 0 0 0 ${cx + rx} ${y}l0 6q-${rx * .2} ${ry} -${rx * .5} ${ry * .9}z" fill="#ecd3b0" opacity=".7"/>`;
  };
  return `<ellipse cx="260" cy="396" rx="240" ry="28" fill="#1c1546" opacity=".2"/><ellipse cx="260" cy="382" rx="238" ry="30" fill="#fff"/><path d="M22 382a238 30 0 0 0 476 0 238 18 0 0 1-476 0z" fill="#d5caee"/>
  <g class="areaKue">${tingkat(260, 252, 186, 112, '#ff94a6', '#e0566f', 9)}${tingkat(260, 150, 124, 92, '#8cc2ff', '#4a8be8', 7)}</g>`;
};
const lilinSvg = (x, y, i) => { const c = ['#ff7272', '#ffcf5c', '#7fdcb9'][i]; return `<g class="lilin" data-i="${i}"><rect x="${x - 9}" y="${y - 74}" width="18" height="80" rx="5" fill="${c}"/><path d="M${x - 9} ${y - 52}l18-11v13l-18 11zM${x - 9} ${y - 24}l18-11v13l-18 11z" fill="#fff" opacity=".85"/><path d="M${x} ${y - 74}v-9" stroke="#1c1546" stroke-width="3"/><circle class="cahaya" cx="${x}" cy="${y - 100}" r="44" fill="#ffe489" opacity=".2"/><g class="nyala"><path d="M${x} ${y - 128}c17 22 15 44 0 44s-17-22 0-44z" fill="#ff9d4a"/><path d="M${x} ${y - 110}c8 12 7 24 0 24s-8-12 0-24z" fill="#fff1a8"/></g></g>`; };
const HIASAN = {
  stroberi: '<g><path d="M0-13c12-2 16 8 11 17C7 12 2 16 0 17c-2-1-7-5-11-13C-16-5-12-15 0-13z" fill="#e8334f"/><path d="M-9-13C-4-9 4-9 9-13 6-19-6-19-9-13z" fill="#4fc27d"/><g fill="#ffd9a0"><circle cx="-5" cy="-2" r="1.3"/><circle cx="4" cy="-3" r="1.3"/><circle cx="0" cy="5" r="1.3"/></g></g>',
  bintang: `<path d="${bintangPath(0, 0, 15, 7.5)}" fill="#ffcf5c"/><path d="M0-15 3.5-5 14-4.6 6 2 9 12 0 6z" fill="#f0ab36"/>`,
  hati: hatiSvg(0, 0, 13, '#ff5c8a'),
  kamboja: kamboja(0, 0, .95)
};
const bangkuHati = () => `<svg class="bangku" viewBox="0 0 400 400" aria-hidden="true">
  <path d="M200 372C54 262 22 168 62 92c32-58 108-54 138 8 30-62 106-66 138-8 40 76 8 170-138 280z" fill="none" stroke="#3b2f63" stroke-width="13" stroke-linejoin="round"/>
  <path d="M200 336C86 246 58 170 88 112c24-42 84-40 112 24 28-64 88-66 112-24 30 58 2 134-112 224z" fill="none" stroke="#5a4b8f" stroke-width="7"/>
  <path d="M62 92l26 20M46 160l34-2M66 232l32-20M112 296l26-26M338 92l-26 20M354 160l-34-2M334 232l-32-20M288 296l-26-26M130 50l2 34M270 50l-2 34" stroke="#5a4b8f" stroke-width="6" stroke-linecap="round"/>
  <path d="M70 300h260v16H70z" fill="#a8693f"/><path d="M70 312h260v8H70z" fill="#7c4727"/><path d="M96 320v52M304 320v52" stroke="#3b2f63" stroke-width="11" stroke-linecap="round"/></svg>`;
const lampionSvg = (c = '#ff9d4a', t = '#e0693c') => `<svg viewBox="0 0 100 130" aria-hidden="true"><ellipse cx="50" cy="70" rx="58" ry="60" fill="#ffd66b" opacity=".16"/><path d="M26 18q24-12 48 0l12 74q-36 16-72 0z" fill="${c}"/><path d="M58 13q8 1 16 5l12 74q-12 6-26 7 8-44-2-86z" fill="${t}"/><path d="M34 88c6-26 26-26 32 0q-16 6-32 0z" fill="#fff1a8"/><path d="M14 92q36 16 72 0" fill="none" stroke="#7c3b1c" stroke-width="4"/><path d="M50 106v12" stroke="#7c3b1c" stroke-width="3"/><path d="M50 128c-9-8 0-14 0-8 0-6 9 0 0 8z" fill="#ff5c6e"/></svg>`;
const ufoSvg = () => `<svg viewBox="0 0 160 110" aria-hidden="true"><path d="M44 50c0-26 16-42 36-42s36 16 36 42z" fill="#bff0ff" opacity=".75"/><circle cx="80" cy="42" r="20" fill="#9be88a"/><path d="M84 23c18 6 20 30 2 38 12-10 10-28-2-38z" fill="#66c05e"/><ellipse cx="72" cy="42" rx="4.5" ry="6" fill="#1c1546"/><ellipse cx="89" cy="42" rx="4.5" ry="6" fill="#1c1546"/><path d="M76 52q5 4 9 0" stroke="#1c1546" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="80" cy="66" rx="74" ry="22" fill="#8d7bf0"/><path d="M92 45c40 2 62 12 62 21s-28 21-66 22c20-12 20-30 4-43z" fill="#5f4cc9"/><ellipse cx="80" cy="58" rx="42" ry="9" fill="#b8a8ff"/><g fill="#ffe489"><circle cx="30" cy="70" r="5"/><circle cx="62" cy="78" r="5"/><circle cx="98" cy="78" r="5"/><circle cx="130" cy="70" r="5"/></g></svg>`;
const kometSvg = () => `<svg viewBox="0 0 170 80" aria-hidden="true"><path d="M2 6C60 14 110 24 150 38l-22 30C90 50 50 28 2 6z" fill="#ffe489" opacity=".45"/><path d="M40 22c40 8 70 14 100 24l-12 18C100 50 70 36 40 22z" fill="#fff2db" opacity=".7"/><circle cx="138" cy="54" r="21" fill="#ffcf5c"/><path d="M142 33a21 21 0 0 1-2 42c12-12 12-30 2-42z" fill="#f0a23c"/><circle cx="131" cy="52" r="3" fill="#7a2f1c"/><circle cx="145" cy="52" r="3" fill="#7a2f1c"/><path d="M134 59q4 4 8 0" stroke="#7a2f1c" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`;
const bulanSvg = () => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M62 8a43 43 0 1 0 30 62A36 36 0 0 1 62 8z" fill="#fff2db"/><path d="M24 78a43 43 0 0 0 68-8A36 36 0 0 1 66 72c-14 12-30 12-42 6z" fill="#ecd3b0"/><path d="M34 48q5 5 10 0" stroke="#7a5a8c" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M36 62q6 5 12 0" stroke="#7a5a8c" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="28" cy="58" r="4" fill="#ff9a8a" opacity=".6"/></svg>`;
const laptopSvg = () => `<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M22 8q0-6 6-6h64q6 0 6 6v44H22z" fill="#5c6fe0"/><path d="M72 2h20q6 0 6 6v44H76z" fill="#4353bd"/>${hatiSvg(60, 28, 9, '#fff2db')}<path d="M8 52h104l6 16q0 6-6 6H8q-6 0-6-6z" fill="#dfe6ff"/><path d="M2 66h116v2q0 6-6 6H8q-6 0-6-6z" fill="#a9b5ea"/></svg>`;
const awanSvg = (c = '#fff', t = '#dcebff') => `<svg viewBox="0 0 200 100" aria-hidden="true"><path d="M40 92a30 30 0 0 1-4-60 44 44 0 0 1 82-10 34 34 0 0 1 48 28 22 22 0 0 1-6 42z" fill="${c}"/><path d="M40 92a30 30 0 0 1-28-22c20 10 50 6 60-4 24 14 60 12 74-8 16 4 26 0 34-8a22 22 0 0 1-20 42z" fill="${t}"/></svg>`;
// dinding ruang belajar: jendela malam, jam yang berputar cepat, dan catatan tempel
const dindingSvg = () => `<svg class="dJendela" viewBox="0 0 200 190" aria-hidden="true"><path d="M10 10h180v160H10z" fill="#c98a5a"/><path d="M22 22h156v136H22z" fill="#1a2270"/><circle cx="132" cy="62" r="24" fill="#fff2db"/><circle cx="122" cy="54" r="21" fill="#1a2270"/>${[[44, 46], [70, 88], [150, 116], [52, 128], [96, 40]].map(([x, y]) => `<path d="${bintangPath(x, y, 6, 2.4, 4)}" fill="#ffcf5c"/>`).join('')}<path d="M94 22h12v136H94zM22 84h156v12H22z" fill="#c98a5a"/><path d="M0 164h200v16H0z" fill="#a8693f"/></svg>
  <svg class="dJam" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="#ff7272"/><circle cx="60" cy="60" r="44" fill="#fffdf6"/><path d="M60 22v7M60 91v7M22 60h7M91 60h7" stroke="#1c1546" stroke-width="5" stroke-linecap="round"/><path class="j1" d="M60 60V38" stroke="#1c1546" stroke-width="7" stroke-linecap="round"/><path class="j2" d="M60 60V28" stroke="#d8455c" stroke-width="4.5" stroke-linecap="round"/><circle cx="60" cy="60" r="6" fill="#1c1546"/></svg>
  <span class="dTempel">Semangat!</span><span class="dTempel b">Deadline: kemarin</span>`;
