/* Round trip · 來回 · page script.
   The essay is plain HTML. This script adds what is built from data.js:
   the table of the twenty words in 1866, the arrivals chart, the words that lost, the index,
   and a page for each word, chosen by the address after # (for example #ziyou). */
{
const S = window.SITE;
const WORDS = S.words;
const BY = Object.fromEntries(WORDS.map(w => [w.slug, w]));
const BY_HEADWORD = [...WORDS].sort((a, b) => a.hk.head.localeCompare(b.hk.head));          // dictionary order
const BY_ARRIVAL = [...WORDS].sort((a, b) => a.sortCn - b.sortCn || a.hk.head.localeCompare(b.hk.head));
const Y0 = 1840, Y1 = 1912;

/* What Lobscheid gave instead, for the words he does not have (each is in the word's 1866 entry). */
const ALT66 = {quanli:'民之權', minzhu:'百姓弄權', guohui:'國大公會', geming:'變', zongtong:'花旗合部大憲', guomin:'邑人',
  duli:'自主者', zhuyi:'道理', shehui:'結社', jinhua:'展開者', jingji:'治國之道', wenming:'開化者', minzu:'邦國',
  gonghe:'眾政之國', zhengdang:'一黨', xianfa:'國法', xuanju:'挑選者'};

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const han = s => s.replace(/([㐀-鿿豈-﫿　-〿！-｠]+)/g, '<span lang="zh-Hant">$1</span>');  // mark Chinese runs
const rich = s => han(esc(s).replace(/_([^_]+)_/g, '<i>$1</i>'));                 // _Title_ = italics
const marked = s => rich(s).replace(/\{([^}]+)\}/g, '<mark>$1</mark>');          // {word} = today's word
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const has66 = w => w.hk.text.includes('{');
const VOL = {1:'Volume 1, A-C', 2:'Volume 2, D-H', 3:'Volume 3, I-Q', 4:'Volume 4, R-Z'};
const url66 = (vol, leaf) => 'https://archive.org/details/lobscheid-english-and-chinese-dictionary-1866-69-volumes-1-4/' +
  encodeURIComponent('Lobscheid, English and Chinese dictionary (1866-69) - ' + VOL[vol]) + '/page/n' + leaf + '/mode/1up';
const url83 = leaf => 'https://archive.org/details/chinesedienglish00lobsrich/page/n' + leaf + '/mode/1up';
const years = e => {
  let t = String(e.y);
  if (e.y2) t += '–' + (Math.floor(e.y / 100) === Math.floor(e.y2 / 100) ? String(e.y2 % 100).padStart(2, '0') : e.y2);
  return (e.c ? 'c. ' : '') + t;
};
const byDate = (a, b) => a.y - b.y || (a.y2 || a.y) - (b.y2 || b.y) || (a.p === b.p ? 0 : a.p === 'jp' ? -1 : 1);
const keyEvents = w => w.ev.filter(e => e.k).sort((a, b) => a.y - b.y || (a.p === b.p ? 0 : a.p === 'cn' ? -1 : 1));
const scan = (img, rect, alt) => {
  const [x0, y0, x1, y1] = rect, w = x1 - x0, h = y1 - y0;
  return `<div class="scan" style="aspect-ratio:${w}/${h}"><img src="scans/${img}.jpg" alt="${esc(alt)}" loading="lazy" decoding="async" style="width:${(120000 / w).toFixed(3)}%;margin-left:${(-x0 / w * 100).toFixed(3)}%;margin-top:${(-y0 / w * 100).toFixed(3)}%"></div>`;
};
const RING = '<svg class="ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M14 62 C4 30 30 4 58 6 C88 8 100 36 94 64 C88 92 50 100 24 92 C4 84 2 58 18 36"/></svg>';

