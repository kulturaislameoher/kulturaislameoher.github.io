/* Kulturë Islame Ohër / Исламска култура Охрид.
   Nga të dhënat e përbashkëta (videot, profilet) mbahet vetëm hoxhë Sabahudin Zeqiri, ligjëruesi kryesor. */
(() => {
  const K = 'sabahudin';
  const V = window.VID || { groups: [], videos: [], topics: [] };
  V.groups = V.groups.filter(g => g.k === K).map(g => Object.assign({}, g, { n: 'Hoxhë Sabahudin Zeqiri' }));
  V.videos = V.videos.filter(v => v.g === K);
  const cnt = {}; V.videos.forEach(v => (v.tp || []).forEach(t => cnt[t] = (cnt[t] || 0) + 1));
  V.topics = (V.topics || []).map(t => Object.assign({}, t, { c: cnt[t.k] || 0 }));
  window.VID = V;
  const P = window.PROFILES || {};
  window.PROFILES = P[K] ? { [K]: P[K] } : {};
  window.HOXIMG = [K];
  window.HOXLOOK = {};
  window.QUOTES = [];
  window.KO = { hoxha: K, name: 'Kulturë Islame Ohër', nameMk: 'Исламска култура Охрид', city: 'oher' };
})();
