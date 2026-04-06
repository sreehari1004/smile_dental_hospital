/* ============================================
   SMILE STYLERS — INTERACTIVE BEHAVIORS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── NAVBAR SCROLL EFFECT ─────────────────────
  const navbar = document.getElementById('navbar');

  const handleNavbarScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });


  // ─── MOBILE HAMBURGER MENU ────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  });

  // Close mobile nav on link click
  document.querySelectorAll('.mobile-nav__link, .mobile-nav__cta a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });


  // ─── SMOOTH SCROLL FOR ANCHOR LINKS ───────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  // ─── SCROLL-TRIGGERED REVEAL ANIMATIONS ───────
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Don't unobserve so elements animate once only
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-children').forEach(el => {
    revealObserver.observe(el);
  });


  // ─── TREATMENTS TOGGLE ────────────────────────
  const treatmentsToggle = document.getElementById('treatmentsToggle');
  const treatmentsMore = document.getElementById('treatmentsMore');

  if (treatmentsToggle && treatmentsMore) {
    treatmentsToggle.addEventListener('click', () => {
      treatmentsToggle.classList.toggle('active');
      treatmentsMore.classList.toggle('visible');
      treatmentsToggle.querySelector('svg') && 
        (treatmentsToggle.textContent = treatmentsToggle.classList.contains('active') ? 'Show Less' : 'More Treatments');
      
      // Re-add the SVG arrow since textContent wipes it
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      const polyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      polyline.setAttribute('points', '6 9 12 15 18 9');
      svg.appendChild(polyline);
      treatmentsToggle.appendChild(svg);

      if (treatmentsToggle.classList.contains('active')) {
        svg.style.transform = 'rotate(180deg)';
      }
    });
  }


  // ─── ANIMATED STAT COUNTERS ───────────────────
  const statNumbers = document.querySelectorAll('.stat-item__number');
  let statsAnimated = false;

  const animateCountUp = (el) => {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      el.textContent = current + '+';

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + '+';
      }
    };

    requestAnimationFrame(step);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        statNumbers.forEach(num => animateCountUp(num));
        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.getElementById('stats');
  if (statsSection) {
    statsObserver.observe(statsSection);
  }


  // ─── ACTIVE NAV LINK ON SCROLL ────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar__link');

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });


  // ─── APPOINTMENT FORM HANDLING ────────────────
  const form = document.getElementById('appointmentForm');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const data = Object.fromEntries(formData);

      // Show confirmation
      const submitBtn = form.querySelector('.btn-primary');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = '✓ Request Sent!';
      submitBtn.style.background = '#25D366';
      submitBtn.style.boxShadow = '0 4px 16px rgba(37, 211, 102, 0.3)';

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        submitBtn.style.boxShadow = '';
        form.reset();
      }, 3000);
    });
  }


  // ─── CAREER FORM HANDLING ─────────────────────
  const careerForm = document.getElementById('careerForm');

  if (careerForm) {
    careerForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = careerForm.querySelector('.btn-primary');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = '✓ Application Submitted!';
      submitBtn.style.background = '#25D366';
      submitBtn.style.boxShadow = '0 4px 16px rgba(37, 211, 102, 0.3)';

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        submitBtn.style.boxShadow = '';
        careerForm.reset();
      }, 3000);
    });
  }


  // ─── NAVBAR LINK DROPDOWN CLOSE ON OUTSIDE CLICK ───
  document.addEventListener('click', (e) => {
    const dropdown = document.querySelector('.navbar__dropdown');
    if (dropdown && !dropdown.contains(e.target)) {
      // CSS :hover handles this, but helps with mobile touch
    }
  });


  // ─── LAZY LOAD IMAGES (native + fallback) ────
  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading supported, images already have loading="lazy"
  } else {
    // Fallback for older browsers
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const lazyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.src; // Trigger load
          lazyObserver.unobserve(img);
        }
      });
    });

    lazyImages.forEach(img => lazyObserver.observe(img));
  }


  // ─── PARALLAX EFFECT ON DENTAL TOURISM BG ────
  const tourismSection = document.querySelector('.dental-tourism');

  if (tourismSection && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const rect = tourismSection.getBoundingClientRect();
      const speed = 0.3;

      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (rect.top - window.innerHeight) * speed;
        const bg = tourismSection.querySelector('.dental-tourism__bg img');
        if (bg) {
          bg.style.transform = `translateY(${offset}px) scale(1.1)`;
        }
      }
    }, { passive: true });
  }

});
