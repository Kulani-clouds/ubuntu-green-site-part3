/* assets/js/part3.js
   Interactivity: accordion, tabs, lightbox, dynamic content/search, map init, and form validation.
   Drop into assets/js/part3.js and include <script src="assets/js/part3.js" defer></script> in pages.
*/

(function () {
  'use strict';

  /* -------------------- Utilities -------------------- */
  function debounce(fn, wait = 250) {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  function qs(selector, root = document) { return root.querySelector(selector); }
  function qsa(selector, root = document) { return Array.from(root.querySelectorAll(selector)); }

  /* -------------------- Accordion -------------------- */
  function initAccordion() {
    qsa('[data-accordion]').forEach(btn => {
      btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') === 'true' ? 'true' : 'false');
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-accordion');
        const panel = document.getElementById(id);
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!isOpen));
        if (panel) panel.hidden = isOpen;
      });
      // ensure proper initial state
      const id = btn.getAttribute('data-accordion');
      const panel = document.getElementById(id);
      if (panel && panel.hidden === undefined) panel.hidden = true;
    });
  }

  /* -------------------- Tabs -------------------- */
  function initTabs() {
    qsa('[data-tab-group]').forEach(group => {
      const buttons = qsa('[data-tab-target]', group);
      const panels = qsa('.tab-panel', group);
      // first set default
      if (buttons.length && panels.length) {
        buttons.forEach((b, i) => {
          b.addEventListener('click', () => {
            buttons.forEach(x => x.classList.remove('active'));
            panels.forEach(p => p.hidden = true);
            b.classList.add('active');
            const target = b.getAttribute('data-tab-target');
            const panel = group.querySelector('#' + target);
            if (panel) panel.hidden = false;
          });
        });
        // open first tab if none active
        if (!group.querySelector('[data-tab-target].active')) {
          buttons[0].classList.add('active');
          const t = buttons[0].getAttribute('data-tab-target');
          const p = group.querySelector('#' + t);
          if (p) p.hidden = false;
        }
      }
    });
  }

  /* -------------------- Gallery Lightbox -------------------- */
  function initLightbox() {
    const gallery = qs('.gallery');
    if (!gallery) return;

    // Create modal once
    let modal = qs('.lg-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'lg-modal';
      modal.innerHTML = '<button class="lg-close" aria-label="Close">✕</button><div class="lg-inner"><img class="lg-img" alt=""><div class="lg-caption" role="status" aria-live="polite"></div></div>';
      document.body.appendChild(modal);

      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('lg-close')) {
          modal.classList.remove('open');
        }
      });
      // close on Esc
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) modal.classList.remove('open');
      });
    }

    qsa('.gallery img').forEach(img => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => {
        const large = img.dataset.large || img.src;
        const alt = img.alt || '';
        qs('.lg-img', modal).src = large;
        qs('.lg-img', modal).alt = alt;
        qs('.lg-caption', modal).textContent = alt;
        modal.classList.add('open');
      });
    });
  }

  /* -------------------- Dynamic content & Search -------------------- */
  function initDynamicSearch() {
    const container = qs('.dynamic-list');
    const searchInput = qs('#search');
    if (!container) return;

    // Example dataset (replace with dynamic fetch if needed)
    const items = [
      {id:1, title:'Community Clean-Up', tag:'workshop', excerpt:'Local clean-up and recycling drive.'},
      {id:2, title:'Solar Kit Pilot', tag:'solar', excerpt:'Affordable solar kit distribution pilot.'},
      {id:3, title:'School Eco-Club', tag:'schools', excerpt:'Student-driven recycling and gardening.'}
    ];

    function render(list) {
      container.innerHTML = list.map(i => (
        `<article class="dynamic-item" data-id="${i.id}" data-tag="${i.tag}">
          <h3>${i.title}</h3>
          <p class="meta">${i.tag}</p>
          <p>${i.excerpt}</p>
        </article>`
      )).join('');
    }

    render(items);

    if (searchInput) {
      searchInput.addEventListener('input', debounce(e => {
        const q = e.target.value.trim().toLowerCase();
        if (!q) { render(items); return; }
        const filtered = items.filter(i => i.title.toLowerCase().includes(q) || i.tag.includes(q) || i.excerpt.toLowerCase().includes(q));
        render(filtered);
      }, 200));
    }
  }

  /* -------------------- Leaflet Map Init -------------------- */
  function initMap() {
    // Only run if Leaflet loaded and map element present
    if (typeof L === 'undefined') return;
    const mapEl = qs('#map');
    if (!mapEl) return;

    const lat = parseFloat(mapEl.dataset.lat) || -26.2041;
    const lng = parseFloat(mapEl.dataset.lng) || 28.0473;
    const zoom = parseInt(mapEl.dataset.zoom) || 11;

    // If map was previously initialized on this element, try to remove/cleanup
    try {
      if (mapEl._leaflet_id) {
        // remove existing map (this is a safe attempt)
        mapEl._leaflet_id = null;
      }
    } catch (e) {}

    const map = L.map('map', { scrollWheelZoom: false }).setView([lat, lng], zoom);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(map);

    const marker = L.marker([lat, lng]).addTo(map);
    marker.bindPopup('<strong>Ubuntu Green Solutions</strong><br/>Approximate location.').openPopup();
    // expose map for possible later use
    window.UGS_map = map;
  }

  /* -------------------- Form Validation (Enquiry) -------------------- */
  function initEnquiryForm() {
    const form = qs('#enquiry-form');
    if (!form) return;

    // Ensure a result container exists
    if (!qs('#enquiry-result')) {
      const resultEl = document.createElement('section');
      resultEl.id = 'enquiry-result';
      resultEl.className = 'hidden';
      resultEl.innerHTML = '<h2>Suggested Response</h2><p id="enquiry-response"></p>';
      form.insertAdjacentElement('afterend', resultEl);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const required = Array.from(form.querySelectorAll('[required]'));
      let ok = true;
      required.forEach(field => {
        const wrapper = field.closest('.field') || field.parentElement;
        let error = wrapper.querySelector('.error');
        if (!error) { error = document.createElement('div'); error.className = 'error'; wrapper.appendChild(error); }
        if (!field.value.trim()) { ok = false; error.textContent = 'This field is required.'; } else { error.textContent = ''; }
      });
      if (!ok) return;

      // Simulate processing and show response
      const name = form.querySelector('[name="name"]') ? form.querySelector('[name="name"]').value : 'Friend';
      const type = form.querySelector('[name="type"]') ? form.querySelector('[name="type"]').value : 'enquiry';
      const respEl = qs('#enquiry-response');
      respEl.textContent = `Thanks ${name}. We received your ${type} and will contact you soon.`;
      qs('#enquiry-result').classList.remove('hidden');
      form.reset();
    });
  }

  /* -------------------- Form Validation (Contact) -------------------- */
  function initContactForm() {
    const form = qs('#contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const required = Array.from(form.querySelectorAll('[required]'));
      let ok = true;
      required.forEach(field => {
        const wrapper = field.closest('.field') || field.parentElement;
        let error = wrapper.querySelector('.error');
        if (!error) { error = document.createElement('div'); error.className = 'error'; wrapper.appendChild(error); }
        if (!field.value.trim()) { ok = false; error.textContent = 'This field is required.'; }
        else if (field.type === 'email' && !/^\S+@\S+\.\S+$/.test(field.value)) { ok = false; error.textContent = 'Enter a valid email.'; }
        else { error.textContent = ''; }
      });
      if (!ok) return;

      // Compose mailto fallback (user's email client)
      const recipient = form.dataset.recipient || 'info@ubuntugreen.org';
      const subject = encodeURIComponent('Website contact: ' + (form.querySelector('[name="type"]') ? form.querySelector('[name="type"]').value : 'General'));
      const bodyParts = [];
      ['name','email','type','message'].forEach(n => {
        const el = form.querySelector(`[name="${n}"]`);
        if (el) bodyParts.push(`${n.charAt(0).toUpperCase() + n.slice(1)}: ${el.value}`);
      });
      const body = encodeURIComponent(bodyParts.join('\n\n'));
      // open mailto
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  }

  /* -------------------- Init on DOM ready -------------------- */
  function onReady() {
    initAccordion();
    initTabs();
    initLightbox();
    initDynamicSearch();

    // init map only if Leaflet present, but we attempt after short delay in case deferred load
    if (typeof L !== 'undefined' && qs('#map')) {
      initMap();
    } else {
      // wait briefly for Leaflet if it's loaded with defer
      let attempts = 0;
      const t = setInterval(() => {
        attempts++;
        if (typeof L !== 'undefined') {
          clearInterval(t);
          if (qs('#map')) initMap();
        }
        if (attempts > 40) clearInterval(t);
      }, 150);
    }

    initEnquiryForm();
    initContactForm();
  }

  if (document.readyState !== 'loading') onReady();
  else document.addEventListener('DOMContentLoaded', onReady);

})();