/* A period picture for a word page: someone quoted or named on that page, or the object it mentions. */
const P = {
  yan: ['yan-fu.jpg', 380, 500, 'Portrait of Yan Fu', 1], liang: ['liang.jpg', 560, 657, 'Portrait photograph of Liang Qichao', 1],
  zou: ['zou-rong.jpg', 560, 814, 'Portrait photograph of Zou Rong', 1], martin: ['martin.jpg', 560, 792, 'Portrait photograph of W. A. P. Martin', 1],
  fuku: ['fukuzawa.jpg', 560, 736, 'Portrait photograph of Fukuzawa Yukichi', 1],
  wanguo: ['wanguo-1864.jpg', 600, 815, 'Title page of 萬國公法', 0],
  sun: ['sun-1900.jpg', 1400, 969, 'Group photograph of Sun Yat-sen and five Japanese supporters', 0],
  meiji: ['constitution-1889.jpg', 1920, 760, 'Colour woodblock print of crowds and carriages celebrating the constitution', 0]
};
const LIANG = 'Liang Qichao (1873–1929), quoted below.';
const PIC = {
  ziyou: [P.yan, 'Yan Fu (1854–1921), quoted below.'], jinhua: [P.yan, 'Yan Fu (1854–1921), whose 天演 lost to 進化.'],
  quanli: [P.martin, 'W. A. P. Martin (1827–1916), who used 權利 for “rights” in 1864.'],
  minzhu: [P.wanguo, 'The title page of Martin’s 萬國公法 (1864), where 民主之國 means a republic.'],
  geming: [P.sun, 'Sun Yat-sen with Japanese supporters in Tokyo, 1900.'],
  gonghe: [P.zou, 'Zou Rong (1885–1905), quoted below.'], wenming: [P.fuku, 'Fukuzawa Yukichi (1835–1901).'],
  jingji: [P.liang, LIANG], guomin: [P.liang, LIANG], minzu: [P.liang, LIANG], duli: [P.liang, LIANG],
  xianfa: [P.meiji, 'Celebrating the promulgation of the Meiji Constitution, 1889. Woodblock print by Kobayashi Ikuhide.']
};

/* ------------------------------------------------------------ the twenty words in 1866 */
function renderFound() {
  document.getElementById('found-grid').innerHTML = BY_HEADWORD.map(w => {
    const yes = has66(w), alt = yes ? w.zh : ALT66[w.slug];
    const label = `${w.hk.head}: ${yes ? 'today’s word, ' + w.zh + ', is in the 1866 entry' : 'today’s word, ' + w.zh + ', is not in the 1866 entry; Lobscheid gives ' + alt}`;
    return `<a class="ft${yes ? ' yes' : ''}" href="#${w.slug}" aria-label="${esc(label)}">
      <span class="z" lang="zh-Hant">${w.zh}${yes ? RING : ''}</span><span class="e">${esc(w.hk.head)}</span><span class="g" lang="zh-Hant">${esc(alt)}</span></a>`;
  }).join('');
}

