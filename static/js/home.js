const products = [
  {
    id: 1,
    name: "AETHER Studio ANC",
    category: "Audio",
    price: 380,
    tag: "Flagship",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    description: "Reference-grade adaptive noise cancellation housed in CNC-milled silver aluminum with memory-foam acoustic seals.",
    specs: ["40mm Beryllium Drivers", "48-Hour Battery Life", "Lossless USB-C & Bluetooth 5.4"]
  },
  {
    id: 2,
    name: "Titanium Chrono 01",
    category: "Wearables",
    price: 450,
    tag: "Limited",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    description: "Ultra-thin Grade-5 brushed titanium timepiece with sapphire crystal face and monochrome micro-OLED telemetry.",
    specs: ["100m Water Resistance", "Sapphire Anti-Reflective Glass", "14-Day Standby Cell"]
  },
  {
    id: 3,
    name: "Monolith Key 75",
    category: "Workspace",
    price: 290,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    description: "Gasket-mounted 75% mechanical keyboard machined from solid anodized aluminum with custom linear silent switches.",
    specs: ["Hot-Swappable PCB", "Acoustic Silicone Dampening", "Tri-Mode Wireless / Wired"]
  },
  {
    id: 4,
    name: "Helios Smart Ring",
    category: "Wearables",
    price: 320,
    tag: "New",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=80",
    description: "Featherweight 2.8g inner-titanium biometric ring tracking recovery, sleep architecture, and HRV without a screen.",
    specs: ["Grade-5 Titanium Shell", "7-Day Magnetic Dock Charge", "24/7 Biometric Optical Array"]
  },
  {
    id: 5,
    name: "Pulse Acoustic Pod",
    category: "Audio",
    price: 240,
    tag: "Studio",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
    description: "Precision wireless earbuds enclosed in a weighted brushed-steel charging monolith with room-aware EQ.",
    specs: ["Adaptive Transparency", "IPX5 Sweat & Weather Shield", "32-Hour Total Case Playtime"]
  },
  {
    id: 6,
    name: "Flux MagSafe Dock",
    category: "Workspace",
    price: 145,
    tag: "Essential",
    image: "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=800&q=80",
    description: "Weighted architectural 2-in-1 magnetic charging pedestal crafted from matte obsidian steel and chrome.",
    specs: ["15W Qi2 Fast Magnetic Charge", "Weighted Anti-Slip Base", "Braided Silver USB-C Cable"]
  },
  {
    id: 7,
    name: "Vektor Carbon Wallet",
    category: "Accessories",
    price: 95,
    tag: "Minimal",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    description: "RFID-shielded anodized silver cardholder with quick-eject thumb mechanism for up to 8 cards.",
    specs: ["6061-T6 Aerospace Aluminum", "Integrated Cash Band", "7.8mm Ultra-Slim Profile"]
  },
  {
    id: 8,
    name: "Prism Desk Lamp",
    category: "Workspace",
    price: 210,
    tag: "Architect",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    description: "Cantilevered task luminaire with stepless capacitive dimming and glare-free edge-lit optics.",
    specs: ["CRI 98+ True Daylight", "Touch-Capacitive Silver Bar", "360° Counterbalanced Arm"]
  }
];

const state = {
  theme: localStorage.getItem("aether_theme") || "dark",
  category: "All",
  search: "",
  sort: "featured",
  wishlistOnly: false,
  wishlist: [],
  cart: [{ id: 1, finish: "Brushed Silver", qty: 1 }],
  promoApplied: false,
  modalProductId: null,
  modalFinish: "Brushed Silver",
  modalQty: 1
};

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const mobileSearchInput = document.getElementById("mobile-search-input");
const sortSelect = document.getElementById("sort-select");

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  setActiveNavLinkByPage();
  bindEvents();
  if (productGrid) renderProducts();
  updateCartUI();
  updateWishlistUI();
});

function setActiveNavLinkByPage() {
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const navLinks = document.querySelectorAll(".nav-pill-group .nav-cat-btn");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;

    const linkUrl = new URL(href, window.location.origin);
    const linkPath = linkUrl.pathname.replace(/\/+$/, "") || "/";

    if (linkPath === currentPath) {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    }
  });
}
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("aether_theme", theme);

  const sunIcon = document.getElementById("icon-sun");
  const moonIcon = document.getElementById("icon-moon");
  const footerLabel = document.getElementById("footer-theme-label");

  if (theme === "dark") {
    sunIcon.classList.remove("hidden");
    moonIcon.classList.add("hidden");
    if (footerLabel) footerLabel.textContent = "Mode: Dark";
  } else {
    sunIcon.classList.add("hidden");
    moonIcon.classList.remove("hidden");
    if (footerLabel) footerLabel.textContent = "Mode: Light";
  }
}

