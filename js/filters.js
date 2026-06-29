/* ============================================================
   GlobalKart — Product Filters & Sorting
   ============================================================ */

(function () {
  'use strict';

  const ITEMS_PER_PAGE = 12;
  let currentPage = 1;
  let filteredProducts = [...GK_PRODUCTS];

  /* ── Read URL params ── */
  function getParams() {
    const params = new URLSearchParams(window.location.search);
    return {
      category: params.get('category') || '',
      q:        params.get('q') || '',
      sort:     params.get('sort') || 'featured',
      page:     parseInt(params.get('page') || '1')
    };
  }

  /* ── Apply filters ── */
  function applyFilters() {
    const params = getParams();
    const catFilter     = document.getElementById('filter-category')?.value || params.category;
    const priceMax      = parseFloat(document.getElementById('price-max')?.value || '999999');
    const ratingFilter  = parseFloat(document.getElementById('filter-rating')?.value || '0');
    const sortVal       = document.getElementById('sort-select')?.value || params.sort;
    const searchQ       = document.getElementById('filter-search')?.value.toLowerCase() || params.q.toLowerCase();

    // Selected material checkboxes
    const materials = Array.from(document.querySelectorAll('.filter-material:checked')).map(el => el.value);

    filteredProducts = GK_PRODUCTS.filter(p => {
      if (catFilter && p.category !== catFilter && p.categoryName.toLowerCase() !== catFilter.toLowerCase()) return false;
      if (p.price_inr > priceMax) return false;
      if (p.rating < ratingFilter) return false;
      if (materials.length > 0 && !materials.some(m => p.material.toLowerCase().includes(m.toLowerCase()))) return false;
      if (searchQ && !p.name.toLowerCase().includes(searchQ) &&
          !p.categoryName.toLowerCase().includes(searchQ) &&
          !p.tags.some(t => t.includes(searchQ))) return false;
      return true;
    });

    // Sort
    switch (sortVal) {
      case 'price-asc':   filteredProducts.sort((a, b) => a.price_inr - b.price_inr); break;
      case 'price-desc':  filteredProducts.sort((a, b) => b.price_inr - a.price_inr); break;
      case 'rating':      filteredProducts.sort((a, b) => b.rating - a.rating); break;
      case 'reviews':     filteredProducts.sort((a, b) => b.reviewCount - a.reviewCount); break;
      default:            filteredProducts.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
    }

    currentPage = 1;
    renderProducts();
  }

  /* ── Render products grid ── */
  function renderProducts() {
    const grid = document.getElementById('products-grid');
    const countEl = document.getElementById('result-count');
    if (!grid) return;

    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const page  = filteredProducts.slice(start, start + ITEMS_PER_PAGE);

    if (countEl) {
      countEl.innerHTML = `Showing <strong>${filteredProducts.length}</strong> products`;
    }

    if (page.length === 0) {
      grid.innerHTML = `
        <div class="empty-state text-center" style="grid-column:1/-1;padding:4rem 0;">
          <div style="font-size:3rem;margin-bottom:1rem;">🔍</div>
          <h3 style="font-family:var(--font-display);color:var(--clr-text);font-size:var(--fs-2xl);margin-bottom:.5rem;">No products found</h3>
          <p style="color:var(--clr-text-muted);margin-bottom:2rem;">Try adjusting your filters or search terms</p>
          <button onclick="gkResetFilters()" class="btn btn-outline">Reset Filters</button>
        </div>`;
      return;
    }

    const isListView = grid.classList.contains('list-view');
    grid.innerHTML = page.map(p => {
      const card = gkProductCardHTML(p);
      return isListView ? card.replace('product-card reveal', 'product-card list-view reveal') : card;
    }).join('');

    // Re-init wishlist buttons
    if (typeof initWishlistButtons === 'function') initWishlistButtons();

    // Re-observe reveals
    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.remove('visible');
    });
    setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => {
        el.classList.add('visible');
      });
    }, 50);

    renderPagination();
  }

  /* ── Pagination ── */
  function renderPagination() {
    const el = document.getElementById('pagination');
    if (!el) return;

    const total = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    if (total <= 1) { el.innerHTML = ''; return; }

    let html = '';
    if (currentPage > 1) {
      html += `<button class="btn btn-ghost btn-sm" onclick="gkGoPage(${currentPage - 1})">← Prev</button>`;
    }

    for (let i = 1; i <= total; i++) {
      html += `<button class="btn ${i === currentPage ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="gkGoPage(${i})">${i}</button>`;
    }

    if (currentPage < total) {
      html += `<button class="btn btn-ghost btn-sm" onclick="gkGoPage(${currentPage + 1})">Next →</button>`;
    }

    el.innerHTML = html;
  }

  window.gkGoPage = function (page) {
    currentPage = page;
    renderProducts();
    document.getElementById('products-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  window.gkResetFilters = function () {
    document.querySelectorAll('.filter-material').forEach(el => { el.checked = false; });
    const priceMax = document.getElementById('price-max');
    if (priceMax) { priceMax.value = priceMax.max; }
    const ratingFilter = document.getElementById('filter-rating');
    if (ratingFilter) { ratingFilter.value = '0'; }
    const catFilter = document.getElementById('filter-category');
    if (catFilter) { catFilter.value = ''; }
    applyFilters();
  };

  /* ── View Toggle (grid/list) ── */
  document.querySelectorAll('.view-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-toggle-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const grid = document.getElementById('products-grid');
      if (grid) {
        const isList = btn.dataset.view === 'list';
        grid.classList.toggle('list-view', isList);
        renderProducts();
      }
    });
  });

  /* ── Price slider label ── */
  const priceSlider = document.getElementById('price-max');
  const priceLabel  = document.getElementById('price-max-label');
  if (priceSlider && priceLabel) {
    priceSlider.addEventListener('input', () => {
      priceLabel.textContent = gkFormatPrice(parseFloat(priceSlider.value), gkGetCurrency());
    });
    // Init
    priceLabel.textContent = gkFormatPrice(parseFloat(priceSlider.max || '50000'), gkGetCurrency());
  }

  /* ── Category chip filter ── */
  document.querySelectorAll('.category-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.category-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const cat = chip.dataset.category;
      const catSelect = document.getElementById('filter-category');
      if (catSelect) catSelect.value = cat;
      applyFilters();
    });
  });

  /* ── Wire filter inputs ── */
  ['filter-category', 'filter-rating', 'sort-select'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', applyFilters);
  });
  document.getElementById('price-max')?.addEventListener('input', applyFilters);
  document.getElementById('filter-search')?.addEventListener('input', () => {
    clearTimeout(window._filterDebounce);
    window._filterDebounce = setTimeout(applyFilters, 350);
  });
  document.querySelectorAll('.filter-material').forEach(el => {
    el.addEventListener('change', applyFilters);
  });

  /* ── Init ── */
  document.addEventListener('DOMContentLoaded', () => {
    // Pre-select category from URL
    const { category, q, sort } = getParams();
    const catSelect = document.getElementById('filter-category');
    const sortSel   = document.getElementById('sort-select');
    const searchInp = document.getElementById('filter-search');
    if (catSelect && category) catSelect.value = category;
    if (sortSel && sort)       sortSel.value = sort;
    if (searchInp && q)        searchInp.value = q;

    // Set chip active
    if (category) {
      document.querySelectorAll('.category-chip').forEach(c => {
        c.classList.toggle('active', c.dataset.category === category);
      });
    }

    if (document.getElementById('products-grid')) {
      applyFilters();
    }
  });

  document.addEventListener('gk:currency-changed', renderProducts);
})();
