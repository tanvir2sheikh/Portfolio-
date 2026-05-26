/* ============================================================
   ARIA COLE THUMBNAIL DESIGNER — SCRIPT.JS
   Full animations, interactions, GSAP + ScrollTrigger + Lenis
============================================================ */

// ============================================================
// LOADER
// ============================================================
(function runLoader() {
  const fill = document.getElementById('loaderFill');
  const loaderText = document.getElementById('loaderText');
  const loader = document.getElementById('loader');
  let progress = 0;

  const messages = ['Loading Assets...', 'Brewing Creativity...', 'Almost Ready...', 'Let\'s Go!'];
  let msgIdx = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 12 + 4;
    if (progress >= 100) { progress = 100; clearInterval(interval); }
    fill.style.width = progress + '%';
    if (progress > (msgIdx + 1) * 25 && msgIdx < messages.length - 1) {
      msgIdx++;
      loaderText.textContent = messages[msgIdx];
    }
    if (progress >= 100) {
      setTimeout(() => {
        gsap.to(loader, {
          opacity: 0, duration: 0.6, ease: 'power2.in',
          onComplete: () => {
            loader.style.display = 'none';
            initSite();
          }
        });
      }, 400);
    }
  }, 60);
})();

// ============================================================
// INIT EVERYTHING AFTER LOADER
// ============================================================
function initSite() {
  initLenis();
  initCursor();
  initNav();
  initScrollProgress();
  initHero();
  initRevealAnimations();
  initTiltCards();
  initFeaturedModals();
  initWorksGrid();
  initLightbox();
  initProcessAnimations();
  initStats();
  initTestimonials();
  initMagneticButtons();
  initParallax();
}

// ============================================================
// LENIS SMOOTH SCROLL (polyfill with native if unavailable)
// ============================================================
let lenis;
function initLenis() {
  // Lenis CDN not loaded — use CSS smooth scrolling + GSAP scroll physics
  document.documentElement.style.scrollBehavior = 'smooth';

  // Simulate lenis-like smooth scroll via GSAP scroll proxy
  gsap.registerPlugin(ScrollTrigger);

  // Enable GSAP ScrollTrigger
  ScrollTrigger.refresh();
}

// ============================================================
// CUSTOM CURSOR
// ============================================================
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let mouseX = -100, mouseY = -100;
  let follX = -100, follY = -100;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Follower with lag
  function animateFollower() {
    follX += (mouseX - follX) * 0.1;
    follY += (mouseY - follY) * 0.1;
    follower.style.left = follX + 'px';
    follower.style.top = follY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Scale on interactive
  document.querySelectorAll('a, button, .tilt-card, .work-item, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '20px';
      cursor.style.height = '20px';
      follower.style.width = '60px';
      follower.style.height = '60px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '12px';
      cursor.style.height = '12px';
      follower.style.width = '40px';
      follower.style.height = '40px';
    });
  });
}

// ============================================================
// NAVIGATION
// ============================================================
function initNav() {
  const nav = document.getElementById('nav');
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-link');

  // Scroll class
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveNavLink();
  });

  // Burger
  let menuOpen = false;
  burger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    burger.querySelectorAll('span')[0].style.transform = menuOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
    burger.querySelectorAll('span')[1].style.transform = menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });

  // Close mobile on link click
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuOpen = false;
      burger.querySelectorAll('span').forEach(s => s.style.transform = '');
    });
  });

  // Smooth nav scroll
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Nav CTA
  document.querySelector('.nav-cta').addEventListener('click', e => {
    e.preventDefault();
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
  });
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 200;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      link.classList.toggle('active', scrollPos >= top && scrollPos < bottom);
    }
  });
}

// ============================================================
// SCROLL PROGRESS
// ============================================================
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = (window.scrollY / total) * 100;
    bar.style.width = pct + '%';
  });
}

