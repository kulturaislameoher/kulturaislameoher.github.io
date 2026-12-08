/* Kulturë Islame Ohër / Исламска култура Охрид.
   Nga të dhënat e përbashkëta (videot, profilet) mbahet vetëm hoxhë Sabahudin Zeqiri, ligjëruesi kryesor. */
(() => {
  const K = 'sabahudin';
  const V = window.VID || { groups: [], videos: [], topics: [] };
  // data/videos.js holds only this centre's lectures (channel @islamska.kultura + hoxhë Sabahudin's Albanian ones): keep every group
  const cnt = {}; V.videos.forEach(v => (v.tp || []).forEach(t => cnt[t] = (cnt[t] || 0) + 1));
  V.topics = (V.topics || []).map(t => Object.assign({}, t, { c: cnt[t.k] || 0 }));
  window.VID = V;
  const P = window.PROFILES || {};
  window.PROFILES = P[K] ? { [K]: P[K] } : {};
  window.HOXIMG = [K];
  window.HOXLOOK = {};
  window.QUOTES = [];
  // user 8 Dec: in Macedonian the hoxha's profile is in Macedonian too
  var mk = false; try { mk = localStorage.getItem('hx-lang') === '"mk"'; } catch (e) {}
  if (mk && window.PROFILES && PROFILES[K]) Object.assign(PROFILES[K], {
    name: 'Сабахудин Зеќири', tag: 'Хоџа Сабахудин Зеќири', t1: 'Факултет за хадис,', t2: 'Медина.',
    sub: 'Од Охрид. Исламски студии на Исламскиот универзитет во Медина.',
    facts: [['Роден', '6 март 1994, Охрид'], ['Живее', 'Охрид'], ['Студии', 'Исламски универзитет во Медина'], ['Факултет', 'Факултет за хадис']],
    sec: [{ h: 'Живот и школување', p: ['Хоџа Сабахудин Зеќири е роден на 6 март 1994 година во Охрид, каде што и живее.',
      'Исламските студии ги завршил на Исламскиот универзитет во Медина, на Факултетот за хадис.'] }]
  });
  window.KO = { yt: 'https://www.youtube.com/@islamska.kultura', hoxha: K, name: 'Kulturë Islame Ohër', nameMk: 'Исламска култура Охрид', city: 'oher' };
})();
