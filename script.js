document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileDrawer.hidden = isExpanded;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  // Product Category Filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      productCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  // Pre-select product in Enquiry form when clicking "Request Quote" on a product card
  const productSelect = document.getElementById('productSelect');
  document.querySelectorAll('.card-link[data-product]').forEach((link) => {
    link.addEventListener('click', () => {
      if (!productSelect) return;
      const targetProduct = link.dataset.product;
      const optionExists = Array.from(productSelect.options).some(
        (opt) => opt.value === targetProduct
      );
      if (optionExists) {
        productSelect.value = targetProduct;
      }
    });
  });

  // FAQ Accordion
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;
      const icon = trigger.querySelector('.faq-icon');

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      if (panel) panel.hidden = isExpanded;
      if (icon) icon.textContent = isExpanded ? '+' : '−';
    });
  });

  // Enquiry Form Validation & Feedback
  const enquiryForm = document.getElementById('enquiryForm');
  const formFeedback = document.getElementById('formFeedback');

  if (enquiryForm && formFeedback) {
    enquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();
      formFeedback.className = 'form-feedback';
      formFeedback.textContent = '';

      const fullName = enquiryForm.fullName.value.trim();
      const phone = enquiryForm.phone.value.trim();
      const email = enquiryForm.email.value.trim();
      const product = enquiryForm.productSelect.value;
      const message = enquiryForm.message.value.trim();

      if (!fullName || !phone || !email || !message) {
        formFeedback.classList.add('error');
        formFeedback.textContent = 'Please fill in all required fields (*).';
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formFeedback.classList.add('error');
        formFeedback.textContent = 'Please enter a valid email address.';
        return;
      }

      formFeedback.classList.add('success');
      formFeedback.textContent = `Thank you, ${fullName}. Your enquiry for "${product}" has been prepared. Our Secunderabad sales team will reach out via ${email} or ${phone}.`;
      enquiryForm.reset();
    });
  }
});