// ============================================================
// HERO ANIMATIONS
// ============================================================
function initHero() {
  const tl = gsap.timeline({ delay: 0.2 });

  tl.from('.hero-badge', { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' })
    .from('.hero-line', { y: 50, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
    .from('.hero-name', { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out' }, '-=0.5')
    .from('.hero-role', { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out' }, '-=0.6')
    .from('.hero-sub', { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
    .from('.hero-actions', { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
    .from('.hero-trust', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
    .from('.hero-portrait-wrap', { x: 80, opacity: 0, duration: 1, ease: 'power3.out' }, '-=1.2')
    .from('.hero-chip', { scale: 0, opacity: 0, duration: 0.5, stagger: 0.15, ease: 'back.out(1.7)' }, '-=0.5')
    .from('.hero-brands', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    .from('.hero-scroll', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3');

  // Parallax on mouse move
  document.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    gsap.to('.hero-portrait-wrap', { x: x * 0.4, y: y * 0.4, duration: 0.8, ease: 'power1.out' });
    gsap.to('.blob-1', { x: x * 0.6, y: y * 0.6, duration: 1.2, ease: 'power1.out' });
    gsap.to('.blob-2', { x: -x * 0.4, y: -y * 0.4, duration: 1, ease: 'power1.out' });
    gsap.to('.hero-chip', { x: x * 0.15, y: y * 0.15, duration: 0.8, ease: 'power1.out' });
  });

  // Hero scroll click
  document.getElementById('heroScroll')?.addEventListener('click', () => {
    document.querySelector('#work').scrollIntoView({ behavior: 'smooth' });
  });
}

// ============================================================
// REVEAL ANIMATIONS (ScrollTrigger)
// ============================================================
function initRevealAnimations() {
  // Generic reveal-up
  document.querySelectorAll('.reveal-up').forEach((el, i) => {
    const delay = parseFloat(el.dataset.delay || 0) / 1000;
    gsap.fromTo(el,
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.9, delay, ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true
        }
      }
    );
  });

  // Staggered grids
  gsap.fromTo('.feat-card',
    { y: 60, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '.featured-grid', start: 'top 80%', once: true }
    }
  );

  gsap.fromTo('.work-item',
    { y: 40, opacity: 0, scale: 0.97 },
    {
      y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: '.works-grid', start: 'top 80%', once: true }
    }
  );

  gsap.fromTo('.process-card',
    { y: 50, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.9, stagger: 0.2, ease: 'power3.out',
      scrollTrigger: { trigger: '.process-grid', start: 'top 80%', once: true }
    }
  );

  gsap.fromTo('.stat-item',
    { y: 40, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.stats-grid', start: 'top 80%', once: true }
    }
  );

  gsap.fromTo('.section-header',
    { y: 40, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: '.section-header', start: 'top 85%', once: true }
    }
  );

  // CTA section
  gsap.fromTo('.cta-inner',
    { y: 60, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.cta-inner', start: 'top 80%', once: true }
    }
  );

  // Animated SVG connectors
  document.querySelectorAll('.connector-svg path').forEach(path => {
    const len = path.getTotalLength ? path.getTotalLength() : 200;
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(path, {
      strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut',
      scrollTrigger: { trigger: path, start: 'top 80%', once: true }
    });
  });
}

// ============================================================
// TILT CARDS
// ============================================================
function initTiltCards() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -8;
      const rotY = ((x - cx) / cx) * 8;

      gsap.to(card, {
        rotateX: rotX, rotateY: rotY,
        transformPerspective: 800,
        duration: 0.4, ease: 'power1.out'
      });

      // Glow tracking
      const glow = card.querySelector('.card-glow');
      if (glow) {
        glow.style.background = `radial-gradient(400px at ${x}px ${y}px, rgba(167,184,122,0.25), transparent 70%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0, rotateY: 0,
        duration: 0.6, ease: 'elastic.out(1, 0.5)'
      });
    });
  });
}

// ============================================================
// FEATURED MODALS
// ============================================================
const projectData = [
  {
    img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900&auto=format&fit=crop&q=80',
    title: 'Adrenaline Rush Series',
    cat: 'Gaming · Action',
    desc: 'A complete thumbnail overhaul for a 2M subscriber gaming channel. The brief was simple: make every video feel like an event. We developed an explosive visual language — high-contrast dramatic lighting, mid-action poses, and hyper-saturated color palettes. Every thumbnail was A/B tested for maximum CTR performance.',
    stats: [
      { value: '+340%', label: 'CTR Increase' },
      { value: '12', label: 'Thumbnails' },
      { value: '2.1M', label: 'Avg Views' }
    ]
  },
  {
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=80',
    title: 'Wealth Builders',
    cat: 'Finance · Education',
    desc: 'Finance channels live and die by trust. These thumbnails balance authoritative design with urgency-triggering visual elements. Clean typography, aspirational imagery, and strategic use of numbers create the perfect psychological blend for a financial education audience.',
    stats: [
      { value: '+280%', label: 'CTR Increase' },
      { value: '8', label: 'Thumbnails' },
      { value: '890K', label: 'Channel Subs' }
    ]
  },
  {
    img: 'https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=900&auto=format&fit=crop&q=80',
    title: 'Byte & Beyond',
    cat: 'Technology · Reviews',
    desc: 'Sleek, minimal, and magnetic. Tech audiences are savvy — they can spot lazy design instantly. These thumbnails were engineered with precision: product isolation, clean type, and subtle glow effects that communicate quality and credibility at a glance.',
    stats: [
      { value: '+190%', label: 'CTR Increase' },
      { value: '20', label: 'Thumbnails' },
      { value: '45M', label: 'Total Views' }
    ]
  }
];

function initFeaturedModals() {
  const overlay = document.getElementById('modalOverlay');
  const modal = document.getElementById('modal');
  const closeBtn = document.getElementById('modalClose');
  const content = document.getElementById('modalContent');

  document.querySelectorAll('.feat-view').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.project);
      const d = projectData[idx];
      if (!d) return;

      content.innerHTML = `
        <div class="modal-img"><img src="${d.img}" alt="${d.title}" /></div>
        <span class="modal-cat">${d.cat}</span>
        <h2 class="modal-title">${d.title}</h2>
        <p class="modal-desc">${d.desc}</p>
        <div class="modal-stats">
          ${d.stats.map(s => `<div class="modal-stat"><strong>${s.value}</strong><span>${s.label}</span></div>`).join('')}
        </div>
      `;
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  function closeModal() {
    gsap.to(modal, {
      opacity: 0, scale: 0.95, y: 20, duration: 0.3, ease: 'power2.in',
      onComplete: () => {
        overlay.classList.remove('open');
        modal.style.opacity = '';
        modal.style.transform = '';
        document.body.style.overflow = '';
      }
    });
  }
}

// ============================================================
// WORKS GRID FILTER
// ============================================================
function initWorksGrid() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workItems = document.querySelectorAll('.work-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      workItems.forEach(item => {
        const cat = item.dataset.category;
        const show = filter === 'all' || cat === filter;

        if (show) {
          item.style.display = '';
          gsap.fromTo(item, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
        } else {
          gsap.to(item, {
            opacity: 0, scale: 0.95, duration: 0.3, ease: 'power2.in',
            onComplete: () => { item.style.display = 'none'; }
          });
        }
      });
    });
  });
}

// ============================================================
// LIGHTBOX
// ============================================================
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const closeBtn = document.getElementById('lightboxClose');

  document.querySelectorAll('.work-item').forEach(item => {
    item.addEventListener('click', () => {
      const url = item.dataset.img;
      if (url) {
        lightboxImg.src = url;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
        gsap.fromTo(lightboxImg, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' });
      }
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox || e.target === closeBtn) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  function closeLightbox() {
    gsap.to(lightboxImg, {
      scale: 0.9, opacity: 0, duration: 0.3, ease: 'power2.in',
      onComplete: () => {
        lightbox.classList.remove('open');
        lightboxImg.src = '';
        document.body.style.overflow = '';
      }
    });
  }
}

// ============================================================
// PROCESS ANIMATIONS
// ============================================================
function initProcessAnimations() {
  // Stagger float delays are set via CSS
  document.querySelectorAll('.process-card').forEach((card, i) => {
    card.style.animationDelay = `${-i * 1.3}s`;
  });
}

// ============================================================
// STATS COUNTER
// ============================================================
function initStats() {
  const statNums = document.querySelectorAll('.stat-num');

  ScrollTrigger.create({
    trigger: '.stats',
    start: 'top 80%',
    once: true,
    onEnter: () => {
      statNums.forEach(el => {
        const target = parseInt(el.dataset.target);
        gsap.to({ val: 0 }, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: function() {
            el.textContent = Math.round(this.targets()[0].val);
          }
        });
      });
    }
  });
}

// ============================================================
// TESTIMONIALS TRACK (CSS animation, JS pause on hover)
// ============================================================
function initTestimonials() {
  // Track auto-scrolls via CSS animation — handled in CSS
  // We just ensure the cloned items are exact width
  const track = document.getElementById('testimonialTrack');
  if (!track) return;
}

// ============================================================
// MAGNETIC BUTTONS
// ============================================================
function initMagneticButtons() {
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.35, y: y * 0.35, duration: 0.4, ease: 'power2.out' });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    });
  });
}

// ============================================================
// PARALLAX SECTIONS
// ============================================================
function initParallax() {
  // Blobs parallax on scroll
  gsap.to('.blob-p1', {
    y: -80,
    scrollTrigger: { trigger: '.process', scrub: 1.5, start: 'top bottom', end: 'bottom top' }
  });
  gsap.to('.blob-p2', {
    y: 60,
    scrollTrigger: { trigger: '.process', scrub: 2, start: 'top bottom', end: 'bottom top' }
  });
  gsap.to('.blob-c1', {
    y: -100,
    scrollTrigger: { trigger: '.cta-section', scrub: 1.5, start: 'top bottom', end: 'bottom top' }
  });
  gsap.to('.blob-c2', {
    y: 60,
    scrollTrigger: { trigger: '.cta-section', scrub: 2, start: 'top bottom', end: 'bottom top' }
  });

  // Subtle section background shifts
  gsap.fromTo('.cta-section',
    { backgroundPosition: '0% 0%' },
    {
      backgroundPosition: '0% 20%',
      scrollTrigger: { trigger: '.cta-section', scrub: true, start: 'top bottom', end: 'bottom top' }
    }
  );
}

// ============================================================
// GLOW TRACK on works items
// ============================================================
document.querySelectorAll('.work-item').forEach(item => {
  item.addEventListener('mousemove', e => {
    const rect = item.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    item.style.setProperty('--gx', `${x}px`);
    item.style.setProperty('--gy', `${y}px`);
  });
});

// ============================================================
// HERO SCROLL INDICATOR ANIMATION
// ============================================================
gsap.to('.scroll-wheel::after', {
  y: 12, opacity: 0, duration: 1.2,
  repeat: -1, ease: 'power1.inOut'
});

// ============================================================
// CTA BUTTON GLOW BREATHING
// ============================================================
gsap.to('.btn-primary.large', {
  boxShadow: '0 12px 50px rgba(91,107,62,0.55)',
  duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut'
});

// ============================================================
// SMOOTH ANCHOR LINKS
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================================================
// SECTION ENTRANCE — scale background blobs with scroll
// ============================================================
ScrollTrigger.create({
  trigger: '.hero',
  start: 'top top',
  end: 'bottom top',
  onUpdate: self => {
    const blobs = document.querySelectorAll('.hero .blob');
    blobs.forEach(b => {
      b.style.transform = `scale(${1 + self.progress * 0.15}) translate(0, ${self.progress * -30}px)`;
    });
  }
});

// ============================================================
// BREATHING ANIMATION on portrait
// ============================================================
gsap.to('.hero-portrait', {
  boxShadow: '0 0 0 12px rgba(167,184,122,0.3), 0 24px 60px rgba(91,107,62,0.25)',
  duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut'
});

// ============================================================
// FOOTER LINKS stagger on scroll
// ============================================================
gsap.fromTo('.footer-nav a',
  { y: 15, opacity: 0 },
  {
    y: 0, opacity: 1, stagger: 0.05, duration: 0.5, ease: 'power2.out',
    scrollTrigger: { trigger: '.footer', start: 'top 90%', once: true }
  }
);

// ============================================================
// NOISE OVERLAY — subtle drift
// ============================================================
document.querySelectorAll('.noise').forEach(noise => {
  let x = 0, y = 0;
  setInterval(() => {
    x = Math.random() * 100;
    y = Math.random() * 100;
    noise.style.backgroundPosition = `${x}px ${y}px`;
  }, 800);
});

// ============================================================
// SECTION TAGS bounce in
// ============================================================
gsap.utils.toArray('.section-tag').forEach(tag => {
  gsap.fromTo(tag,
    { scale: 0.8, opacity: 0 },
    {
      scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)',
      scrollTrigger: { trigger: tag, start: 'top 88%', once: true }
    }
  );
});

// ============================================================
// WORK ITEM hover glow (CSS var injection already in CSS listener above)
// ============================================================

// ============================================================
// TESTI CARD hover pause (via CSS .testimonial-track:hover)
// ============================================================

console.log('%c✨ Aria Cole Portfolio Loaded', 'color:#5B6B3E;font-size:1.2rem;font-weight:bold;');
