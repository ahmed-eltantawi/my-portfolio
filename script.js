/* ===================================================
   Ahmed Eltantawi — Portfolio
   GSAP Animations & Interactivity
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Register GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // ---------- HEADER SCROLL STATE ----------
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ---------- MOBILE MENU ----------
  const hamburger = document.getElementById('hamburger');
  const menuOverlay = document.getElementById('menuOverlay');
  const menuLinks = document.querySelectorAll('.menu-link');

  let menuOpen = false;

  function toggleMenu() {
    menuOpen = !menuOpen;
    if (menuOpen) {
      hamburger.classList.add('active');
      menuOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      gsap.fromTo(menuLinks, 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
      );
    } else {
      hamburger.classList.remove('active');
      menuOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  hamburger.addEventListener('click', toggleMenu);
  menuLinks.forEach(link => {
    link.addEventListener('click', () => { if (menuOpen) toggleMenu(); });
  });

  // ========== HERO ENTRANCE (MATCHING REFERENCE VIDEO) ==========
  const tlHero = gsap.timeline({ defaults: { ease: 'power4.out' } });

  // 1. Purple block sweeps in from right (fast, impactful)
  tlHero.fromTo('.hero__bg-purple', 
    { x: '100%', skewX: -5 }, 
    { x: '0%', skewX: 0, duration: 1.0, ease: 'power3.inOut' }
  )
  // 2. Label slides in
  .from('.hero__label', { 
    x: -40, opacity: 0, duration: 0.6 
  }, '-=0.5')
  // 3. "Hello, my name's" subtitle
  .from('.hero__heading-hello', { 
    y: 20, opacity: 0, duration: 0.5 
  }, '-=0.3')
  // 4. "Ahmed." big name with scale bounce
  .from('.hero__heading-ahmed', { 
    y: 40, opacity: 0, scale: 0.95, duration: 0.7, ease: 'back.out(1.4)' 
  }, '-=0.2')
  // 5. "I'm a Data Analyst." role line
  .from('.hero__heading-role', {
    y: 30, opacity: 0, duration: 0.6
  }, '-=0.3')
  // 6. Scroll indicator fades in
  .from('.scroll-indicator', { 
    y: 20, opacity: 0, duration: 0.6 
  }, '-=0.3')
  // 6.5 CV Button bounces in
  .from('.hero-cv-btn-container', { 
    y: 30, opacity: 0, scale: 0.8, duration: 0.8, ease: 'elastic.out(1, 0.5)' 
  }, '-=0.4');

  // 7. Hero UI Isometric Scene Intro
  tlHero.from('.iso-scene', { 
    scale: 0.8, opacity: 0, duration: 1.5, ease: 'back.out(1.2)'
  }, '-=0.5')
  .from('.iso-loc', { 
    y: 50, scale: 0, opacity: 0, duration: 1.2, stagger: 0.1, ease: 'back.out(1.5)' 
  }, '-=1');

  // ========== HERO PARALLAX ON SCROLL ==========
  gsap.to('.iso-scene', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.2
    },
    y: 100, // Move down as user scrolls
    ease: 'none'
  });

  // Purple bg parallax
  gsap.to('.hero__bg-purple', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    },
    y: 80,
    ease: 'none'
  });

  // Hero text parallax (moves up faster)
  gsap.to('.hero__content', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    },
    y: -60,
    opacity: 0.3,
    ease: 'none'
  });

  // ========== HERO MOUSE INTERACTIVITY ==========
  const heroSection = document.querySelector('.hero');
  const isoWrapper = document.querySelector('.iso-wrapper');

  heroSection.addEventListener('mousemove', (e) => {
    // Calculate normalized mouse coordinates (from -1 to 1)
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;

    // Parallax tilt on the 2D wrapper to prevent distorting the pure isometric CSS angles
    gsap.to(isoWrapper, {
      duration: 1,
      x: x * 15,
      y: y * 15,
      rotationY: x * 8,
      rotationX: -y * 8,
      ease: 'power2.out'
    });
  });

  heroSection.addEventListener('mouseleave', () => {
    // Reset back to center when mouse leaves
    gsap.to(isoWrapper, {
      duration: 1.5,
      x: 0,
      y: 0,
      rotationY: 0,
      rotationX: 0,
      ease: 'elastic.out(1, 0.7)'
    });
  });

  // ========== SERVICES SECTION ==========
  // Tagline & desc reveal  
  const tlServices = gsap.timeline({
    scrollTrigger: {
      trigger: '.services',
      start: 'top 75%'
    }
  });

  tlServices
    .from('.services .section-label', { x: -30, opacity: 0, duration: 0.6, ease: 'power3.out' })
    .from('.services__tagline', { y: 60, opacity: 0, duration: 0.8, ease: 'power4.out' }, '-=0.3')
    .from('.services__desc', { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4');

  // Cards stagger up individually with unique 3D transforms
  const cards = gsap.utils.toArray('.service-card');
  cards.forEach((card, i) => {
    const directions = [
      { x: -60, rotationY: -12, rotationZ: 3 },   // left card
      { x: 0, rotationY: 0, rotationZ: 0 },        // center card
      { x: 60, rotationY: 12, rotationZ: -3 }      // right card
    ];
    const dir = directions[i] || directions[1];
    
    gsap.from(card, {
      scrollTrigger: {
        trigger: '.services__grid',
        start: 'top 85%',
      },
      y: 150,
      x: dir.x,
      rotationX: 20,
      rotationY: dir.rotationY,
      rotationZ: dir.rotationZ,
      scale: 0.8,
      opacity: 0,
      duration: 1.2,
      delay: i * 0.18,
      ease: 'power4.out',
      clearProps: 'transform'
    });
  });

  // Service icons: each icon bounces in after its card
  const icons = gsap.utils.toArray('.service-icon');
  icons.forEach((icon, i) => {
    gsap.from(icon, {
      scrollTrigger: {
        trigger: '.services__grid',
        start: 'top 80%',
      },
      scale: 0,
      rotation: -45,
      opacity: 0,
      duration: 0.8,
      delay: 0.3 + i * 0.2,
      ease: 'elastic.out(1.2, 0.6)'
    });
  });

  // Service icons float independently with parallax
  gsap.to('.service-icon', {
    scrollTrigger: {
      trigger: '.services',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 2
    },
    y: -60,
    rotation: 15,
    stagger: 0.15
  });

  // ========== TOOLS & SKILLS (WAVE-LIKE STAGGER) ==========
  const toolItems = gsap.utils.toArray('.tool-item');
  toolItems.forEach((item, i) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: '.tools',
        start: 'top 80%',
      },
      y: 60,
      x: (i % 2 === 0 ? -20 : 20),
      rotation: (i % 2 === 0 ? -5 : 5),
      opacity: 0,
      scale: 0.7,
      duration: 0.8,
      delay: i * 0.08,
      ease: 'back.out(1.7)',
      clearProps: 'transform'
    });
  });

  // Tool icons subtle continuous float 
  gsap.to('.tool-item svg', {
    scrollTrigger: {
      trigger: '.tools',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 3
    },
    y: -8,
    rotation: 5,
    stagger: 0.1
  });

  // ========== EXPERIENCE BLOB ==========
  gsap.from('.exp-blob', {
    scrollTrigger: {
      trigger: '.experience',
      start: 'top 85%',
      end: 'top 40%',
      scrub: 1
    },
    y: 120,
    scale: 0.92,
    opacity: 0.3,
    ease: 'power2.out'
  });

  // Experience floating accents
  gsap.to('.orange-sphere-exp', {
    scrollTrigger: {
      trigger: '.experience',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.5
    },
    y: -180,
    rotation: -60,
    scale: 1.1
  });

  gsap.to('.c-white-exp', {
    scrollTrigger: {
      trigger: '.experience',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 2
    },
    y: -220,
    rotationX: 120,
    rotationZ: 90
  });

  // ========== PROJECTS SECTION ==========
  gsap.from('.projects__title', {
    scrollTrigger: { trigger: '.projects__title', start: 'top 85%' },
    y: 50, opacity: 0, duration: 0.8, ease: 'power3.out'
  });

  gsap.from('.project-card', {
    scrollTrigger: {
      trigger: '.projects__grid',
      start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    rotationY: 0,
    stagger: 0,
    duration: 0.9,
    ease: 'power3.out'
  });

  // ========== GENERIC FADE-UP FOR ALL REMAINING SECTIONS ==========
  const fadeUpElements = gsap.utils.toArray(
    '.exp-item, .education__title, .edu-card, .award-card, .cert-card, .vol-card, .contact__heading, .contact__info, .contact__socials'
  );
  fadeUpElements.forEach(el => {
    gsap.from(el, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none reverse'
      }
    });
  });

  // ========== SECTION LABELS SLIDE IN ==========
  gsap.utils.toArray('.section-label').forEach(label => {
    gsap.from(label, {
      x: -40,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: label,
        start: 'top 90%',
        toggleActions: 'play none none reverse'
      }
    });
  });

  // Scroll Indicator click
  document.getElementById('scrollIndicator').addEventListener('click', () => {
    document.getElementById('whatido').scrollIntoView({ behavior: 'smooth' });
  });

  // ========== FERVO CARD — CLICK TO OPEN WEBSITE ==========
  const fervoCard = document.getElementById('project1');
  if (fervoCard) {
    fervoCard.style.cursor = 'pointer';
    fervoCard.addEventListener('click', (e) => {
      // Don't trigger if user clicked one of the inner buttons (GitHub / APK)
      if (e.target.closest('.btn-project')) return;
      window.open('https://ahmedeltantawi.netlify.app/projects/fervo-chat/website.html', '_blank', 'noopener');
    });
  }

});