function toggleTheme() {
  applyTheme(state.theme === "dark" ? "light" : "dark");
}

function bindEvents() {
  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
  document.getElementById("footer-theme-btn").addEventListener("click", toggleTheme);

  document.querySelectorAll("[data-nav-cat]").forEach((btn) => {
    btn.addEventListener("click", () => selectCategory(btn.dataset.navCat, false));
  });

  document.querySelectorAll(".cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      state.wishlistOnly = false;
      syncCategoryButtons();
      renderProducts();
    });
  });

  document.querySelectorAll("[data-footer-cat]").forEach((link) => {
    link.addEventListener("click", () => selectCategory(link.dataset.footerCat, true));
  });

  [searchInput, mobileSearchInput].forEach((input) => {
    if (!input) return;
    input.addEventListener("input", (e) => {
      state.search = e.target.value.trim().toLowerCase();
      if (searchInput && input !== searchInput) searchInput.value = e.target.value;
      if (mobileSearchInput && input !== mobileSearchInput) mobileSearchInput.value = e.target.value;
      renderProducts();
    });
  });

  sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  document.getElementById("wishlist-nav-btn").addEventListener("click", () => {
    state.wishlistOnly = !state.wishlistOnly;
    syncCategoryButtons();
    renderProducts();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("reset-filters-btn").addEventListener("click", resetAllFilters);

  document.getElementById("hero-spotlight-btn").addEventListener("click", () => openQuickView(1));
  document.getElementById("spotlight-add-btn").addEventListener("click", () => addToCart(1));

  document.getElementById("close-qv-btn").addEventListener("click", closeQuickView);
  document.getElementById("qv-overlay").addEventListener("click", closeQuickView);

  document.getElementById("open-cart-btn").addEventListener("click", openCartDrawer);
  document.getElementById("footer-open-bag").addEventListener("click", openCartDrawer);
  document.getElementById("close-cart-btn").addEventListener("click", closeCartDrawer);
  document.getElementById("cart-overlay").addEventListener("click", closeCartDrawer);

  document.getElementById("apply-promo-btn").addEventListener("click", applyPromoCode);
  document.getElementById("checkout-btn").addEventListener("click", handleCheckout);

  document.querySelectorAll("[data-toast]").forEach((el) => {
    el.addEventListener("click", () => showToast(el.dataset.toast));
  });

  document.getElementById("newsletter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const emailEl = document.getElementById("newsletter-email");
    if (emailEl.value) {
      showToast(`Subscribed ${emailEl.value} to AETHER Private Dispatch.`);
      emailEl.value = "";
    }
  });
}

function selectCategory(cat, shouldScroll) {
  state.category = cat;
  state.wishlistOnly = false;
  syncCategoryButtons();
  renderProducts();
  if (shouldScroll) {
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  }
}

function syncCategoryButtons() {
  document.querySelectorAll(".cat-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.cat === state.category && !state.wishlistOnly);
  });

  document.querySelectorAll("[data-nav-cat]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.navCat === state.category && !state.wishlistOnly);
  });
}

function resetAllFilters() {
  state.category = "All";
  state.search = "";
  state.sort = "featured";
  state.wishlistOnly = false;
  if (searchInput) searchInput.value = "";
  if (mobileSearchInput) mobileSearchInput.value = "";
  sortSelect.value = "featured";
  syncCategoryButtons();
  renderProducts();
}

