{
const $ = s => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const img = n => `assets/img/${n}.webp`;

/* ---------- content: add new work here ---------- */
const posters = [
  { title: 'Glory Night', en: 'poster-glory-en', nl: 'poster-glory-nl' },
  { title: 'The Revealing of the Sons of God', en: 'poster-sons-en', nl: 'poster-sons-nl' },
];
// Each shelf is one small section. A set with a name is shown as a group: first picture big, the rest beside it.
const shelves = [
  { id: 'slides', kind: 'slide', title: 'Preaching slides', text: 'Wide slides for the LED wall at Sunday services. Each message keeps one look, from the title to the scripture.', sets: [
    { name: 'How to Earn Favor in the Kingdom of God', items: [['slide-favor-1', 'title slide'], ['slide-favor-2', 'point slide'], ['slide-favor-3', 'scripture slide']] },
    { name: 'Husband Crown', items: [['slide-crown-1', 'title slide'], ['slide-crown-2', 'point slide'], ['slide-crown-3', 'scripture slide']] },
    { name: 'Heeding Godly Rebuke', items: [['slide-rebuke-1', 'title slide'], ['slide-rebuke-2', 'point slide'], ['slide-rebuke-3', 'scripture slide']] },
  ] },
  { id: 'jerseys', kind: 'jersey', title: 'Jerseys', text: 'Shirt and basketball sets, shown front and back.', items: [
    ['jersey-school', 'GSCNSSAT school shirt'],
    ['jersey-peaks', 'Mountain basketball set'],
    ['jersey-green', 'Green pinstripe basketball set'],
  ] },
  { id: 'social', kind: 'social', title: 'Social posts', text: 'Event posts for RiverFire Youth and a profile frame for a camp.', items: [
    ['post-riverfire-aug', 'RiverFire Youth, August'],
    ['post-riverfire-jul', 'RiverFire Youth, July'],
    ['frame-alab', 'ALAB Identity Camp 2025 frame'],
  ] },
];
const videos = [
  ['podcast-ads', 'ad-1', 'Podcast ad agency, first cut', '0:54'],
  ['podcast-ads', 'ad-3', 'Daily supplement', '0:51'],
  ['podcast-ads', 'ad-5', 'Epic Fits tees', '0:53'],
  ['podcast-ads', 'ad-4', 'Bookkeeping service', '1:42'],
  ['podcast-ads', 'ad-2', 'Podcast ad agency, second cut', '1:19'],
  ['church-videos', 'preach-1', 'Preaching clip', '2:34'],
  ['church-videos', 'reel-1', 'Youth camp budget breakdown', '1:41'],
  ['church-videos', 'preach-3', 'Preaching clip, yellow captions', '0:47'],
  ['church-videos', 'reel-2', 'Youth service invitation', '0:29'],
  ['church-videos', 'preach-2', 'Preaching clip, film look', '0:43'],
];
const shots = {
  odyssey: [
    ['odyssey-terminal', 'Byte checks each part of the line you typed'],
    ['odyssey-bridge', 'int bridgeLength = 8; has built the bridge'],
    ['odyssey-boss', 'The boss fight with Captain Clown Nose'],
    ['odyssey-tutorial', 'The tutorial room'],
    ['odyssey-team', 'The opening story'],
    ['odyssey-title', 'Title screen'],
  ],
};
const promo = ['Selling pandesal in the plaza', 'Throwing a tsinelas at a thief', 'Upgrading from a plastic bag to a sidecar', 'Customers running for hot bread', 'Baking in a brick oven'];
const promoFile = [2, 1, 3, 4, 5];

/* ---------- viewer for pictures and videos ---------- */
const box = $('#box'), view = $('#view'), cap = $('#cap');
let list = [], at = 0;
const show = i => {
  at = (i + list.length) % list.length;
  const it = list[at];
  view.textContent = '';
  let el;
  if (it.video) {
    el = Object.assign(document.createElement('video'), { src: it.video, poster: it.poster, controls: true, playsInline: true, autoplay: true });
    if (it.tall) el.className = 'tall';
    el.addEventListener('error', () => { cap.textContent = 'This video could not load. Please check your connection and try again.'; });
  } else el = Object.assign(new Image(), { src: it.src, alt: it.text });
  view.append(el);
  cap.textContent = it.text;
  const one = list.length < 2;
  $('#prev').hidden = one; $('#next').hidden = one;
  if (it.video) el.play().catch(() => {});
};
const open = (l, i) => { list = l; show(i); if (!box.open) box.showModal(); };
$('#prev').onclick = () => show(at - 1);
$('#next').onclick = () => show(at + 1);
$('#shut').onclick = () => box.close();
box.addEventListener('close', () => { view.textContent = ''; });
box.addEventListener('click', e => { if (e.target === box) box.close(); });
box.addEventListener('keydown', e => {
  if (e.target.tagName === 'VIDEO' || list.length < 2) return;
  if (e.key === 'ArrowRight') show(at + 1);
  if (e.key === 'ArrowLeft') show(at - 1);
});

/* ---------- posters with a language switch ---------- */
$('#posters').innerHTML = posters.map((p, i) => `<article class="poster" data-i="${i}">
  <button aria-label="Open ${p.title} poster full size"><img src="${img(p.en)}" alt="${p.title} event poster in English" loading="lazy" width="1000" height="1500"></button>
  <footer><h3>${p.title}</h3><div class="lang" role="group" aria-label="Poster language"><button aria-pressed="true" data-l="en">English</button><button aria-pressed="false" data-l="nl">Nederlands</button></div></footer></article>`).join('');
document.querySelectorAll('.poster').forEach(a => {
  const p = posters[a.dataset.i], pic = a.querySelector('img');
  let l = 'en';
  a.querySelectorAll('.lang button').forEach(b => b.onclick = () => {
    l = b.dataset.l; pic.src = img(p[l]);
    pic.alt = `${p.title} event poster in ${l === 'en' ? 'English' : 'Dutch'}`;
    a.querySelectorAll('.lang button').forEach(x => x.setAttribute('aria-pressed', x === b));
  });
  a.querySelector('button').onclick = () => open([
    { src: img(p.en), text: p.title + ', English' }, { src: img(p.nl), text: p.title + ', Dutch' }], l === 'en' ? 0 : 1);
});

/* ---------- slides, jerseys and social posts, one shelf each ---------- */
$('#shelves').innerHTML = shelves.map(s => {
  let n = 0;
  const pic = (f, t) => `<button class="${s.kind}" data-i="${n++}" aria-label="Open ${t}"><img src="${img(f)}" alt="${t}" loading="lazy"></button>`;
  const body = s.sets
    ? s.sets.map(g => `<figure class="set">${g.items.map(x => pic(x[0], `${g.name}, ${x[1]}`)).join('')}<figcaption>${g.name}</figcaption></figure>`).join('')
    : `<div class="trio">${s.items.map(x => `<figure>${pic(x[0], x[1])}<figcaption>${x[1]}</figcaption></figure>`).join('')}</div>`;
  return `<div class="shelf" id="${s.id}"><div class="head"><h3>${s.title}</h3><p>${s.text}</p></div><div>${body}</div></div>`;
}).join('');
shelves.forEach(s => {
  const l = s.sets ? s.sets.flatMap(g => g.items.map(x => ({ src: img(x[0]), text: `${g.name}, ${x[1]}` }))) : s.items.map(x => ({ src: img(x[0]), text: x[1] }));
  $('#' + s.id).onclick = e => { const b = e.target.closest('button'); if (b) open(l, +b.dataset.i); };
});

/* ---------- video rows: hover previews, click plays with sound ---------- */
const slideBy = (el, d, w) => el.scrollBy({ left: d * w, behavior: still ? 'auto' : 'smooth' });
const keys = (el, w) => el.addEventListener('keydown', e => {
  const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (d) { e.preventDefault(); slideBy(el, d, w()); }
});
document.querySelectorAll('.clips').forEach(clips => {
  const l = videos.filter(v => v[0] === clips.dataset.row);
  clips.innerHTML = l.map((v, i) => `<button data-i="${i}" aria-label="Play ${v[2]}, ${v[3]}"><div class="v"><img src="assets/poster/${v[1]}.webp" alt="" loading="lazy"><time>${v[3]}</time></div><b>${v[2]}</b></button>`).join('');
  clips.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    clips.querySelectorAll('video').forEach(x => x.remove());
    open(l.map(v => ({ video: `assets/video/${v[1]}.mp4`, poster: `assets/poster/${v[1]}.webp`, tall: true, text: v[2] })), +b.dataset.i);
  };
  if (matchMedia('(hover:hover)').matches && !still) clips.querySelectorAll('button').forEach(b => {
    let t;
    b.onmouseenter = () => { t = setTimeout(() => {
      const v = Object.assign(document.createElement('video'), { src: `assets/video/${l[b.dataset.i][1]}.mp4`, muted: true, loop: true, playsInline: true });
      v.onplaying = () => v.classList.add('on');
      b.querySelector('img').after(v); v.play().catch(() => v.remove());
    }, 250); };
    b.onmouseleave = () => { clearTimeout(t); b.querySelector('video')?.remove(); };
  });
  // Back and Next only show when the row is wider than the screen.
  const bar = clips.nextElementSibling, w = () => clips.firstElementChild.offsetWidth * 2 + 32;
  bar.onclick = e => { const b = e.target.closest('button'); if (b) slideBy(clips, +b.dataset.d, w()); };
  new ResizeObserver(() => { bar.hidden = clips.scrollWidth <= clips.clientWidth + 2; }).observe(clips);
  keys(clips, w);
});
$('[data-vlog]').onclick = () => open([{ video: 'assets/video/vlog.mp4', poster: 'assets/poster/vlog.webp', text: 'School vlog, 2024' }], 0);
$('[data-parity]').onclick = () => open([{ video: 'assets/video/parity.mp4', poster: 'assets/poster/parity.webp', tall: true, text: 'VRC and parity bits, made with Claude' }], 0);
document.querySelectorAll('[data-gamead]').forEach(b => { b.onclick = () => open([{ video: 'assets/video/pandesal-ad.mp4', poster: 'assets/poster/pandesal-ad.webp', tall: true, text: 'Malunggay Pandesal ad, made with Claude' }], 0); });
$('[data-shots]').onclick = () => open(shots.odyssey.map(s => ({ src: img(s[0]), text: s[1] })), 0);