/* ------------------------------------------------------------ when the words arrived */
function drawArrivals() {
  const svg = document.getElementById('arrivals-svg');
  const W = Math.round(svg.getBoundingClientRect().width);
  if (!W) return;
  const narrow = W < 600;
  const L = narrow ? 52 : 176, R = narrow ? 40 : 52, T = 84, RH = narrow ? 30 : 34, B = 34;
  const n = BY_ARRIVAL.length, H = T + n * RH + B;
  const x = y => L + (y - Y0) / (Y1 - Y0) * (W - L - R);
  let s = '';
  // key, on the chart
  s += `<circle class="c-dot jp" cx="${L + 6}" cy="12" r="5"/><text class="c-key ja" x="${L + 16}" y="16">Japanese</text>`;
  s += `<circle class="c-dot cn" cx="${L + 106}" cy="12" r="5.5"/><text class="c-key cn" x="${L + 116}" y="16">${narrow ? 'Chinese' : 'Chinese, Hong Kong included'}</text>`;
  s += `<text class="c-key" x="${W}" y="${T - 12}" text-anchor="end">${narrow ? '' : 'In Chinese'}</text>`;
  for (let y = 1840; y <= 1910; y += 10) {
    s += `<line class="c-grid" x1="${x(y)}" x2="${x(y)}" y1="${T - 4}" y2="${T + n * RH}"/>`;
    if (!narrow || y % 20 === 0) {
      s += `<text class="c-axis" x="${x(y)}" y="${T - 12}" text-anchor="middle">${y}</text>`;
      s += `<text class="c-axis" x="${x(y)}" y="${H - 8}" text-anchor="middle">${y}</text>`;
    }
  }
  (narrow ? [] : [[1868, 'Meiji Restoration'], [1895, 'War lost to Japan']]).forEach(([y, t]) => {
    s += `<line class="c-ctx" x1="${x(y)}" x2="${x(y)}" y1="${T - 4}" y2="${T + n * RH}"/><line class="c-ctx" x1="${x(y)}" x2="${x(y)}" y1="${T - 50}" y2="${T - 32}"/><text class="c-ctx-t" x="${x(y) + 5}" y="${T - 36}">${t}</text>`;
  });
  BY_ARRIVAL.forEach((w, i) => {
    const cy = T + i * RH + RH / 2;
    const keys = keyEvents(w), main = keys.filter(e => !e.alt);
    const jp = main.find(e => e.p === 'jp' && !e.c), cn = main.find(e => e.p === 'cn' && !e.c);
    let r = `<a class="c-row" href="#${w.slug}" aria-label="${esc(w.zh + ', ' + w.en + ', earliest Chinese use ' + w.sortCn)}">`;
    r += `<rect class="c-bg" x="0" y="${cy - RH / 2}" width="${W}" height="${RH}"/>`;
    r += `<text class="c-zh" x="0" y="${cy + 7}" lang="zh-Hant">${w.zh}</text>`;
    if (!narrow) r += `<text class="c-en" x="52" y="${cy + 5}">${esc(w.hk.head)}</text>`;
    r += `<line class="c-track" x1="${x(Y0)}" x2="${x(Y1)}" y1="${cy}" y2="${cy}"/>`;
    if (jp && cn) r += `<line class="c-link" x1="${x(Math.min(jp.y, cn.y))}" x2="${x(Math.max(jp.y, cn.y))}" y1="${cy}" y2="${cy}"/>`;
    keys.forEach(e => {
      const cx = x(e.y);
      if (e.alt) {
        r += `<rect class="c-alt" x="${cx - 4}" y="${cy - 4}" width="8" height="8" transform="rotate(45 ${cx} ${cy})"/>`;
        if (!narrow) r += `<text class="c-alt-t" x="${cx}" y="${cy - 9}" text-anchor="middle" lang="ja">${esc(e.l)}</text>`;
      } else if (e.y2) {
        r += `<line class="c-span ${e.p}" x1="${cx}" x2="${x(e.y2)}" y1="${cy}" y2="${cy}"/>`;
      } else {
        r += `<circle class="c-dot ${e.p}${e.c ? ' approx' : ''}" cx="${cx}" cy="${cy}" r="${e.p === 'cn' ? 5.5 : 5}"/>`;
      }
    });
    r += `<text class="c-year" x="${W}" y="${cy + 5}" text-anchor="end">${w.sortCn}</text>`;
    s += r + '</a>';
  });
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('height', H);
  svg.innerHTML = s;
}

