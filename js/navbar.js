/* ============================================================
   GlobalKart — Navbar, Search & Currency JS
   ============================================================ */

(function () {
  'use strict';

  /* ── Sticky Navbar ── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  /* ── Mobile Menu ── */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && !mobileNav.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ── Active Nav Link ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage) && currentPage !== '') {
      link.classList.add('active');
    }
    if (currentPage === '' && href === 'index.html') {
      link.classList.add('active');
    }
  });

  /* ── Currency Switcher in Navbar ── */
  const currSelect = document.getElementById('nav-currency');
  if (currSelect) {
    currSelect.value = gkGetCurrency();
    currSelect.addEventListener('change', () => {
      gkSetCurrency(currSelect.value);
      refreshAllPrices();
    });
  }

  /* ── Update all prices on page ── */
  function refreshAllPrices() {
    const cur = gkGetCurrency();
    document.querySelectorAll('[data-inr]').forEach(el => {
      const inr = parseFloat(el.dataset.inr);
      if (!isNaN(inr)) {
        el.textContent = gkFormatPrice(inr, cur);
      }
    });
  }

  // Update prices when currency changes
  document.addEventListener('gk:currency-changed', refreshAllPrices);

  // Init on page load
  refreshAllPrices();

  /* ── Wishlist badge ── */
  function updateWishlistBadge() {
    const badge = document.querySelector('.wishlist-nav-badge');
    if (badge) {
      const count = gkGetWishlist().length;
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  }

  document.addEventListener('gk:wishlist-changed', updateWishlistBadge);
  updateWishlistBadge();

  /* ── Search bar autocomplete ── */
  const searchInput = document.querySelector('.nav-search input');
  const searchDropdown = document.querySelector('.nav-search-dropdown');

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const q = this.value.toLowerCase().trim();
      if (q.length < 2) {
        if (searchDropdown) searchDropdown.style.display = 'none';
        return;
      }

      const results = GK_PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q))
      ).slice(0, 5);

      if (searchDropdown) {
        if (results.length === 0) {
          searchDropdown.style.display = 'none';
          return;
        }
        searchDropdown.innerHTML = results.map(p => `
          <a class="search-result-item" href="product-detail.html?id=${p.id}">
            <img src="${p.images[0]}" alt="${p.name}" />
            <div>
              <div class="search-result-name">${p.name}</div>
              <div class="search-result-cat">${p.categoryName}</div>
            </div>
            <div class="search-result-price" data-inr="${p.price_inr}">${gkFormatPrice(p.price_inr, gkGetCurrency())}</div>
          </a>
        `).join('');
        searchDropdown.style.display = 'block';
      }
    });

    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        const q = this.value.trim();
        if (q) window.location.href = `products.html?q=${encodeURIComponent(q)}`;
      }
    });

    document.addEventListener('click', (e) => {
      if (searchDropdown && !searchInput.closest('.nav-search').contains(e.target)) {
        searchDropdown.style.display = 'none';
      }
    });
  }

  /* ── Toast System ── */
  window.gkToast = function (title, message, type = 'success', duration = 4000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
      <div>
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
      </div>
    `;

    container.appendChild(toast);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add('show'));
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, duration);
  };

})();
