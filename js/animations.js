// Scroll-Reveal Animations Module
(function() {
  function initAnimations() {
    const animatableElements = document.querySelectorAll('[data-animate="true"]');

    if ('IntersectionObserver' in window) {
      const observerOptions = {
        root: null,
        rootMargin: '0px 0px -40px 0px', // trigger slightly before fully in view
        threshold: 0.05
      };

      const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const element = entry.target;
            const delay = element.getAttribute('data-delay');
            if (delay) {
              element.style.transitionDelay = `${delay}s`;
            }
            element.classList.add('visible');
            observer.unobserve(element);
          }
        });
      }, observerOptions);

      animatableElements.forEach(el => {
        animationObserver.observe(el);
      });

      // Force-reveal any element already in the viewport on load
      // (IntersectionObserver doesn't guarantee firing synchronously for in-view elements)
      requestAnimationFrame(() => {
        animatableElements.forEach(el => {
          const rect = el.getBoundingClientRect();
          const inView = rect.top < window.innerHeight && rect.bottom > 0;
          if (inView) {
            const delay = el.getAttribute('data-delay');
            if (delay) {
              el.style.transitionDelay = `${delay}s`;
            }
            el.classList.add('visible');
          }
        });
      });

    } else {
      // Fallback: show everything immediately
      animatableElements.forEach(el => el.classList.add('visible'));
    }
  }

  window.PortfolioAnimations = { init: initAnimations };
})();
