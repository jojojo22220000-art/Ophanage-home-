// ============================================================
// GREEN PASTURE & HOME INITIATIVE — JavaScript
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ===== NAV SCROLL EFFECT =====
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 60);
  });

  // ===== MOBILE BURGER MENU =====
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = nav.offsetHeight + 16;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ===== FADE-IN ON SCROLL =====
  const fadeEls = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  fadeEls.forEach(el => observer.observe(el));

  // ===== SERVICE ITEMS STAGGERED ANIMATION =====
  const serviceItems = document.querySelectorAll('.service-item');
  const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 120);
        serviceObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  serviceItems.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    serviceObserver.observe(el);
  });

  // ===== COUNTING ANIMATION FOR STATS =====
  const statNums = document.querySelectorAll('.stat__num[data-count]');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        let start = 0;
        const duration = 2000;
        const step = Math.ceil(target / (duration / 16));
        const timer = setInterval(() => {
          start += step;
          if (start >= target) {
            el.textContent = target;
            clearInterval(timer);
          } else {
            el.textContent = start;
          }
        }, 16);
        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => countObserver.observe(el));

  // ===== COPY ACCOUNT NUMBER =====
  window.copyAccount = function () {
    const accountNum = '0037524083';
    const note = document.getElementById('copyNote');
    if (navigator.clipboard) {
      navigator.clipboard.writeText(accountNum).then(() => {
        note.textContent = '✓ Account number copied to clipboard!';
        setTimeout(() => { note.textContent = ''; }, 3000);
      });
    } else {
      // Fallback
      const el = document.createElement('textarea');
      el.value = accountNum;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      note.textContent = '✓ Account number copied!';
      setTimeout(() => { note.textContent = ''; }, 3000);
    }
  };

  // ===== CONTACT FORM =====
  window.handleContact = function (e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const msg = document.getElementById('formSuccess');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
      msg.textContent = '✓ Message sent! We will get back to you shortly. God bless you! 💚';
      btn.textContent = 'Send Message 💚';
      btn.disabled = false;
      e.target.reset();
    }, 1600);
  };

  // ===== GALLERY LIGHTBOX (simple) =====
  const galleryImgs = document.querySelectorAll('.gallery__item:not(.gallery__item--placeholder) .gallery__img');

  const lightbox = document.createElement('div');
  lightbox.style.cssText = `
    display:none; position:fixed; inset:0; background:rgba(0,0,0,0.9);
    z-index:9999; align-items:center; justify-content:center; cursor:pointer;
  `;
  const lbImg = document.createElement('img');
  lbImg.style.cssText = 'max-width:90vw; max-height:90vh; border-radius:12px; object-fit:contain;';
  lightbox.appendChild(lbImg);
  document.body.appendChild(lightbox);

  galleryImgs.forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
      lbImg.src = img.src;
      lightbox.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    });
  });

  lightbox.addEventListener('click', () => {
    lightbox.style.display = 'none';
    document.body.style.overflow = '';
  });

  // ===== ACTIVE NAV HIGHLIGHT ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav__links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkEls.forEach(link => {
          const isActive = link.getAttribute('href') === `#${entry.target.id}`;
          link.style.color = isActive ? 'var(--green-pale, #81C784)' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

});
