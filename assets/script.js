// ===== AtlasVoyage Script =====
document.addEventListener('DOMContentLoaded', () => {
  // --- Navbar scroll effect ---
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        closeMobileMenu();
      }
    });
  });

  // --- Mobile menu ---
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('active');
    navbar.classList.remove('mobile-open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active');
    navbar.classList.toggle('mobile-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // --- Scrollspy ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // --- FAQ Accordion ---
  document.querySelectorAll('.faq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      // Toggle clicked
      if (!isOpen) item.classList.add('open');
    });
    // Keyboard accessibility
    btn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });

  // --- Form Validation ---
  const form = document.getElementById('booking-form');
  const toast = document.getElementById('toast');

  function showError(field, msg) {
    field.classList.add('error');
    const errEl = field.parentElement.querySelector('.error-msg');
    if (errEl) { errEl.textContent = msg; errEl.style.display = 'block'; }
  }

  function clearErrors() {
    form.querySelectorAll('.form-input').forEach(f => f.classList.remove('error'));
    form.querySelectorAll('.error-msg').forEach(e => { e.style.display = 'none'; });
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearErrors();
    let valid = true;
    const name = form.querySelector('#field-name');
    const email = form.querySelector('#field-email');
    const dest = form.querySelector('#field-destination');
    const travelers = form.querySelector('#field-travelers');
    const budget = form.querySelector('#field-budget');

    if (!name.value.trim()) { showError(name, 'Please enter your name'); valid = false; }
    if (!email.value.trim()) { showError(email, 'Please enter your email'); valid = false; }
    else if (!validateEmail(email.value)) { showError(email, 'Please enter a valid email'); valid = false; }
    if (!dest.value) { showError(dest, 'Please select a destination'); valid = false; }
    if (!travelers.value || travelers.value < 1) { showError(travelers, 'Enter number of travelers'); valid = false; }
    if (!budget.value) { showError(budget, 'Please select a budget range'); valid = false; }

    if (valid) {
      // Show success toast
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 4000);
      form.reset();
    } else {
      const firstError = form.querySelector('.form-input.error');
      if (firstError) firstError.focus();
    }
  });

  // --- Scroll animations ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // --- Show More Destinations ---
  const moreDestGrid = document.getElementById('more-destinations');
  const showMoreBtn = document.getElementById('show-more-dest');

  window.toggleDestinations = function () {
    const isHidden = !moreDestGrid.classList.contains('visible');
    if (isHidden) {
      moreDestGrid.classList.add('visible');
      showMoreBtn.classList.add('expanded');
      showMoreBtn.querySelector('span').textContent = 'Show Less';
      // Re-observe newly visible fade-up cards
      moreDestGrid.querySelectorAll('.fade-up').forEach(el => {
        observer.observe(el);
      });
      // Smooth scroll to show the new cards
      setTimeout(() => {
        moreDestGrid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 50);
    } else {
      moreDestGrid.classList.remove('visible');
      showMoreBtn.classList.remove('expanded');
      showMoreBtn.querySelector('span').textContent = 'Show More Destinations';
      // Scroll back to the destinations section top
      document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
    }
  };

  // --- Booking Modal ---
  const modal = document.getElementById('booking-modal');
  const modalForm = document.getElementById('modal-booking-form');

  window.openBookingModal = function () {
    closeMobileMenu();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeBookingModal = function () {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  // Close on overlay click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeBookingModal();
  });

  // Close on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeBookingModal();
    }
  });

  // Modal form validation
  function showModalError(field, msg) {
    field.classList.add('error');
    const errEl = field.parentElement.querySelector('.error-msg');
    if (errEl) { errEl.textContent = msg; errEl.style.display = 'block'; }
  }

  function clearModalErrors() {
    modalForm.querySelectorAll('.form-input').forEach(f => f.classList.remove('error'));
    modalForm.querySelectorAll('.error-msg').forEach(e => { e.style.display = 'none'; });
  }

  modalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearModalErrors();
    let valid = true;
    const name = modalForm.querySelector('#modal-name');
    const email = modalForm.querySelector('#modal-email');
    const dest = modalForm.querySelector('#modal-destination');
    const travelers = modalForm.querySelector('#modal-travelers');
    const budget = modalForm.querySelector('#modal-budget');

    if (!name.value.trim()) { showModalError(name, 'Please enter your name'); valid = false; }
    if (!email.value.trim()) { showModalError(email, 'Please enter your email'); valid = false; }
    else if (!validateEmail(email.value)) { showModalError(email, 'Please enter a valid email'); valid = false; }
    if (!dest.value) { showModalError(dest, 'Please select a destination'); valid = false; }
    if (!travelers.value || travelers.value < 1) { showModalError(travelers, 'Enter number of travelers'); valid = false; }
    if (!budget.value) { showModalError(budget, 'Please select a budget range'); valid = false; }

    if (valid) {
      closeBookingModal();
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 4000);
      modalForm.reset();
    } else {
      const firstError = modalForm.querySelector('.form-input.error');
      if (firstError) firstError.focus();
    }
  });
});
