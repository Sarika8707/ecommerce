/* ==========================================================================
   ATELIER VERA — Storefront Catalog, Cart & Interactive State
   ========================================================================== */

const CATALOG = [
  {
    id: 'kyoto-pourover',
    name: 'Kyoto Stoneware Pour-Over Set',
    category: 'Home & Living',
    price: 148,
    compareAt: 175,
    badge: 'Bestseller',
    badgeType: 'default',
    rating: 4.9,
    reviews: 184,
    image: 'assets/images/prod-ceramic-pour.svg',
    swatches: [
      { name: 'Warm Sand', hex: '#D6C7B3' },
      { name: 'Slate Clay', hex: '#5D5A55' },
      { name: 'Raw Terracotta', hex: '#B85D3B' }
    ],
    sizes: ['600ml Carafe', '900ml Carafe'],
    description: 'Wheel-thrown in small batches from mineral-rich clay. Features spiral interior ribs for balanced extraction and a walnut-collar heat guard.',
    materials: 'High-fired stoneware ceramic with raw unglazed foot, natural walnut collar, BPA-free lead-free satin glaze.',
    dimensions: 'Height 21.5 cm × Diameter 12.2 cm • Dishwasher safe (remove walnut collar).',
    shipping: 'Dispatches within 24 hours. Complimentary express delivery on orders over $150 and 30-day studio returns.'
  },
  {
    id: 'oslo-desk-lamp',
    name: 'Oslo Architectural Brass Lamp',
    category: 'Workspace',
    price: 265,
    compareAt: null,
    badge: 'New Arrival',
    badgeType: 'new',
    rating: 4.9,
    reviews: 92,
    image: 'assets/images/prod-desk-lamp.svg',
    swatches: [
      { name: 'Brushed Brass', hex: '#C8A164' },
      { name: 'Matte Obsidian', hex: '#23211E' }
    ],
    sizes: ['Standard (EU/US)', 'USB-C Cordless'],
    description: 'Precision-spun brushed brass dome paired with a weighted cast-iron base. Stepless rotary dimmer casts warm 2700K directional task lighting.',
    materials: 'Solid spun brass, powder-coated steel base, braided linen power cord (2.0m).',
    dimensions: 'Height 44 cm × Shade Ø 26 cm • Integrated 8W warm LED (30,000 hr lifespan).',
    shipping: 'Includes 2-year craft warranty and universal plug adapter.'
  },
  {
    id: 'cognac-leather-tote',
    name: 'Bridle Leather Everyday Tote',
    category: 'Apparel',
    price: 320,
    compareAt: 360,
    badge: 'Limited',
    badgeType: 'sale',
    rating: 4.8,
    reviews: 127,
    image: 'assets/images/prod-leather-tote.svg',
    swatches: [
      { name: 'Cognac Tan', hex: '#9E522B' },
      { name: 'Espresso', hex: '#3D271C' },
      { name: 'Olive Hide', hex: '#4B5647' }
    ],
    sizes: ['14" Laptop Fit', '16" Atelier Large'],
    description: 'Cut from full-grain vegetable-tanned Italian bridle leather that develops a rich amber patina over years of daily commute.',
    materials: '100% full-grain Tuscan leather, solid sand-cast brass rivets, waxed linen stitching, unlined suede interior pocket.',
    dimensions: '38 cm × 34 cm × 13 cm • Strap drop 26 cm • Weight 780 g.',
    shipping: 'Includes organic cotton dust bag and complimentary leather care balm sample.'
  },
  {
    id: 'merino-wool-throw',
    name: 'Merino Herringbone Wool Throw',
    category: 'Home & Living',
    price: 185,
    compareAt: null,
    badge: null,
    badgeType: 'default',
    rating: 5.0,
    reviews: 215,
    image: 'assets/images/prod-wool-throw.svg',
    swatches: [
      { name: 'Oatmeal', hex: '#E3D9C9' },
      { name: 'Warm Charcoal', hex: '#4A4743' },
      { name: 'Sage Mist', hex: '#7A8D7D' }
    ],
    sizes: ['140 × 200 cm', '160 × 220 cm'],
    description: 'Loom-woven in northern Portugal from ultra-fine extra-soft merino wool. Breathable warmth with hand-twisted fringe edges.',
    materials: '100% RWS-certified extra-fine Merino wool (340 gsm).',
    dimensions: '140 × 200 cm including 8 cm hand-knotted fringe.',
    shipping: 'Ships plastic-free in recycled linen wrap.'
  },
  {
    id: 'nori-wireless-speaker',
    name: 'Nori Acoustic Wireless Speaker',
    category: 'Workspace',
    price: 295,
    compareAt: 340,
    badge: 'Save $45',
    badgeType: 'sale',
    rating: 4.8,
    reviews: 76,
    image: 'assets/images/prod-speaker.svg',
    swatches: [
      { name: 'Walnut & Oat', hex: '#765138' },
      { name: 'Smoked Oak', hex: '#2F2C28' }
    ],
    sizes: ['Studio Mono', 'Stereo Pair'],
    description: 'Warm, room-filling acoustic clarity housed in sustainably harvested American walnut and Danish woven textile.',
    materials: 'FSC-certified solid walnut plinth, Kvadrat-inspired acoustic weave, CNC-machined aluminum rotary dial.',
    dimensions: '22 cm × 21 cm × 11 cm • 18-hour battery life • Bluetooth 5.3 + AirPlay 2.',
    shipping: '2-year electronics warranty + free express courier delivery.'
  },
  {
    id: 'european-linen-overshirt',
    name: 'European Linen Chore Overshirt',
    category: 'Apparel',
    price: 168,
    compareAt: null,
    badge: 'New Arrival',
    badgeType: 'new',
    rating: 4.9,
    reviews: 64,
    image: 'assets/images/prod-linen-shirt.svg',
    swatches: [
      { name: 'Sage Olive', hex: '#586C5C' },
      { name: 'Undyed Flax', hex: '#D8CEBE' },
      { name: 'Deep Navy', hex: '#283340' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Relaxed architectural silhouette garment-washed for effortless softness from day one. Finished with genuine horn buttons.',
    materials: '100% Normandy flax linen (220 gsm heavyweight weave), natural horn buttons.',
    dimensions: 'True-to-size relaxed fit • Model is 182 cm wearing size M.',
    shipping: 'Free size exchanges within 30 days.'
  },
  {
    id: 'atelier-field-watch',
    name: 'Atelier 38mm Field Dress Watch',
    category: 'Apparel',
    price: 390,
    compareAt: null,
    badge: 'Signature',
    badgeType: 'default',
    rating: 4.9,
    reviews: 109,
    image: 'assets/images/prod-watch.svg',
    swatches: [
      { name: 'Cream / Saddle', hex: '#C07A4B' },
      { name: 'Charcoal / Black', hex: '#22211F' }
    ],
    sizes: ['38mm Case', '40mm Case'],
    description: 'Minimalist three-hand dress timepiece featuring a sapphire crystal face, Swiss Ronda movement, and quick-release vegetable-tanned strap.',
    materials: '316L brushed stainless steel, domed sapphire crystal, Italian saddle leather.',
    dimensions: '38 mm case × 7.8 mm slim profile • 5 ATM water resistance.',
    shipping: 'Presented in a walnut collector box with 2-year movement warranty.'
  },
  {
    id: 'cedar-hinoki-candle',
    name: 'Cedar & Hinoki Amber Candle',
    category: 'Home & Living',
    price: 54,
    compareAt: null,
    badge: null,
    badgeType: 'default',
    rating: 4.9,
    reviews: 312,
    image: 'assets/images/prod-candle.svg',
    swatches: [
      { name: 'Cedar & Hinoki', hex: '#9A5424' },
      { name: 'Fig & Vetiver', hex: '#4B5B4A' }
    ],
    sizes: ['260g (55hr)', '500g Double Wick'],
    description: 'Hand-poured soy and coconut wax infused with Japanese hinoki cypress, Atlas cedarwood, and dry white vetiver.',
    materials: '100% botanical soy-coconut wax, unbleached cotton wick, reusable amber apothecary glass & brass lid.',
    dimensions: '260 g / 9.2 oz • ~55 hours clean burn time.',
    shipping: 'Dispatches same day on orders placed before 2 PM.'
  }
];

const CURRENCIES = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 }
};

