/* ============================================================
   GlobalKart — Wishlist JS
   ============================================================ */

(function () {
  'use strict';

  function initWishlist() {
    // Wire all wishlist buttons on the page
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      const productId = btn.dataset.productId;
      if (!productId) return;

      // Set initial state
      btn.classList.toggle('active', gkIsWishlisted(productId));
      btn.title = gkIsWishlisted(productId) ? 'Remove from Wishlist' : 'Add to Wishlist';
      btn.innerHTML = gkIsWishlisted(productId) ? '♥' : '♡';

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const newList = gkToggleWishlist(productId);
        const isNow = newList.includes(productId);
        btn.classList.toggle('active', isNow);
        btn.innerHTML = isNow ? '♥' : '♡';
        btn.title = isNow ? 'Remove from Wishlist' : 'Add to Wishlist';

        const product = gkGetProduct(productId);
        if (isNow) {
          gkToast('Added to Wishlist', product ? product.name : 'Product added', 'success');
          btn.style.transform = 'scale(1.3)';
          setTimeout(() => { btn.style.transform = ''; }, 300);
        } else {
          gkToast('Removed from Wishlist', product ? product.name : 'Product removed', 'info');
        }
      });
    });
  }

  /* Wishlist page — render all wishlisted products */
  function renderWishlistPage() {
    const container = document.getElementById('wishlist-products');
    if (!container) return;

    const ids = gkGetWishlist();
    if (ids.length === 0) {
      container.innerHTML = `
        <div class="empty-state text-center" style="grid-column:1/-1;padding:4rem 0;">
          <div style="font-size:4rem;margin-bottom:1rem;">♡</div>
          <h3 style="font-family:var(--font-display);font-size:var(--fs-3xl);color:var(--clr-text);margin-bottom:.5rem;">Your Wishlist is Empty</h3>
          <p style="color:var(--clr-text-muted);margin-bottom:2rem;">Save products you love to find them easily later.</p>
          <a href="products.html" class="btn btn-primary">Browse Products</a>
        </div>`;
      return;
    }

    const products = ids.map(id => gkGetProduct(id)).filter(Boolean);
    container.innerHTML = products.map(p => gkProductCardHTML(p)).join('');
    initWishlist();
  }

  /* Generate product card HTML */
  window.gkProductCardHTML = function (p) {
    const seller = gkGetSeller(p.sellerId);
    const cur = gkGetCurrency();
    const wishlisted = gkIsWishlisted(p.id);
    return `
    <div class="product-card reveal">
      <div class="product-card-img">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy" />
        <div class="product-card-badges">
          ${p.badge ? `<span class="badge badge-accent">${p.badge}</span>` : ''}
          <span class="badge badge-moq">MOQ: ${p.moq}</span>
        </div>
        <div class="product-card-actions">
          <button class="wishlist-btn ${wishlisted ? 'active' : ''}" data-product-id="${p.id}" title="${wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}">
            ${wishlisted ? '♥' : '♡'}
          </button>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-card-category">${p.categoryName}</div>
        <div class="product-card-name">${p.name}</div>
        <div class="product-card-meta">
          <span class="product-card-seller">🏪 ${seller ? seller.name : 'Seller'}</span>
          <span class="product-card-rating">★ ${p.rating} <span>(${p.reviewCount})</span></span>
        </div>
        <div class="product-card-price">
          <span class="price-main" data-inr="${p.price_inr}">${gkFormatPrice(p.price_inr, cur)}</span>
          <span class="price-label">per unit · ${p.origin}</span>
        </div>
      </div>
      <div class="product-card-footer">
        <a href="product-detail.html?id=${p.id}" class="btn btn-outline">View Details</a>
        <a href="buy-now.html?id=${p.id}" class="btn btn-primary">Buy Now</a>
      </div>
    </div>`;
  };

  document.addEventListener('DOMContentLoaded', () => {
    initWishlist();
    renderWishlistPage();

    document.addEventListener('gk:wishlist-changed', () => {
      renderWishlistPage();
    });
  });
})();
