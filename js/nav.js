// Navigation & Scrollspy Module
(function() {
  function initNav() {
    const header = document.querySelector('.header');
    const menuToggle = document.getElementById('menuToggle');
    const navLinksContainer = document.getElementById('navLinks');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // 1. Sticky Header scroll behavior
    function handleScroll() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    // 2. Mobile Menu Toggle
    if (menuToggle && navLinksContainer) {
      menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('open');
        navLinksContainer.classList.toggle('open');
        // Prevent body scrolling when mobile menu is open
        document.body.style.overflow = navLinksContainer.classList.contains('open') ? 'hidden' : '';
      });

      // Close menu when clicking a link
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          menuToggle.classList.remove('open');
          navLinksContainer.classList.remove('open');
          document.body.style.overflow = '';
        });
      });
    }

    // 3. Scrollspy active link highlighter
    function scrollSpy() {
      const scrollPosition = window.scrollY + 120; // offset for header height

      sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPosition >= top && scrollPosition < top + height) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }

    window.addEventListener('scroll', scrollSpy);
    scrollSpy(); // Initial check
  }

  // Export to global scope
  window.PortfolioNav = {
    init: initNav
  };
})();
