/* Kalendari islam (user 5 Dec 2026): data hixhri e sotme, 12 muajt që rrëshqasin anash, Ramazani 2027 me 30 ditët
   (imsaku dhe iftari nga takvimi i qytetit) dhe ditët e rëndësishme.
   Kulturë Islame Ohër (user 8 Dec 2026): PA HADITHE në këtë aplikacion: shënimet e muajve janë vetëm data
   (Bajramet, Arafati, Ashura, teshriku) dhe Kur'an me referencë; maqedonisht kur gjuha është MK. */
(() => {
const { $, esc } = window.HX;
const H = window.HIXHRI || { m: [] };
const MK = window.HX.lang === 'mk';
const MON = [
  ['Muharrem', 'المُحَرَّم'], ['Safer', 'صَفَر'], ['Rebiul-evel', 'رَبِيع الأَوَّل'], ['Rebiul-ahir', 'رَبِيع الآخِر'],
  ['Xhumadel-ula', 'جُمَادَى الأُولَى'], ['Xhumadel-ahire', 'جُمَادَى الآخِرَة'], ['Rexheb', 'رَجَب'], ['Shaban', 'شَعْبَان'],
  ['Ramazan', 'رَمَضَان'], ['Sheval', 'شَوَّال'], ['Dhul-ka’de', 'ذُو القَعْدَة'], ['Dhul-hixhe', 'ذُو الحِجَّة']];
if (MK) ['Мухаррем', 'Сафер', 'Ребиул-евел', 'Ребиул-ахир', 'Џумадел-ула', 'Џумадел-ахире', 'Реџеб', 'Шабан', 'Рамазан', 'Шевал', 'Зул-ка’де', 'Зул-хиџе']
  .forEach((n, i) => { MON[i] = [n, MON[i][1]]; });
// [muaji, dita (0 = gjithë muaji), teksti SQ, teksti MK, referenca SQ, referenca MK]
const NOTES = [
  [1, 0, 'Muaj i shenjtë', 'Свет месец', 'Et-Tevbe 36', 'Ет-Тевбе 36'],
  [1, 10, 'Dita e Ashures', 'Денот Ашура', '', ''],
  [7, 0, 'Muaj i shenjtë', 'Свет месец', 'Et-Tevbe 36', 'Ет-Тевбе 36'],
  [9, 1, 'Fillon agjërimi i Ramazanit', 'Почнува постот на Рамазан', 'El-Bekare 183–185', 'Ел-Бекаре 183–185'],
  [10, 1, 'Bajrami i Ramazanit', 'Рамазан Бајрам', '', ''],
  [11, 0, 'Muaj i shenjtë', 'Свет месец', 'Et-Tevbe 36', 'Ет-Тевбе 36'],
  [12, 0, 'Muaj i shenjtë', 'Свет месец', 'Et-Tevbe 36', 'Ет-Тевбе 36'],
  [12, 9, 'Dita e Arafatit', 'Денот Арефат', '', ''],
  [12, 10, 'Kurban Bajrami', 'Курбан Бајрам', '', ''],
  [12, 11, 'Ditët e teshrikut (11, 12, 13)', 'Деновите на ташрик (11, 12, 13)', '', '']].map(n => [n[0], n[1], MK ? n[3] : n[2], MK ? n[5] : n[4]]);
const DAYS = MK ? ['недела', 'понеделник', 'вторник', 'среда', 'четврток', 'петок', 'сабота'] : ['e diel', 'e hënë', 'e martë', 'e mërkurë', 'e enjte', 'e premte', 'e shtunë'];
const GM = MK ? ['јануари', 'февруари', 'март', 'април', 'мај', 'јуни', 'јули', 'август', 'септември', 'октомври', 'ноември', 'декември']
  : ['janar', 'shkurt', 'mars', 'prill', 'maj', 'qershor', 'korrik', 'gusht', 'shtator', 'tetor', 'nëntor', 'dhjetor'];
const T_ = (sq, mk) => MK ? mk : sq;
const AKS = T_('me akshamin', 'со акшамот');
const day0 = d => { const x = new Date(d); x.setHours(12, 0, 0, 0); return x; };
const P = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const dd = (a, b) => Math.round((day0(b) - day0(a)) / 864e5);
const add = (d, n) => { const x = day0(d); x.setDate(x.getDate() + n); return x; };
const gs = (d, y) => `${d.getDate()} ${GM[d.getMonth()]}${y ? ' ' + d.getFullYear() : ''}`;
// table of months (from data/hixhri.js), otherwise the phone's Umm al-Qura calendar
const T = H.m.map(([y, m, s]) => ({ y, m, d: P(s) }));
let UQF = null;
function uq(d) {
  try { UQF = UQF || new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' });
    const p = UQF.formatToParts(d), g = k => +((p.find(x => x.type === k) || {}).value || 0);
    return { y: g('year') || g('relatedYear'), m: g('month'), day: g('day') }; } catch (e) { return null; }
}
const uqC = {};
function uqStarts(y) {   // first day of every month of year y in the phone's Umm al-Qura calendar (only when our table has no date)
  if (uqC[y]) return uqC[y]; const r = {}; let d = add(new Date(), -420);
  for (let i = 0; i < 1300; i++, d = add(d, 1)) { const u = uq(d); if (u && u.y === y && u.day === 1) r[u.m] = d; if (u && u.y > y) break; }
  return (uqC[y] = r);
}
const startOf = (y, m) => { if (m > 12) { y++; m = 1; } const t = T.find(x => x.y === y && x.m === m); return t ? t.d : uqStarts(y)[m]; };
function monthsOf(y) {
  const out = [];
  for (let m = 1; m <= 12; m++) { const s = startOf(y, m), n = startOf(y, m + 1); if (!s) continue;
    out.push({ y, m, s, e: n ? add(n, -1) : add(s, 29), len: n ? dd(s, n) : 30 }); }
  return out;
}
function hOf(d) {
  d = day0(d);
  for (let i = 0; i < T.length - 1; i++) if (T[i].d <= d && d < T[i + 1].d) return { y: T[i].y, m: T[i].m, day: dd(T[i].d, d) + 1, src: 1 };
  const u = uq(d); return u ? Object.assign(u, { src: 0 }) : null;
}
window.HX.hijri = hOf;
window.HX.hijriText = d => { const h = hOf(d || new Date()); return h ? `${h.day} ${MON[h.m - 1][0]} ${h.y}` : ''; };

let built = false;
async function open() {
  const root = $('#v-kalendari .wrap'); if (!root) return;
  const now = day0(new Date()), h = hOf(now); if (!h) return;
  const ms = monthsOf(h.y), cm = ms.find(x => x.m === h.m) || ms[0];
  const ramY = h.m > 9 ? h.y + 1 : h.y;
  const ram = (ramY === h.y ? ms : monthsOf(ramY)).find(x => x.m === 9), shev = (ramY === h.y ? ms : monthsOf(ramY)).find(x => x.m === 10);
  // hero: today
  $('#klToday').innerHTML = `<span class="kl-k">${T_('Sot', 'Денес')} · ${DAYS[now.getDay()]}, ${gs(now, 1)}</span>
    <b class="kl-big">${h.day} ${esc(MON[h.m - 1][0])}</b><span class="kl-y">${h.y} ${T_('sipas hixhretit', 'по хиџрет')}</span>
    <span class="kl-ar" lang="ar">${MON[h.m - 1][1]}</span>
    <span class="kl-bar"><i style="width:${Math.round(100 * h.day / (cm ? cm.len : 30))}%"></i></span>
    <span class="kl-sm">${MK ? `Ден ${h.day} од ${cm ? cm.len : 30} во месецот` : `Dita ${h.day} nga ${cm ? cm.len : 30} e muajit`}</span>`;
  // Ramadan
  if (ram) {
    const left = dd(now, ram.s), inR = now >= ram.s && now <= ram.e, k = window.HX.prayer ? window.HX.prayer.city() : '';
    const cityN = k && window.HX.prayer ? (window.HX.prayer.cities()[k] || {}).n || '' : '';
    $('#klRamHead').innerHTML = inR ? `<span class="kl-k">${T_('Ramazani', 'Рамазан')} ${ramY}</span><b class="kl-big">${T_('Dita', 'Ден')} ${dd(ram.s, now) + 1}</b><span class="kl-sm">${esc(cityN)} · ${T_('imsaku dhe iftari për çdo ditë', 'имсак и ифтар за секој ден')}</span>`
      : `<span class="kl-k">${T_('Ramazani', 'Рамазан')} ${ramY} · ${ram.s.getFullYear()} · ${T_("In sha' Allah", 'Ин ша Аллах')}</span>
        <b class="kl-start">${T_('Fillon', 'Почнува во')} ${DAYS[ram.s.getDay()]}, ${gs(ram.s, 1)}</b>
        <div class="kl-rc" data-rc="box">${[['D', T_('ditë', 'дена')], ['H', T_('orë', 'часа')], ['M', T_('minuta', 'минути')], ['S', T_('sekonda', 'секунди')]].map(([u, l]) => `<span><b data-u="${u}">--</b><small>${l}</small></span>`).join('')}</div>
        <span class="kl-sm" id="klRamWhen">${T_('Nata e parë e Ramazanit hyn më', 'Првата ноќ на Рамазан почнува на')} ${gs(add(ram.s, -1), 1)} (${DAYS[add(ram.s, -1).getDay()]}) ${AKS} · ${T_('agjërimi i parë më', 'првиот пост на')} ${gs(ram.s, 1)} (${DAYS[ram.s.getDay()]}) · ${T_('Bajrami më', 'Бајрамот на')} ${shev ? gs(shev.s, 1) + ' (' + DAYS[shev.s.getDay()] + ')' : ''}</span>`;
    rcPaint();
    const cards = [];
    for (let i = 0; i < ram.len; i++) {
      const d = add(ram.s, i), t = window.HX.prayer && window.HX.prayer.times ? await window.HX.prayer.times(k, d) : null;
      cards.push(`<div class="kl-rd${dd(now, d) === 0 ? ' now' : ''}"><span class="kl-rn">${i + 1}</span><span class="kl-rg">${DAYS[d.getDay()]}<br>${gs(d)}</span>
        <span class="kl-rt"><small>${T_('Imsaku', 'Имсак')}</small><b>${t ? t.imsak : '--:--'}</b></span><span class="kl-rt"><small>${T_('Iftari', 'Ифтар')}</small><b>${t ? t.akshami : '--:--'}</b></span></div>`);
    }
    $('#klRam').innerHTML = cards.join('');
    const on = $('#klRam .now'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  // 12 months
  $('#klMonths').innerHTML = ms.map(x => {
    const ns = NOTES.filter(n => n[0] === x.m);
    return `<article class="kl-m${x.m === h.m ? ' now' : ''}${[1, 7, 11, 12].includes(x.m) ? ' haram' : ''}" data-m="${x.m}">
      <span class="kl-mn">${x.m}</span><span class="kl-ma" lang="ar">${MON[x.m - 1][1]}</span>
      <b class="kl-mt">${esc(MON[x.m - 1][0])}</b>
      <span class="kl-md">${gs(x.s)} – ${gs(x.e, 1)} · ${x.len} ${T_('ditë', 'дена')}</span>
      ${ns.length ? `<ul>${ns.map(n => `<li><b>${n[1] ? n[1] + ' ' + MON[x.m - 1][0] + ': ' : ''}${esc(n[2])}</b>${n[3] ? `<small>${esc(n[3])}</small>` : ''}</li>`).join('')}</ul>` : `<p class="kl-mx">${T_('Pa ditë të veçanta.', 'Без посебни денови.')}</p>`}
    </article>`;
  }).join('');
  const cur = $('#klMonths .now'); if (cur) $('#klMonths').scrollLeft = cur.offsetLeft - 16;
  // important days that still come (this year and the next)
  const ev = [];
  [h.y, h.y + 1].forEach(y => { const M = y === h.y ? ms : monthsOf(y);
    NOTES.filter(n => n[1]).forEach(n => { const mo = M.find(x => x.m === n[0]); if (!mo) return; const d = add(mo.s, n[1] - 1), l = dd(now, d);
      if (l >= 0) ev.push({ d, l, t: n[2], r: n[3], h: `${n[1]} ${MON[n[0] - 1][0]} ${y}` }); }); });
  ev.sort((a, b) => a.d - b.d);
  $('#klDays').innerHTML = ev.slice(0, 10).map(e => `<li><span class="kl-dd"><b>${e.d.getDate()}</b>${GM[e.d.getMonth()].slice(0, 3)}</span>
    <span class="kl-dt"><b>${esc(e.t)}</b><small>${esc(e.h)}${e.r ? ' · ' + esc(e.r) : ''}</small></span><span class="kl-dl">${e.l === 0 ? T_('sot', 'денес') : e.l === 1 ? T_('nesër', 'утре') : MK ? 'за ' + e.l + ' дена' : 'pas ' + e.l + ' ditësh'}</span></li>`).join('');
  $('#klSrc').textContent = H.SRC && H.SRC[0] !== '_' ? (MK ? 'Датуми: календарот на Дијанет 2026–2027 (исти со Умм ел-Кура за Рамазан и Бајрамите). ИВЗ сè уште ги нема објавено датумите за 2027.' : H.SRC) : '';
  built = true;
}
window.HX.kalendariOpen = open;
// one card on Kreu: today's hijri date + days until Ramadan
function kreuCard() {
  const el = document.getElementById('tKl'); if (!el) return;
  const now = day0(new Date()), h = hOf(now); if (!h) return;
  const ry = h.m > 9 ? h.y + 1 : h.y, rs = startOf(ry, 9), re = startOf(ry, 10), l = rs ? dd(now, rs) : null;
  const ram = rs && now >= rs && now < re ? (MK ? `Ден ${dd(rs, now) + 1} од Рамазан` : `Dita ${dd(rs, now) + 1} e Ramazanit`) : l != null ? (MK ? `Рамазан почнува во ${DAYS[rs.getDay()]}, ${gs(rs, 1)}<br>за <span data-rc="t">${l} дена</span>` : `Ramazani fillon ${DAYS[rs.getDay()]}, ${gs(rs, 1)}<br>pas <span data-rc="t">${l} ditë</span>`) : '';
  el.innerHTML = `<span class="kl-eic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M14.6 13.2a2.6 2.6 0 1 0 1.2 4.2 3 3 0 0 1-1.2-4.2z"/></svg></span>
    <span class="kl-et"><small>${T_('Kalendari islam', 'Исламски календар')}</small><b>${h.day} ${esc(MON[h.m - 1][0])} ${h.y}</b><span class="kl-er">${ram}</span></span><span class="mcta-go" aria-hidden="true">→</span>`;
}
kreuCard();
/* user 5 Dec: count down to Ramadan with days, hours, minutes and seconds. Ramadan starts (its first night)
   with the Akshami of the evening before the first fast, in the user's city (takvim). */
let rT = null;
async function rcTarget() {
  const now = day0(new Date()), h = hOf(now); if (!h) return null;
  const ry = h.m > 9 ? h.y + 1 : h.y, rs = startOf(ry, 9); if (!rs) return null;
  const eve = add(rs, -1); let hh = 17, mm = 0;
  try { const t = await window.HX.prayer.times(null, eve); if (t && t.akshami) [hh, mm] = t.akshami.split(':').map(Number); } catch (e) {}
  const at = new Date(eve); at.setHours(hh, mm, 0, 0);
  return { at: at.getTime(), time: `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}` };
}
const p2 = n => String(n).padStart(2, '0');
function rcPaint() {
  if (!rT) return;
  let s = Math.max(0, Math.floor((rT.at - Date.now()) / 1000));
  const D = Math.floor(s / 86400); s %= 86400; const v = { D, H: p2(Math.floor(s / 3600)), M: p2(Math.floor(s % 3600 / 60)), S: p2(s % 60) };
  document.querySelectorAll('[data-rc]').forEach(e => {
    if (!e.closest('.view.on')) return;                        // hidden page: nothing to do (no offsetParent: that forced a full layout every second)
    if (e.dataset.rc === 'box') e.querySelectorAll('[data-u]').forEach(b => { const x = String(v[b.dataset.u]); if (b.textContent !== x) b.textContent = x; });
    else e.textContent = `${D} ${T_('ditë', 'дена')} ${v.H}:${v.M}:${v.S}`;
  });
  const w = document.getElementById('klRamWhen'); if (w && !w.dataset.t) { w.dataset.t = 1; w.textContent = w.textContent.replace(AKS, `${AKS} (${rT.time})`); }
}
rcTarget().then(t => { rT = t; rcPaint(); });
setInterval(() => { if (!document.hidden) rcPaint(); }, 1000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') kreuCard(); });
})();
