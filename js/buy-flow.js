/* ============================================================
   GlobalKart — Buy Now Multi-Step Wizard
   ============================================================ */

(function () {
  'use strict';

  /* ── State ── */
  const state = {
    productId: null,
    product: null,
    qty: 1,
    currency: gkGetCurrency(),
    shippingCountry: 'United States',
    shippingMethod: 'air',
    shippingAddress: {},
    billingAddress: {},
    paymentMethod: 'card',
    orderId: null
  };

  /* ── Step definitions ── */
  const STEPS = ['Quantity', 'Shipping', 'Currency', 'Review', 'Payment'];
  let currentStep = 1;

  /* ── Read product from URL ── */
  function init() {
    const params = new URLSearchParams(window.location.search);
    state.productId = params.get('id');
    state.product = state.productId ? gkGetProduct(state.productId) : null;

    // Load from cart if set
    const cart = gkGetCart();
    if (cart) {
      state.productId = cart.productId;
      state.product = gkGetProduct(cart.productId);
      state.qty = cart.qty || 1;
    }

    if (!state.product && document.getElementById('buy-flow')) {
      document.getElementById('buy-flow').innerHTML = `
        <div class="empty-state text-center" style="padding:4rem 0;">
          <div style="font-size:3rem;">🛒</div>
          <h3>No product selected</h3>
          <a href="products.html" class="btn btn-primary mt-4">Browse Products</a>
        </div>`;
      return;
    }

    renderStep(currentStep);
  }

  /* ── Render step ── */
  function renderStep(step) {
    const container = document.getElementById('step-content');
    if (!container) return;

    // Update progress bar
    document.querySelectorAll('.progress-step').forEach((el, i) => {
      el.classList.toggle('active', i + 1 === step);
      el.classList.toggle('done', i + 1 < step);
    });

    switch (step) {
      case 1: container.innerHTML = renderStep1(); break;
      case 2: container.innerHTML = renderStep2(); break;
      case 3: container.innerHTML = renderStep3(); break;
      case 4: container.innerHTML = renderStep4(); break;
      case 5: container.innerHTML = renderStep5(); break;
    }

    wireStep(step);
  }

  /* Step 1 — Quantity */
  function renderStep1() {
    const p = state.product;
    if (!p) return '';
    const seller = gkGetSeller(p.sellerId);
    return `
    <div class="buy-step">
      <h2 class="step-title">Select Quantity</h2>
      <div class="product-summary-card">
        <img src="${p.images[0]}" alt="${p.name}" class="product-summary-img" />
        <div class="product-summary-info">
          <div class="product-card-category">${p.categoryName}</div>
          <h3>${p.name}</h3>
          <p class="text-muted text-sm">by ${seller ? seller.name : ''} · ${p.origin}</p>
          <div class="price-main mt-4" data-inr="${p.price_inr}">${gkFormatPrice(p.price_inr, gkGetCurrency())}</div>
          <p class="text-xs text-muted">per unit · MOQ: ${p.moq} units</p>
        </div>
      </div>
      <div class="form-group mt-6">
        <label class="form-label">Quantity (units)</label>
        <div class="qty-control">
          <button class="qty-btn" id="qty-minus">−</button>
          <input type="number" id="qty-input" class="form-input qty-input" value="${state.qty}" min="${p.moq}" max="${p.qty}" />
          <button class="qty-btn" id="qty-plus">+</button>
        </div>
        <p class="form-hint">Minimum Order Quantity: ${p.moq} units · Available: ${p.qty} units</p>
      </div>
      <div class="step-total">
        <span>Subtotal:</span>
        <span class="price-main" id="step1-total" data-inr="${p.price_inr * state.qty}">${gkFormatPrice(p.price_inr * state.qty, gkGetCurrency())}</span>
      </div>
      <button class="btn btn-primary btn-lg w-full mt-6" id="step-next">Continue to Shipping →</button>
    </div>`;
  }

  /* Step 2 — Shipping */
  function renderStep2() {
    return `
    <div class="buy-step">
      <h2 class="step-title">Shipping Details</h2>
      <div class="form-group">
        <label class="form-label">Destination Country</label>
        <select class="form-select" id="ship-country">
          ${['United States','United Kingdom','Germany','France','Australia','Canada','UAE','Japan','Singapore','Spain','Italy','Netherlands','South Korea','Brazil','South Africa'].map(c =>
            `<option ${c === state.shippingCountry ? 'selected' : ''}>${c}</option>`
          ).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Shipping Method</label>
        <div class="option-cards">
          ${GK_SHIPPING.map(s => `
            <label class="option-card ${s.id === state.shippingMethod ? 'selected' : ''}">
              <input type="radio" name="ship-method" value="${s.id}" ${s.id === state.shippingMethod ? 'checked' : ''} />
              <div class="option-card-icon">${s.icon}</div>
              <div class="option-card-label">${s.name}</div>
              <div style="font-size:var(--fs-xs);color:var(--clr-text-muted)">${s.days}</div>
            </label>
          `).join('')}
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Street Address</label>
          <input type="text" class="form-input" id="ship-address" placeholder="123 Main Street" value="${state.shippingAddress.street || ''}" />
        </div>
        <div class="form-group">
          <label class="form-label">City</label>
          <input type="text" class="form-input" id="ship-city" placeholder="New York" value="${state.shippingAddress.city || ''}" />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">State / Province</label>
          <input type="text" class="form-input" id="ship-state" placeholder="NY" value="${state.shippingAddress.state || ''}" />
        </div>
        <div class="form-group">
          <label class="form-label">Postal Code</label>
          <input type="text" class="form-input" id="ship-zip" placeholder="10001" value="${state.shippingAddress.zip || ''}" />
        </div>
      </div>
      <div class="step-actions">
        <button class="btn btn-ghost" id="step-back">← Back</button>
        <button class="btn btn-primary btn-lg" id="step-next">Continue to Currency →</button>
      </div>
    </div>`;
  }

  /* Step 3 — Currency */
  function renderStep3() {
    return `
    <div class="buy-step">
      <h2 class="step-title">Choose Currency</h2>
      <p class="text-muted mb-8">All prices will be displayed in your selected currency using live-equivalent rates.</p>
      <div class="currency-grid">
        ${Object.keys(GK_RATES).map(cur => `
          <label class="option-card currency-option ${cur === state.currency ? 'selected' : ''}">
            <input type="radio" name="currency" value="${cur}" ${cur === state.currency ? 'checked' : ''} />
            <div class="option-card-icon">${GK_SYMBOLS[cur]}</div>
            <div class="option-card-label">${cur}</div>
            <div style="font-size:var(--fs-xs);color:var(--clr-text-muted)">${gkFormatPrice(state.product?.price_inr || 0, cur)}</div>
          </label>
        `).join('')}
      </div>
      <div class="step-actions">
        <button class="btn btn-ghost" id="step-back">← Back</button>
        <button class="btn btn-primary btn-lg" id="step-next">Review Order →</button>
      </div>
    </div>`;
  }

  /* Step 4 — Review */
  function renderStep4() {
    const p = state.product;
    const seller = gkGetSeller(p?.sellerId);
    const cur = state.currency;
    const shipMethod = GK_SHIPPING.find(s => s.id === state.shippingMethod);
    const unitPrice = p?.price_inr || 0;
    const subtotal  = unitPrice * state.qty;
    const shipping  = state.shippingMethod === 'pickup' ? 0 : Math.round(unitPrice * 0.08 * (shipMethod?.multiplier || 1));
    const tax       = Math.round(subtotal * 0.05);
    const total     = subtotal + shipping + tax;

    return `
    <div class="buy-step">
      <h2 class="step-title">Review Your Order</h2>
      <div class="order-review-card">
        <div class="order-review-row">
          <img src="${p?.images[0]}" alt="${p?.name}" class="order-review-img" />
          <div style="flex:1">
            <h4>${p?.name}</h4>
            <p class="text-sm text-muted">Seller: ${seller?.name} · ${p?.origin}</p>
            <p class="text-sm text-muted">Qty: ${state.qty} units</p>
          </div>
          <div class="text-right">
            <div class="price-main" data-inr="${subtotal}">${gkFormatPrice(subtotal, cur)}</div>
          </div>
        </div>
        <div class="order-line-items">
          <div class="order-line"><span>Subtotal (${state.qty} units)</span><span data-inr="${subtotal}">${gkFormatPrice(subtotal, cur)}</span></div>
          <div class="order-line"><span>Shipping (${shipMethod?.name || 'Standard'})</span><span data-inr="${shipping}">${gkFormatPrice(shipping, cur)}</span></div>
          <div class="order-line"><span>Taxes & Duties (est.)</span><span data-inr="${tax}">${gkFormatPrice(tax, cur)}</span></div>
          <div class="order-line order-total"><span>Total</span><span data-inr="${total}">${gkFormatPrice(total, cur)}</span></div>
        </div>
        <div class="order-meta-row">
          <div><strong>Ship to:</strong> ${state.shippingAddress.street || '—'}, ${state.shippingAddress.city || ''}, ${state.shippingCountry}</div>
          <div><strong>Method:</strong> ${shipMethod?.name || '—'} · ${shipMethod?.days || '—'}</div>
          <div><strong>Currency:</strong> ${cur} (${GK_SYMBOLS[cur]})</div>
        </div>
      </div>
      <div class="step-actions">
        <button class="btn btn-ghost" id="step-back">← Back</button>
        <button class="btn btn-primary btn-lg" id="step-next">Proceed to Payment →</button>
      </div>
    </div>`;
  }

  /* Step 5 — Payment */
  function renderStep5() {
    return `
    <div class="buy-step">
      <h2 class="step-title">Payment Details</h2>
      <p class="text-muted mb-6">This is a demo payment form. No real transaction will be processed.</p>
      <div class="tab-nav" id="payment-tabs">
        ${GK_PAYMENT_METHODS.map((m, i) => `
          <button class="tab-btn ${i === 0 ? 'active' : ''}" data-payment="${m.id}">${m.icon} ${m.name}</button>
        `).join('')}
      </div>
      <div id="payment-form-area">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Card Number</label>
            <input type="text" class="form-input" placeholder="4242 4242 4242 4242" maxlength="19" />
          </div>
          <div class="form-group">
            <label class="form-label">Card Holder Name</label>
            <input type="text" class="form-input" placeholder="Emma Wilson" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Expiry Date</label>
            <input type="text" class="form-input" placeholder="MM / YY" maxlength="7" />
          </div>
          <div class="form-group">
            <label class="form-label">CVV</label>
            <input type="text" class="form-input" placeholder="•••" maxlength="3" />
          </div>
        </div>
      </div>
      <div class="step-actions">
        <button class="btn btn-ghost" id="step-back">← Back</button>
        <button class="btn btn-accent btn-lg" id="btn-pay" style="min-width:220px">
          🔒 Proceed to Payment
        </button>
      </div>
      <p class="text-xs text-muted text-center mt-4">🔒 Secured by 256-bit SSL encryption. Demo mode — no real payment.</p>
    </div>`;
  }

  /* ── Wire step interactions ── */
  function wireStep(step) {
    const nextBtn = document.getElementById('step-next');
    const backBtn = document.getElementById('step-back');
    const payBtn  = document.getElementById('btn-pay');

    if (backBtn) backBtn.addEventListener('click', () => { currentStep--; renderStep(currentStep); });

    if (step === 1) {
      const qtyInput = document.getElementById('qty-input');
      const minus = document.getElementById('qty-minus');
      const plus  = document.getElementById('qty-plus');
      const moq   = state.product?.moq || 1;

      minus?.addEventListener('click', () => {
        const v = Math.max(moq, parseInt(qtyInput.value) - 1);
        qtyInput.value = v;
        updateStep1Total(v);
      });
      plus?.addEventListener('click', () => {
        const max = state.product?.qty || 999;
        const v = Math.min(max, parseInt(qtyInput.value) + 1);
        qtyInput.value = v;
        updateStep1Total(v);
      });
      qtyInput?.addEventListener('input', () => {
        const v = Math.max(moq, parseInt(qtyInput.value) || moq);
        updateStep1Total(v);
      });

      if (nextBtn) nextBtn.addEventListener('click', () => {
        state.qty = parseInt(document.getElementById('qty-input')?.value || '1');
        currentStep++; renderStep(currentStep);
      });
    }

    if (step === 2) {
      // Wire shipping option cards
      document.querySelectorAll('[name="ship-method"]').forEach(radio => {
        radio.addEventListener('change', () => {
          document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
          radio.closest('.option-card').classList.add('selected');
        });
      });

      if (nextBtn) nextBtn.addEventListener('click', () => {
        state.shippingCountry = document.getElementById('ship-country')?.value || 'United States';
        state.shippingMethod  = document.querySelector('[name="ship-method"]:checked')?.value || 'air';
        state.shippingAddress = {
          street: document.getElementById('ship-address')?.value,
          city:   document.getElementById('ship-city')?.value,
          state:  document.getElementById('ship-state')?.value,
          zip:    document.getElementById('ship-zip')?.value
        };
        currentStep++; renderStep(currentStep);
      });
    }

    if (step === 3) {
      document.querySelectorAll('[name="currency"]').forEach(radio => {
        radio.addEventListener('change', () => {
          document.querySelectorAll('.currency-option').forEach(c => c.classList.remove('selected'));
          radio.closest('.option-card').classList.add('selected');
          state.currency = radio.value;
          gkSetCurrency(radio.value);
        });
      });

      if (nextBtn) nextBtn.addEventListener('click', () => {
        state.currency = document.querySelector('[name="currency"]:checked')?.value || 'INR';
        currentStep++; renderStep(currentStep);
      });
    }

    if (step === 4) {
      if (nextBtn) nextBtn.addEventListener('click', () => { currentStep++; renderStep(currentStep); });
    }

    if (step === 5) {
      // Payment tab switching
      document.querySelectorAll('#payment-tabs .tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#payment-tabs .tab-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          state.paymentMethod = btn.dataset.payment;
          renderPaymentForm(btn.dataset.payment);
        });
      });

      if (payBtn) payBtn.addEventListener('click', processPayment);
    }
  }

  function updateStep1Total(qty) {
    state.qty = qty;
    const el = document.getElementById('step1-total');
    const inr = (state.product?.price_inr || 0) * qty;
    if (el) {
      el.textContent = gkFormatPrice(inr, gkGetCurrency());
      el.dataset.inr = inr;
    }
  }

  function renderPaymentForm(method) {
    const area = document.getElementById('payment-form-area');
    if (!area) return;
    const forms = {
      card: `<div class="form-row"><div class="form-group"><label class="form-label">Card Number</label><input type="text" class="form-input" placeholder="4242 4242 4242 4242" maxlength="19"/></div><div class="form-group"><label class="form-label">Card Holder Name</label><input type="text" class="form-input" placeholder="Emma Wilson"/></div></div><div class="form-row"><div class="form-group"><label class="form-label">Expiry</label><input type="text" class="form-input" placeholder="MM/YY" maxlength="7"/></div><div class="form-group"><label class="form-label">CVV</label><input type="text" class="form-input" placeholder="•••" maxlength="3"/></div></div>`,
      upi:  `<div class="form-group"><label class="form-label">UPI ID</label><input type="text" class="form-input" placeholder="yourname@upi"/></div>`,
      paypal: `<div style="text-align:center;padding:2rem"><div style="font-size:3rem">🔵</div><p>You will be redirected to PayPal to complete payment (demo mode)</p></div>`,
      netbanking: `<div class="form-group"><label class="form-label">Select Bank</label><select class="form-select"><option>HDFC Bank</option><option>SBI</option><option>ICICI Bank</option><option>Axis Bank</option></select></div>`,
      wallet: `<div class="form-group"><label class="form-label">Select Wallet</label><select class="form-select"><option>Paytm</option><option>PhonePe</option><option>Google Pay</option><option>Amazon Pay</option></select></div>`
    };
    area.innerHTML = forms[method] || forms.card;
  }

  function processPayment() {
    const btn = document.getElementById('btn-pay');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Processing...';
    }
    setTimeout(() => {
      state.orderId = gkGenerateOrderId();
      gkSetCart({ ...gkGetCart(), orderId: state.orderId });
      window.location.href = `order-confirmation.html?orderId=${state.orderId}&productId=${state.productId}`;
    }, 2000);
  }

  /* ── Init ── */
  document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('buy-flow') || document.getElementById('step-content')) {
      init();
    }
  });
})();
