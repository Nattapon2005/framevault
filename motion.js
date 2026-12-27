const hero = document.querySelector('.hero');
const motionButton = document.querySelector('#motion');
const canvas = hero.querySelector('canvas');
const ctx = canvas.getContext('2d');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const touch = matchMedia('(hover: none)');
let paused = reduced.matches;
let visible = true;
let frame;
let elapsed = 0;
let previous = 0;
const sparks = Array.from({length: 75}, () => ({
  x: Math.random(), y: Math.random(), speed: 0.2 + Math.random(), size: 0.45 + Math.random()
}));

function paint(time) {
  if (time - previous >= 32) {
    elapsed += Math.min(50, time - previous) / 1000;
    previous = time;
    const {width, height} = canvas;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#ffce88';
    for (const dot of sparks) {
      const x = (dot.x * width + elapsed * dot.speed * 6) % width;
      const y = height - (dot.y * height + elapsed * dot.speed * 14) % height;
      ctx.globalAlpha = 0.34 + Math.sin(dot.x * 30 + elapsed * dot.speed * 2) * 0.29;
      ctx.beginPath();
      ctx.arc(x, y, dot.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  frame = requestAnimationFrame(paint);
}

function animateSky() {
  cancelAnimationFrame(frame);
  if (visible && !paused && !document.hidden && !document.querySelector('dialog').open) {
    frame = requestAnimationFrame(paint);
  }
}
new ResizeObserver(() => {
  canvas.width = hero.clientWidth;
  canvas.height = hero.clientHeight;
}).observe(hero);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  animateSky();
}).observe(hero);
new MutationObserver(() => {
  animateSky();
  for (const cover of document.querySelectorAll('.cover')) {
    if (document.querySelector('dialog').open) cover.stopPreview();
    else {
      previews.unobserve(cover);
      previews.observe(cover);
    }
  }
}).observe(document.querySelector('dialog'), {attributes:true, attributeFilter:['open']});
document.addEventListener('visibilitychange', animateSky);
hero.addEventListener('pointermove', event => {
  if (paused || event.pointerType !== 'mouse') return;
  hero.style.setProperty('--x', (0.5 - event.clientX / hero.clientWidth) * 18 + 'px');
  hero.style.setProperty('--y', (0.5 - event.clientY / hero.clientHeight) * 12 + 'px');
});
hero.addEventListener('pointerleave', () => {
  hero.style.removeProperty('--x');
  hero.style.removeProperty('--y');
});

function updateMotionLabel() {
  const label = paused ? t('เปิดภาพเคลื่อนไหว','Play motion') : t('พักภาพเคลื่อนไหว','Pause motion');
  motionButton.title = label;
  motionButton.setAttribute('aria-label', label);
  motionButton.setAttribute('aria-pressed', String(paused));
  document.body.classList.toggle('paused', paused);
}
function setPaused(value) {
  paused = value;
  updateMotionLabel();
  animateSky();
  if (paused) document.querySelectorAll('.cover video').forEach(video => video.pause());
  else document.querySelectorAll('.cover').forEach(cover => {
    previews.unobserve(cover);
    previews.observe(cover);
  });
}
motionButton.onclick = () => setPaused(!paused);
reduced.onchange = event => setPaused(event.matches);

const previews = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    if (!isIntersecting) target.stopPreview();
    else if (!target.classList.contains('seen')) {
      target.classList.add('seen');
      if (!paused) target.animate([{opacity:0.4, transform:'translateY(14px)'}, {opacity:1, transform:'none'}],
        {duration:470,easing:'cubic-bezier(.21,.75,.23,1)'});
    }
    if (isIntersecting && touch.matches && !navigator.connection?.saveData) target.startPreview();
  }
}, {threshold:0.55});

function attachPreview(card, id) {
  const cover = card.querySelector('.cover');
  let video;
  cover.startPreview = () => {
    if (paused || !cover.isConnected || document.querySelector('dialog').open) return;
    if (!video) {
      video = document.createElement('video');
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute('aria-hidden','true');
      video.src = 'previews/' + id + '.mp4';
      video.onplaying = () => video.classList.add('playing');
      video.onpause = () => video.classList.remove('playing');
      cover.append(video);
    }
    video.play().catch(() => video.classList.remove('playing'));
  };
  cover.stopPreview = () => video?.pause();
  card.onmouseenter = cover.onfocus = cover.startPreview;
  card.onmouseleave = cover.onblur = cover.stopPreview;
  previews.observe(cover);
}
