/* ============================================================
   KHUSHI R — PORTFOLIO SCRIPT
   Bubble Cursor · Typed Text · Scroll Reveal · Navbar · Form
   ============================================================ */

'use strict';

/* ============================================================
   1. BUBBLE CURSOR
   ============================================================ */
(function initBubbleCursor() {
  const canvas = document.getElementById('bubbleCanvas');
  const ctx    = canvas.getContext('2d');

  let W = window.innerWidth;
  let H = window.innerHeight;
  canvas.width  = W;
  canvas.height = H;

  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  /* Mouse position */
  let mx = -200, my = -200;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  /* Cursor ring */
  const ring = { x: mx, y: my, size: 14, alpha: 1 };

  /* Bubble pool */
  const bubbles = [];

  const COLORS = [
    [139, 92,  246],  // purple
    [236, 72,  153],  // pink
    [59,  130, 246],  // blue
    [6,   182, 212],  // cyan
    [167, 139, 250],  // purple-light
  ];

  function spawnBubble() {
    const [r, g, b] = COLORS[Math.floor(Math.random() * COLORS.length)];
    bubbles.push({
      x:     mx + (Math.random() - 0.5) * 8,
      y:     my + (Math.random() - 0.5) * 8,
      vx:    (Math.random() - 0.5) * 1.2,
      vy:    (Math.random() - 0.5) * 1.2 - 0.6,
      size:  Math.random() * 8 + 3,
      alpha: Math.random() * 0.5 + 0.3,
      r, g, b,
      life:  0,
      maxLife: Math.random() * 60 + 40,
    });
  }

  let spawnTimer = 0;

  function animate() {
    ctx.clearRect(0, 0, W, H);

    /* Spawn bubbles */
    spawnTimer++;
    if (spawnTimer % 2 === 0) spawnBubble();

    /* Draw cursor ring */
    ring.x += (mx - ring.x) * 0.15;
    ring.y += (my - ring.y) * 0.15;

    ctx.save();
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, ring.size, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.8)';
    ctx.lineWidth   = 1.5;
    ctx.stroke();
    ctx.restore();

    /* Inner dot */
    ctx.save();
    ctx.beginPath();
    ctx.arc(mx, my, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(236, 72, 153, 0.9)';
    ctx.fill();
    ctx.restore();

    /* Draw bubbles */
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.x    += b.vx;
      b.y    += b.vy;
      b.vy   -= 0.02;      // slight upward drift
      b.life++;
      b.size += 0.04;      // subtle grow

      const progress = b.life / b.maxLife;
      const alpha    = b.alpha * (1 - progress);

      ctx.save();
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);

      /* Glowing fill */
      const grd = ctx.createRadialGradient(b.x - b.size * 0.3, b.y - b.size * 0.3, 0, b.x, b.y, b.size);
      grd.addColorStop(0, `rgba(${b.r},${b.g},${b.b},${alpha * 0.6})`);
      grd.addColorStop(1, `rgba(${b.r},${b.g},${b.b},0)`);
      ctx.fillStyle   = grd;
      ctx.fill();

      /* Rim */
      ctx.strokeStyle = `rgba(${b.r},${b.g},${b.b},${alpha * 0.9})`;
      ctx.lineWidth   = 0.8;
      ctx.stroke();
      ctx.restore();

      if (b.life >= b.maxLife) bubbles.splice(i, 1);
    }

    requestAnimationFrame(animate);
  }

  animate();
})();

/* ============================================================
   2. TYPED TEXT EFFECT
   ============================================================ */
(function initTyped() {
  const el     = document.getElementById('typedText');
  if (!el) return;

  const phrases = [
    'I build fashion through technology',
    'Student · AI Enthusiast · Designer',
    'Team Leader · Problem Solver',
    'From Mysuru, dreaming big 🚀',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let pause     = false;

  function type() {
    const current = phrases[phraseIdx];

    if (!deleting && charIdx <= current.length) {
      el.textContent = current.slice(0, charIdx);
      charIdx++;
      setTimeout(type, 55);
    } else if (!deleting && charIdx > current.length) {
      pause = true;
      setTimeout(() => { deleting = true; pause = false; type(); }, 2200);
    } else if (deleting && charIdx >= 0) {
      el.textContent = current.slice(0, charIdx);
      charIdx--;
      setTimeout(type, 28);
    } else {
      deleting  = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      charIdx   = 0;
      setTimeout(type, 400);
    }
  }

  type();
})();

/* ============================================================
   3. NAVBAR — scroll & active section & mobile toggle
   ============================================================ */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const allLinks  = document.querySelectorAll('.nav-link');

  /* Scrolled state */
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Active link based on viewport */
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current    = '';

    sections.forEach(sec => {
      const top    = sec.getBoundingClientRect().top;
      const height = sec.offsetHeight;
      if (top <= 120 && top + height > 120) current = sec.id;
    });

    allLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  /* Mobile menu */
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  /* Close on link click */
  allLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
})();

/* ============================================================
   4. SCROLL REVEAL
   ============================================================ */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  elements.forEach(el => observer.observe(el));
})();

