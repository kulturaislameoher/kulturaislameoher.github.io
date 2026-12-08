/* Dersët javore · Неделни предавања (Kultura Islame Ohër). Të dhënat: data/derset.js (window.DERSET). */
(() => {
const { $, esc } = window.HX;
const MK = (window.HX.lang || 'sq') === 'mk';
const L = MK ? {
  days: ['', 'Понеделник', 'Вторник', 'Среда', 'Четврток', 'Петок', 'Сабота', 'Недела'],
  soon: 'Распоредот на предавањата наскоро ќе биде објавен.', next: 'Следно предавање', today: 'Денес', tomorrow: 'Утре',
  where: 'Исламска култура Охрид', all: 'Сите предавања →', hox: 'Хоџа Сабахудин Зеќири', lect: 'Предавања на YouTube'
} : {
  days: ['', 'E hënë', 'E martë', 'E mërkurë', 'E enjte', 'E premte', 'E shtunë', 'E diel'],
  soon: 'Oraret e derseve do të vendosen së shpejti.', next: 'Dersi i radhës', today: 'Sot', tomorrow: 'Nesër',
  where: 'Kultura Islame Ohër', all: 'Të gjitha dersët →', hox: 'Hoxhë Sabahudin Zeqiri', lect: 'Ligjëratat në YouTube'
};
const list = () => (window.DERSET || []).slice().sort((a, b) => a.d - b.d || String(a.ora).localeCompare(String(b.ora)));
const wd = () => { const d = new Date().getDay(); return d === 0 ? 7 : d; };   // 1 = e hënë … 7 = e diel
const mins = t => { const [h, m] = String(t).split(':').map(Number); return h * 60 + (m || 0); };
function next() {
  const L0 = list(); if (!L0.length) return null;
  const n = new Date(), cur = n.getHours() * 60 + n.getMinutes(), w = wd();
  let best = null, bd = 1e9;
  L0.forEach(x => { let dd = (x.d - w + 7) % 7; if (dd === 0 && mins(x.ora) <= cur) dd = 7; const v = dd * 1440 + mins(x.ora) - cur; if (v < bd) { bd = v; best = Object.assign({ dd }, x); } });
  return best;
}
const topic = x => esc(MK ? (x.temaMk || x.tema || '') : (x.tema || x.temaMk || ''));
const when = x => x.dd === 0 ? L.today : x.dd === 1 ? L.tomorrow : L.days[x.d];
const card = x => `<div class="ds-card${x.d === wd() ? ' on' : ''}"><div class="ds-day"><b>${esc(L.days[x.d])}</b><span>${esc(x.ora)}</span></div>
  <div class="ds-txt"><b>${topic(x) || esc(L.hox)}</b><small>${esc(x.hoxha || L.hox)} · ${esc(x.vendi || L.where)}</small>${x.shenim ? `<i>${esc(x.shenim)}</i>` : ''}</div></div>`;

window.HX.dersetOpen = () => {
  const el = $('#dsList'); if (!el) return;
  const L0 = list();
  el.innerHTML = L0.length ? L0.map(card).join('') : `<div class="ds-empty">${esc(L.soon)}</div>`;
  const nx = next(), nb = $('#dsNext');
  if (nb) { nb.hidden = !nx; if (nx) nb.innerHTML = `<small>${esc(L.next)}</small><b>${esc(when(nx))} · ${esc(nx.ora)}</b><span>${topic(nx) || esc(L.hox)}</span>`; }
};
window.HX.dersetHome = () => {
  const el = $('#homeDerset'); if (!el) return;
  const nx = next();
  el.innerHTML = nx ? `<a class="ds-home" href="#derset"><small>${esc(L.next)}</small><b>${esc(when(nx))} · ${esc(nx.ora)}</b><span>${topic(nx) || esc(L.hox)}</span><em>${esc(L.all)}</em></a>`
    : `<a class="ds-home" href="#derset"><small>${esc(L.hox)}</small><b>${esc(L.soon)}</b><em>${esc(L.all)}</em></a>`;
};
window.HX.dersetHome();   // Kreu was drawn before this file loaded
if (location.hash === '#derset') window.HX.dersetOpen();
})();
