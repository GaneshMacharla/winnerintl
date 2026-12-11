document.addEventListener('DOMContentLoaded', () => {
  const PRODUCTS = [
    'General Enquiry / Custom Solution',
    'Product Catalogue Request',
    'Technical Datasheet Request',
    'Stairway Mobile Scaffold',
    'Integral Mobile Scaffold',
    'Single Width Mobile Scaffold',
    'Double Width Mobile Scaffold',
    'Folding Scaffold',
    'Cantilever Scaffolds',
    'Bridge Way Mobile Scaffold',
    'Warehouse Mobile Platform Ladders',
    'Tiltable Telescopic Tower Ladder',
    'Self-Supporting Extension Ladders',
    'Hydraulic Ladders',
    'Industrial & Step Ladders',
  ];

  // Fill every product <select>
  document.querySelectorAll('.product-select').forEach((sel) => {
    PRODUCTS.forEach((p) => sel.add(new Option(p, p)));
  });

  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Sticky nav shadow
  const nav = document.getElementById('siteNav');
  const onScroll = () => nav && nav.classList.toggle('is-scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile drawer
  const burger = document.getElementById('burger');
  const drawer = document.getElementById('drawer');
  const setDrawer = (open) => {
    if (!drawer || !burger) return;
    drawer.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger?.addEventListener('click', () => setDrawer(drawer.hidden));
  drawer?.querySelectorAll('[data-close-drawer], .drawer__panel > a').forEach((el) =>
    el.addEventListener('click', () => setDrawer(false))
  );

  // Product filters
  const filters = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.product-card');
  const applyFilter = (value) => {
    filters.forEach((b) => {
      const on = b.dataset.filter === value;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    cards.forEach((c) => { c.hidden = value !== 'all' && c.dataset.category !== value; });
  };
  filters.forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
  document.querySelectorAll('[data-filter-link]').forEach((a) =>
    a.addEventListener('click', () => applyFilter(a.dataset.filterLink))
  );

  // FAQ accordion (one open at a time)
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      items.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-a').hidden = true;
      });
      if (willOpen) {
        item.classList.add('is-open');
        q.setAttribute('aria-expanded', 'true');
        a.hidden = false;
      }
    });
  });

  // Enquiry modal
  const modal = document.getElementById('enquiryModal');
  const modalForm = document.getElementById('modalForm');
  let lastFocus = null;
  const openModal = (product) => {
    lastFocus = document.activeElement;
    if (product && modalForm) modalForm.product.value = product;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => modalForm?.fullName.focus(), 50);
  };
  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    lastFocus?.focus();
  };
  document.querySelectorAll('[data-open-modal]').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      setDrawer(false);
      openModal(btn.dataset.product);
    })
  );
  modal?.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (modal && !modal.hidden) closeModal();
    if (drawer && !drawer.hidden) setDrawer(false);
  });

  // Every enquiry goes to WhatsApp: build the message and open the chat
  const WHATSAPP_NUMBER = '918374049966';
  const handleForm = (form) => {
    if (!form) return;
    const feedback = form.querySelector('.form-feedback');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      feedback.className = 'form-feedback';
      const name = form.fullName.value.trim();
      if (!name) {
        feedback.classList.add('is-error');
        feedback.textContent = 'Please enter your name.';
        form.fullName.focus();
        return;
      }
      const company = form.company ? form.company.value.trim() : '';
      const message = form.message.value.trim();
      const lines = [
        'Hello Winner International,',
        '',
        `Name: ${name}`,
        company ? `Company: ${company}` : null,
        `Product: ${form.product.value}`,
        message ? `Details: ${message}` : null,
      ].filter((l) => l !== null);
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
      const win = window.open(url, '_blank');
      if (win) win.opener = null;
      else window.location.href = url;
      feedback.classList.add('is-success');
      feedback.textContent = 'Opening WhatsApp… tap Send there to reach our team.';
      form.reset();
    });
  };
  handleForm(document.getElementById('enquiryForm'));
  handleForm(modalForm);

  // Count-up numbers
  const counters = document.querySelectorAll('[data-count]');
  const runCount = (el) => {
    const target = Number(el.dataset.count);
    const start = performance.now();
    const step = (t) => {
      const p = Math.min((t - start) / 1400, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Reveal on scroll
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.dataset.count) runCount(el);
        else el.classList.add('is-visible');
        io.unobserve(el);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      io.observe(el);
    });
    counters.forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    counters.forEach((el) => { el.textContent = el.dataset.count; });
  }
});
