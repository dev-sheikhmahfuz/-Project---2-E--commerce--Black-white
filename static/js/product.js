(function () {
  // Full Product Archive (Replace with Django context/API JSON when ready)
  const allProducts = [
    {
      id: 1,
      name: "AETHER Studio ANC",
      category: "Audio",
      price: 380,
      tag: "Flagship",
      finish: "Brushed Silver",
      inStock: true,
      isNew: false,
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
      finish: "Brushed Silver",
      inStock: true,
      isNew: true,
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
      finish: "Obsidian Black",
      inStock: true,
      isNew: false,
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
      finish: "Brushed Silver",
      inStock: true,
      isNew: true,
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
      finish: "Brushed Silver",
      inStock: true,
      isNew: false,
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
      finish: "Obsidian Black",
      inStock: true,
      isNew: false,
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
      finish: "Obsidian Black",
      inStock: true,
      isNew: false,
      image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
      description: "RFID-shielded anodized cardholder with quick-eject thumb mechanism for up to 8 cards.",
      specs: ["6061-T6 Aerospace Aluminum", "Integrated Cash Band", "7.8mm Ultra-Slim Profile"]
    },
    {
      id: 8,
      name: "Prism Desk Lamp",
      category: "Workspace",
      price: 210,
      tag: "Architect",
      finish: "Chalk White",
      inStock: true,
      isNew: true,
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
      description: "Cantilevered task luminaire with stepless capacitive dimming and glare-free edge-lit optics.",
      specs: ["CRI 98+ True Daylight", "Touch-Capacitive Silver Bar", "360° Counterbalanced Arm"]
    },
    {
      id: 9,
      name: "Solstice Desktop Speaker",
      category: "Audio",
      price: 490,
      tag: "Reference",
      finish: "Chalk White",
      inStock: false,
      isNew: true,
      image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
      description: "Monolithic planar-magnetic wireless monitor engineered with acoustic-grade mineral composite enclosure.",
      specs: ["Class-D Dual Bi-Amplification", "AirPlay 2 & Optical TOSLINK", "Zero-Resonance Chassis"]
    },
    {
      id: 10,
      name: "Aether Band Pro",
      category: "Wearables",
      price: 120,
      tag: "Accessory",
      finish: "Obsidian Black",
      inStock: true,
      isNew: false,
      image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80",
      description: "FKM fluoroelastomer strap with custom CNC-machined Grade-5 titanium pin-and-tuck clasp.",
      specs: ["Hypoallergenic Matte FKM", "Quick-Release Spring Bars", "Sweat & Saltwater Proof"]
    },
    {
      id: 11,
      name: "Axis Aluminum Riser",
      category: "Workspace",
      price: 175,
      tag: "Studio",
      finish: "Brushed Silver",
      inStock: true,
      isNew: false,
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
      description: "Ergonomic anodized monitor shelf milled from 6mm aerospace plate with concealed cable routing channel.",
      specs: ["Supports up to 45 kg", "Integrated Under-Shelf Bay", "Micro-Bead Silver Finish"]
    },
    {
      id: 12,
      name: "Nomad Key Organizer",
      category: "Accessories",
      price: 65,
      tag: "EDC",
      finish: "Chalk White",
      inStock: true,
      isNew: true,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      description: "Silent tension-locking key caddy eliminating pocket jingle with a built-in titanium multi-tool blade.",
      specs: ["Holds 2 to 7 Keys", "316L Stainless Pivot", "Quick-Release D-Ring"]
    }
  ];

  const catalogState = {
    category: "All",
    finish: "All",
    maxPrice: 500,
    search: "",
    inStockOnly: false,
    sort: "featured",
    viewMode: "grid",
    page: 1,
    perPage: 6,
    modalProduct: null,
    modalFinish: "Brushed Silver",
    modalQty: 1
  };

  const gridEl = document.getElementById("all-products-grid");
  const searchEl = document.getElementById("catalog-search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const priceSlider = document.getElementById("price-range-slider");
  const priceValEl = document.getElementById("price-range-val");

  document.addEventListener("DOMContentLoaded", () => {
    if (!gridEl) return;
    updateCategoryCounts();
    bindCatalogEvents();
    renderCatalog();
  });

  function updateCategoryCounts() {
    document.getElementById("total-catalog-count").textContent = allProducts.length;
    document.querySelectorAll("[data-count-for]").forEach((badge) => {
      const cat = badge.dataset.countFor;
      badge.textContent =
        cat === "All"
          ? allProducts.length
          : allProducts.filter((p) => p.category === cat).length;
    });
  }

  function bindCatalogEvents() {
    searchEl.addEventListener("input", (e) => {
      catalogState.search = e.target.value.trim().toLowerCase();
      catalogState.page = 1;
      clearSearchBtn.classList.toggle("hidden", !catalogState.search);
      renderCatalog();
    });

    clearSearchBtn.addEventListener("click", () => {
      searchEl.value = "";
      catalogState.search = "";
      catalogState.page = 1;
      clearSearchBtn.classList.add("hidden");
      renderCatalog();
    });

    document.getElementById("in-stock-only").addEventListener("change", (e) => {
      catalogState.inStockOnly = e.target.checked;
      catalogState.page = 1;
      renderCatalog();
    });

    document.getElementById("catalog-sort-select").addEventListener("change", (e) => {
      catalogState.sort = e.target.value;
      catalogState.page = 1;
      renderCatalog();
    });

    document.getElementById("view-grid-btn").addEventListener("click", () => setViewMode("grid"));
    document.getElementById("view-list-btn").addEventListener("click", () => setViewMode("list"));

    document.querySelectorAll(".sidebar-cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        catalogState.category = btn.dataset.cat;
        catalogState.page = 1;
        syncSidebarUI();
        renderCatalog();
      });
    });

    priceSlider.addEventListener("input", (e) => {
      catalogState.maxPrice = Number(e.target.value);
      catalogState.page = 1;
      priceValEl.textContent = `$${catalogState.maxPrice}`;
      renderCatalog();
    });

    document.querySelectorAll(".finish-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        catalogState.finish = chip.dataset.finish;
        catalogState.page = 1;
        syncSidebarUI();
        renderCatalog();
      });
    });

    document.getElementById("sidebar-reset-btn").addEventListener("click", resetCatalogFilters);

    document.getElementById("catalog-close-qv").addEventListener("click", closeCatalogModal);
    document.getElementById("catalog-qv-overlay").addEventListener("click", closeCatalogModal);
  }

  function setViewMode(mode) {
    catalogState.viewMode = mode;
    gridEl.classList.toggle("list-view", mode === "list");
    document.getElementById("view-grid-btn").classList.toggle("active", mode === "grid");
    document.getElementById("view-list-btn").classList.toggle("active", mode === "list");
  }

  function syncSidebarUI() {
    document.querySelectorAll(".sidebar-cat-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.cat === catalogState.category);
    });
    document.querySelectorAll(".finish-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.finish === catalogState.finish);
    });
  }

  function resetCatalogFilters() {
    catalogState.category = "All";
    catalogState.finish = "All";
    catalogState.maxPrice = 500;
    catalogState.search = "";
    catalogState.inStockOnly = false;
    catalogState.sort = "featured";
    catalogState.page = 1;

    searchEl.value = "";
    clearSearchBtn.classList.add("hidden");
    document.getElementById("in-stock-only").checked = false;
    document.getElementById("catalog-sort-select").value = "featured";
    priceSlider.value = 500;
    priceValEl.textContent = "$500";
    syncSidebarUI();
    renderCatalog();
  }

  function getFilteredProducts() {
    const items = allProducts.filter((p) => {
      const matchCat = catalogState.category === "All" || p.category === catalogState.category;
      const matchFinish = catalogState.finish === "All" || p.finish === catalogState.finish;
      const matchPrice = p.price <= catalogState.maxPrice;
      const matchStock = !catalogState.inStockOnly || p.inStock;
      const matchQuery =
        !catalogState.search ||
        p.name.toLowerCase().includes(catalogState.search) ||
        p.category.toLowerCase().includes(catalogState.search) ||
        p.description.toLowerCase().includes(catalogState.search) ||
        p.specs.some((s) => s.toLowerCase().includes(catalogState.search));

      return matchCat && matchFinish && matchPrice && matchStock && matchQuery;
    });

    if (catalogState.sort === "low-high") {
      items.sort((a, b) => a.price - b.price);
    } else if (catalogState.sort === "high-low") {
      items.sort((a, b) => b.price - a.price);
    } else if (catalogState.sort === "newest") {
      items.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }

    return items;
  }

  function renderActiveFilterTags() {
    const wrap = document.getElementById("active-filter-tags");
    const tags = [];

    if (catalogState.category !== "All") {
      tags.push({ label: catalogState.category, clear: () => { catalogState.category = "All"; syncSidebarUI(); } });
    }
    if (catalogState.finish !== "All") {
      tags.push({ label: catalogState.finish, clear: () => { catalogState.finish = "All"; syncSidebarUI(); } });
    }
    if (catalogState.maxPrice < 500) {
      tags.push({
        label: `Up to $${catalogState.maxPrice}`,
        clear: () => {
          catalogState.maxPrice = 500;
          priceSlider.value = 500;
          priceValEl.textContent = "$500";
        }
      });
    }
    if (catalogState.inStockOnly) {
      tags.push({
        label: "In Stock",
        clear: () => {
          catalogState.inStockOnly = false;
          document.getElementById("in-stock-only").checked = false;
        }
      });
    }

    wrap.innerHTML = tags
      .map(
        (t, idx) =>
          `<span class="active-tag-pill">${t.label}<button type="button" data-remove-tag="${idx}" aria-label="Remove filter">&times;</button></span>`
      )
      .join("");

    wrap.querySelectorAll("[data-remove-tag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        tags[Number(btn.dataset.removeTag)].clear();
        catalogState.page = 1;
        renderCatalog();
      });
    });
  }

  function renderCatalog() {
    const filtered = getFilteredProducts();
    const totalPages = Math.max(1, Math.ceil(filtered.length / catalogState.perPage));
    if (catalogState.page > totalPages) catalogState.page = totalPages;

    const start = (catalogState.page - 1) * catalogState.perPage;
    const pageItems = filtered.slice(start, start + catalogState.perPage);

    document.getElementById("results-count-label").textContent =
      `Showing ${pageItems.length} of ${filtered.length} object${filtered.length === 1 ? "" : "s"}`;

    renderActiveFilterTags();

    if (pageItems.length === 0) {
      gridEl.innerHTML = `
        <div class="liquid-card empty-state">
          <p style="font-size:1rem;font-weight:500;margin-bottom:6px;">No objects match these specifications</p>
          <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:18px;">Broaden your price range, surface finish, or search terms.</p>
          <button type="button" id="empty-reset-btn" class="btn-solid btn-sm">Reset All Filters</button>
        </div>
      `;
      document.getElementById("empty-reset-btn").addEventListener("click", resetCatalogFilters);
      document.getElementById("pagination-bar").innerHTML = "";
      return;
    }

    gridEl.innerHTML = pageItems
      .map((product) => {
        const fallback = `https://placehold.co/600x600/111115/E2E4E9?text=${encodeURIComponent(product.name)}`;
        return `
          <article class="liquid-card product-card">
            <div class="card-top-wrap">
              <div class="product-media">
                <img
                  src="${product.image}"
                  alt="${product.name}"
                  onerror="this.onerror=null;this.src='${fallback}';"
                  data-qv-id="${product.id}"
                />
                <span class="product-tag">${product.tag}</span>
                <span class="stock-pill ${product.inStock ? "" : "out"}">
                  ${product.inStock ? product.finish : "Sold Out"}
                </span>
                <button type="button" class="quick-view-pill" data-qv-id="${product.id}">Quick View</button>
              </div>

              <div>
                <div class="product-meta-row">
                  <span class="product-cat">${product.category}</span>
                  <span class="product-price">$${product.price}</span>
                </div>
                <h3 class="product-name" data-qv-id="${product.id}">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
              </div>
            </div>

            <button
              type="button"
              class="add-card-btn"
              data-add-id="${product.id}"
              ${product.inStock ? "" : "disabled"}
            >
              <span>${product.inStock ? "Add to Bag" : "Notify Me"}</span>
              <span>&bull;</span>
              <span>$${product.price}</span>
            </button>
          </article>
        `;
      })
      .join("");

    gridEl.querySelectorAll("[data-qv-id]").forEach((el) => {
      el.addEventListener("click", () => openCatalogModal(Number(el.dataset.qvId)));
    });

    gridEl.querySelectorAll("[data-add-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.addId);
        const item = allProducts.find((p) => p.id === id);
        if (!item) return;

        // Integrates with global addToCart() from home.js if loaded
        if (typeof window.addToCart === "function") {
          window.addToCart(item.id, item.finish, 1);
        } else if (typeof window.showToast === "function") {
          window.showToast(`Added ${item.name} (${item.finish}) to your bag.`);
        }
      });
    });

    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    const bar = document.getElementById("pagination-bar");
    if (totalPages <= 1) {
      bar.innerHTML = "";
      return;
    }

    let html = `<button type="button" class="page-btn" data-page="${catalogState.page - 1}" ${catalogState.page === 1 ? "disabled" : ""}>Prev</button>`;
    for (let i = 1; i <= totalPages; i++) {
      html += `<button type="button" class="page-btn ${i === catalogState.page ? "active" : ""}" data-page="${i}">${i}</button>`;
    }
    html += `<button type="button" class="page-btn" data-page="${catalogState.page + 1}" ${catalogState.page === totalPages ? "disabled" : ""}>Next</button>`;

    bar.innerHTML = html;
    bar.querySelectorAll("[data-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.page);
        if (target >= 1 && target <= totalPages) {
          catalogState.page = target;
          renderCatalog();
          document.querySelector(".catalog-workspace").scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  function openCatalogModal(id) {
    const product = allProducts.find((p) => p.id === id);
    if (!product) return;

    catalogState.modalProduct = product;
    catalogState.modalFinish = product.finish;
    catalogState.modalQty = 1;

    const fallback = `https://placehold.co/600x600/111115/E2E4E9?text=${encodeURIComponent(product.name)}`;

    document.getElementById("catalog-qv-content").innerHTML = `
      <div class="modal-img-box">
        <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='${fallback}';" />
      </div>
      <div>
        <div class="modal-meta-top">
          <span class="modal-cat-pill">${product.category}</span>
          <span class="modal-stock">${product.inStock ? "In Stock" : "Backordered"}</span>
        </div>
        <h2 id="cat-qv-heading" class="modal-title">${product.name}</h2>
        <p class="modal-price">$${product.price}.00 USD</p>
        <p class="modal-desc">${product.description}</p>

        <ul class="modal-specs">
          ${product.specs.map((s) => `<li><span class="spec-bullet"></span><span>${s}</span></li>`).join("")}
        </ul>

        <div>
          <span class="finish-label">Surface Finish: <strong id="cat-finish-label">${product.finish}</strong></span>
          <div class="finish-options">
            <button type="button" class="finish-btn ${product.finish === "Brushed Silver" ? "active" : ""}" data-m-finish="Brushed Silver">
              <span class="swatch swatch-silver"></span> Silver
            </button>
            <button type="button" class="finish-btn ${product.finish === "Obsidian Black" ? "active" : ""}" data-m-finish="Obsidian Black">
              <span class="swatch swatch-obsidian"></span> Obsidian
            </button>
            <button type="button" class="finish-btn ${product.finish === "Chalk White" ? "active" : ""}" data-m-finish="Chalk White">
              <span class="swatch swatch-white"></span> White
            </button>
          </div>
        </div>

        <div class="modal-cta-row">
          <div class="qty-stepper">
            <button type="button" id="cat-qty-minus">-</button>
            <span id="cat-qty-val">1</span>
            <button type="button" id="cat-qty-plus">+</button>
          </div>
          <button type="button" id="cat-modal-add" class="btn-solid flex-grow-btn" ${product.inStock ? "" : "disabled"}>
            ${product.inStock ? "Add to Bag" : "Sold Out"}
          </button>
        </div>
      </div>
    `;

    document.querySelectorAll("[data-m-finish]").forEach((btn) => {
      btn.addEventListener("click", () => {
        catalogState.modalFinish = btn.dataset.mFinish;
        document.getElementById("cat-finish-label").textContent = catalogState.modalFinish;
        document.querySelectorAll("[data-m-finish]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    document.getElementById("cat-qty-minus").addEventListener("click", () => {
      catalogState.modalQty = Math.max(1, catalogState.modalQty - 1);
      document.getElementById("cat-qty-val").textContent = catalogState.modalQty;
    });

    document.getElementById("cat-qty-plus").addEventListener("click", () => {
      catalogState.modalQty += 1;
      document.getElementById("cat-qty-val").textContent = catalogState.modalQty;
    });

    document.getElementById("cat-modal-add").addEventListener("click", () => {
      if (typeof window.addToCart === "function") {
        window.addToCart(product.id, catalogState.modalFinish, catalogState.modalQty);
      } else if (typeof window.showToast === "function") {
        window.showToast(`Added ${product.name} (${catalogState.modalFinish}) to your bag.`);
      }
      closeCatalogModal();
    });

    document.getElementById("catalog-qv-modal").classList.remove("hidden");
  }

  function closeCatalogModal() {
    document.getElementById("catalog-qv-modal").classList.add("hidden");
  }
})();