/* ---------- Malunggay Pandesal pictures ---------- */
const pan = $('#pandesal');
pan.innerHTML = promo.map((t, i) => `<button data-i="${i}" aria-label="Open picture: ${t}"><img src="${img('pandesal-' + promoFile[i])}" alt="${t}" ${i ? 'loading="lazy"' : ''} width="768" height="432"></button>`).join('');
pan.onclick = e => { const b = e.target.closest('button'); if (b) open(promo.map((t, i) => ({ src: img('pandesal-' + promoFile[i]), text: t })), +b.dataset.i); };
pan.addEventListener('scroll', () => { $('#panCount').textContent = `Promo art ${Math.round(pan.scrollLeft / pan.offsetWidth) + 1} of ${promo.length}`; }, { passive: true });
$('#panPrev').onclick = () => slideBy(pan, -1, pan.offsetWidth);
$('#panNext').onclick = () => pan.scrollLeft + pan.offsetWidth * 1.5 > pan.scrollWidth ? pan.scrollTo({ left: 0, behavior: 'smooth' }) : slideBy(pan, 1, pan.offsetWidth);
keys(pan, () => pan.offsetWidth);

/* ---------- Code Odyssey, playable in the page ---------- */
const stage = $('#stage'), cover = stage.innerHTML, note = $('#barText'), first = note.textContent;
// The game draws at 1280x720; the frame is shrunk to the stage so pixels stay sharp with no black bars.
const fit = () => {
  const f = stage.querySelector('iframe'); if (!f) return;
  const k = stage.clientWidth / 1280;
  f.style.cssText = document.fullscreenElement ? '' : `width:1280px;height:720px;transform:scale(${k});transform-origin:0 0`;
};
new ResizeObserver(fit).observe(stage);
document.addEventListener('fullscreenchange', fit);
const start = () => {
  stage.innerHTML = '<iframe src="game/code-odyssey/index.html" title="Code Odyssey game" allow="autoplay; fullscreen; gamepad"></iframe>';
  const f = stage.firstChild; f.onload = () => f.focus();
  fit();
  note.textContent = 'Click the game first. Move with A and D, jump with Space, press E to type code and F to open chests.';
  $('#full').hidden = $('#stop').hidden = false;
};
const stop = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  stage.innerHTML = cover; $('#play').onclick = start;
  note.textContent = first; $('#full').hidden = $('#stop').hidden = true; $('#play').focus();
};
$('#play').onclick = start;
$('#stop').onclick = stop;
$('#full').onclick = () => stage.requestFullscreen?.().then(() => stage.firstChild.focus()).catch(() => { note.textContent = 'Full screen is not available here. The game still works in this window.'; });

/* ---------- small things ---------- */
const menu = $('#menu'), nav = $('#nav');
const toggle = on => { nav.classList.toggle('on', on); menu.setAttribute('aria-expanded', on); menu.textContent = on ? 'Close' : 'Menu'; };
menu.onclick = () => toggle(!nav.classList.contains('on'));
nav.onclick = e => { if (e.target.closest('a')) toggle(false); };
$('#copy').onclick = async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('peealms@gmail.com'); b.textContent = 'Copied'; } catch { b.textContent = 'Select the address to copy it'; }
  setTimeout(() => { b.textContent = 'Copy email'; }, 2200);
};
const torch = $('.torch');
if (!still) torch.addEventListener('pointermove', e => {
  const r = torch.getBoundingClientRect();
  torch.style.setProperty('--x', e.clientX - r.left + 'px'); torch.style.setProperty('--y', e.clientY - r.top + 'px');
}, { passive: true });
}
