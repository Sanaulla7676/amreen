(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progress = document.querySelector('.scroll-progress span');
  const header = document.querySelector('.site-header');
  // Native adaptations of React Bits Blur Text, Animated Content and Fade Content.
  // https://reactbits.dev/text-animations/blur-text
  // https://reactbits.dev/animations/animated-content
  // https://reactbits.dev/animations/fade-content
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduce && 'IntersectionObserver' in window && Element.prototype.animate) {
    const easing = 'cubic-bezier(.22, 1, .36, 1)';
    const playing = new Set();

    function reveal(element, frames, duration, delay = 0) {
      const animation = element.animate(frames, { duration, delay, easing, fill: 'backwards' });
      playing.add(animation);
      animation.onfinish = animation.oncancel = () => playing.delete(animation);
    }

    function blurText(heading) {
      const frames = [
        { opacity: 0, filter: 'blur(5px)', translate: '0 12px' },
        { opacity: 1, filter: 'blur(0px)', translate: '0 0' }
      ];
      // Preserve existing line breaks, styled words, and the original accessible name.
      if (heading.children.length || heading.matches('.course-mobile-details h2')) {
        reveal(heading, frames, 540);
        return;
      }
      const label = heading.textContent.trim();
      heading.setAttribute('aria-label', label);
      const words = label.split(/\s+/).map(word => {
        const span = document.createElement('span');
        span.className = 'reveal-word';
        span.setAttribute('aria-hidden', 'true');
        span.textContent = word;
        return span;
      });
      heading.replaceChildren();
      words.forEach((word, index) => {
        if (index) heading.append(' ');
        heading.append(word);
        reveal(word, frames, 480, Math.min(index * 48, 290));
      });
    }

    const titles = 'main .page-hero h1, main h2:not(#dialog-title), .course-desktop-focus';
    const photos = '.course-desktop-portrait, .course-mobile-photo, .page-hero__visual, .split-feature__image, .student-grid figure';
    const items = [
      '[data-reveal]', '[data-stagger] > *', '.career-description', '.benefit-item',
      '.academy-row', '.why-item', '.program-banner', '.film-card', '.films-footer',
      '.instagram-live', '.review-quote-grid blockquote', '.page-course-card',
      '.featured-course', '.course-investment', '.contact-panel', '.map-panel',
      '.faq-item', '.article-card', '.page-cta', '.program-offer-cell',
      '.course-mobile-metrics', '.course-desktop-fees', '.course-mobile-certificate',
      '.course-desktop-certificate', '.course-mobile-cta', '.course-desktop-cta',
      '.course-answer table', '.hero-book', '.mobile-hero-phrase', '.page-hero__actions'
    ].join(',');
    const observer = new IntersectionObserver(entries => {
      const groups = new Map();
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        observer.unobserve(element);
        if (preference.matches || element.matches(':focus-within')) continue;
        if (element.matches(titles)) {
          blurText(element);
          continue;
        }
        const parent = element.parentElement;
        const index = groups.get(parent) || 0;
        groups.set(parent, index + 1);
        const delay = Math.min(index * 65, 195);
        if (element.matches(photos)) {
          reveal(element, [
            { opacity: 0, scale: '.965', translate: '0 16px' },
            { opacity: 1, scale: '1', translate: '0 0' }
          ], 680, delay);
        } else {
          reveal(element, [
            { opacity: 0, translate: '0 15px' },
            { opacity: 1, translate: '0 0' }
          ], 490, delay);
        }
      }
    }, { rootMargin: '0px 0px -3% 0px' });

    document.querySelectorAll([titles, photos, items].join(',')).forEach(element => {
      // Animate headings independently of their containers.
      if (element.querySelector('h1, h2')) {
        element.querySelectorAll(':scope > p, :scope > ul').forEach(child => observer.observe(child));
      } else {
        observer.observe(element);
      }
    });

    if (window.matchMedia('(max-width: 650px)').matches) {
      document.querySelectorAll('#hero-title .hero-title-word, #hero-title .hero-title-academy')
        .forEach((line, index) => reveal(line, [
          { opacity: 0, filter: 'blur(4px)', translate: '0 10px' },
          { opacity: 1, filter: 'blur(0px)', translate: '0 0' }
        ], 560, index * 85));
    }
    preference.addEventListener('change', () => {
      if (preference.matches) {
        observer.disconnect();
        playing.forEach(animation => animation.cancel());
      }
    });
  }
  let raf = 0;
  const updateScroll = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (progress) progress.style.width = (ratio * 100) + '%';
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
    document.documentElement.style.setProperty('--scroll-progress', ratio.toFixed(4));
  };
  window.addEventListener('scroll', () => {
    if (!raf) raf = requestAnimationFrame(updateScroll);
  }, { passive: true });
  updateScroll();
  if (!reduce && window.matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.course-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const r = card.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width - .5;
        const y = (event.clientY - r.top) / r.height - .5;
        card.style.setProperty('--tilt-x', (-y * 3.2) + 'deg');
        card.style.setProperty('--tilt-y', (x * 3.2) + 'deg');
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      });
    });
  }
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.primary-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.split('#')[0] === current) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
})();
