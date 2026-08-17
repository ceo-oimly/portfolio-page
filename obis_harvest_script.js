/**
 * OBI'S HARVEST - PALM OIL LANDING PAGE JAVASCRIPT
 * Handles WhatsApp integration, bulk calculator, product filtering, FAQ accordion, and mobile navbar.
 */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '2348165519041'; // Business WhatsApp line: 08165519041

  /* --- 1. MOBILE MENU TOGGLE --- */
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });

    // Close menu when clicking link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
      });
    });
  }

  /* --- 2. NAVBAR SCROLL EFFECT --- */
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  /* --- 3. BULK ORDER PRICE CALCULATOR --- */
  const rangeInput = document.getElementById('volumeRange');
  const numberInput = document.getElementById('volumeNumber');
  const unitPriceEl = document.getElementById('unitPrice');
  const discountBadgeEl = document.getElementById('discountBadge');
  const discountAmountEl = document.getElementById('discountAmount');
  const totalPriceEl = document.getElementById('totalPrice');
  const calcWhatsappBtn = document.getElementById('calcWhatsappBtn');

  const BASE_PRICE_PER_LITER = 2200; // NGN 2,200 / Liter standard rate

  function calculateOrder(liters) {
    liters = Math.max(5, Math.min(10000, Number(liters) || 5));
    
    let discountPercent = 0;
    if (liters >= 500) {
      discountPercent = 12; // 12% discount for 500L+
    } else if (liters >= 100) {
      discountPercent = 8; // 8% discount for 100L+
    } else if (liters >= 25) {
      discountPercent = 5; // 5% discount for 25L+
    }

    const subtotal = liters * BASE_PRICE_PER_LITER;
    const discountValue = Math.round(subtotal * (discountPercent / 100));
    const finalTotal = subtotal - discountValue;
    const effectiveUnitPrice = Math.round(finalTotal / liters);

    // Update UI elements
    if (rangeInput) rangeInput.value = liters;
    if (numberInput) numberInput.value = liters;
    
    if (unitPriceEl) unitPriceEl.textContent = `₦${effectiveUnitPrice.toLocaleString()}/L`;
    if (discountBadgeEl) {
      if (discountPercent > 0) {
        discountBadgeEl.style.display = 'inline-block';
        discountBadgeEl.textContent = `${discountPercent}% Bulk Savings`;
      } else {
        discountBadgeEl.style.display = 'none';
      }
    }
    if (discountAmountEl) discountAmountEl.textContent = `-₦${discountValue.toLocaleString()}`;
    if (totalPriceEl) totalPriceEl.textContent = `₦${finalTotal.toLocaleString()}`;

    // Update WhatsApp CTA link with pre-filled message
    if (calcWhatsappBtn) {
      const message = `Hello Obi's Harvest! 🌴\nI would like to order *${liters} Liters* of pure Red Palm Oil.\n\n` +
                      `• Volume: ${liters} Liters\n` +
                      `• Estimated Total: ₦${finalTotal.toLocaleString()}\n` +
                      `• Discount Applied: ${discountPercent}%\n\n` +
                      `Please confirm availability and delivery timeline.`;
      
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      calcWhatsappBtn.setAttribute('href', whatsappUrl);
    }
  }

  if (rangeInput && numberInput) {
    rangeInput.addEventListener('input', (e) => calculateOrder(e.target.value));
    numberInput.addEventListener('input', (e) => calculateOrder(e.target.value));
    // Initial run
    calculateOrder(25);
  }

  /* --- 4. PRODUCT CATEGORY FILTER TABS --- */
  const filterBtns = document.querySelectorAll('.tab-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* --- 5. DIRECT WHATSAPP PRODUCT ORDER BUTTONS --- */
  const productWhatsappBtns = document.querySelectorAll('.btn-product-order');
  productWhatsappBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const productName = btn.getAttribute('data-product-name') || 'Palm Oil';
      const productPrice = btn.getAttribute('data-product-price') || '';
      
      const message = `Hello Obi's Harvest! 🌿\nI am interested in ordering: *${productName}* (${productPrice}).\n\nPlease send me payment details and delivery options.`;
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    });
  });

  /* --- 6. DIRECT WHATSAPP ORDER FORM SUBMISSION --- */
  const directOrderForm = document.getElementById('directOrderForm');
  if (directOrderForm) {
    directOrderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const fullName = document.getElementById('formName')?.value.trim() || 'Valued Customer';
      const phone = document.getElementById('formPhone')?.value.trim() || 'N/A';
      const location = document.getElementById('formLocation')?.value.trim() || 'Nigeria';
      const packageType = document.getElementById('formPackage')?.value || '25 Liters Jerrycan';
      const notes = document.getElementById('formNotes')?.value.trim() || 'None';

      const formMsg = `Hello Obi's Harvest! 🌴 New Order Request:\n\n` +
                      `👤 *Name*: ${fullName}\n` +
                      `📞 *Phone*: ${phone}\n` +
                      `📍 *Location*: ${location}\n` +
                      `📦 *Product*: ${packageType}\n` +
                      `📝 *Notes/Quantity*: ${notes}\n\n` +
                      `Looking forward to your response!`;

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formMsg)}`;
      window.open(whatsappUrl, '_blank');
    });
  }

  /* --- 7. FAQ ACCORDION --- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items
      faqItems.forEach(otherItem => otherItem.classList.remove('active'));
      
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
});
