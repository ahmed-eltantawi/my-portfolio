document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // ── HEADER ──
  window.addEventListener('scroll', () => {
    document.getElementById('header').classList.toggle('scrolled', window.scrollY > 50);
  });

  // ── HAMBURGER ──
  const hamburger = document.getElementById('hamburger');
  const overlay   = document.getElementById('menuOverlay');
  const links     = document.querySelectorAll('.menu-link');
  let open = false;
  function toggleMenu() {
    open = !open;
    hamburger.classList.toggle('active', open);
    overlay.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) gsap.fromTo(links, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .1, ease: 'power3.out', delay: .15 });
  }
  hamburger.addEventListener('click', toggleMenu);
  links.forEach(l => l.addEventListener('click', () => { if (open) toggleMenu(); }));

  // ═══════════════════════════════════════
  //  HERO ANIMATION
  // ═══════════════════════════════════════
  // Set initial states explicitly
  gsap.set(['#heroLabel','#heroHeading','#heroBadges','.hero__badge','#scrollHint'], { opacity:0 });
  gsap.set(['.btn-download','.btn-outline'], { opacity:0, y:30 });
  gsap.set('#heroPhone', { opacity:0, y:60, scale:.85 });
  gsap.set(['.hero-notif','.hero-typing'], { opacity:0, x:30 });
  gsap.set('.hp-msg', { opacity:0, y:12 });

  const tl = gsap.timeline({ defaults:{ ease:'power4.out' } });

  tl
    // 1. Purple panel
    .to('#heroBg', { x:'0%', duration:1.1, ease:'power3.inOut' })
    // 2. Label
    .to('#heroLabel', { opacity:1, x:0, duration:.6 }, '-=0.35')
    // 3. Heading
    .to('#heroHeading', { opacity:1, duration:.01 }, '-=0.2')
    .from('.hero__heading-intro', { y:20, opacity:0, duration:.5 }, '<')
    .from('.hero__heading-name',  { y:55, opacity:0, scale:.9, duration:.85, ease:'back.out(1.5)' }, '-=0.2')
    .from('.hero__heading-tagline', { y:30, opacity:0, duration:.65 }, '-=0.35')
    // 4. Badges
    .to('#heroBadges', { opacity:1, duration:.01 }, '-=0.2')
    .from('.hero__badge', { y:18, opacity:0, scale:.8, duration:.5, stagger:.08, ease:'back.out(1.7)' }, '-=0.1')
    // 5. Buttons — simple, no transform conflict
    .to(['.btn-download','.btn-outline'], { opacity:1, y:0, duration:.7, stagger:.12, ease:'back.out(1.4)' }, '-=0.25')
    // 6. Scroll hint
    .to('#scrollHint', { opacity:1, y:0, duration:.5 }, '-=0.2')
    // 7. Phone entrance
    .to('#heroPhone', { opacity:1, y:0, scale:1, duration:1.3, ease:'back.out(1.1)' }, '-=0.5')
    // 8. Floating badges
    .to('.hero-notif', { opacity:1, x:0, duration:.7, ease:'back.out(1.4)' }, '-=0.7')
    .to('.hero-typing', { opacity:1, x:0, duration:.6, ease:'back.out(1.4)' }, '-=0.4')
    // 9. Messages cascade
    .to('#hm1', { opacity:1, y:0, duration:.5, ease:'power3.out' }, '-=0.2')
    .to('#hm2', { opacity:1, y:0, duration:.5, ease:'power3.out' }, '+=0.25')
    .to('#hm3', { opacity:1, y:0, duration:.5, ease:'power3.out' }, '+=0.3')
    .to('#hm4', { opacity:1, y:0, duration:.5, ease:'power3.out' }, '+=0.28')
    .to('#hm5', { opacity:1, y:0, duration:.5, ease:'power3.out' }, '+=0.3')
    // 10. Add float animation to button after entrance
    .call(() => {
      document.querySelector('.btn-download').classList.add('floaty');
    }, null, '-=0.5');

  // ── HERO PARALLAX ──
  gsap.to('#heroPhone',  { scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub:1.2 }, y:80 });
  gsap.to('#heroBg',     { scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub:1 }, y:80 });
  gsap.to('.hero__content', { scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub:1 }, y:-60, opacity:.2 });

  // ── PHONE MOUSE TILT ──
  const heroEl = document.querySelector('.hero');
  const phoneWrap = document.getElementById('heroPhoneWrap');
  if (phoneWrap) {
    heroEl.addEventListener('mousemove', e => {
      const x = (e.clientX / window.innerWidth)  * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      gsap.to(phoneWrap, { duration:1.2, rotationY: x*12, rotationX: -y*8, transformPerspective:900, ease:'power2.out' });
    });
    heroEl.addEventListener('mouseleave', () => {
      gsap.to(phoneWrap, { duration:1.8, rotationY:0, rotationX:0, ease:'elastic.out(1,.7)' });
    });
  }

  // ── OVERVIEW ──
  gsap.from('.phone-shell', {
    scrollTrigger: { trigger: '.overview', start: 'top 80%' },
    y: 80, opacity: 0, scale: .88, duration: 1.3, ease: 'back.out(1.2)'
  });
  gsap.from('.overview__text > *', {
    scrollTrigger: { trigger: '.overview__text', start: 'top 82%' },
    y: 50, opacity: 0, duration: .8, stagger: .14, ease: 'power3.out'
  });
  gsap.from('.stat-item', {
    scrollTrigger: { trigger: '.overview__stats', start: 'top 90%' },
    y: 30, opacity: 0, duration: .6, stagger: .1, ease: 'back.out(1.5)'
  });

  // ── FEATURES ──
  gsap.from('.features__tagline,.features__desc', {
    scrollTrigger: { trigger: '.features', start: 'top 78%' },
    y: 60, opacity: 0, duration: .8, stagger: .15, ease: 'power4.out'
  });
  const fCards = gsap.utils.toArray('.feature-card');
  const dirs = [
    {x:-60,rY:-12,rZ:3},{x:0,rY:0,rZ:0},{x:60,rY:12,rZ:-3},
    {x:-50,rY:-8,rZ:2},{x:0,rY:0,rZ:0},{x:50,rY:8,rZ:-2},
    {x:-40,rY:-6,rZ:2},{x:0,rY:0,rZ:0},{x:40,rY:6,rZ:-2}
  ];
  fCards.forEach((card, i) => {
    const d = dirs[i] || dirs[1];
    gsap.from(card, {
      scrollTrigger: { trigger: '.features__grid', start: 'top 86%' },
      y: 140, x: d.x, rotationX: 18, rotationY: d.rY, rotationZ: d.rZ,
      scale: .82, opacity: 0, duration: 1.1, delay: i * .1,
      ease: 'power4.out', clearProps: 'transform'
    });
  });
  gsap.from('.feature-icon', {
    scrollTrigger: { trigger: '.features__grid', start: 'top 82%' },
    scale: 0, rotation: -45, opacity: 0, duration: .7, stagger: .07, delay: .3, ease: 'elastic.out(1.2,.6)'
  });

  // ── AUTH ──
  gsap.from('.auth__title,.auth__sub', {
    scrollTrigger: { trigger: '.auth', start: 'top 78%' },
    y: 50, opacity: 0, duration: .8, stagger: .15, ease: 'power3.out'
  });
  gsap.from('.auth__method', {
    scrollTrigger: { trigger: '.auth__methods', start: 'top 85%' },
    y: 80, opacity: 0, scale: .9, duration: .9, stagger: .15, ease: 'back.out(1.2)'
  });
  gsap.from('.auth__extra', {
    scrollTrigger: { trigger: '.auth__extras', start: 'top 88%' },
    y: 30, x: -20, opacity: 0, duration: .6, stagger: .08, ease: 'power3.out'
  });

  // ── TECH ──
  gsap.from('.tech__heading,.tech__desc', {
    scrollTrigger: { trigger: '.tech', start: 'top 78%' },
    y: 50, opacity: 0, duration: .8, stagger: .15, ease: 'power3.out'
  });
  gsap.from('.dep-card', {
    scrollTrigger: { trigger: '.tech__deps', start: 'top 85%' },
    y: 40, opacity: 0, duration: .6, stagger: .07, ease: 'power3.out'
  });
  gsap.from('.tech__badge', {
    scrollTrigger: { trigger: '.tech__badges', start: 'top 90%' },
    y: 30, opacity: 0, scale: .8, duration: .5, stagger: .06, ease: 'back.out(1.7)'
  });

  // ── INSTALL ──
  gsap.from('.install__heading,.install__desc', {
    scrollTrigger: { trigger: '.install', start: 'top 78%' },
    y: 50, opacity: 0, duration: .8, stagger: .15, ease: 'power3.out'
  });
  gsap.from('.install__step', {
    scrollTrigger: { trigger: '.install__steps', start: 'top 85%' },
    x: -40, opacity: 0, duration: .6, stagger: .1, ease: 'power3.out'
  });
  gsap.from('.code-block', {
    scrollTrigger: { trigger: '.install__code-area', start: 'top 85%' },
    x: 40, opacity: 0, duration: .6, stagger: .1, ease: 'power3.out'
  });

  // ── DOWNLOAD ──
  gsap.from('.download__heading,.download__desc,.download__platform,.download__btns,.download__note', {
    scrollTrigger: { trigger: '.download', start: 'top 80%' },
    y: 50, opacity: 0, duration: .8, stagger: .12, ease: 'power3.out'
  });

  // Section labels
  gsap.utils.toArray('.section-label').forEach(el => {
    gsap.from(el, {
      x: -40, opacity: 0, duration: .6, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none reverse' }
    });
  });
});

function copyCode(btn, text) {
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.textContent;
    btn.textContent = 'Copied ✓';
    btn.style.color = '#4ADE80';
    btn.style.borderColor = '#4ADE80';
    setTimeout(() => { btn.textContent = orig; btn.style.color = ''; btn.style.borderColor = ''; }, 1800);
  });
}
