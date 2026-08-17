/**
 * TIME & TONE - Luxury E-Commerce Application Engine (Mobile Optimized)
 * Handles SPA Routing, 360 Spin Visualizer, Shopping Cart, WhatsApp Checkout, Quick View & Mobile Nav
 */

document.addEventListener('DOMContentLoaded', () => {
  // Application State
  const AppState = {
    currentCategory: 'all',
    searchQuery: '',
    sortBy: 'featured',
    cart: JSON.parse(localStorage.getItem('time_tone_cart')) || [],
    wishlist: JSON.parse(localStorage.getItem('time_tone_wishlist')) || [],
    appliedPromo: null,
    currentSpinFrameIndex: 0,
    selectedProduct: TIME_TONE_DATA.products[0],
    selectedColorVariant: null,
    selectedSizeVariant: null
  };

  // Cache DOM Elements
  const DOM = {
    pageViews: document.querySelectorAll('.page-view'),
    navLinks: document.querySelectorAll('.nav-link, .footer-nav-link, .mobile-drawer-link'),
    productsGrid: document.getElementById('products-grid'),
    shopProductsGrid: document.getElementById('shop-products-grid'),
    categoryTabs: document.getElementById('category-tabs'),
    sortSelect: document.getElementById('sort-select'),

    // Mobile Nav
    mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
    mobileNavDrawer: document.getElementById('mobile-nav-drawer'),
    
    // Cart Elements
    cartDrawerBackdrop: document.getElementById('cart-drawer-backdrop'),
    cartItemsContainer: document.getElementById('cart-items-container'),
    cartCountBadges: document.querySelectorAll('.cart-count-badge'),
    cartSubtotalText: document.getElementById('cart-subtotal'),
    cartTotalText: document.getElementById('cart-total'),
    cartDiscountRow: document.getElementById('cart-discount-row'),
    cartDiscountText: document.getElementById('cart-discount'),
    freeShippingProgressBar: document.getElementById('shipping-progress-fill'),
    freeShippingText: document.getElementById('shipping-progress-text'),
    promoInput: document.getElementById('promo-input'),
    applyPromoBtn: document.getElementById('apply-promo-btn'),
    whatsappCheckoutBtn: document.getElementById('whatsapp-checkout-btn'),
    
    // Modals
    quickViewBackdrop: document.getElementById('quick-view-backdrop'),
    quickViewCard: document.getElementById('quick-view-card'),

    // Toast Container
    toastContainer: document.getElementById('toast-container')
  };

  /* ==========================================================================
     1. Toast Notification System
     ========================================================================== */
  function showToast(message, icon = 'fa-check-circle') {
    if (!DOM.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas ${icon} gold-text"></i> <span>${message}</span>`;
    DOM.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  /* ==========================================================================
     2. SPA Router & Navigation
     ========================================================================== */
  function navigateTo(targetHash) {
    const route = targetHash.replace('#', '') || 'home';
    let [pageName, param] = route.split('/');

    // Handle Product Detail Route
    if (pageName === 'product' && param) {
      const prod = TIME_TONE_DATA.products.find(p => p.id === param);
      if (prod) {
        AppState.selectedProduct = prod;
        renderProductDetailPage(prod);
        pageName = 'product-detail';
      }
    }

    // Toggle active page view
    DOM.pageViews.forEach(view => {
      if (view.id === `page-${pageName}`) {
        view.style.display = 'block';
        setTimeout(() => view.style.opacity = '1', 50);
      } else {
        view.style.display = 'none';
        view.style.opacity = '0';
      }
    });

    // Close Mobile Drawer if open
    closeMobileDrawer();

    // Update active nav state
    DOM.navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${pageName}` || (pageName === 'product-detail' && href === '#shop')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.addEventListener('hashchange', () => navigateTo(window.location.hash));

  // Mobile Hamburger Toggle
  if (DOM.mobileMenuToggle) {
    DOM.mobileMenuToggle.addEventListener('click', () => {
      if (DOM.mobileNavDrawer) {
        DOM.mobileNavDrawer.classList.toggle('open');
        const icon = DOM.mobileMenuToggle.querySelector('i');
        if (icon) {
          icon.className = DOM.mobileNavDrawer.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
        }
      }
    });
  }

  function closeMobileDrawer() {
    if (DOM.mobileNavDrawer) {
      DOM.mobileNavDrawer.classList.remove('open');
      const icon = DOM.mobileMenuToggle?.querySelector('i');
      if (icon) icon.className = 'fas fa-bars';
    }
  }

  /* ==========================================================================
     3. Products Rendering & Filtering
     ========================================================================== */
  function renderCategoryTabs() {
    if (!DOM.categoryTabs) return;
    DOM.categoryTabs.innerHTML = TIME_TONE_DATA.categories.map(cat => `
      <button class="cat-tab ${AppState.currentCategory === cat.id ? 'active' : ''}" data-category="${cat.id}">
        <i class="fas ${cat.icon} me-1"></i> ${cat.name}
      </button>
    `).join('');

    DOM.categoryTabs.querySelectorAll('.cat-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        AppState.currentCategory = btn.dataset.category;
        renderCategoryTabs();
        renderProductsGrid();
      });
    });
  }

  function getFilteredProducts() {
    let list = [...TIME_TONE_DATA.products];

    // Filter by Category
    if (AppState.currentCategory !== 'all') {
      list = list.filter(p => p.category === AppState.currentCategory);
    }

    // Sort Products
    if (AppState.sortBy === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (AppState.sortBy === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (AppState.sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }

  function renderProductsGrid() {
    const products = getFilteredProducts();
    const htmlContent = products.length === 0 ? `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem;">
        <i class="fas fa-search gold-text" style="font-size: 2rem; margin-bottom: 0.75rem;"></i>
        <h3>No luxury timepieces found</h3>
      </div>
    ` : products.map(prod => {
      const isWishlisted = AppState.wishlist.includes(prod.id);
      return `
        <div class="product-card" data-id="${prod.id}">
          <div class="product-image-wrap">
            <span class="badge badge-gold product-card-badge">${prod.badge}</span>
            <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${prod.id}" aria-label="Wishlist">
              <i class="fas fa-heart"></i>
            </button>
            <a href="#product/${prod.id}">
              <img src="${prod.images[0]}" alt="${prod.name}" class="product-image" loading="lazy" />
            </a>
            <div class="card-overlay-actions">
              <button class="quick-view-btn" data-id="${prod.id}">
                <i class="fas fa-eye me-1"></i> Quick View
              </button>
            </div>
          </div>
          <div class="product-info">
            <div class="product-cat">${prod.category}</div>
            <a href="#product/${prod.id}" class="product-title">${prod.name}</a>
            <div class="product-rating">
              <i class="fas fa-star"></i> <span>${prod.rating.toFixed(1)}</span>
              <span class="rating-count">(${prod.reviewCount})</span>
            </div>
            <div class="product-price-row">
              <div>
                <span class="product-price">$${prod.price}</span>
                ${prod.originalPrice ? `<span class="original-price">$${prod.originalPrice}</span>` : ''}
              </div>
              <button class="add-cart-icon-btn" data-id="${prod.id}" title="Add to Cart" aria-label="Add to Cart">
                <i class="fas fa-shopping-bag"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (DOM.productsGrid) DOM.productsGrid.innerHTML = htmlContent;
    if (DOM.shopProductsGrid) DOM.shopProductsGrid.innerHTML = htmlContent;

    // Event Listeners for Grid Buttons
    document.querySelectorAll('.add-cart-icon-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const prod = TIME_TONE_DATA.products.find(p => p.id === btn.dataset.id);
        if (prod) addToCart(prod, 1);
      });
    });

    document.querySelectorAll('.quick-view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openQuickViewModal(btn.dataset.id);
      });
    });

    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(btn.dataset.id, btn);
      });
    });
  }

  /* ==========================================================================
     4. Wishlist Engine
     ========================================================================== */
  function toggleWishlist(productId, btnElement) {
    const idx = AppState.wishlist.indexOf(productId);
    if (idx > -1) {
      AppState.wishlist.splice(idx, 1);
      btnElement.classList.remove('active');
      showToast('Removed from Wishlist', 'fa-heart-broken');
    } else {
      AppState.wishlist.push(productId);
      btnElement.classList.add('active');
      showToast('Added to Wishlist!', 'fa-heart');
    }
    localStorage.setItem('time_tone_wishlist', JSON.stringify(AppState.wishlist));
  }

  /* ==========================================================================
     5. Shopping Cart & WhatsApp Checkout Engine
     ========================================================================== */
  function addToCart(product, quantity = 1, colorVariant = null, sizeVariant = null) {
    const color = colorVariant || (product.variants?.colors?.[0]?.name || 'Standard');
    const size = sizeVariant || (product.variants?.sizes?.[0] || 'Default');

    const existingIndex = AppState.cart.findIndex(
      item => item.id === product.id && item.color === color && item.size === size
    );

    if (existingIndex > -1) {
      AppState.cart[existingIndex].quantity += quantity;
    } else {
      AppState.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        color: color,
        size: size,
        quantity: quantity
      });
    }

    saveCart();
    renderCartDrawer();
    openCartDrawer();
    showToast(`Added "${product.name}" to cart!`, 'fa-shopping-bag');
  }

  function removeFromCart(index) {
    AppState.cart.splice(index, 1);
    saveCart();
    renderCartDrawer();
  }

  function updateCartQty(index, delta) {
    AppState.cart[index].quantity += delta;
    if (AppState.cart[index].quantity <= 0) {
      removeFromCart(index);
    } else {
      saveCart();
      renderCartDrawer();
    }
  }

  function saveCart() {
    localStorage.setItem('time_tone_cart', JSON.stringify(AppState.cart));
    updateCartBadges();
  }

  function updateCartBadges() {
    const totalCount = AppState.cart.reduce((sum, item) => sum + item.quantity, 0);
    DOM.cartCountBadges.forEach(b => b.textContent = totalCount);
  }

  function renderCartDrawer() {
    if (!DOM.cartItemsContainer) return;

    if (AppState.cart.length === 0) {
      DOM.cartItemsContainer.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem;">
          <i class="fas fa-shopping-bag gold-text" style="font-size: 2.5rem; margin-bottom: 0.75rem; opacity: 0.5;"></i>
          <h4 style="font-family: var(--font-heading); margin-bottom: 0.5rem;">Your Cart is Empty</h4>
          <a href="#shop" class="btn btn-outline" onclick="closeCartDrawer()" style="margin-top: 1rem;">Explore Collection</a>
        </div>
      `;
      if (DOM.cartSubtotalText) DOM.cartSubtotalText.textContent = '$0.00';
      if (DOM.cartTotalText) DOM.cartTotalText.textContent = '$0.00';
      if (DOM.freeShippingProgressBar) DOM.freeShippingProgressBar.style.width = '0%';
      return;
    }

    DOM.cartItemsContainer.innerHTML = AppState.cart.map((item, idx) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-variant">${item.color} | ${item.size}</div>
          <div class="cart-item-price">$${item.price}</div>
          <div class="cart-item-qty">
            <button class="mini-qty-btn decrease-qty" data-index="${idx}">-</button>
            <span style="font-size: 0.85rem; font-weight: 600;">${item.quantity}</span>
            <button class="mini-qty-btn increase-qty" data-index="${idx}">+</button>
            <button class="mini-qty-btn remove-item" data-index="${idx}" style="margin-left: auto; color: #E74C3C; border-color: transparent;">
              <i class="fas fa-trash-alt"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Cart Handlers
    DOM.cartItemsContainer.querySelectorAll('.decrease-qty').forEach(b => {
      b.addEventListener('click', () => updateCartQty(parseInt(b.dataset.index), -1));
    });
    DOM.cartItemsContainer.querySelectorAll('.increase-qty').forEach(b => {
      b.addEventListener('click', () => updateCartQty(parseInt(b.dataset.index), 1));
    });
    DOM.cartItemsContainer.querySelectorAll('.remove-item').forEach(b => {
      b.addEventListener('click', () => removeFromCart(parseInt(b.dataset.index)));
    });

    const subtotal = AppState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let discount = 0;
    if (AppState.appliedPromo) {
      discount = (subtotal * AppState.appliedPromo.discountPercent) / 100;
      if (DOM.cartDiscountRow) DOM.cartDiscountRow.style.display = 'flex';
      if (DOM.cartDiscountText) DOM.cartDiscountText.textContent = `-$${discount.toFixed(2)}`;
    } else {
      if (DOM.cartDiscountRow) DOM.cartDiscountRow.style.display = 'none';
    }

    const grandTotal = subtotal - discount;
    if (DOM.cartSubtotalText) DOM.cartSubtotalText.textContent = `$${subtotal.toFixed(2)}`;
    if (DOM.cartTotalText) DOM.cartTotalText.textContent = `$${grandTotal.toFixed(2)}`;

    // Free Shipping Progress Bar
    const threshold = TIME_TONE_DATA.brand.freeShippingThreshold;
    const progressPct = Math.min(100, (subtotal / threshold) * 100);
    if (DOM.freeShippingProgressBar) DOM.freeShippingProgressBar.style.width = `${progressPct}%`;
    if (DOM.freeShippingText) {
      if (subtotal >= threshold) {
        DOM.freeShippingText.innerHTML = `<i class="fas fa-check-circle gold-text me-1"></i> You unlocked <strong>FREE Express Shipping</strong>!`;
      } else {
        DOM.freeShippingText.innerHTML = `Add <strong>$${(threshold - subtotal).toFixed(2)}</strong> more for FREE Shipping!`;
      }
    }
  }

  function openCartDrawer() {
    if (DOM.cartDrawerBackdrop) DOM.cartDrawerBackdrop.classList.add('open');
  }

  function closeCartDrawer() {
    if (DOM.cartDrawerBackdrop) DOM.cartDrawerBackdrop.classList.remove('open');
  }

  // Promo Code Handler
  if (DOM.applyPromoBtn) {
    DOM.applyPromoBtn.addEventListener('click', () => {
      const code = DOM.promoInput.value.trim().toUpperCase();
      if (TIME_TONE_DATA.promoCodes[code]) {
        AppState.appliedPromo = TIME_TONE_DATA.promoCodes[code];
        renderCartDrawer();
        showToast(`Promo "${code}" applied: ${AppState.appliedPromo.discountPercent}% Off!`, 'fa-tag');
      } else {
        showToast('Try "TIMETONE10" or "GOLD20"', 'fa-exclamation-triangle');
      }
    });
  }

  // WhatsApp Pre-Formatted Checkout
  if (DOM.whatsappCheckoutBtn) {
    DOM.whatsappCheckoutBtn.addEventListener('click', () => {
      if (AppState.cart.length === 0) {
        showToast('Your bag is empty!', 'fa-exclamation-circle');
        return;
      }

      let message = `*TIME %26 TONE - LUXURY ORDER INQUIRY*\n`;
      message += `------------------------------------\n`;
      AppState.cart.forEach((item, i) => {
        message += `${i + 1}. *${item.name}*\n   Color: ${item.color} | Size: ${item.size}\n   Qty: ${item.quantity} x $${item.price} = $${item.price * item.quantity}\n\n`;
      });

      const subtotal = AppState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      let discount = 0;
      if (AppState.appliedPromo) {
        discount = (subtotal * AppState.appliedPromo.discountPercent) / 100;
        message += `Discount (${AppState.appliedPromo.code}): -$${discount.toFixed(2)}\n`;
      }
      message += `*Total Order Amount: $${(subtotal - discount).toFixed(2)}*\n`;
      message += `------------------------------------\n`;
      message += `Please confirm dispatch status!`;

      const whatsappUrl = `https://wa.me/${TIME_TONE_DATA.brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    });
  }

  /* ==========================================================================
     6. Quick View Popup Modal & Touch Zoom
     ========================================================================== */
  function openQuickViewModal(productId) {
    const prod = TIME_TONE_DATA.products.find(p => p.id === productId);
    if (!prod || !DOM.quickViewCard) return;

    DOM.quickViewCard.innerHTML = `
      <button class="close-btn modal-close-btn" style="position: absolute; top: 12px; right: 12px; z-index: 10;">
        <i class="fas fa-times"></i>
      </button>
      <div class="zoom-image-container">
        <img src="${prod.images[0]}" alt="${prod.name}" />
      </div>
      <div>
        <div class="product-cat">${prod.category}</div>
        <h2 style="font-size: 1.5rem; margin-bottom: 0.4rem;">${prod.name}</h2>
        <div class="product-rating" style="margin-bottom: 0.75rem;">
          <i class="fas fa-star"></i> <span>${prod.rating}</span> (${prod.reviewCount} reviews)
        </div>
        <div style="font-family: var(--font-heading); font-size: 1.5rem; color: var(--gold-primary); margin-bottom: 0.75rem;">
          $${prod.price} ${prod.originalPrice ? `<span class="original-price">$${prod.originalPrice}</span>` : ''}
        </div>
        <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 1.25rem;">${prod.description}</p>
        
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <button class="btn btn-primary" id="qv-add-cart-btn" style="flex: 1; min-width: 140px;">
            <i class="fas fa-shopping-bag me-1"></i> Add to Cart
          </button>
          <a href="#product/${prod.id}" class="btn btn-outline qv-full-details-link" style="flex: 1; min-width: 140px;">Full Details</a>
        </div>
      </div>
    `;

    DOM.quickViewBackdrop.classList.add('open');

    DOM.quickViewCard.querySelector('.modal-close-btn').addEventListener('click', closeQuickViewModal);
    DOM.quickViewCard.querySelector('.qv-full-details-link').addEventListener('click', closeQuickViewModal);
    DOM.quickViewCard.querySelector('#qv-add-cart-btn').addEventListener('click', () => {
      addToCart(prod, 1);
      closeQuickViewModal();
    });
  }

  function closeQuickViewModal() {
    if (DOM.quickViewBackdrop) DOM.quickViewBackdrop.classList.remove('open');
  }

  /* ==========================================================================
     7. Interactive 360 Spin & Mobile Product Details Page
     ========================================================================== */
  function renderProductDetailPage(product) {
    const container = document.getElementById('page-product-detail');
    if (!container) return;

    AppState.currentSpinFrameIndex = 0;
    const spinFrames = product.spinFrames || product.images;

    container.innerHTML = `
      <section class="product-detail-section">
        <div class="container">
          <div class="product-detail-grid">
            <!-- 360 Spin & Image Carousel -->
            <div class="gallery-wrapper">
              <div class="spin-viewer-container" id="spin-viewer">
                <img src="${spinFrames[0]}" alt="${product.name}" class="spin-image" id="spin-frame-img" />
                <div class="spin-controls-overlay">
                  <div class="spin-badge"><i class="fas fa-sync-alt fa-spin me-1"></i> 360° Interactive</div>
                  <span style="font-size: 0.7rem; color: var(--text-secondary);">Swipe to rotate</span>
                </div>
              </div>
              <!-- Requirement 5: Swipeable Carousel Thumbs -->
              <div class="gallery-thumbs">
                ${product.images.map((img, i) => `
                  <img src="${img}" class="thumb-img ${i === 0 ? 'active' : ''}" data-index="${i}" alt="Thumbnail ${i+1}" />
                `).join('')}
              </div>
            </div>

            <!-- Product Specs & Variants -->
            <div class="pdetail-info">
              <div class="section-tag">${product.category}</div>
              <h1 class="pdetail-title">${product.name}</h1>
              <div class="pdetail-tagline">${product.tagline}</div>
              
              <div class="product-rating" style="margin-bottom: 0.75rem;">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <span style="color: var(--text-primary); font-weight: 600;">${product.rating}</span>
                <span class="rating-count">(${product.reviewCount} Reviews)</span>
              </div>

              <div class="pdetail-price-row">
                <div class="pdetail-price">$${product.price}</div>
                ${product.originalPrice ? `<div class="original-price" style="font-size: 1rem;">$${product.originalPrice}</div>` : ''}
                <span class="badge badge-gold ms-auto">In Stock</span>
              </div>

              <p class="pdetail-desc">${product.description}</p>

              <!-- Color Variants -->
              ${product.variants?.colors ? `
                <div class="variant-group">
                  <div class="variant-label">
                    <span>Color Finish</span>
                    <strong id="selected-color-name" style="color: var(--gold-primary);">${product.variants.colors[0].name}</strong>
                  </div>
                  <div class="color-options">
                    ${product.variants.colors.map((c, i) => `
                      <div class="color-swatch ${i === 0 ? 'active' : ''}" data-name="${c.name}" style="background-color: ${c.hex};" title="${c.name}"></div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <!-- Size Variants -->
              ${product.variants?.sizes ? `
                <div class="variant-group">
                  <div class="variant-label"><span>Case / Strap Size</span></div>
                  <div class="size-options">
                    ${product.variants.sizes.map((s, i) => `
                      <button class="size-btn ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <!-- Actions (Desktop + Mobile) -->
              <div class="pdetail-actions">
                <div class="qty-picker">
                  <button class="qty-btn" id="pdetail-qty-minus">-</button>
                  <span class="qty-val" id="pdetail-qty-val">1</span>
                  <button class="qty-btn" id="pdetail-qty-plus">+</button>
                </div>
                <button class="btn btn-primary" id="pdetail-add-cart-btn" style="flex: 1;">
                  <i class="fas fa-shopping-bag me-1"></i> Add to Cart
                </button>
              </div>

              <!-- Technical Specs -->
              <div style="background: var(--bg-tertiary); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 1.25rem; margin-top: 1rem;">
                <h4 style="margin-bottom: 0.75rem; color: var(--gold-primary); font-size: 0.9rem;"><i class="fas fa-microchip me-1"></i> Specifications</h4>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; font-size: 0.8rem;">
                  ${Object.entries(product.specs || {}).map(([key, val]) => `
                    <div>
                      <span style="color: var(--text-muted); text-transform: uppercase; font-size: 0.65rem; display: block;">${key.replace(/([A-Z])/g, ' $1')}</span>
                      <strong>${val}</strong>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- Why Our Watches -->
              <div class="why-watches-grid">
                ${TIME_TONE_DATA.craftsmanshipHighlights.map(h => `
                  <div class="why-card">
                    <i class="fas ${h.icon} why-icon"></i>
                    <div class="why-title">${h.title}</div>
                    <div class="why-desc">${h.description}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Requirement 5: Mobile Sticky Bottom Add to Cart Bar -->
      <div class="mobile-sticky-pdetail-bar" id="mobile-sticky-pdetail-bar">
        <div>
          <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">${product.name}</span>
          <strong style="font-family: var(--font-heading); color: var(--gold-primary); font-size: 1.1rem;">$${product.price}</strong>
        </div>
        <button class="btn btn-primary" id="mobile-sticky-add-cart-btn" style="padding: 0.6rem 1.25rem; font-size: 0.8rem;">
          <i class="fas fa-shopping-bag me-1"></i> Add to Cart
        </button>
      </div>
    `;

    setupSpinViewer(spinFrames);

    // Thumbnail Clicks
    container.querySelectorAll('.thumb-img').forEach(thumb => {
      thumb.addEventListener('click', () => {
        container.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        const imgEl = document.getElementById('spin-frame-img');
        if (imgEl) imgEl.src = thumb.src;
      });
    });

    // Qty Controls
    let qty = 1;
    const qtyVal = document.getElementById('pdetail-qty-val');
    document.getElementById('pdetail-qty-minus')?.addEventListener('click', () => {
      if (qty > 1) { qty--; qtyVal.textContent = qty; }
    });
    document.getElementById('pdetail-qty-plus')?.addEventListener('click', () => {
      qty++; qtyVal.textContent = qty;
    });

    // Swatches
    container.querySelectorAll('.color-swatch').forEach(swatch => {
      swatch.addEventListener('click', () => {
        container.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        const nameEl = document.getElementById('selected-color-name');
        if (nameEl) nameEl.textContent = swatch.dataset.name;
        AppState.selectedColorVariant = swatch.dataset.name;
      });
    });

    container.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        AppState.selectedSizeVariant = btn.dataset.size;
      });
    });

    // Add to Cart Listeners
    const handleAdd = () => addToCart(product, qty, AppState.selectedColorVariant, AppState.selectedSizeVariant);
    document.getElementById('pdetail-add-cart-btn')?.addEventListener('click', handleAdd);
    document.getElementById('mobile-sticky-add-cart-btn')?.addEventListener('click', handleAdd);
  }

  function setupSpinViewer(frames) {
    const spinViewer = document.getElementById('spin-viewer');
    const spinImg = document.getElementById('spin-frame-img');
    if (!spinViewer || !spinImg || frames.length <= 1) return;

    let isDragging = false;
    let startX = 0;
    let currentFrame = 0;

    function updateFrame(deltaX) {
      const sensitivity = 15;
      const frameShift = Math.floor(deltaX / sensitivity);
      let newFrame = (currentFrame + frameShift) % frames.length;
      if (newFrame < 0) newFrame += frames.length;
      spinImg.src = frames[newFrame];
    }

    spinViewer.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.clientX;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      updateFrame(e.clientX - startX);
    });

    window.addEventListener('mouseup', (e) => {
      if (isDragging) {
        const deltaX = e.clientX - startX;
        currentFrame = Math.floor((currentFrame + deltaX / 15)) % frames.length;
        if (currentFrame < 0) currentFrame += frames.length;
        isDragging = false;
      }
    });

    // Touch Swipe Support
    spinViewer.addEventListener('touchstart', (e) => {
      isDragging = true;
      startX = e.touches[0].clientX;
    }, { passive: true });

    spinViewer.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      updateFrame(e.touches[0].clientX - startX);
    }, { passive: true });

    spinViewer.addEventListener('touchend', () => {
      isDragging = false;
    });
  }

  /* ==========================================================================
     8. Reviews & Instagram Feed
     ========================================================================== */
  function renderReviews() {
    const container = document.getElementById('reviews-grid');
    if (!container) return;
    container.innerHTML = TIME_TONE_DATA.reviews.map(rev => `
      <div class="review-card">
        <div class="review-header">
          <img src="${rev.avatar}" alt="${rev.author}" class="review-avatar" />
          <div>
            <div class="review-author">${rev.author}</div>
            <div class="review-stars">
              ${'<i class="fas fa-star"></i>'.repeat(rev.rating)}
            </div>
          </div>
        </div>
        <h4 style="font-size: 0.95rem; margin-bottom: 0.4rem; font-family: var(--font-heading);">${rev.title}</h4>
        <p class="review-content">"${rev.content}"</p>
      </div>
    `).join('');
  }

  function renderInstagramFeed() {
    const container = document.getElementById('ig-grid');
    if (!container) return;
    container.innerHTML = TIME_TONE_DATA.instagramPosts.map(post => `
      <div class="ig-card">
        <img src="${post.image}" alt="Instagram Post" />
        <div class="ig-overlay">
          <span><i class="fas fa-heart me-1"></i> ${post.likes}</span>
        </div>
      </div>
    `).join('');
  }

  /* ==========================================================================
     9. Initialization
     ========================================================================== */
  function init() {
    renderCategoryTabs();
    renderProductsGrid();
    renderReviews();
    renderInstagramFeed();
    renderCartDrawer();
    updateCartBadges();

    navigateTo(window.location.hash);

    document.querySelectorAll('.open-cart-btn').forEach(b => b.addEventListener('click', openCartDrawer));
    document.getElementById('close-cart-btn')?.addEventListener('click', closeCartDrawer);
    
    DOM.cartDrawerBackdrop?.addEventListener('click', (e) => {
      if (e.target === DOM.cartDrawerBackdrop) closeCartDrawer();
    });

    DOM.quickViewBackdrop?.addEventListener('click', (e) => {
      if (e.target === DOM.quickViewBackdrop) closeQuickViewModal();
    });

    DOM.sortSelect?.addEventListener('change', (e) => {
      AppState.sortBy = e.target.value;
      renderProductsGrid();
    });

    document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = e.target.querySelector('input');
      if (input && input.value.trim()) {
        showToast('Subscribed to VIP Insider!', 'fa-envelope-open');
        input.value = '';
      }
    });

    document.getElementById('contact-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Message sent! Our Concierge will respond shortly.', 'fa-paper-plane');
      e.target.reset();
    });
  }

  init();
});
