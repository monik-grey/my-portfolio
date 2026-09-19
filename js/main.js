// Main Entry Point
document.documentElement.classList.add('js-enabled');

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. Initialize Scroll Animations
  if (window.PortfolioAnimations) {
    window.PortfolioAnimations.init();
  }

  // 3. Initialize Sticky Navigation & Scrollspy
  if (window.PortfolioNav) {
    window.PortfolioNav.init();
  }

  // 4. Initialize Contact Form Validator
  if (window.PortfolioContact) {
    window.PortfolioContact.init();
  }

  // 5. Initialize Theme Toggle
  if (window.PortfolioTheme) {
    window.PortfolioTheme.init();
  }
});
