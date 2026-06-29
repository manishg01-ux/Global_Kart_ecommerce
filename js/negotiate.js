/* ============================================================
   GlobalKart — Negotiate & Track Order JS
   ============================================================ */

/* ── Negotiate Form ── */
(function () {
  'use strict';

  function initNegotiate() {
    const form = document.getElementById('negotiate-form');
    if (!form) return;

    // Pre-fill product info from URL
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    const product = productId ? gkGetProduct(productId) : null;

    if (product) {
      const pName = document.getElementById('neg-product-name');
      const pImg  = document.getElementById('neg-product-img');
      const pPrice = document.getElementById('neg-product-price');
      if (pName) pName.textContent = product.name;
      if (pImg)  pImg.src = product.images[0];
      if (pPrice) pPrice.textContent = gkFormatPrice(product.price_inr, gkGetCurrency());
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }

      setTimeout(() => {
        // Show success
        const success = document.getElementById('negotiate-success');
        const formWrap = document.getElementById('negotiate-form-wrap');
        if (success) { success.style.display = 'block'; success.scrollIntoView({ behavior: 'smooth' }); }
        if (formWrap) formWrap.style.display = 'none';
        gkToast('Negotiation Request Sent!', 'The seller will respond within 24 hours.', 'success', 5000);
      }, 1500);
    });
  }

  /* ── Shipping Negotiation tabs ── */
  function initShippingNeg() {
    const tabs = document.querySelectorAll('.neg-tab');
    const panels = document.querySelectorAll('.neg-panel');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => { p.style.display = 'none'; });
        tab.classList.add('active');
        const panel = document.getElementById(tab.dataset.panel);
        if (panel) panel.style.display = 'block';
      });
    });

    // Activate first
    if (tabs[0]) tabs[0].click();
  }

  /* ── Shipping method cards ── */
  function initShippingCards() {
    document.querySelectorAll('.shipping-option-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.shipping-option-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        const radio = card.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNegotiate();
    initShippingNeg();
    initShippingCards();
  });
})();

/* ── Track Order ── */
(function () {
  'use strict';

  function initTrackOrder() {
    const form   = document.getElementById('track-form');
    const result = document.getElementById('track-result');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = document.getElementById('track-input')?.value?.trim();
      if (!input) return;

      const order = gkGetOrder(input);
      if (!order) {
        result.innerHTML = `
          <div class="track-not-found">
            <div style="font-size:3rem;text-align:center;margin-bottom:1rem">🔍</div>
            <h3 style="text-align:center;font-family:var(--font-display);color:var(--clr-text)">Order Not Found</h3>
            <p style="text-align:center;color:var(--clr-text-muted)">Please check your Order ID and try again.</p>
            <p style="text-align:center;font-size:var(--fs-xs);color:var(--clr-text-light);margin-top:1rem">
              Try demo IDs: <strong>GK104523</strong>, <strong>GK105812</strong>, <strong>GK106908</strong>
            </p>
          </div>`;
        result.style.display = 'block';
        return;
      }

      renderOrderResult(order);
      result.style.display = 'block';
      result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Pre-fill from URL
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('orderId');
    if (orderId) {
      const inp = document.getElementById('track-input');
      if (inp) { inp.value = orderId; form.dispatchEvent(new Event('submit')); }
    }
  }

  function renderOrderResult(order) {
    const product = gkGetProduct(order.productId);
    const result  = document.getElementById('track-result');
    const cur     = gkGetCurrency();

    const activeStep = order.steps.findIndex(s => !s.done);
    const currentIdx = activeStep === -1 ? order.steps.length - 1 : activeStep;

    result.innerHTML = `
    <div class="track-result-card reveal visible">
      <div class="track-header">
        <div>
          <div class="section-label">Tracking</div>
          <h2 class="track-order-id">${order.id}</h2>
          <p class="text-muted text-sm">Placed: ${order.placedDate} · ${order.buyerName}, ${order.buyerCountry}</p>
        </div>
        <div class="track-status-pill">
          ${order.steps[currentIdx]?.name || 'Processing'}
        </div>
      </div>
      <div class="track-product-row">
        <img src="${product?.images[0] || ''}" alt="${order.productName}" class="track-product-img" />
        <div class="track-product-info">
          <h4>${order.productName}</h4>
          <p class="text-sm text-muted">Qty: ${order.qty} units · Shipping: ${order.shippingMethod}</p>
          <p class="text-sm font-semi" data-inr="${order.price_inr}">${gkFormatPrice(order.price_inr, cur)}</p>
        </div>
      </div>
      <div class="timeline" style="margin-top:2rem">
        ${order.steps.map((step, i) => {
          const isDone   = step.done;
          const isActive = i === currentIdx && !isDone;
          return `
          <div class="timeline-step ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}">
            <div class="timeline-dot">${step.icon}</div>
            <div class="timeline-content">
              <div class="timeline-title">${step.name}</div>
              <div class="timeline-desc">${step.desc}</div>
              <div class="timeline-date">${step.date}</div>
            </div>
          </div>`;
        }).join('')}
      </div>
      <div class="track-footer">
        <a href="products.html" class="btn btn-outline">Continue Shopping</a>
        <a href="contact.html" class="btn btn-ghost">Need Help?</a>
      </div>
    </div>`;
  }

  document.addEventListener('DOMContentLoaded', initTrackOrder);
})();
