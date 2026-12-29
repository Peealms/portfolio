{
const $ = s => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const img = n => `assets/img/${n}.webp`;

/* ---------- content: add new work here ---------- */
const posters = [
  { title: 'Glory Night', en: 'poster-glory-en', nl: 'poster-glory-nl' },
  { title: 'The Revealing of the Sons of God', en: 'poster-sons-en', nl: 'poster-sons-nl' },
];
const designs = [
  ['slide', 'slide-favor-1', 'How to Earn Favor in the Kingdom of God, title slide'],
  ['slide', 'slide-crown-1', 'Husband Crown, title slide'],
  ['slide', 'slide-rebuke-1', 'Heeding Godly Rebuke, title slide'],
  ['slide', 'slide-favor-2', 'Learn How to Commune, point slide'],
  ['slide', 'slide-crown-2', 'Study of 1 Samuel 25, point slide'],
  ['slide', 'slide-rebuke-2', 'Revenge Will Always Cling to You, point slide'],
  ['slide', 'slide-favor-3', 'Mark 10, scripture slide'],
  ['slide', 'slide-crown-3', 'Proverbs 12:4, scripture slide'],
  ['slide', 'slide-rebuke-3', 'Proverbs 27:5-6, scripture slide'],
  ['jersey', 'jersey-school', 'GSCNSSAT school shirt design'],
  ['jersey', 'jersey-peaks', 'Mountain basketball jersey set'],
  ['jersey', 'jersey-green', 'Green pinstripe basketball jersey set'],
  ['social', 'post-riverfire-aug', 'RiverFire Youth service post, August'],
  ['social', 'post-riverfire-jul', 'RiverFire Youth service post, July'],
  ['social', 'frame-alab', 'ALAB Identity Camp 2025 profile frame'],
];
const videos = [
  ['ad', 'ad-1', 'Podcast ad agency, first cut', 'Podcast ad', '0:54'],
  ['ad', 'ad-3', 'Daily supplement', 'Podcast ad', '0:51'],
  ['ad', 'ad-5', 'Epic Fits tees', 'Podcast ad', '0:53'],
  ['ad', 'ad-4', 'Bookkeeping service', 'Podcast ad', '1:42'],
  ['ad', 'ad-2', 'Podcast ad agency, second cut', 'Podcast ad', '1:19'],
  ['church', 'preach-1', 'Preaching clip', 'Church', '2:34'],
  ['church', 'reel-1', 'Youth camp budget breakdown', 'Church reel', '1:41'],
  ['church', 'preach-3', 'Preaching clip, yellow captions', 'Church', '0:47'],
  ['church', 'reel-2', 'Youth service invitation', 'Church reel', '0:29'],
  ['church', 'preach-2', 'Preaching clip, film look', 'Church', '0:43'],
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

/* ---------- filter chips ---------- */
const chips = (el, opts, draw) => {
  el.innerHTML = opts.map(([k, t], i) => `<button data-k="${k}" aria-pressed="${!i}">${t}</button>`).join('');
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    el.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    draw(b.dataset.k);
  };
  draw(opts[0][0]);
};
chips($('#designChips'), [['all', 'All'], ['slide', 'Preaching slides'], ['jersey', 'Jerseys'], ['social', 'Social posts']], k => {
  const l = designs.filter(d => k === 'all' || d[0] === k);
  $('#wall').innerHTML = l.map((d, i) => `<button class="${d[0]}" data-i="${i}" aria-label="Open ${d[2]}"><img src="${img(d[1])}" alt="${d[2]}" loading="lazy"></button>`).join('');
  $('#wall').onclick = e => { const b = e.target.closest('button'); if (b) open(l.map(d => ({ src: img(d[1]), text: d[2] })), +b.dataset.i); };
});

/* ---------- video row: hover previews, click plays with sound ---------- */
const clips = $('#clips');
chips($('#videoChips'), [['all', 'All'], ['ad', 'Podcast ads'], ['church', 'Church']], k => {
  const l = videos.filter(v => k === 'all' || v[0] === k);
  clips.innerHTML = l.map((v, i) => `<button data-i="${i}" aria-label="Play ${v[2]}, ${v[4]}"><div class="v"><img src="assets/poster/${v[1]}.webp" alt="" loading="lazy"><time>${v[4]}</time></div><b>${v[2]}</b><small>${v[3]}</small></button>`).join('');
  clips.scrollLeft = 0;
  clips.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    clips.querySelectorAll('video').forEach(x => x.remove());
    open(l.map(v => ({ video: `assets/video/${v[1]}.mp4`, poster: `assets/poster/${v[1]}.webp`, tall: true, text: `${v[2]}. ${v[3]}` })), +b.dataset.i);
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
});
const slideBy = (el, d, w) => el.scrollBy({ left: d * w, behavior: still ? 'auto' : 'smooth' });
const keys = (el, w) => el.addEventListener('keydown', e => {
  const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (d) { e.preventDefault(); slideBy(el, d, w()); }
});
const clipW = () => clips.firstElementChild.offsetWidth * 2 + 32;
$('#clipPrev').onclick = () => slideBy(clips, -1, clipW());
$('#clipNext').onclick = () => slideBy(clips, 1, clipW());
keys(clips, clipW);
$('[data-vlog]').onclick = () => open([{ video: 'assets/video/vlog.mp4', poster: 'assets/poster/vlog.webp', text: 'School vlog, 2024' }], 0);
$('[data-parity]').onclick = () => open([{ video: 'assets/video/parity.mp4', poster: 'assets/poster/parity.webp', tall: true, text: 'VRC and parity bits, made with Claude' }], 0);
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
