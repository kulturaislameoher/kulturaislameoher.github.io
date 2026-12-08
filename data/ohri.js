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
  // user 8 Dec: the guests who visited the centre, with their lectures on OUR channel; photos from those lectures (tools/guests)
  const GU = {
    banushev: ['Ramadan Banushi', 'Рамадан Банушев', ['#8a3324', '#2e5c8a', '#c9a227']],
    alija: ['Emin Alija', 'Емин Алија', ['#5b3c88', '#167a7a', '#d9653b'], 1],
    anis: ['Anis Ramadanovski', 'Анис Рамадановски', ['#2e5c8a', '#167a7a', '#c9a227']],
    talha: ['Talha Kurtishi', 'Талха Куртиши', ['#1d7f6a', '#5b3c88', '#d98c3a']],
    mirtoski: ['Medin Mirtoski', 'Медин Миртоски', ['#3b4f8a', '#8a5a24', '#167a7a'], 1]
  };
  Object.keys(GU).forEach(k => {
    const [sq, m, col, trib] = GU[k];
    window.PROFILES[k] = mk ? {
      name: m, tag: 'Шејх ' + m, t1: 'Гостин во', t2: 'нашиот центар.', img: 'img/profil/' + k + '.webp?v=1', col, guest: 1,
      sub: trib ? 'Учествуваше на трибината во Охрид, 11.10.2026.' : 'Гостин на Исламска култура Охрид.',
      facts: trib ? [['Трибина', 'Охрид, 11.10.2026']] : [], sec: []
    } : {
      name: sq, tag: 'Shejh ' + sq, t1: 'Mysafir i', t2: 'qendrës sonë.', img: 'img/profil/' + k + '.webp?v=1', col, guest: 1,
      sub: trib ? 'Mori pjesë në tribunën në Ohër, 11.10.2026.' : 'Mysafir i Kulturës Islame Ohër.',
      facts: trib ? [['Tribuna', 'Ohër, 11.10.2026']] : [], sec: []
    };
  });
  window.KO = { yt: 'https://www.youtube.com/@islamska.kultura', hoxha: K, guests: Object.keys(GU), name: 'Kulturë Islame Ohër', nameMk: 'Исламска култура Охрид', city: 'oher' };
})();