const FREE_SHIPPING_THRESHOLD = 150;

const StoreState = {
  cart: JSON.parse(localStorage.getItem('atelier_vera_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('atelier_vera_wishlist') || '[]'),
  currency: localStorage.getItem('atelier_vera_currency') || 'USD',
  promo: localStorage.getItem('atelier_vera_promo') || '',
  activeCategory: 'All',
  sortBy: 'featured',
  searchQuery: ''
};

// Pre-seed 1 signature item if user visits for the very first time so cart preview looks inviting (optional: keep empty or seeded? Let's keep it clean or let user add, actually 1 click adds instantly!)
function saveState() {
  localStorage.setItem('atelier_vera_cart', JSON.stringify(StoreState.cart));
  localStorage.setItem('atelier_vera_wishlist', JSON.stringify(StoreState.wishlist));
  localStorage.setItem('atelier_vera_currency', StoreState.currency);
  localStorage.setItem('atelier_vera_promo', StoreState.promo);
}

function formatPrice(usdAmount) {
  const cfg = CURRENCIES[StoreState.currency] || CURRENCIES.USD;
  const converted = Math.round(usdAmount * cfg.rate);
  return `${cfg.symbol}${converted.toLocaleString()}`;
}

function showToast(message) {
  let toast = document.getElementById('toastNotification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotification';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function addToCart(productId, variantText = null, qty = 1, openDrawer = true) {
  const prod = CATALOG.find(p => p.id === productId);
  if (!prod) return;
  const chosenVariant = variantText || `${prod.swatches[0].name} • ${prod.sizes[0]}`;
  const existing = StoreState.cart.find(item => item.id === productId && item.variant === chosenVariant);
  if (existing) {
    existing.qty += qty;
  } else {
    StoreState.cart.push({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      image: prod.image,
      variant: chosenVariant,
      qty
    });
  }
  saveState();
  updateBadges();
  renderCartDrawer();
  showToast(`Added "${prod.name}" to your bag`);
  if (openDrawer) openCartDrawer();
}

function updateCartQty(index, delta) {
  if (!StoreState.cart[index]) return;
  StoreState.cart[index].qty += delta;
  if (StoreState.cart[index].qty <= 0) {
    StoreState.cart.splice(index, 1);
  }
  saveState();
  updateBadges();
  renderCartDrawer();
  if (typeof renderCheckoutSummary === 'function') renderCheckoutSummary();
}

function removeFromCart(index) {
  StoreState.cart.splice(index, 1);
  saveState();
  updateBadges();
  renderCartDrawer();
  if (typeof renderCheckoutSummary === 'function') renderCheckoutSummary();
}

function toggleWishlist(productId) {
  const idx = StoreState.wishlist.indexOf(productId);
  const prod = CATALOG.find(p => p.id === productId);
  if (idx >= 0) {
    StoreState.wishlist.splice(idx, 1);
    showToast(`Removed "${prod?.name || 'item'}" from saved`);
  } else {
    StoreState.wishlist.push(productId);
    showToast(`Saved "${prod?.name || 'item'}" to wishlist`);
  }
  saveState();
  updateBadges();
  if (document.getElementById('productsGrid')) renderCatalog();
}

function getCartTotals() {
  const subtotal = StoreState.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = StoreState.promo.toUpperCase() === 'WELCOME10' ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 14;
  return { subtotal, discount, shipping, total: afterDiscount + shipping };
}

function updateBadges() {
  const totalQty = StoreState.cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('[data-cart-count]').forEach(el => {
    el.textContent = totalQty;
  });
  const wishCount = StoreState.wishlist.length;
  document.querySelectorAll('[data-wishlist-count]').forEach(el => {
    el.textContent = wishCount;
    el.classList.toggle('empty', wishCount === 0);
  });
}

function openCartDrawer() {
  document.getElementById('cartDrawerBackdrop')?.classList.add('open');
  document.getElementById('cartDrawer')?.classList.add('open');
}

function closeCartDrawer() {
  document.getElementById('cartDrawerBackdrop')?.classList.remove('open');
  document.getElementById('cartDrawer')?.classList.remove('open');
}

function renderCartDrawer() {
  const body = document.getElementById('cartDrawerBody');
  const footer = document.getElementById('cartDrawerFooter');
  const meterText = document.getElementById('shippingMeterText');
  const meterFill = document.getElementById('shippingBarFill');
  if (!body || !footer) return;

  const { subtotal, discount, shipping, total } = getCartTotals();

  if (meterText && meterFill) {
    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      meterText.innerHTML = '<strong>Complimentary Express Shipping</strong> unlocked!';
      meterFill.style.width = '100%';
    } else {
      const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
      const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
      meterText.innerHTML = `Add <strong>${formatPrice(remaining)}</strong> more for complimentary express shipping`;
      meterFill.style.width = `${pct}%`;
    }
  }

  if (StoreState.cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <h4>Your bag is empty</h4>
        <p>Explore our small-batch ceramics, workspace lighting, and European linen essentials.</p>
      </div>
    `;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  body.innerHTML = StoreState.cart.map((item, idx) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <div>
          <div class="cart-item-top">
            <a href="product.html?id=${item.id}" class="cart-item-title">${item.name}</a>
            <button class="cart-item-remove" onclick="removeFromCart(${idx})">Remove</button>
          </div>
          <div class="cart-item-variant">${item.variant}</div>
        </div>
        <div class="cart-item-bottom">
          <div class="qty-stepper">
            <button aria-label="Decrease quantity" onclick="updateCartQty(${idx}, -1)">−</button>
            <span>${item.qty}</span>
            <button aria-label="Increase quantity" onclick="updateCartQty(${idx}, 1)">+</button>
          </div>
          <strong>${formatPrice(item.price * item.qty)}</strong>
        </div>
      </div>
    </div>
  `).join('');

  document.getElementById('drawerSubtotal').textContent = formatPrice(subtotal);
  const discRow = document.getElementById('drawerDiscountRow');
  if (discount > 0 && discRow) {
    discRow.style.display = 'flex';
    document.getElementById('drawerDiscount').textContent = `−${formatPrice(discount)}`;
  } else if (discRow) {
    discRow.style.display = 'none';
  }
  document.getElementById('drawerShipping').textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
  document.getElementById('drawerTotal').textContent = formatPrice(total);
}

function applyPromoCode() {
  const input = document.getElementById('promoInput');
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (code === 'WELCOME10') {
    StoreState.promo = 'WELCOME10';
    saveState();
    renderCartDrawer();
    if (typeof renderCheckoutSummary === 'function') renderCheckoutSummary();
    showToast('Promo code WELCOME10 applied (10% off)');
  } else if (!code) {
    StoreState.promo = '';
    saveState();
    renderCartDrawer();
  } else {
    showToast('Try code WELCOME10 for 10% off');
  }
}

/* ==========================================================================
   Storefront Catalog & Quick View (index.html)
   ========================================================================== */
function getFilteredProducts() {
  let list = CATALOG.filter(p => {
    const matchCat = StoreState.activeCategory === 'All' || p.category === StoreState.activeCategory;
    const q = StoreState.searchQuery.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (StoreState.sortBy === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (StoreState.sortBy === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (StoreState.sortBy === 'rating') {
    list = [...list].sort((a, b) => b.reviews - a.reviews);
  }
  return list;
}

function renderCatalog() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const items = getFilteredProducts();
  if (items.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align:center; padding: 48px 16px; color: var(--ink-muted);">
        <h3 style="font-family: var(--font-display); font-size: 1.8rem; color: var(--ink-primary); margin-bottom: 8px;">No matching objects found</h3>
        <p>Try clearing your search or switching back to All Objects.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map(prod => {
    const saved = StoreState.wishlist.includes(prod.id);
    const badgeClass = prod.badgeType === 'sale' ? 'sale' : prod.badgeType === 'new' ? 'new' : '';
    return `
      <article class="product-card" data-id="${prod.id}">
        <div class="product-media">
          ${prod.badge ? `<span class="product-badge ${badgeClass}">${prod.badge}</span>` : ''}
          <button class="wishlist-btn ${saved ? 'saved' : ''}" aria-label="Save ${prod.name}" onclick="toggleWishlist('${prod.id}')">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <a href="product.html?id=${prod.id}">
            <img src="${prod.image}" alt="${prod.name}" loading="lazy">
          </a>
          <div class="product-hover-actions">
            <button class="quick-add-btn" onclick="addToCart('${prod.id}')">+ Quick Add</button>
            <button class="quick-view-btn" onclick="openQuickView('${prod.id}')">Quick View</button>
          </div>
        </div>
        <div class="product-meta">
          <span>${prod.category}</span>
          <span class="product-rating">★ ${prod.rating} (${prod.reviews})</span>
        </div>
        <a href="product.html?id=${prod.id}" class="product-title">${prod.name}</a>
        <div class="product-bottom-row">
          <div class="product-price">
            <span>${formatPrice(prod.price)}</span>
            ${prod.compareAt ? `<span class="price-compare">${formatPrice(prod.compareAt)}</span>` : ''}
          </div>
          <div class="swatch-row" aria-label="Color options">
            ${prod.swatches.map((sw, i) => `
              <button type="button" class="swatch-dot ${i === 0 ? 'active' : ''}" title="${sw.name}" style="background-color:${sw.hex}" onclick="selectCardSwatch(this)"></button>
            `).join('')}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function selectCardSwatch(btn) {
  const row = btn.closest('.swatch-row');
  if (!row) return;
  row.querySelectorAll('.swatch-dot').forEach(dot => dot.classList.remove('active'));
  btn.classList.add('active');
}

function setCategoryFilter(cat) {
  StoreState.activeCategory = cat;
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === cat);
  });
  renderCatalog();
}

function openQuickView(productId) {
  const prod = CATALOG.find(p => p.id === productId);
  const modal = document.getElementById('quickViewModal');
  if (!prod || !modal) return;

  let selectedSwatch = prod.swatches[0].name;
  let selectedSize = prod.sizes[0];
  let qty = 1;

  document.getElementById('qvImage').src = prod.image;
  document.getElementById('qvImage').alt = prod.name;
  document.getElementById('qvCategory').textContent = prod.category;
  document.getElementById('qvTitle').textContent = prod.name;
  document.getElementById('qvPrice').innerHTML = `${formatPrice(prod.price)} ${prod.compareAt ? `<span class="price-compare">${formatPrice(prod.compareAt)}</span>` : ''}`;
  document.getElementById('qvDesc').textContent = prod.description;
  document.getElementById('qvFullLink').href = `product.html?id=${prod.id}`;

  const swatchWrap = document.getElementById('qvSwatches');
  swatchWrap.innerHTML = prod.swatches.map((s, i) => `
    <button type="button" class="variant-pill ${i === 0 ? 'active' : ''}">${s.name}</button>
  `).join('');
  swatchWrap.querySelectorAll('button').forEach((b, i) => {
    b.onclick = () => {
      swatchWrap.querySelectorAll('button').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      selectedSwatch = prod.swatches[i].name;
    };
  });

  const sizeWrap = document.getElementById('qvSizes');
  sizeWrap.innerHTML = prod.sizes.map((sz, i) => `
    <button type="button" class="variant-pill ${i === 0 ? 'active' : ''}">${sz}</button>
  `).join('');
  sizeWrap.querySelectorAll('button').forEach((b, i) => {
    b.onclick = () => {
      sizeWrap.querySelectorAll('button').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      selectedSize = prod.sizes[i];
    };
  });

  const addBtn = document.getElementById('qvAddBtn');
  addBtn.onclick = () => {
    addToCart(prod.id, `${selectedSwatch} • ${selectedSize}`, qty, true);
    closeQuickView();
  };

  modal.classList.add('open');
}

function closeQuickView() {
  document.getElementById('quickViewModal')?.classList.remove('open');
}

function addMorningBundle() {
  addToCart('kyoto-pourover', 'Warm Sand • 600ml Carafe', 1, false);
  addToCart('merino-wool-throw', 'Oatmeal • 140 × 200 cm', 1, false);
  addToCart('cedar-hinoki-candle', 'Cedar & Hinoki • 260g (55hr)', 1, true);
  showToast('Added Morning Ritual 3-Piece Bundle to bag!');
}

/* ==========================================================================
   Shared Page Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  updateBadges();
  renderCartDrawer();

  // Sticky Header Scroll Elevation
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  });

  // Mobile Nav Toggle & Auto-Close
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('mainNavLinks');
  const MENU_OPEN_ICON = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
  const MENU_CLOSED_ICON = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';

  function setMobileMenu(isOpen) {
    if (!navLinks || !mobileBtn) return;
    navLinks.classList.toggle('mobile-open', isOpen);
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
    mobileBtn.innerHTML = isOpen ? MENU_OPEN_ICON : MENU_CLOSED_ICON;
  }

  mobileBtn?.addEventListener('click', e => {
    e.stopPropagation();
    const isOpen = !navLinks?.classList.contains('mobile-open');
    setMobileMenu(isOpen);
  });

  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  document.addEventListener('click', e => {
    if (navLinks?.classList.contains('mobile-open') && header && !header.contains(e.target)) {
      setMobileMenu(false);
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      setMobileMenu(false);
      closeCartDrawer();
      closeQuickView();
    }
  });

  // Search Toggle
  const searchBtn = document.getElementById('searchToggleBtn');
  const searchPanel = document.getElementById('searchBarPanel');
  const searchInput = document.getElementById('catalogSearchInput');
  searchBtn?.addEventListener('click', () => {
    searchPanel?.classList.toggle('open');
    if (searchPanel?.classList.contains('open')) searchInput?.focus();
  });
  searchInput?.addEventListener('input', e => {
    StoreState.searchQuery = e.target.value;
    renderCatalog();
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Currency Switcher
  const currSelect = document.getElementById('currencySelect');
  if (currSelect) {
    currSelect.value = StoreState.currency;
    currSelect.addEventListener('change', e => {
      StoreState.currency = e.target.value;
      saveState();
      renderCatalog();
      renderCartDrawer();
      if (typeof hydrateProductPage === 'function') hydrateProductPage();
      if (typeof renderCheckoutSummary === 'function') renderCheckoutSummary();
      showToast(`Currency switched to ${StoreState.currency}`);
    });
  }

  // Sort Select
  document.getElementById('catalogSort')?.addEventListener('change', e => {
    StoreState.sortBy = e.target.value;
    renderCatalog();
  });

  // Newsletter Form
  document.getElementById('newsletterForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    const feedback = document.getElementById('newsletterFeedback');
    if (emailInput && feedback) {
      feedback.textContent = `Welcome to the Studio Journal — your 10% code WELCOME10 has been sent to ${emailInput.value}.`;
      emailInput.value = '';
    }
  });

  // Render home catalog if present
  if (document.getElementById('productsGrid')) {
    renderCatalog();
  }
});
