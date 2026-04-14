document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu');
  const navMenu = document.querySelector('.nav-menu');

  mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
  });

  // Close mobile menu when a link is clicked
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
      link.addEventListener('click', () => {
          if (navMenu.classList.contains('active')) {
              navMenu.classList.remove('active');
          }
      });
  });

  // --- Header Scroll Effect ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
          navbar.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.2)';
      } else {
          navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
      }
  });

  // --- Scroll Spy for Navigation ---
  const sections = document.querySelectorAll('section');
  
  window.addEventListener('scroll', () => {
      let current = '';
      const offset = 100; // Account for fixed header

      sections.forEach(section => {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.clientHeight;
          if (scrollY >= (sectionTop - offset)) {
              current = section.getAttribute('id');
          }
      });

      navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${current}`) {
              link.classList.add('active');
          }
      });
  });

  // --- Accordion Logic for Domain Section ---
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
      header.addEventListener('click', function() {
          // Toggle active class on header
          this.classList.toggle('active');

          // Get the associated content panel
          const content = this.nextElementSibling;

          // Toggle max-height for animation
          if (content.style.maxHeight) {
              content.style.maxHeight = null;
          } else {
              content.style.maxHeight = content.scrollHeight + "px";
          }
      });
  });

  // --- Form Submission (Mock) ---
  const contactForm = document.getElementById('contact-form');
  if(contactForm) {
      contactForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const submitBtn = contactForm.querySelector('button[type="submit"]');
          const originalText = submitBtn.innerHTML;
          
          submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
          submitBtn.disabled = true;

          // Mock api call delay
          setTimeout(() => {
              submitBtn.innerHTML = 'Message Sent! <i class="fa-solid fa-check"></i>';
              submitBtn.style.backgroundColor = 'var(--pale-sage)';
              submitBtn.style.color = 'var(--primary-green)';
              contactForm.reset();

              setTimeout(() => {
                  submitBtn.innerHTML = originalText;
                  submitBtn.disabled = false;
                  submitBtn.style.backgroundColor = '';
                  submitBtn.style.color = '';
              }, 3000);
          }, 1500);
      });
  }
});