function renderProducts() {
  const filtered = products.filter((p) => {
    const matchesCat = state.category === "All" || p.category === state.category;
    const matchesSearch =
      p.name.toLowerCase().includes(state.search) ||
      p.category.toLowerCase().includes(state.search) ||
      p.description.toLowerCase().includes(state.search);
    const matchesWish = !state.wishlistOnly || state.wishlist.includes(p.id);
    return matchesCat && matchesSearch && matchesWish;
  });

  if (state.sort === "low-high") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sort === "high-low") {
    filtered.sort((a, b) => b.price - a.price);
  }

  const statusBar = document.getElementById("filter-status");
  const statusText = document.getElementById("filter-status-text");

  if (state.wishlistOnly || state.search || state.category !== "All") {
    statusBar.classList.remove("hidden");
    statusText.textContent = state.wishlistOnly
      ? `Showing ${filtered.length} saved item(s) in your wishlist`
      : `Showing ${filtered.length} object(s) ${state.category !== "All" ? `in ${state.category}` : ""}`;
  } else {
    statusBar.classList.add("hidden");
  }

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div class="liquid-card empty-state">
        <p style="font-size:1rem;font-weight:500;margin-bottom:6px;">No matching objects found</p>
        <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:18px;">Try adjusting your category filter or search query.</p>
        <button type="button" class="btn-solid btn-sm" onclick="resetAllFilters()">Reset View</button>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered
    .map((product) => {
      const isWished = state.wishlist.includes(product.id);
      const fallback = `https://placehold.co/600x600/111115/E2E4E9?text=${encodeURIComponent(product.name)}`;

      return `
        <article class="liquid-card product-card">
          <div>
            <div class="product-media">
              <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.onerror=null;this.src='${fallback}';"
                onclick="openQuickView(${product.id})"
              />
              <span class="product-tag">${product.tag}</span>
              <button
                type="button"
                class="wish-btn ${isWished ? "active" : ""}"
                aria-label="Save ${product.name} to wishlist"
                onclick="toggleWishlist(${product.id})"
              >
                <svg class="icon-svg" fill="${isWished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </button>
              <button type="button" class="quick-view-pill" onclick="openQuickView(${product.id})">Quick View</button>
            </div>

            <div class="product-meta-row">
              <span class="product-cat">${product.category}</span>
              <span class="product-price">$${product.price}</span>
            </div>
            <h3 class="product-name" onclick="openQuickView(${product.id})">${product.name}</h3>
            <p class="product-desc">${product.description}</p>
          </div>

          <button type="button" class="add-card-btn" onclick="addToCart(${product.id})">
            <span>Add to Bag</span>
            <span>&bull;</span>
            <span>$${product.price}</span>
          </button>
        </article>
      `;
    })
    .join("");
}

function toggleWishlist(id) {
  const idx = state.wishlist.indexOf(id);
  const product = products.find((p) => p.id === id);
  if (idx === -1) {
    state.wishlist.push(id);
    showToast(`Saved ${product.name} to wishlist.`);
  } else {
    state.wishlist.splice(idx, 1);
    showToast(`Removed ${product.name} from wishlist.`);
  }
  updateWishlistUI();
  renderProducts();
}

function updateWishlistUI() {
  const badge = document.getElementById("wishlist-badge");
  if (state.wishlist.length > 0) {
    badge.textContent = state.wishlist.length;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

function openQuickView(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  state.modalProductId = id;
  state.modalFinish = "Brushed Silver";
  state.modalQty = 1;

  const fallback = `https://placehold.co/600x600/111115/E2E4E9?text=${encodeURIComponent(product.name)}`;

  document.getElementById("quick-view-content").innerHTML = `
    <div class="modal-img-box">
      <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='${fallback}';" />
    </div>
    <div>
      <div class="modal-meta-top">
        <span class="modal-cat-pill">${product.category}</span>
        <span class="modal-stock">In Stock</span>
      </div>
      <h2 id="qv-heading" class="modal-title">${product.name}</h2>
      <p class="modal-price">$${product.price}.00 USD</p>
      <p class="modal-desc">${product.description}</p>

      <ul class="modal-specs">
        ${product.specs.map((s) => `<li><span class="spec-bullet"></span><span>${s}</span></li>`).join("")}
      </ul>

      <div>
        <span class="finish-label">Surface Finish: <strong id="selected-finish-label">Brushed Silver</strong></span>
        <div class="finish-options">
          <button type="button" class="finish-btn active" data-finish="Brushed Silver">
            <span class="swatch swatch-silver"></span> Silver
          </button>
          <button type="button" class="finish-btn" data-finish="Obsidian Black">
            <span class="swatch swatch-obsidian"></span> Obsidian
          </button>
          <button type="button" class="finish-btn" data-finish="Chalk White">
            <span class="swatch swatch-white"></span> White
          </button>
        </div>
      </div>

      <div class="modal-cta-row">
        <div class="qty-stepper">
          <button type="button" id="qv-qty-minus">-</button>
          <span id="modal-qty-val">1</span>
          <button type="button" id="qv-qty-plus">+</button>
        </div>
        <button type="button" id="qv-add-btn" class="btn-solid flex-grow-btn">Add to Bag</button>
      </div>
    </div>
  `;

  document.querySelectorAll(".finish-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.modalFinish = btn.dataset.finish;
      document.getElementById("selected-finish-label").textContent = state.modalFinish;
      document.querySelectorAll(".finish-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  document.getElementById("qv-qty-minus").addEventListener("click", () => {
    state.modalQty = Math.max(1, state.modalQty - 1);
    document.getElementById("modal-qty-val").textContent = state.modalQty;
  });

  document.getElementById("qv-qty-plus").addEventListener("click", () => {
    state.modalQty += 1;
    document.getElementById("modal-qty-val").textContent = state.modalQty;
  });

  document.getElementById("qv-add-btn").addEventListener("click", () => {
    addToCart(state.modalProductId, state.modalFinish, state.modalQty);
    closeQuickView();
  });

  document.getElementById("quick-view-modal").classList.remove("hidden");
}

function closeQuickView() {
  document.getElementById("quick-view-modal").classList.add("hidden");
}

function addToCart(id, finish = "Brushed Silver", qty = 1) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === id && item.finish === finish);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id, finish, qty });
  }

  updateCartUI();
  showToast(`Added ${product.name} (${finish}) to your bag.`);
}

