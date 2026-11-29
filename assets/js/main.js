(function() {
  'use strict';

  const servicesData = [
    {
      icon: '<svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      title: 'Haircut & Styling',
      description: 'Precision cuts shaped to your face and lifestyle. Includes consultation, wash, and finish.',
      price: 'On consultation'
    },
    {
      icon: '<svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 6v6l4 2"/></svg>',
      title: 'Hair Colouring',
      description: 'Full colour, root touch-ups, or custom shades using professional colour lines.',
      price: 'On consultation'
    },
    {
      icon: '<svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>',
      title: 'Hair Highlights',
      description: 'Balayage, foil highlights, or babylights for dimension and movement.',
      price: 'On consultation'
    },
    {
      icon: '<svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      title: 'Hair Spa & Treatment',
      description: 'Deep conditioning, repair, and scalp therapies to restore health and shine.',
      price: 'On consultation'
    },
    {
      icon: '<svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 6v6l4 2"/></svg>',
      title: 'Blow Dry & Styling',
      description: 'Professional blow-outs, curls, or sleek finishes for any occasion.',
      price: 'On consultation'
    },
    {
      icon: '<svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>',
      title: 'Occasion Styling',
      description: 'Up-dos, braids, and event styling tailored to your outfit and venue.',
      price: 'On consultation'
    }
  ];

  const galleryImages = [
    { src: '/crush-cut-demo/assets/images/gallery-2.jpg', alt: 'Salon interior', caption: 'Salon Interior' }
  ];

  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = navMenu.querySelectorAll('.nav-link');

    function handleScroll() {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    function toggleMenu() {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('active');
      document.body.style.overflow = isExpanded ? '' : 'hidden';
    }

    function closeMenu() {
      navToggle.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    navToggle.addEventListener('click', toggleMenu);
    navLinks.forEach(link => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  function initServices() {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;

    grid.innerHTML = servicesData.map(service => `
      <article class="service-card">
        <div class="service-icon" aria-hidden="true">${service.icon}</div>
        <h3>${service.title}</h3>
        <p>${service.description}</p>
        <p class="service-price">${service.price}</p>
      </article>
    `).join('');
  }

  function initGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    grid.innerHTML = galleryImages.map((img, index) => `
      <figure class="gallery-item" role="listitem" tabindex="0" data-index="${index}">
        <img src="${img.src}" alt="${img.alt}" loading="lazy">
      </figure>
    `).join('');

    const items = grid.querySelectorAll('.gallery-item');
    items.forEach(item => {
      item.addEventListener('click', () => openLightbox(parseInt(item.dataset.index, 10)));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(parseInt(item.dataset.index, 10));
        }
      });
    });
  }

  let currentLightboxIndex = 0;

  function openLightbox(index) {
    currentLightboxIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const img = galleryImages[index];

    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = img.caption;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';

    document.getElementById('lightboxClose').focus();
    trapFocus(lightbox);
  }

  function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  function navigateLightbox(direction) {
    currentLightboxIndex = (currentLightboxIndex + direction + galleryImages.length) % galleryImages.length;
    const img = galleryImages[currentLightboxIndex];
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = img.caption;
  }

  function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    function handleTab(e) {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }

    element.addEventListener('keydown', handleTab);
    element._trapFocusHandler = handleTab;
  }

  function releaseFocus(element) {
    if (element._trapFocusHandler) {
      element.removeEventListener('keydown', element._trapFocusHandler);
    }
  }

  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', () => navigateLightbox(-1));
    nextBtn.addEventListener('click', () => navigateLightbox(1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
    });
  }

  function initScrollAnimations() {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Clear inline styles so CSS .revealed rules can take effect
          entry.target.style.opacity = '';
          entry.target.style.transform = '';
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(
      '.about-image, .about-content, .service-card, .gallery-item, .contact-info, .contact-map'
    );

    animatedElements.forEach((el, index) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(40px)';
      el.style.transition = `opacity 600ms ease ${index * 100}ms, transform 600ms ease ${index * 100}ms`;
      observer.observe(el);
    });

    // Fallback: force reveal after 2s in case observer misses elements already in viewport
    setTimeout(() => {
      animatedElements.forEach(el => {
        if (!el.classList.contains('revealed')) {
          el.classList.add('revealed');
          el.style.opacity = '';
          el.style.transform = '';
        }
      });
    }, 2000);

    document.documentElement.classList.add('js-enabled');

    const style = document.createElement('style');
    style.textContent = `
      .js-enabled .about-image.revealed,
      .js-enabled .about-content.revealed,
      .js-enabled .service-card.revealed,
      .js-enabled .gallery-item.revealed,
      .js-enabled .contact-info.revealed,
      .js-enabled .contact-map.revealed {
        opacity: 1;
        transform: translateY(0);
      }
    `;
    document.head.appendChild(style);
  }

  function initParallax() {
    const heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;

    let ticking = false;

    function updateParallax() {
      const scrollY = window.scrollY;
      const hero = document.querySelector('.hero');
      if (!hero) return;
      const heroHeight = hero.offsetHeight;
      if (scrollY < heroHeight) {
        heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const navHeight = document.getElementById('navbar').offsetHeight;
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  function init() {
    try { initNavbar(); } catch (e) { console.error('Navbar init failed:', e); }
    try { initServices(); } catch (e) { console.error('Services init failed:', e); }
    try { initGallery(); } catch (e) { console.error('Gallery init failed:', e); }
    try { initLightbox(); } catch (e) { console.error('Lightbox init failed:', e); }
    try { initScrollAnimations(); } catch (e) { console.error('Scroll animations init failed:', e); }
    try { initParallax(); } catch (e) { console.error('Parallax init failed:', e); }
    try { initSmoothScroll(); } catch (e) { console.error('Smooth scroll init failed:', e); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();