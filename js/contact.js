
// Contact Form Handling Module
(function() {
  function initContact() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');

    if (!form || !feedback) return;

    form.addEventListener('submit', async function(e) {
      e.preventDefault();

      // Gather input values
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      // Validate fields
      if (!name || !email || !message) {
        showFeedback('Please fill out all fields.', 'error');
        return;
      }

      if (!validateEmail(email)) {
        showFeedback('Please provide a valid email address.', 'error');
        return;
      }

      showFeedback('Sending message...', 'info');

      // Your Formspree endpoint
      const endpoint = 'https://formspree.io/f/moewpool';

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            message: message
          })
        });

        if (response.ok) {
          showFeedback(
            'Thank you! Your message has been sent successfully.',
            'success'
          );
          form.reset();
        } else {
          const result = await response.json().catch(() => ({}));

          showFeedback(
            result.errors?.map(error => error.message).join(', ') ||
            'Oops! Something went wrong. Please try again.',
            'error'
          );
        }

      } catch (error) {
        console.error('Contact form error:', error);

        showFeedback(
          'Connection failed. Please check your internet and try again.',
          'error'
        );
      }
    });

    function showFeedback(msg, type) {
      feedback.textContent = msg;
      feedback.className = 'form-feedback';

      if (type) {
        feedback.classList.add(type);
      }
    }

    function validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email);
    }
  }

  // Export to global scope
  window.PortfolioContact = {
    init: initContact
  };
})();