function updateCartQty(index, delta) {
  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  updateCartUI();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  updateCartUI();
}

function applyPromoCode() {
  const code = document.getElementById("promo-input").value.trim().toUpperCase();
  if (code === "SILVER10") {
    state.promoApplied = true;
    showToast("Promo code SILVER10 applied: 10% off!");
    updateCartUI();
  } else {
    showToast("Invalid promo code. Try SILVER10.");
  }
}

function updateCartUI() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-badge").textContent = totalItems;
  document.getElementById("cart-drawer-count").textContent = `${totalItems} item${totalItems === 1 ? "" : "s"} selected`;

  const container = document.getElementById("cart-items-container");
  const checkoutBtn = document.getElementById("checkout-btn");

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <p style="font-size:0.88rem;font-weight:500;margin-bottom:4px;">Your bag is empty</p>
        <p style="font-size:0.76rem;color:var(--text-muted);">Explore our minimalist objects to begin.</p>
      </div>
    `;
    checkoutBtn.disabled = true;
  } else {
    checkoutBtn.disabled = false;
    container.innerHTML = state.cart
      .map((item, idx) => {
        const product = products.find((p) => p.id === item.id);
        return `
          <div class="cart-item-card">
            <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='https://placehold.co/120x120/111115/E2E4E9?text=AETHER';" />
            <div class="cart-item-body">
              <div class="cart-item-top">
                <h4 class="cart-item-name">${product.name}</h4>
                <button type="button" class="remove-item-btn" onclick="removeCartItem(${idx})" aria-label="Remove item">&times;</button>
              </div>
              <p class="cart-item-finish">${item.finish}</p>
              <div class="cart-item-bottom">
                <div class="mini-qty">
                  <button type="button" onclick="updateCartQty(${idx}, -1)">-</button>
                  <span>${item.qty}</span>
                  <button type="button" onclick="updateCartQty(${idx}, 1)">+</button>
                </div>
                <span class="cart-item-line-price">$${(product.price * item.qty).toFixed(2)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  const subtotal = state.cart.reduce((sum, item) => {
    const p = products.find((prod) => prod.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  const discount = state.promoApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal > 0 && subtotal < 250 ? 15 : 0;
  const total = Math.max(0, subtotal - discount + shipping);

  document.getElementById("cart-subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("cart-shipping").textContent = shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`;
  document.getElementById("cart-total").textContent = `$${total.toFixed(2)}`;

  const discountRow = document.getElementById("discount-row");
  if (state.promoApplied && subtotal > 0) {
    discountRow.classList.remove("hidden");
    document.getElementById("cart-discount").textContent = `-$${discount.toFixed(2)}`;
  } else {
    discountRow.classList.add("hidden");
  }
}

function openCartDrawer() {
  document.getElementById("cart-drawer").classList.remove("hidden");
}

function closeCartDrawer() {
  document.getElementById("cart-drawer").classList.add("hidden");
}

function handleCheckout() {
  if (state.cart.length === 0) return;
  state.cart = [];
  state.promoApplied = false;
  document.getElementById("promo-input").value = "";
  updateCartUI();
  closeCartDrawer();
  showToast("Order confirmed! Your AETHER dispatch is being prepared.");
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "liquid-nav toast-item";
  toast.innerHTML = `<span class="toast-dot"></span><span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add("visible"));

  setTimeout(() => {
    toast.classList.remove("visible");
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}