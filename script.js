// ---------- PHOTOS ----------
// Har photo ka online link yahan hai. Badalna ho to sirf link replace karein.
// Link na chale to pehle images/ folder wali file try hoti hai, phir SVG burger dikhta hai.
const IMAGES = {
  'hero-burger': 'https://images.unsplash.com/photo-1549611016-3a70d82b5040?auto=format&fit=crop&q=80&w=1200',
  'card-1':      'https://images.unsplash.com/photo-1626111740066-e595bce778f0?auto=format&fit=crop&q=80&w=1200',
  'card-2':      'https://images.unsplash.com/photo-1688246780164-00c01647e78c?auto=format&fit=crop&q=80&w=1200',
  'card-3':      'https://images.unsplash.com/photo-1549611016-3a70d82b5040?auto=format&fit=crop&q=80&w=1200&crop=entropy',
  'combo':       'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=1200',
  'fries':       'https://images.unsplash.com/photo-1615485290836-4ebcebf44aaf?auto=format&fit=crop&q=80&w=1200',
  'shake':       'https://images.unsplash.com/photo-1522065235999-38c8248e5898?auto=format&fit=crop&q=80&w=1200'
};

document.querySelectorAll('img[data-img]').forEach(img => {
  const key = img.dataset.img, slot = img.parentElement;
  const local = `images/${key}.png`;
  const online = IMAGES[key];
  let triedLocal = !online;
  img.addEventListener('load', () => {
    slot.querySelector('.ph').style.display = 'none';
    if (img.src.includes('unsplash.com')) slot.classList.add('photo-frame');
  });
  img.addEventListener('error', () => {
    if (!triedLocal) { triedLocal = true; img.src = local; } else img.remove();
  });
  img.src = online || local;
});

gsap.registerPlugin(ScrollTrigger);
// Phone ke address bar hide/show par animation na jhatke
ScrollTrigger.config({ ignoreMobileResize: true });

// Smooth scrolling
const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
document.querySelectorAll('a[href^="#"]').forEach(a =>
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length > 1) { e.preventDefault(); lenis.scrollTo(id, { offset: 0 }); }
  })
);

// Nav turns solid after hero
ScrollTrigger.create({
  start: 80,
  onUpdate: s => document.getElementById('nav').classList.toggle('solid', s.scroll() > 80)
});

// Hero: page-load entrance, then burger floats up and rotates on scroll
gsap.from('.hero h1, .hero p, .hero .btn', { y: 60, opacity: 0, duration: 1, stagger: .15, ease: 'power3.out' });
gsap.from('.hero-burger', { scale: .6, rotate: -12, opacity: 0, duration: 1.3, ease: 'back.out(1.4)' });
gsap.to('.hero-burger', {
  yPercent: -25, rotate: 8, scale: 1.12, ease: 'none',
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
});

// The Stack: layers separate while the section is pinned
const layers = gsap.utils.toArray('.layer');
const h = () => layers[0].offsetHeight;
const mid = (layers.length - 1) / 2;
const setLayers = () => gsap.set(layers, { y: i => (i - mid) * h() * .55, yPercent: -50 });
setLayers();
// Screen resize / rotate par layers dobara set hon
ScrollTrigger.addEventListener('refreshInit', setLayers);
const tl = gsap.timeline({
  scrollTrigger: { trigger: '.stack', start: 'top top', end: '+=1600', pin: true, scrub: 1, invalidateOnRefresh: true }
});
tl.from('.stack-title', { yPercent: 40, opacity: 0, duration: .6 }, 0)
  .from(layers, { yPercent: -250, opacity: 0, stagger: .12, duration: .8, ease: 'power2.out' }, 0)
  .to(layers, { y: i => (i - mid) * h() * 1.35, ease: 'power2.inOut', duration: 1.4 }, '+=.2')
  .to(layers.map(l => l.querySelector('span')), { opacity: 1, stagger: .1, duration: .4 }, '-=.6')
  .to({}, { duration: .6 });

// Lineup cards rise in one after another
gsap.from('.lineup h2', { y: 80, opacity: 0, scrollTrigger: { trigger: '.lineup', start: 'top 75%' }, duration: 1 });
gsap.from('.card', {
  y: 120, opacity: 0, rotate: i => (i - 1) * 4, stagger: .18, duration: 1, ease: 'power3.out',
  scrollTrigger: { trigger: '.cards', start: 'top 80%' }
});

// Combo: box zooms in as it enters
gsap.from('.combo-box', {
  scale: .5, rotate: 8, opacity: .2, ease: 'none',
  scrollTrigger: { trigger: '.combo', start: 'top 85%', end: 'center center', scrub: true }
});
gsap.from('.combo-inner > *', { x: -60, opacity: 0, stagger: .15, scrollTrigger: { trigger: '.combo', start: 'top 60%' } });

// Menu columns
gsap.from('.menu h2', { y: 60, opacity: 0, scrollTrigger: { trigger: '.menu', start: 'top 75%' } });
gsap.from('.menu-col', { y: 70, opacity: 0, stagger: .15, scrollTrigger: { trigger: '.menu-grid', start: 'top 80%' } });