/* ============================================================
   5. CONTACT FORM
   ============================================================ */
(function initContactForm() {
  const form       = document.getElementById('contactForm');
  if (!form) return;

  const nameInput  = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const subInput   = document.getElementById('form-subject');
  const msgInput   = document.getElementById('form-message');
  const submitBtn  = document.getElementById('form-submit');
  const btnText    = document.getElementById('btn-text');
  const successEl  = document.getElementById('form-success');

  function showError(inputEl, errorId, msg) {
    inputEl.classList.add('error');
    document.getElementById(errorId).textContent = msg;
  }

  function clearError(inputEl, errorId) {
    inputEl.classList.remove('error');
    document.getElementById(errorId).textContent = '';
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* Live validation on blur */
  nameInput.addEventListener('blur', () => {
    if (!nameInput.value.trim()) showError(nameInput, 'error-name', 'Please enter your name.');
    else clearError(nameInput, 'error-name');
  });

  emailInput.addEventListener('blur', () => {
    if (!emailInput.value.trim())           showError(emailInput, 'error-email', 'Please enter your email.');
    else if (!validateEmail(emailInput.value)) showError(emailInput, 'error-email', 'Please enter a valid email.');
    else clearError(emailInput, 'error-email');
  });

  subInput.addEventListener('blur', () => {
    if (!subInput.value.trim()) showError(subInput, 'error-subject', 'Please enter a subject.');
    else clearError(subInput, 'error-subject');
  });

  msgInput.addEventListener('blur', () => {
    if (!msgInput.value.trim()) showError(msgInput, 'error-message', 'Please enter your message.');
    else clearError(msgInput, 'error-message');
  });

  /* Clear error on focus */
  [nameInput, emailInput, subInput, msgInput].forEach(inp => {
    inp.addEventListener('focus', () => inp.classList.remove('error'));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    let valid = true;

    if (!nameInput.value.trim()) { showError(nameInput, 'error-name', 'Please enter your name.'); valid = false; }
    else clearError(nameInput, 'error-name');

    if (!emailInput.value.trim()) { showError(emailInput, 'error-email', 'Please enter your email.'); valid = false; }
    else if (!validateEmail(emailInput.value)) { showError(emailInput, 'error-email', 'Please enter a valid email.'); valid = false; }
    else clearError(emailInput, 'error-email');

    if (!subInput.value.trim()) { showError(subInput, 'error-subject', 'Please enter a subject.'); valid = false; }
    else clearError(subInput, 'error-subject');

    if (!msgInput.value.trim()) { showError(msgInput, 'error-message', 'Please enter your message.'); valid = false; }
    else clearError(msgInput, 'error-message');

    if (!valid) return;

    /* Simulate sending */
    submitBtn.disabled = true;
    btnText.textContent = 'Sending…';

    setTimeout(() => {
      submitBtn.disabled  = false;
      btnText.textContent = 'Send Message';
      form.reset();
      successEl.classList.add('show');

      setTimeout(() => successEl.classList.remove('show'), 5000);
    }, 1800);
  });
})();

/* ============================================================
   6. SMOOTH SCROLL for nav links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ============================================================
   7. SKILL TAG hover ripple effect
   ============================================================ */
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', function () {
    this.style.setProperty('--ripple-color', 'rgba(139,92,246,0.2)');
  });
});

/* ============================================================
   8. SECTION ENTRY GLOW LINE (decorative horizontal line)
   ============================================================ */
(function initGlowLines() {
  const style = document.createElement('style');
  style.textContent = `
    .section-header::after {
      content: '';
      display: block;
      width: 60px;
      height: 3px;
      background: linear-gradient(90deg, #8b5cf6, #ec4899, #06b6d4);
      border-radius: 9999px;
      margin: 1.25rem auto 0;
    }
  `;
  document.head.appendChild(style);
})();

/* ============================================================
   9. PROJECT CARD tilt on mouse move
   ============================================================ */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect  = card.getBoundingClientRect();
    const x     = (e.clientX - rect.left) / rect.width  - 0.5;
    const y     = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${(-y * 6).toFixed(1)}deg) rotateY(${(x * 6).toFixed(1)}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = '0.5s cubic-bezier(0.4,0,0.2,1)';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = '0.1s ease';
  });
});

/* ============================================================
  10. STAT CARDS counter animation
   ============================================================ */
(function initCounters() {
  const statNums = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const raw = el.textContent.trim();
      const num = parseFloat(raw);
      if (isNaN(num)) return;
      const suffix = raw.replace(/[0-9.]/g, '');
      const dec    = raw.includes('.') ? 1 : 0;
      let start    = 0;
      const dur    = 1200;
      const step   = 16;
      const steps  = dur / step;
      let cur      = 0;

      const timer = setInterval(() => {
        cur++;
        const val = (num * (cur / steps)).toFixed(dec);
        el.textContent = val + suffix;
        if (cur >= steps) {
          el.textContent = raw;
          clearInterval(timer);
        }
      }, step);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => observer.observe(el));
})();
