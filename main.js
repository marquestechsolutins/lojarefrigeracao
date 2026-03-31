/* ====================================================
   REFRIGERAÇÃO SANTOS — JavaScript Principal
   ==================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* =====================
     AOS INIT
  ===================== */
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });

  /* =====================
     CUSTOM CURSOR
  ===================== */
  const cursorDot     = document.querySelector('.cursor-dot');
  const cursorOutline = document.querySelector('.cursor-outline');

  if (cursorDot && cursorOutline && window.innerWidth > 768) {
    let mouseX = 0, mouseY = 0;
    let outX = 0, outY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top  = mouseY + 'px';
    });

    function animateOutline() {
      outX += (mouseX - outX) * 0.15;
      outY += (mouseY - outY) * 0.15;
      cursorOutline.style.left = outX + 'px';
      cursorOutline.style.top  = outY + 'px';
      requestAnimationFrame(animateOutline);
    }
    animateOutline();

    // Scale on interactive elements
    const interactives = document.querySelectorAll('a, button, .service-card, .review-card, .diferencial-item');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorOutline.style.width  = '56px';
        cursorOutline.style.height = '56px';
        cursorOutline.style.borderColor = 'var(--primary)';
        cursorOutline.style.opacity = '1';
      });
      el.addEventListener('mouseleave', () => {
        cursorOutline.style.width  = '36px';
        cursorOutline.style.height = '36px';
        cursorOutline.style.borderColor = 'var(--primary-light)';
        cursorOutline.style.opacity = '.6';
      });
    });
  }

  /* =====================
     HEADER SCROLL
  ===================== */
  const header = document.getElementById('header');

  function handleHeaderScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* =====================
     MOBILE MENU
  ===================== */
  const navToggle = document.getElementById('navToggle');
  const navList   = document.getElementById('navList');

  if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      // Animate hamburger → X
      const spans = navToggle.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity   = '';
        spans[2].style.transform = '';
      }
    });

    // Close menu on nav link click
    navList.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        navList.classList.remove('open');
        navToggle.querySelectorAll('span').forEach(s => {
          s.style.transform = '';
          s.style.opacity = '';
        });
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target) && navList.classList.contains('open')) {
        navList.classList.remove('open');
        navToggle.querySelectorAll('span').forEach(s => {
          s.style.transform = '';
          s.style.opacity   = '';
        });
      }
    });
  }

  /* =====================
     ACTIVE NAV LINK (scroll spy)
  ===================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav__link');

  function setActiveLink() {
    const scrollY = window.scrollY;
    sections.forEach(section => {
      const top    = section.offsetTop - 120;
      const bottom = top + section.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        navLinks.forEach(link => link.classList.remove('active'));
        const active = document.querySelector(`.nav__link[href="#${section.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  /* =====================
     COUNTER ANIMATION
  ===================== */
  function animateCounter(el, target, duration = 1800) {
    let start     = 0;
    const step    = Math.ceil(target / (duration / 16));
    const timer   = setInterval(() => {
      start += step;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      el.textContent = start;
    }, 16);
  }

  // Intersection Observer for counters
  const statNumbers = document.querySelectorAll('.stat__number[data-target]');
  if (statNumbers.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el     = entry.target;
          const target = parseInt(el.dataset.target);
          animateCounter(el, target);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    statNumbers.forEach(n => observer.observe(n));
  }

  /* =====================
     CANVAS PARTICLES
  ===================== */
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;';
    particlesContainer.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    let W, H;

    function resizeCanvas() {
      W = canvas.width  = particlesContainer.offsetWidth;
      H = canvas.height = particlesContainer.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const PARTICLE_COUNT = 55;
    const particles = [];

    class Particle {
      constructor() { this.reset(true); }

      reset(initial = false) {
        this.x    = Math.random() * W;
        this.y    = initial ? Math.random() * H : H + 10;
        this.size = Math.random() * 2.5 + .5;
        this.speedY = -(Math.random() * .4 + .15);
        this.speedX = (Math.random() - .5) * .3;
        this.opacity = Math.random() * .5 + .1;
        this.twinkle = Math.random() * Math.PI * 2;
        this.twinkleSpeed = Math.random() * .02 + .005;
        this.color = Math.random() > .6 ? '#00B4CC' : '#33D1E8';
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.twinkle += this.twinkleSpeed;
        this.currentOpacity = this.opacity * (Math.sin(this.twinkle) * .4 + .7);
        if (this.y < -10) this.reset(false);
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.currentOpacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle());
    }

    function drawConnections() {
      ctx.save();
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x;
          const dy   = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            const alpha = (1 - dist / 100) * 0.08;
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = '#00B4CC';
            ctx.lineWidth   = .5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    function animateParticles() {
      ctx.clearRect(0, 0, W, H);
      drawConnections();
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  /* =====================
     BACK TO TOP
  ===================== */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =====================
     SMOOTH SCROLL for anchors
  ===================== */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* =====================
     SERVICE CARD 3D TILT
  ===================== */
  if (window.innerWidth > 768) {
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect   = card.getBoundingClientRect();
        const x      = e.clientX - rect.left;
        const y      = e.clientY - rect.top;
        const cx     = rect.width / 2;
        const cy     = rect.height / 2;
        const tiltX  = ((y - cy) / cy) * 6;
        const tiltY  = -((x - cx) / cx) * 6;
        card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* =====================
     REVIEW CARDS hover glow
  ===================== */
  document.querySelectorAll('.review-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect  = card.getBoundingClientRect();
      const x     = e.clientX - rect.left;
      const y     = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', x + 'px');
      card.style.setProperty('--mouse-y', y + 'px');
    });
  });

  /* =====================
     REVEAL TEXT (typing effect for hero subtitle)
  ===================== */
  // Subtle shimmer on gradient text
  const gradientTexts = document.querySelectorAll('.gradient-text');
  gradientTexts.forEach(el => {
    el.addEventListener('mouseenter', () => {
      el.style.filter = 'brightness(1.2)';
    });
    el.addEventListener('mouseleave', () => {
      el.style.filter = '';
    });
  });

  /* =====================
     SNOWFLAKE TRAIL on hero
  ===================== */
  if (window.innerWidth > 768) {
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('mousemove', throttle((e) => {
        const flake = document.createElement('span');
        flake.innerHTML = '❄';
        flake.style.cssText = `
          position: absolute;
          left: ${e.clientX - hero.getBoundingClientRect().left}px;
          top:  ${e.clientY - hero.getBoundingClientRect().top}px;
          color: rgba(0, 180, 204, 0.4);
          font-size: ${Math.random() * 14 + 8}px;
          pointer-events: none;
          z-index: 3;
          animation: snowFade .8s ease forwards;
          transform: translate(-50%, -50%);
        `;
        hero.appendChild(flake);
        setTimeout(() => flake.remove(), 800);
      }, 120));
    }
  }

  // Add snowFade keyframe
  const snowStyle = document.createElement('style');
  snowStyle.textContent = `
    @keyframes snowFade {
      0%   { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      100% { opacity: 0; transform: translate(-50%, calc(-50% - 30px)) scale(0.5); }
    }
  `;
  document.head.appendChild(snowStyle);

  /* =====================
     UTILITY: THROTTLE
  ===================== */
  function throttle(fn, delay) {
    let last = 0;
    return function(...args) {
      const now = Date.now();
      if (now - last >= delay) {
        last = now;
        fn.apply(this, args);
      }
    };
  }

  /* =====================
     NAV CLOSE on mobile when cta clicked
  ===================== */
  const navCta = document.querySelector('.nav__cta');
  if (navCta && navList) {
    navCta.addEventListener('click', () => {
      navList.classList.remove('open');
    });
  }

  /* =====================
     LAZY LOADING observation
  ===================== */
  const lazyElements = document.querySelectorAll('[data-aos]');
  // Already handled by AOS, but add custom class for extra effects
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.1 });
  lazyElements.forEach(el => observer.observe(el));

  /* =====================
     PROCESSO STEP hover
  ===================== */
  document.querySelectorAll('.processo__step').forEach((step, i) => {
    step.style.transitionDelay = (i * 80) + 'ms';
    step.addEventListener('mouseenter', () => {
      step.querySelector('.pstep__number').style.color = 'rgba(0, 180, 204, 0.25)';
    });
    step.addEventListener('mouseleave', () => {
      step.querySelector('.pstep__number').style.color = '';
    });
  });

  /* =====================
     PAGE LOAD ANIMATION
  ===================== */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity .6s ease';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });

  console.log('🧊 Refrigeração Santos — Site carregado com sucesso!');
});
