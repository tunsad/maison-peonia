/**
 * Maison Peonia - Main Application Controller
 * High-touch luxury e-commerce interactions, multilingual engine,
 * cart state, modal dialogs, and Anthropic Commerce Agent bridge.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Commerce Backend and AI Shopping Agent
  const backend = new CommerceStorefrontBackend(FLORAL_CATALOG, STORE_CONFIG);
  const shoppingAgent = new MaisonPeoniaShoppingAgent(backend);

  // Application State
  const state = {
    cart: [],
    promoCode: null,
    greetingCard: "",
    deliverySlot: STORE_CONFIG.available_time_slots[0],
    deliveryDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    wishlist: new Set(),
    currentUser: null,
    activeFilter: "all",
    currentLang: "vi" // Default to Vietnamese, toggleable to 'en' or 'ru'
  };

  // Load persisted state from localStorage
  try {
    const savedLang = localStorage.getItem("mp_lang");
    if (savedLang && (savedLang === "vi" || savedLang === "en" || savedLang === "ru")) {
      state.currentLang = savedLang;
    }
    const savedCart = localStorage.getItem("mp_cart");
    if (savedCart) state.cart = JSON.parse(savedCart);
    const savedWishlist = localStorage.getItem("mp_wishlist");
    if (savedWishlist) state.wishlist = new Set(JSON.parse(savedWishlist));
    const savedUser = localStorage.getItem("mp_user");
    if (savedUser) state.currentUser = JSON.parse(savedUser);
  } catch (e) {
    console.warn("Storage access failed", e);
  }

  // DOM Elements
  const cartBadge = document.getElementById("cart-badge");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartItemsList = document.getElementById("cart-items-list");
  const cartSubtotalEl = document.getElementById("cart-subtotal");
  const cartShippingEl = document.getElementById("cart-shipping");
  const cartDiscountEl = document.getElementById("cart-discount");
  const cartTotalEl = document.getElementById("cart-total");
  const cartDiscountRow = document.getElementById("cart-discount-row");
  const shippingProgressBar = document.getElementById("shipping-progress-bar");
  const shippingProgressText = document.getElementById("shipping-progress-text");
  const promoInput = document.getElementById("cart-promo-input");
  const btnApplyPromo = document.getElementById("btn-apply-promo");
  const btnCheckout = document.getElementById("btn-checkout");
  const cardMessageInput = document.getElementById("card-message-input");
  const deliverySlotSelect = document.getElementById("delivery-slot-select");

  const authDialog = document.getElementById("auth-dialog");
  const productModal = document.getElementById("product-modal");
  const bespokeModal = document.getElementById("bespoke-modal");
  const agentDrawer = document.getElementById("agent-drawer");
  const chatHistory = document.getElementById("chat-history");
  const chatInput = document.getElementById("chat-input");
  const chatSendBtn = document.getElementById("chat-send-btn");

  const toastContainer = document.getElementById("toast-container");

  // Helper: Toast Notifications
  function showToast(message, icon = "✨") {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // =========================================================================
  // Multilingual Engine (VI / EN / RU)
  // =========================================================================
  function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    state.currentLang = lang;
    try {
      localStorage.setItem("mp_lang", lang);
    } catch (e) {}

    document.documentElement.lang = lang;

    // Update active class on header buttons
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    const dict = TRANSLATIONS[lang];

    // Update elements with data-i18n
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        if (dict[key].includes("<br>")) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    // Update elements with data-i18n-placeholder
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) {
        el.placeholder = dict[key];
      }
    });

    // Update Product Cards on the home grid
    document.querySelectorAll(".flower-card").forEach(card => {
      const id = card.dataset.id;
      const p = backend.getProductById(id);
      if (!p) return;

      const titleEl = card.querySelector(".card-title");
      const compEl = card.querySelector(".card-composition");
      const badgeEl = card.querySelector(".card-badge");
      const priceEl = card.querySelector(".card-price");
      const actionEl = card.querySelector(".btn-view-product");

      if (titleEl) {
        titleEl.textContent = lang === "en" ? p.title_en : (lang === "vi" ? p.title_vi : p.title);
      }
      if (compEl) {
        compEl.textContent = lang === "en" ? p.composition_short_en : (lang === "vi" ? p.composition_short_vi : p.composition_short);
      }
      if (priceEl) {
        if (p.prices && p.prices[lang]) {
          priceEl.textContent = p.prices[lang].display;
        } else {
          priceEl.textContent = backend.getItemPriceFormatted(p.id, lang);
        }
      }
      if (badgeEl) {
        const tagText = lang === "en" ? p.tag_en : (lang === "vi" ? p.tag_vi : p.tag);
        if (tagText) {
          badgeEl.textContent = tagText;
          badgeEl.style.display = "block";
        } else {
          badgeEl.style.display = "none";
        }
      }
      if (actionEl) {
        actionEl.textContent = dict.view_bouquet;
      }
    });

    // Update Bespoke Consultation Budget Options by Currency
    const bespokeBudgetSelect = document.getElementById("bespoke-budget-select");
    if (bespokeBudgetSelect && STORE_CONFIG.currencies && STORE_CONFIG.currencies[lang]) {
      const bBudgets = STORE_CONFIG.currencies[lang].bespoke_budgets;
      bespokeBudgetSelect.innerHTML = bBudgets.map(b => `<option value="${b.value}" ${b.selected ? "selected" : ""}>${b.label}</option>`).join("");
    }

    // Update Delivery Slot Dropdown options
    if (deliverySlotSelect) {
      const slots = lang === "en" ? STORE_CONFIG.available_time_slots_en : (lang === "ru" ? STORE_CONFIG.available_time_slots_ru : STORE_CONFIG.available_time_slots);
      deliverySlotSelect.innerHTML = slots.map(s => `<option value="${s}">${s}</option>`).join("");
    }

    // Update AI Agent Floating FAB & Chat Greeting
    const fabText = document.getElementById("fab-agent-text");
    if (fabText) {
      fabText.textContent = lang === "en" ? "AI Florist Concierge" : (lang === "vi" ? "AI Florist (Trợ lý Hoa)" : "AI Консьерж");
    }

    const defaultGreeting = document.getElementById("agent-default-greeting");
    if (defaultGreeting) {
      defaultGreeting.innerHTML = dict.agent_greeting.replace(/\n/g, "<br>");
    }

    const chipsContainer = document.getElementById("agent-chips-container");
    if (chipsContainer && dict.agent_chips) {
      chipsContainer.innerHTML = dict.agent_chips.map(chip => `<button type="button" class="suggestion-chip">${chip}</button>`).join("");
    }

    const chatInputEl = document.getElementById("chat-input");
    if (chatInputEl && dict.agent_input_placeholder) {
      chatInputEl.placeholder = dict.agent_input_placeholder;
    }

    applyActiveFilter();
    renderCart();
  }

  // Language buttons click listener
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.lang;
      setLanguage(selected);
      const langNames = { vi: "Tiếng Việt", en: "English", ru: "Русский" };
      showToast(selected === "vi" ? `Đã chuyển sang ${langNames[selected]}` : `Language switched to ${langNames[selected]}`, "🌐");
    });
  });

  // Update Cart Badge & Storage
  function persistCart() {
    try {
      localStorage.setItem("mp_cart", JSON.stringify(state.cart));
    } catch (e) {}
    renderCart();
  }

  // Render Cart UI with Deterministic Calculation
  function renderCart() {
    const lang = state.currentLang;
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.vi;
    const currConf = (STORE_CONFIG.currencies && STORE_CONFIG.currencies[lang]) ? STORE_CONFIG.currencies[lang] : STORE_CONFIG;

    const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalCount;
    cartBadge.style.display = totalCount > 0 ? "flex" : "none";

    const calc = backend.calculateOrder(state.cart, state.promoCode, lang);

    if (state.cart.length === 0) {
      cartItemsList.innerHTML = `
        <div class="empty-cart-state">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <p style="font-size: 1.05rem; font-family: var(--font-serif); margin-bottom: 8px;">${dict.cart_empty_title}</p>
          <p style="font-size: 0.85rem; color: var(--text-muted);">${dict.cart_empty_desc}</p>
        </div>
      `;
      cartSubtotalEl.textContent = currConf.format ? currConf.format(0) : `0 ${currConf.symbol || ""}`;
      cartShippingEl.textContent = currConf.format ? currConf.format(0) : `0 ${currConf.symbol || ""}`;
      cartTotalEl.textContent = currConf.format ? currConf.format(0) : `0 ${currConf.symbol || ""}`;
      if (cartDiscountRow) cartDiscountRow.style.display = "none";
      if (shippingProgressBar) shippingProgressBar.style.width = "0%";
      if (shippingProgressText) shippingProgressText.innerHTML = dict.cart_free_shipping_threshold;
      btnCheckout.disabled = true;
      btnCheckout.style.opacity = "0.5";
      return;
    }

    btnCheckout.disabled = false;
    btnCheckout.style.opacity = "1";

    // Progress towards free delivery
    const freeThreshold = calc.freeThreshold || currConf.free_shipping_threshold;
    const progressPct = Math.min(100, Math.round((calc.subtotal / freeThreshold) * 100));
    if (shippingProgressBar) shippingProgressBar.style.width = `${progressPct}%`;
    if (shippingProgressText) {
      if (calc.isFreeShipping) {
        shippingProgressText.innerHTML = currConf.free_shipping_text_success;
      } else {
        shippingProgressText.innerHTML = currConf.free_shipping_text_progress(calc.remainingForFreeShipping);
      }
    }

    // Render Items
    cartItemsList.innerHTML = state.cart.map(item => {
      const p = backend.getProductById(item.id);
      const title = p ? (lang === "en" ? p.title_en : (lang === "vi" ? p.title_vi : p.title)) : item.title;
      const unitPrice = backend.getItemPrice(item.id, lang);
      const itemTotalPrice = unitPrice * item.quantity;
      const itemPriceDisplay = currConf.format ? currConf.format(itemTotalPrice) : `${itemTotalPrice.toLocaleString()} ${currConf.symbol}`;

      return `
        <div class="cart-item" data-id="${item.id}">
          <div class="cart-item-img">
            <img src="${item.image}" alt="${title}" onerror="this.src='${item.fallback_image}'">
          </div>
          <div class="cart-item-info">
            <h4>${title}</h4>
            <div class="cart-item-price">${itemPriceDisplay}</div>
            <div class="quantity-stepper">
              <button type="button" class="stepper-btn btn-qty-minus" aria-label="Giảm">-</button>
              <span class="stepper-val">${item.quantity}</span>
              <button type="button" class="stepper-btn btn-qty-plus" aria-label="Tăng">+</button>
            </div>
          </div>
          <button type="button" class="btn-remove-item" aria-label="Xoá">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      `;
    }).join("");

    // Update Totals
    cartSubtotalEl.textContent = calc.formatted.subtotal;
    cartShippingEl.textContent = calc.formatted.shipping;
    cartTotalEl.textContent = calc.formatted.total;

    if (calc.discount > 0) {
      if (cartDiscountRow) {
        cartDiscountRow.style.display = "flex";
        cartDiscountEl.textContent = calc.formatted.discount;
      }
    } else {
      if (cartDiscountRow) cartDiscountRow.style.display = "none";
    }
  }

  // Add Item to Cart (with Anthropic Provenance Validation)
  function addToCart(productId, quantity = 1) {
    if (!backend.validateCartProvenance(productId)) {
      showToast("Lỗi xác thực: Sản phẩm không hợp lệ trong phiên làm việc!", "⚠️");
      return false;
    }

    const product = backend.getProductById(productId);
    if (!product) return false;

    const existingIndex = state.cart.findIndex(i => i.id === productId);
    if (existingIndex > -1) {
      state.cart[existingIndex].quantity += quantity;
    } else {
      state.cart.push({
        id: product.id,
        sku: product.sku,
        title: product.title,
        price: product.price,
        image: product.image,
        fallback_image: product.fallback_image,
        quantity: quantity
      });
    }

    persistCart();
    const displayName = state.currentLang === "en" ? product.title_en : (state.currentLang === "vi" ? product.title_vi : product.title);
    const addedMsg = state.currentLang === "en" ? `Added "${displayName}" to cart!` : (state.currentLang === "vi" ? `Đã thêm "${displayName}" vào giỏ hoa!` : `Добавлено в корзину: "${displayName}"`);
    showToast(addedMsg, "🌹");
    cartDrawer.showModal();
    return true;
  }

  // Cart quantity actions delegate
  cartItemsList.addEventListener("click", (e) => {
    const itemEl = e.target.closest(".cart-item");
    if (!itemEl) return;
    const id = itemEl.dataset.id;
    const item = state.cart.find(i => i.id === id);
    if (!item) return;

    if (e.target.closest(".btn-qty-plus")) {
      item.quantity += 1;
      persistCart();
    } else if (e.target.closest(".btn-qty-minus")) {
      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.cart = state.cart.filter(i => i.id !== id);
      }
      persistCart();
    } else if (e.target.closest(".btn-remove-item")) {
      state.cart = state.cart.filter(i => i.id !== id);
      persistCart();
      const removedMsg = state.currentLang === "en" ? "Item removed from cart." : "Đã xóa khỏi giỏ hoa.";
      showToast(removedMsg, "🗑️");
    }
  });

  // Apply Promo Code
  if (btnApplyPromo && promoInput) {
    btnApplyPromo.addEventListener("click", () => {
      const code = promoInput.value.trim().toUpperCase();
      if (!code) return;
      if (STORE_CONFIG.promo_codes[code]) {
        state.promoCode = code;
        renderCart();
        const promoSuccess = state.currentLang === "en" ? `Promo code ${code} applied successfully!` : `Áp dụng mã ${code} thành công!`;
        showToast(promoSuccess, "🎉");
      } else {
        const promoError = state.currentLang === "en" ? "Invalid or expired promo code." : "Mã ưu đãi không hợp lệ hoặc đã hết hạn.";
        showToast(promoError, "❌");
      }
    });
  }

  // Checkout Staged Handoff (Anthropic Commerce Agent pattern)
  btnCheckout.addEventListener("click", () => {
    if (state.cart.length === 0) return;

    const deliveryDetails = {
      cardMessage: cardMessageInput ? cardMessageInput.value : "",
      deliverySlot: deliverySlotSelect ? deliverySlotSelect.value : STORE_CONFIG.available_time_slots[0],
      deliveryDate: state.deliveryDate,
      customer: state.currentUser || { name: "Quý khách", phone: "+84 901 234 567" }
    };

    const handoff = backend.checkoutHandoff(state, deliveryDetails, state.currentLang);
    const lang = state.currentLang;

    const titleText = lang === "en" ? `Order Confirmation #${handoff.orderId}` : (lang === "vi" ? `Xác nhận đặt hoa #${handoff.orderId}` : `Подтверждение заказа #${handoff.orderId}`);
    const successTitle = lang === "en" ? "Floral Order Successfully Staged!" : (lang === "vi" ? "Đơn Hoa Nghệ Thuật Đã Được Tiếp Nhận!" : "Заказ успешно оформлен!");
    const successSub = lang === "en" ? "Your bespoke floral order has been registered and assigned to our master florist." : "Đơn hoa của bạn đã được chuyển tới chuyên viên cắm hoa Maison Peonia chuẩn bị.";
    const cardMsgDisplay = handoff.deliveryDetails.cardMessage || (lang === "en" ? "No card message requested" : "Không kèm thiệp");

    const confirmHtml = `
      <div class="modal-dialog">
        <header class="modal-header">
          <h3 class="modal-title">${titleText}</h3>
          <button type="button" class="btn-close-modal" id="btn-close-confirm" aria-label="Đóng">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </header>
        <div class="modal-body">
          <div style="text-align: center; margin-bottom: 20px;">
            <span style="font-size: 3rem;">🌸</span>
            <h4 style="font-family: var(--font-serif); font-size: 1.4rem; color: var(--rose-blush); margin-top: 10px;">${successTitle}</h4>
            <p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 6px;">${successSub}</p>
          </div>
          <div class="sensory-block">
            <div class="sensory-row"><span class="sensory-label">${lang === "en" ? "Order ID:" : "Mã đơn hàng:"}</span><strong>#${handoff.orderId}</strong></div>
            <div class="sensory-row"><span class="sensory-label">${lang === "en" ? "Delivery Slot:" : "Khung giờ giao:"}</span><span>${handoff.deliveryDetails.deliverySlot}</span></div>
            <div class="sensory-row"><span class="sensory-label">${lang === "en" ? "Card Note:" : "Lời chúc thiệp:"}</span><em>"${cardMsgDisplay}"</em></div>
            <div class="sensory-row"><span class="sensory-label">${lang === "en" ? "Grand Total:" : "Tổng thanh toán:"}</span><strong style="color: var(--rose-blush); font-size: 1.1rem;">${handoff.calculation.formatted.total}</strong></div>
          </div>
          <p style="font-size: 0.8rem; color: var(--text-muted); text-align: center; margin-top: 16px;">
            Anthropic Commerce-Agents Safety: ${lang === "en" ? "No immediate card charge. Our master florist will send actual flower photos for your approval before courier departure." : "Không tự động trừ tiền thẻ. Chuyên gia hoa sẽ liên hệ gửi ảnh hoa thực tế trước khi xe giao hoa xuất phát."}
          </p>
          <button type="button" class="btn btn-checkout" id="btn-finish-order" style="margin-top: 20px;">
            ${lang === "en" ? "Complete & Close" : "Hoàn tất & Đóng"}
          </button>
        </div>
      </div>
    `;

    const stagedDialog = document.createElement("dialog");
    stagedDialog.id = "staged-confirm-dialog";
    stagedDialog.innerHTML = confirmHtml;
    document.body.appendChild(stagedDialog);
    cartDrawer.close();
    stagedDialog.showModal();

    const closeStaged = () => {
      stagedDialog.close();
      stagedDialog.remove();
      state.cart = [];
      state.promoCode = null;
      persistCart();
    };

    stagedDialog.querySelector("#btn-close-confirm").addEventListener("click", closeStaged);
    stagedDialog.querySelector("#btn-finish-order").addEventListener("click", closeStaged);
  });

  // Sensory Product Modal Details
  function openProductModal(productId) {
    const p = backend.getProductById(productId);
    if (!p) return;

    const lang = state.currentLang;
    const title = lang === "en" ? p.title_en : (lang === "vi" ? p.title_vi : p.title);
    const tag = lang === "en" ? p.tag_en : (lang === "vi" ? p.tag_vi : p.tag);
    const story = lang === "en" ? p.poetic_story_en : (lang === "vi" ? p.poetic_story_vi : p.poetic_story);
    const scentLabel = lang === "en" ? p.scent_profile.label_en : (lang === "vi" ? p.scent_profile.label_vi : p.scent_profile.label_ru);
    const scentNotes = lang === "en" ? p.scent_profile.notes_en : (lang === "vi" ? p.scent_profile.notes_vi : p.scent_profile.notes_ru);
    const vaseLife = lang === "en" ? p.vase_life_en : (lang === "vi" ? p.vase_life_vi : p.vase_life);
    const compStems = lang === "en" ? p.composition_full_en : (lang === "vi" ? p.composition_full_vi : p.composition_full);

    const modalContent = document.getElementById("product-modal-content");
    modalContent.innerHTML = `
      <div class="product-modal-inner">
        <button type="button" class="btn-close-modal" id="btn-close-product" style="position: absolute; top: 16px; right: 16px; z-index: 10;" aria-label="Đóng">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
        <div class="product-modal-media">
          <img src="${p.image}" alt="${title}" onerror="this.src='${p.fallback_image}'">
        </div>
        <div class="product-modal-details">
          <div class="sensory-badge">
            <svg fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            ${tag ? `${tag} • ` : ""}${title}
          </div>
          <h3 class="modal-product-title">${title}</h3>
          <div class="modal-product-price">${(p.prices && p.prices[lang]) ? p.prices[lang].formatted : backend.getItemPriceFormatted(p.id, lang)} <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: normal;">(~${lang === 'en' ? p.approx_vnd : (lang === 'vi' ? p.approx_usd : p.approx_usd)})</span></div>
          
          <p class="poetic-quote">"${story}"</p>

          <div class="sensory-block">
            <div class="sensory-row">
              <span class="sensory-label">${lang === "en" ? "Fragrance:" : "Nốt hương:"}</span>
              <span>${scentLabel} (${scentNotes})</span>
            </div>
            <div class="sensory-row">
              <span class="sensory-label">${lang === "en" ? "Sillage:" : "Độ toả hương:"}</span>
              <span class="fragrance-dots">${'★'.repeat(p.scent_profile.intensity)}${'☆'.repeat(5 - p.scent_profile.intensity)}</span>
            </div>
            <div class="sensory-row">
              <span class="sensory-label">${lang === "en" ? "Vase Life:" : "Độ tươi bền:"}</span>
              <span>${vaseLife}</span>
            </div>
            <div class="sensory-row">
              <span class="sensory-label">${lang === "en" ? "Dimensions:" : "Kích thước:"}</span>
              <span>${p.dimensions}</span>
            </div>
          </div>

          <h4 style="font-family: var(--font-serif); font-size: 0.95rem; margin-bottom: 8px;">${lang === "en" ? "Botanical Composition:" : "Thành phần phối hoa:"}</h4>
          <ul class="composition-bullets">
            ${compStems.map(stem => `<li>${stem}</li>`).join("")}
          </ul>

          <div style="margin-top: 28px; display: flex; gap: 14px;">
            <button type="button" class="btn btn-checkout" id="btn-modal-add-cart" style="flex: 1;">
              ${lang === "en" ? "Add to Floral Cart" : (lang === "vi" ? "Thêm vào giỏ hoa" : "Добавить в корзину")}
            </button>
            <button type="button" class="btn btn-outline" id="btn-modal-quick-consult">
              ${lang === "en" ? "Consult AI" : "Tư vấn AI"}
            </button>
          </div>
        </div>
      </div>
    `;

    productModal.showModal();

    productModal.querySelector("#btn-close-product").addEventListener("click", () => productModal.close());
    productModal.querySelector("#btn-modal-add-cart").addEventListener("click", () => {
      addToCart(p.id, 1);
      productModal.close();
    });
    productModal.querySelector("#btn-modal-quick-consult").addEventListener("click", () => {
      productModal.close();
      const consultPrompt = lang === "en" ? `Tell me more about the bouquet ${p.title_en}` : `Tư vấn cho tôi về bó hoa ${p.title_vi}`;
      openAgentDrawer(consultPrompt);
    });
  }

  // Wishlist Handling
  function toggleWishlist(productId, btnEl) {
    if (state.wishlist.has(productId)) {
      state.wishlist.delete(productId);
      if (btnEl) btnEl.classList.remove("active");
      const unMsg = state.currentLang === "en" ? "Removed from wishlist." : "Đã bỏ khỏi danh sách yêu thích.";
      showToast(unMsg, "🤍");
    } else {
      state.wishlist.add(productId);
      if (btnEl) btnEl.classList.add("active");
      const addMsg = state.currentLang === "en" ? "Saved to wishlist!" : "Đã lưu vào danh sách yêu thích!";
      showToast(addMsg, "💖");
    }
    try {
      localStorage.setItem("mp_wishlist", JSON.stringify([...state.wishlist]));
    } catch (e) {}
  }

  // Setup Event Listeners for Product Grid
  document.querySelectorAll(".flower-card").forEach(card => {
    const id = card.dataset.id;
    const viewBtn = card.querySelector(".btn-view-product");
    const quickAddBtn = card.querySelector(".btn-quick-add");
    const wishlistBtn = card.querySelector(".wishlist-btn");

    if (viewBtn) {
      viewBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openProductModal(id);
      });
    }

    if (quickAddBtn) {
      quickAddBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        addToCart(id, 1);
      });
    }

    if (wishlistBtn) {
      if (state.wishlist.has(id)) wishlistBtn.classList.add("active");
      wishlistBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleWishlist(id, wishlistBtn);
      });
    }
  });

  // Header Nav & Action Controls
  document.getElementById("btn-open-cart").addEventListener("click", () => {
    renderCart();
    cartDrawer.showModal();
  });
  document.getElementById("btn-close-cart").addEventListener("click", () => cartDrawer.close());

  // Auth Dialog Handlers
  const btnOpenAuth = document.getElementById("btn-open-auth");
  const btnCloseAuth = document.getElementById("btn-close-auth");
  const tabLogin = document.getElementById("tab-login");
  const tabRegister = document.getElementById("tab-register");
  const formLogin = document.getElementById("form-login");
  const formRegister = document.getElementById("form-register");
  const btnQuickGuest = document.getElementById("btn-quick-guest");

  btnOpenAuth.addEventListener("click", () => authDialog.showModal());
  btnCloseAuth.addEventListener("click", () => authDialog.close());

  tabLogin.addEventListener("click", () => {
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
    formLogin.style.display = "block";
    formRegister.style.display = "none";
  });

  tabRegister.addEventListener("click", () => {
    tabRegister.classList.add("active");
    tabLogin.classList.remove("active");
    formRegister.style.display = "block";
    formLogin.style.display = "none";
  });

  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    state.currentUser = { name: email.split("@")[0], email, tier: "VIP Maison" };
    try { localStorage.setItem("mp_user", JSON.stringify(state.currentUser)); } catch (e) {}
    authDialog.close();
    const welcomeMsg = state.currentLang === "en" ? `Welcome back, ${state.currentUser.name}! 🌟` : `Chào mừng bạn trở lại, ${state.currentUser.name}! 🌟`;
    showToast(welcomeMsg, "✨");
  });

  formRegister.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("reg-name").value;
    const email = document.getElementById("reg-email").value;
    state.currentUser = { name, email, tier: "Thành viên Mới" };
    try { localStorage.setItem("mp_user", JSON.stringify(state.currentUser)); } catch (e) {}
    authDialog.close();
    const regMsg = state.currentLang === "en" ? `Welcome ${name} to Maison Peonia! Promo code PEONIA10 is ready.` : `Chào mừng ${name} đến với Maison Peonia! Bạn nhận mã PEONIA10 giảm 10%.`;
    showToast(regMsg, "🎁");
  });

  btnQuickGuest.addEventListener("click", () => {
    state.currentUser = { name: "VIP Guest", email: "guest@maisonpeonia.ru", tier: "VIP Access" };
    authDialog.close();
    const guestMsg = state.currentLang === "en" ? "Entered as VIP Guest! 🌹" : "Đã đăng nhập nhanh với tư cách Khách Quý VIP! 🌹";
    showToast(guestMsg, "✨");
  });

  // Bespoke Consultation Dialog Handlers
  const btnOpenBespoke = document.getElementById("btn-open-bespoke");
  const btnOpenBespokeBanner = document.getElementById("btn-open-bespoke-banner");
  const btnCloseBespoke = document.getElementById("btn-close-bespoke");
  const bespokeForm = document.getElementById("bespoke-form");

  const openBespoke = () => bespokeModal.showModal();
  if (btnOpenBespoke) btnOpenBespoke.addEventListener("click", (e) => { e.preventDefault(); openBespoke(); });
  if (btnOpenBespokeBanner) btnOpenBespokeBanner.addEventListener("click", (e) => { e.preventDefault(); openBespoke(); });
  if (btnCloseBespoke) btnCloseBespoke.addEventListener("click", () => bespokeModal.close());

  if (bespokeForm) {
    bespokeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      bespokeModal.close();
      const besMsg = state.currentLang === "en" ? "Bespoke floral request submitted! Our master florist will contact you shortly." : "Yêu cầu thiết kế riêng đã được gửi! Chuyên gia hoa sẽ liên hệ bạn qua Zalo/Telegram trong 15 phút.";
      showToast(besMsg, "💌");
    });
  }

  // Wedding Floristry Modal
  const btnWeddingLearn = document.getElementById("btn-wedding-learn");
  const weddingModal = document.getElementById("wedding-modal");
  const btnCloseWedding = document.getElementById("btn-close-wedding");

  if (btnWeddingLearn && weddingModal) {
    btnWeddingLearn.addEventListener("click", () => weddingModal.showModal());
    btnCloseWedding.addEventListener("click", () => weddingModal.close());
  }

  // AI Shopping Agent Drawer Handlers
  const btnOpenAgentFab = document.getElementById("btn-open-agent-fab");
  const btnCloseAgent = document.getElementById("btn-close-agent");

  function openAgentDrawer(initialMessage = null) {
    agentDrawer.showModal();
    if (initialMessage) {
      chatInput.value = initialMessage;
      handleSendMessage();
    }
  }

  btnOpenAgentFab.addEventListener("click", () => openAgentDrawer());
  btnCloseAgent.addEventListener("click", () => agentDrawer.close());

  function appendChatMessage(sender, text, extraHtml = "") {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${sender}`;
    bubble.innerHTML = `<div>${text.replace(/\n/g, "<br>")}</div>${extraHtml}`;
    chatHistory.appendChild(bubble);
    chatHistory.scrollTop = chatHistory.scrollHeight;
  }

  function handleSendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;
    chatInput.value = "";

    // Append user bubble
    appendChatMessage("user", text);

    // AI Response processing
    setTimeout(() => {
      const response = shoppingAgent.processUserMessage(text, state.currentLang);
      
      let productsHtml = "";
      if (response.products && response.products.length > 0) {
        productsHtml = `
          <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 12px;">
            ${response.products.map(p => {
              const title = state.currentLang === "en" ? p.title_en : (state.currentLang === "vi" ? p.title_vi : p.title);
              const addBtnText = state.currentLang === "en" ? "Add to Cart" : (state.currentLang === "vi" ? "Thêm vào giỏ" : "В корзину");
              const priceDisplay = (p.prices && p.prices[state.currentLang]) ? p.prices[state.currentLang].formatted : backend.getItemPriceFormatted(p.id, state.currentLang);
              return `
                <div style="display: flex; align-items: center; gap: 12px; background: rgba(0,0,0,0.35); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 8px 12px;">
                  <img src="${p.image}" alt="${title}" style="width: 50px; height: 50px; border-radius: 4px; object-fit: cover;" onerror="this.src='${p.fallback_image}'">
                  <div style="flex-grow: 1;">
                    <div style="font-weight: 500; font-size: 0.88rem;">${title}</div>
                    <div style="font-size: 0.8rem; color: var(--rose-blush);">${priceDisplay}</div>
                  </div>
                  <button type="button" class="btn-quick-add" data-agent-add="${p.id}" style="padding: 4px 10px; font-size: 0.74rem;">
                    ${addBtnText}
                  </button>
                </div>
              `;
            }).join("")}
          </div>
        `;
      }

      let chipsHtml = "";
      if (response.chips && response.chips.length > 0) {
        chipsHtml = `
          <div class="chat-suggestion-chips">
            ${response.chips.map(chip => `<button type="button" class="suggestion-chip">${chip}</button>`).join("")}
          </div>
        `;
      }

      appendChatMessage("assistant", response.reply, productsHtml + chipsHtml);
    }, 450);
  }

  chatSendBtn.addEventListener("click", handleSendMessage);
  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleSendMessage();
  });

  // Chat delegate for suggestion chips and quick add in chat
  chatHistory.addEventListener("click", (e) => {
    if (e.target.classList.contains("suggestion-chip")) {
      chatInput.value = e.target.textContent;
      handleSendMessage();
    } else if (e.target.dataset.agentAdd) {
      addToCart(e.target.dataset.agentAdd, 1);
    }
  });

  // Filter Bar in Seasonal Collection
  function applyActiveFilter() {
    const filter = state.activeFilter || "all";
    document.querySelectorAll(".flower-card").forEach(card => {
      const id = card.dataset.id;
      const p = backend.getProductById(id);
      if (!p) return;

      let visible = true;
      if (filter === "peony") {
        visible = p.composition_short.toLowerCase().includes("пион") ||
                  (p.composition_short_vi && p.composition_short_vi.toLowerCase().includes("mẫu đơn")) ||
                  (p.composition_short_en && p.composition_short_en.toLowerCase().includes("peon"));
      } else if (filter === "budget") {
        const budgetLimit = (STORE_CONFIG.currencies && STORE_CONFIG.currencies[state.currentLang]) 
          ? STORE_CONFIG.currencies[state.currentLang].budget_threshold 
          : 15000;
        const currentPrice = backend.getItemPrice(p.id, state.currentLang);
        visible = currentPrice <= budgetLimit;
      } else if (filter === "exclusive") {
        const exclLimit = (STORE_CONFIG.currencies && STORE_CONFIG.currencies[state.currentLang]) 
          ? STORE_CONFIG.currencies[state.currentLang].exclusive_threshold 
          : 20000;
        const currentPrice = backend.getItemPrice(p.id, state.currentLang);
        visible = currentPrice >= exclLimit;
      }

      card.style.display = visible ? "flex" : "none";
    });
  }

  document.querySelectorAll(".filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      state.activeFilter = chip.dataset.filter;
      applyActiveFilter();
    });
  });

  // Apply initial language & cart render
  setLanguage(state.currentLang);
  renderCart();
});
