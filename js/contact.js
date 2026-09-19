// Contact Form Handling Module
(function() {
  function initContact() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');

    if (!form || !feedback) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();

      // Gather input values
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      // Simple Validation
      if (!name || !email || !message) {
        showFeedback('Please fill out all fields.', 'error');
        return;
      }

      if (!validateEmail(email)) {
        showFeedback('Please provide a valid email address.', 'error');
        return;
      }

      showFeedback('Sending message...', 'info');

      // Formspree Endpoint Configuration
      // User can replace 'YOUR_FORMSPREE_ENDPOINT' with their own URL (e.g., https://formspree.io/f/xoq...)
      const endpoint = 'YOUR_FORMSPREE_ENDPOINT';

      if (endpoint === 'YOUR_FORMSPREE_ENDPOINT') {
        // Mock success for offline testing / visual feedback
        setTimeout(() => {
          showFeedback('Thank you! Your message has been sent successfully (Sandbox Mode).', 'success');
          form.reset();
        }, 1200);
        return;
      }

      // Live Fetch Request
      fetch(endpoint, {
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
      })
      .then(response => {
        if (response.ok) {
          showFeedback('Thank you! Your message has been sent successfully.', 'success');
          form.reset();
        } else {
          showFeedback('Oops! There was a problem submitting your form. Please try again.', 'error');
        }
      })
      .catch(error => {
        showFeedback('Error: Connection failed. Please check your internet connection.', 'error');
      });
    });

    function showFeedback(msg, type) {
      feedback.textContent = msg;
      feedback.className = 'form-feedback'; // reset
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