/* ------------------------------------------------------------ route on a word page */
function drawRoute(svg, w) {
  const W = Math.round(svg.getBoundingClientRect().width);
  if (!W) return;
  const narrow = W < 600;
  const L = narrow ? 62 : 84, R = 14;
  const JY = 50, CY = narrow ? 120 : 126, H = CY + 56;
  const x = y => L + (y - Y0) / (Y1 - Y0) * (W - L - R);
  const lane = p => p === 'jp' ? JY : CY;
  let s = '';
  for (let y = 1840; y <= 1910; y += 10) {
    s += `<line class="r-ctx" x1="${x(y)}" x2="${x(y)}" y1="${JY - 24}" y2="${CY + 14}"/>`;
    if (!narrow || y % 20 === 0) s += `<text class="r-axis" x="${x(y)}" y="${H - 4}" text-anchor="middle">${y}</text>`;
  }
  s += `<line class="r-lane" x1="${L - 8}" x2="${W - R}" y1="${JY}" y2="${JY}"/><line class="r-lane" x1="${L - 8}" x2="${W - R}" y1="${CY}" y2="${CY}"/>`;
  s += `<text class="r-lane-t" x="0" y="${JY + 5}">Japanese</text><text class="r-lane-t" x="0" y="${CY + 5}">Chinese</text>`;
  w.ev.filter(e => !e.k && e.y <= Y1).forEach(e => {
    const cx = x(e.y), cy = lane(e.p);
    if (e.y2) s += `<line class="r-link ${e.p}" x1="${cx}" x2="${x(e.y2)}" y1="${cy}" y2="${cy}" style="stroke-width:4;stroke-linecap:round;opacity:.45"/>`;
    else s += `<circle class="r-dot minor ${e.p}${e.c ? ' approx' : ''}" cx="${cx}" cy="${cy}" r="3.6"/>`;
  });
  const keys = keyEvents(w), main = keys.filter(e => !e.alt);
  for (let j = 1; j < main.length; j++) {
    const a = main[j - 1], b = main[j];
    const x1 = x(a.y2 || a.y), y1 = lane(a.p), x2 = x(b.y), y2 = lane(b.p), mx = (x1 + x2) / 2;
    s += a.p === b.p ? `<path class="r-link ${b.p}" d="M${x1} ${y1} L${x2} ${y2}"/>`
                     : `<path class="r-link ${b.p}" d="M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}"/>`;
  }
  const placed = {jp: [], cn: []};
  let top = 0, bottom = H;
  keys.forEach(e => {
    const cx = x(e.y), cy = lane(e.p);
    if (e.alt) s += `<rect class="r-dot approx jp" x="${cx - 5.5}" y="${cy - 5.5}" width="11" height="11" transform="rotate(45 ${cx} ${cy})"/>`;
    else if (e.y2) s += `<line class="r-link ${e.p}" x1="${cx}" x2="${x(e.y2)}" y1="${cy}" y2="${cy}" style="stroke-width:9;stroke-linecap:round"/>`;
    else s += `<circle class="r-dot ${e.p}${e.c ? ' approx' : ''}" cx="${cx}" cy="${cy}" r="6.5"/>`;
    const text = narrow ? years(e) : years(e) + '  ' + (e.l || '');
    const wd = text.length * 7.2;
    let anchor = 'middle', left = cx - wd / 2;
    if (left < L - 8) { anchor = 'start'; left = cx - 8; }
    if (left + wd > W) { anchor = 'end'; left = cx + 8 - wd; }
    let level = 0;
    while (placed[e.p].some(b => b.level === level && left < b.right + 10 && left + wd > b.left - 10)) level++;
    placed[e.p].push({left, right: left + wd, level});
    const ty = e.p === 'jp' ? cy - 14 - level * 17 : cy + 24 + level * 17;
    const tx = anchor === 'start' ? cx - 8 : anchor === 'end' ? cx + 8 : cx;
    top = Math.min(top, ty - 16);
    if (e.p === 'cn') bottom = Math.max(bottom, ty + 28);
    s += `<text class="r-lab ${e.p}" x="${tx}" y="${ty}" text-anchor="${anchor}"><tspan class="y">${years(e)}</tspan>${narrow ? '' : '  ' + esc(e.l || '')}</text>`;
  });
  s = s.replace(/<text class="r-axis" ([^>]*)y="[\d.]+"/g, `<text class="r-axis" $1y="${bottom - 4}"`);
  svg.setAttribute('viewBox', `0 ${top} ${W} ${bottom - top}`);
  svg.setAttribute('height', bottom - top);
  svg.innerHTML = s;
}

/* ------------------------------------------------------------ words that lost */
function renderLost() {
  document.getElementById('lost-list').innerHTML = S.lost.map(l => `<li>
      <span class="w" lang="zh-Hant">${esc(l.w)}</span>
      <span class="won">won by <b lang="${l.won === '経済' ? 'ja' : 'zh-Hant'}">${esc(l.won)}</b></span>
      <span class="g">${esc(l.f)}, ${esc(l.by)}</span></li>`).join('');
}

/* ------------------------------------------------------------ the index */
function renderIndex() {
  document.getElementById('cards').innerHTML = BY_HEADWORD.map(w => {
    const yes = has66(w);
    return `<li><a class="row" href="#${w.slug}">
      <span class="hd">${esc(w.hk.head)}</span>
      <span class="zh" lang="zh-Hant">${w.zh}</span>
      <span class="lo${yes ? ' yes' : ''}" lang="zh-Hant">${esc(yes ? w.zh : ALT66[w.slug])}</span>
      <span class="yr">${w.sortCn}</span></a></li>`;
  }).join('');
}

/* ------------------------------------------------------------ a word page */
function quote(q, tr, src) {
  // Short phrases get a column each; a quotation with a long phrase wraps into even columns, as on a scroll.
  const long = q.split(/[，。；！？]/).some(p => p.length > 10);
  const cols = long ? esc(q) : esc(q).replace(/([，。；！？])(?=.)/g, '$1<br>');
  return `<figure class="vq mid"><p class="v${long ? ' cols' : ''}" lang="zh-Hant">${cols}</p>
    <figcaption>${rich(tr)} ${rich(src)}.</figcaption></figure>`;
}

function wordView(w) {
  const i = BY_HEADWORD.indexOf(w);
  const prev = BY_HEADWORD[(i - 1 + BY_HEADWORD.length) % BY_HEADWORD.length];
  const next = BY_HEADWORD[(i + 1) % BY_HEADWORD.length];
  const kind = S.kinds[w.kind];
  const yes = has66(w);
  const chron = [...w.ev].sort(byDate).map(e => `<li>
      <span class="yr">${years(e)}<span class="pl ${e.p}">${e.p === 'jp' ? 'Japanese' : 'Chinese'}</span></span>
      <p>${rich(e.t)}<span class="src">${rich(e.s)}${e.m === 's' ? ' *' : ''}</span></p></li>`).join('');
  const losers = w.rivals.map(([r, n]) => `<span lang="zh-Hant">${esc(r)}</span> (${rich(n)})`).join('; ');
  const pic = PIC[w.slug];
  const side = (pic ? `<figure class="por${pic[0][4] ? ' oval' : ''}"><img src="img/${pic[0][0]}" width="${pic[0][1]}" height="${pic[0][2]}" alt="${esc(pic[0][3])}" loading="lazy"><figcaption>${han(esc(pic[1]))}</figcaption></figure>` : '') +
    (w.old.q ? quote(w.old.q, w.old.tr, w.old.src) : '') + (w.voice ? quote(w.voice.q, w.voice.tr, w.voice.who) : '');

  return `
  <header class="w-hero night dict">
    <div class="wrap w-in">
      <div>
        <p class="w-back"><a href="#words">← The twenty words</a></p>
        <h1><span class="w-zh" lang="zh-Hant">${w.zh}</span><span class="w-en">${esc(cap(w.en))}</span></h1>
        <p class="w-rd">Cantonese <i>${esc(w.jy)}</i> · Mandarin <i>${esc(w.py)}</i> · Japanese <i>${esc(w.ja)}</i></p>
        <p class="w-kind">${esc(kind.name)}</p>
        <p class="w-lede">${rich(w.story)}</p>
      </div>
      <div class="w-pile">
        <figure class="slip">
          ${scan(w.hk.img, w.hk.rect, 'Lobscheid, Hong Kong, 1866–69: ' + w.hk.head)}
          <figcaption>Hong Kong, 1866–69. “${esc(w.hk.head)}”, vol. ${w.hk.vol}, p. ${w.hk.page}. ${yes ? 'Today’s word is here.' : 'Today’s word is not here.'} <a href="${url66(w.hk.vol, w.hk.leaf)}">Whole page</a></figcaption>
        </figure>
        ${w.tk.img ? `<figure class="slip">
          ${scan(w.tk.img, w.tk.rect, 'Inoue’s Tokyo revision, 1883–84: ' + w.hk.head)}
          <figcaption>Tokyo, 1883–84. p. ${w.tk.page}. <a href="${url83(w.tk.leaf)}">Whole page</a></figcaption>
        </figure>` : ''}
      </div>
    </div>
  </header>

  <section class="band w-journey">
    <div class="wrap">
      <p class="chart-h"><b>The journey of <span lang="zh-Hant">${w.zh}</span></b>Japanese uses above, Chinese below. Large marks are the turning points, small ones the other dated uses, hollow ones approximate dates.</p>
      <svg class="route-c" id="route-svg" role="img" aria-label="${esc(w.zh + ': ' + keyEvents(w).map(e => years(e) + ' ' + (e.p === 'jp' ? 'Japan' : 'Chinese')).join(', '))}"></svg>
    </div>
  </section>

  <section class="band w-body news">
    <div class="wrap">
      <div class="t">
        ${side ? `<div class="mn w-side">${side}</div>` : ''}
        <h2>In the classics</h2>
        <p>${rich(w.old.note)}</p>
        <h2>In the dictionaries</h2>
        <p class="w-dict"><b>Hong Kong, 1866–69</b>, vol. ${w.hk.vol}, <a href="${url66(w.hk.vol, w.hk.leaf)}">p. ${w.hk.page}</a></p>
        <p class="trans">${marked(w.hk.text)} <span class="verdict${yes ? ' yes' : ''}">${yes ? 'Today’s word is here.' : 'Today’s word is not here.'}</span></p>
        ${w.hk.also ? `<p>${rich(w.hk.also)}</p>` : ''}
        <p class="w-dict"><b>Tokyo, 1883–84</b>, Inoue Tetsujirō’s revision, <a href="${url83(w.tk.leaf)}">p. ${w.tk.page}</a></p>
        <p>${marked(w.tk.text)}</p>
        <h2>Dated uses</h2>
        <p class="chron-note">Sources marked * are reference works or summaries; the rest were read in the original.</p>
        <ol class="chron">${chron}</ol>
        ${w.note ? `<p class="chron-note">${rich(w.note)}</p>` : ''}
        <h2>Words that lost</h2>
        <p>${losers}.</p>
        <h2>Sources</h2>
        <ol class="refs">
          <li><a href="${url66(w.hk.vol, w.hk.leaf)}">Lobscheid, <cite>English and Chinese Dictionary</cite>, vol. ${w.hk.vol}, p. ${w.hk.page}</a></li>
          <li><a href="${url83(w.tk.leaf)}">Inoue Tetsujirō’s revision, p. ${w.tk.page}</a></li>
          ${w.refs.map(([t, u]) => `<li><a href="${esc(u)}">${rich(t)}</a></li>`).join('')}
        </ol>
      </div>
    </div>
  </section>

  <nav class="band" aria-label="Other words">
    <div class="wrap w-nav">
      <a class="prev" href="#${prev.slug}"><small>Previous entry</small><span><span lang="zh-Hant">${prev.zh}</span> ${esc(prev.hk.head)}</span></a>
      <a class="next" href="#${next.slug}"><small>Next entry</small><span>${esc(next.hk.head)} <span lang="zh-Hant">${next.zh}</span></span></a>
    </div>
  </nav>`;
}

/* ------------------------------------------------------------ routing */
const home = document.getElementById('home');
const page = document.getElementById('word');
let current = null;

function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const w = BY[h];
  if (w) {
    current = w;
    page.innerHTML = wordView(w);
    home.hidden = true;
    page.hidden = false;
    document.title = w.zh + ' · Round trip 來回';
    window.scrollTo(0, 0);
    routeObserver.disconnect();
    routeObserver.observe(page);
    drawRoute(document.getElementById('route-svg'), w);
  } else {
    const fromWord = !page.hidden;
    current = null;
    page.hidden = true;
    page.innerHTML = '';
    home.hidden = false;
    document.title = 'Round trip 來回';
    drawArrivals();
    const target = h && document.getElementById(h);
    if (target) target.scrollIntoView();
    else if (fromWord) window.scrollTo(0, 0);
  }
}

const arrivalsObserver = new ResizeObserver(() => { if (!home.hidden) drawArrivals(); });
const routeObserver = new ResizeObserver(() => { if (current) drawRoute(document.getElementById('route-svg'), current); });

renderFound();
renderLost();
renderIndex();
arrivalsObserver.observe(document.getElementById('arrivals-box'));
window.addEventListener('hashchange', route);
route();
}
