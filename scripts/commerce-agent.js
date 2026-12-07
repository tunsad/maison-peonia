/**
 * Anthropic Commerce-Agents Implementation for Maison Peonia
 * Based on https://github.com/anthropics/commerce-agents
 * 
 * Enforces:
 * 1. Provenance Gate (cart additions only accept verified catalog items)
 * 2. Deterministic Commerce calculations (no LLM hallucination of prices)
 * 3. 5 Shopping Agent Skills:
 *    - search-discovery
 *    - purchase-research
 *    - planning-goals
 *    - customer-care
 *    - memory-personalization
 * 4. Staged writes & Hosted checkout handoff (no direct credit card charges)
 * 5. Structured presentation events (Product Cards, Comparison UI, Suggestion Chips)
 * 6. Multilingual support (English, Vietnamese, Russian)
 */

class CommerceStorefrontBackend {
  constructor(catalog, config) {
    this.catalog = catalog;
    this.config = config;
    this.provenance_session_ids = new Set();
    
    // Seed initial provenance with visible catalog items
    this.catalog.forEach(item => this.provenance_session_ids.add(item.id));
  }

  searchProducts(query, filters = {}) {
    let results = [...this.catalog];

    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      results = results.filter(item => 
        item.title.toLowerCase().includes(q) ||
        (item.title_vi && item.title_vi.toLowerCase().includes(q)) ||
        (item.title_en && item.title_en.toLowerCase().includes(q)) ||
        (item.composition_short && item.composition_short.toLowerCase().includes(q)) ||
        (item.composition_short_en && item.composition_short_en.toLowerCase().includes(q)) ||
        (item.composition_short_vi && item.composition_short_vi.toLowerCase().includes(q)) ||
        (item.poetic_story_vi && item.poetic_story_vi.toLowerCase().includes(q)) ||
        (item.poetic_story_en && item.poetic_story_en.toLowerCase().includes(q)) ||
        (item.poetic_story && item.poetic_story.toLowerCase().includes(q)) ||
        item.occasions.some(occ => occ.toLowerCase().includes(q))
      );
    }

    if (filters.maxPrice) {
      results = results.filter(item => item.price <= filters.maxPrice);
    }

    if (filters.occasion) {
      results = results.filter(item => item.occasions.includes(filters.occasion));
    }

    // Register provenance for all returned results
    results.forEach(item => this.provenance_session_ids.add(item.id));

    return results;
  }

  getProductById(productId) {
    const product = this.catalog.find(p => p.id === productId);
    if (product) {
      this.provenance_session_ids.add(product.id);
    }
    return product || null;
  }

  validateCartProvenance(productId) {
    if (!this.provenance_session_ids.has(productId)) {
      console.warn(`[Commerce Gate] Provenance violation: Product ID '${productId}' has not been discovered through verified catalog tools.`);
      return false;
    }
    return true;
  }

  getItemPrice(productId, lang = "vi") {
    const p = this.getProductById(productId);
    if (!p) return 0;
    if (p.prices && p.prices[lang]) return p.prices[lang].amount;
    return p.price;
  }

  getItemPriceFormatted(productId, lang = "vi") {
    const p = this.getProductById(productId);
    if (!p) return "";
    if (p.prices && p.prices[lang]) return p.prices[lang].formatted;
    return p.price_formatted;
  }

  calculateOrder(cartItems, promoCode = null, lang = "vi") {
    const currConf = (this.config.currencies && this.config.currencies[lang]) 
      ? this.config.currencies[lang] 
      : (this.config.currencies ? this.config.currencies.vi : this.config);

    const subtotal = cartItems.reduce((sum, item) => {
      const price = this.getItemPrice(item.id, lang);
      return sum + (price * item.quantity);
    }, 0);

    const freeThreshold = currConf.free_shipping_threshold;
    const isFreeShipping = subtotal >= freeThreshold;
    const shipping = subtotal === 0 ? 0 : (isFreeShipping ? 0 : currConf.standard_shipping_fee);
    
    let discount = 0;
    let appliedPromo = null;

    const promoCodes = currConf.promo_codes || this.config.promo_codes;
    if (promoCode && promoCodes && promoCodes[promoCode]) {
      const promo = promoCodes[promoCode];
      appliedPromo = { code: promoCode, description: promo.description };
      if (promo.type === "percent") {
        discount = Math.round(subtotal * promo.value);
      } else if (promo.type === "fixed") {
        discount = Math.min(subtotal, promo.value);
      }
    }

    const tax = 0;
    const total = Math.max(0, subtotal - discount + shipping + tax);

    const formatFn = currConf.format || ((val) => `${val.toLocaleString()} ${currConf.symbol || ""}`);

    return {
      subtotal,
      shipping,
      isFreeShipping,
      freeThreshold,
      remainingForFreeShipping: Math.max(0, freeThreshold - subtotal),
      discount,
      appliedPromo,
      tax,
      total,
      currency: currConf.symbol,
      formatted: {
        subtotal: formatFn(subtotal),
        shipping: shipping === 0 ? (lang === "en" ? "Complimentary ($0)" : (lang === "vi" ? "Miễn phí (0 ₫)" : "Бесплатно (0 ₽)")) : formatFn(shipping),
        discount: `-${formatFn(discount)}`,
        total: formatFn(total)
      }
    };
  }

  checkoutHandoff(cartState, deliveryDetails, lang = "vi") {
    const orderId = `MP-${Date.now().toString().slice(-6)}`;
    const items = cartState.cart || cartState.items || [];
    const calculation = this.calculateOrder(items, cartState.promoCode, lang);
    
    return {
      orderId,
      status: "STAGED_READY_FOR_CONFIRMATION",
      createdAt: new Date().toISOString(),
      itemsCount: items.reduce((s, i) => s + i.quantity, 0),
      items: items,
      calculation,
      deliveryDetails,
      message: "Order staged and ready for master florist review!"
    };
  }
}

class MaisonPeoniaShoppingAgent {
  constructor(backend) {
    this.backend = backend;
    this.memoryKey = "maison_peonia_user_preferences";
    this.userMemory = this.loadMemory();
  }

  loadMemory() {
    try {
      const data = localStorage.getItem(this.memoryKey);
      return data ? JSON.parse(data) : { favoriteTones: [], favoriteFlowers: [], occasions: [] };
    } catch {
      return { favoriteTones: [], favoriteFlowers: [], occasions: [] };
    }
  }

  saveMemory(patch) {
    this.userMemory = { ...this.userMemory, ...patch };
    try {
      localStorage.setItem(this.memoryKey, JSON.stringify(this.userMemory));
    } catch (e) {
      console.warn("Could not save to localStorage", e);
    }
  }

  processUserMessage(rawMessage, lang = "vi") {
    const msg = rawMessage.toLowerCase().trim();

    // Skill 1: search-discovery (budget / price)
    if (msg.includes("giá rẻ") || msg.includes("dưới 4") || msg.includes("4 triệu") || msg.includes("tiết kiệm") || msg.includes("dưới 15") || msg.includes("cheap") || msg.includes("budget") || msg.includes("under 15") || msg.includes("under 150") || msg.includes("недорого") || msg.includes("до 15")) {
      const results = this.backend.searchProducts("", { maxPrice: 16000 });
      
      if (lang === "en") {
        return {
          reply: `Here are Maison Peonia's poetic floral creations under $150. Even at an accessible price point, each stem is hand-picked from renowned growers and composed with pure artistic devotion:`,
          skill: "search-discovery",
          products: results,
          chips: ["Details for 'Lilac Morning'", "View 'Silk Garden'", "Which flower has the sweetest scent?"]
        };
      } else if (lang === "ru") {
        return {
          reply: `Maison Peonia представляет авторские композиции до 15 000 ₽. Каждый цветок бережно отобран на ведущих плантациях и оформлен с безупречным вкусом:`,
          skill: "search-discovery",
          products: results,
          chips: ["Смотреть 'Сиреневое утро'", "Смотреть 'Шёлковый сад'", "Какой букет самый ароматный?"]
        };
      }
      return {
        reply: `Dạ, Maison Peonia gợi ý cho bạn những tác phẩm hoa tinh tế với mức ngân sách dưới 4.000.000 ₫. Dù ở phân khúc nhẹ nhàng, từng bông hoa vẫn được tuyển chọn từ các nhà vườn danh tiếng và phối dáng đầy chất thơ:`,
        skill: "search-discovery",
        products: results,
        chips: ["Xem chi tiết 'Sớm Mai Tím Biếc'", "Xem 'Vườn Lụa Bạch Trà'", "Hương thơm hoa nào ngọt nhất?"]
      };
    }

    // Skill 1: Peony query
    if (msg.includes("mẫu đơn") || msg.includes("peony") || msg.includes("пион") || msg.includes("hồng") || msg.includes("rose")) {
      const results = this.backend.searchProducts("пион");
      this.saveMemory({ favoriteFlowers: [...new Set([...this.userMemory.favoriteFlowers, "Peony"])] });
      
      if (lang === "en") {
        return {
          reply: `Royal Peonies are the quintessential signature of Maison Peonia! We exclusively curate Sarah Bernhardt and Red Charm cultivars imported directly from the Netherlands and France, prized for their luxurious, feathery petal density:`,
          skill: "search-discovery",
          products: results,
          chips: ["View 'Peony Cloud'", "View 'Peony & Bordeaux'", "How to keep peonies fresh longer?"]
        };
      } else if (lang === "ru") {
        return {
          reply: `Королевские пионы — визитная карточка Maison Peonia! Мы заказываем сорта Sarah Bernhardt и Red Charm напрямую из Голландии и Франции:`,
          skill: "search-discovery",
          products: results,
          chips: ["Смотреть 'Пионовое облако'", "Букет 'Пион и бордо'", "Как продлить жизнь пионам?"]
        };
      }
      return {
        reply: `Hoa Mẫu Đơn (Peony) là linh hồn kiêu sa của Maison Peonia! Chúng tôi chỉ sử dụng mẫu đơn Sarah Bernhardt và Red Charm nhập khẩu trực tiếp từ Hà Lan và Pháp với độ bung cánh xốp mềm thượng hạng:`,
        skill: "search-discovery",
        products: results,
        chips: ["Xem bó 'Mây Mẫu Đơn'", "Bó 'Mẫu Đơn & Rượu Vang Bordeaux'", "Cách giữ hoa mẫu đơn tươi lâu?"]
      };
    }

    // Skill 2: purchase-research (compare)
    if (msg.includes("so sánh") || msg.includes("khác biệt") || msg.includes("chọn bó nào") || msg.includes("compare") || msg.includes("difference") || msg.includes("сравнить")) {
      const p1 = this.backend.getProductById("peonia-cloud");
      const p2 = this.backend.getProductById("peonia-bordeaux");
      
      if (lang === "en") {
        return {
          reply: `Maison Peonia presents a comparison between our two signature masterpieces reflecting two distinct emotional palettes:`,
          skill: "purchase-research",
          products: [p1, p2],
          chips: ["Add 'Peony Cloud' to cart", "Add 'Peony & Bordeaux' to cart", "Bespoke Consultation"]
        };
      } else if (lang === "ru") {
        return {
          reply: `Maison Peonia предлагает сравнить два наших главных бестселлера, отражающих разные оттенки настроения:`,
          skill: "purchase-research",
          products: [p1, p2],
          chips: ["В корзину 'Пионовое облако'", "В корзину 'Пион и бордо'", "Индивидуальный заказ"]
        };
      }
      return {
        reply: `Maison Peonia xin phép so sánh hai tuyệt phẩm tiêu biểu cho hai sắc thái cảm xúc khác nhau:`,
        skill: "purchase-research",
        products: [p1, p2],
        chips: ["Thêm 'Mây Mẫu Đơn' vào giỏ", "Thêm 'Mẫu Đơn & Bordeaux' vào giỏ", "Tư vấn thiết kế riêng"]
      };
    }

    // Skill 2: flower care
    if (msg.includes("chăm sóc") || msg.includes("tươi lâu") || msg.includes("hướng dẫn") || msg.includes("care") || msg.includes("water") || msg.includes("vase") || msg.includes("уход") || msg.includes("стойкост")) {
      if (lang === "en") {
        return {
          reply: `🌿 **Essential Secrets for 10–14 Day Freshness at Maison Peonia:**
1. **45° Diagonal Trim**: Cut 1-2 cm off stems under running cool water with a sharp blade.
2. **Pure Water & Chrysal Food**: Refresh water every 1-2 days and dissolve the complimentary flower nutrient sachet.
3. **Ideal Placement**: Keep away from direct harsh sun, air conditioning vents, and ripening fruit.
4. **Gentle Morning Mist**: Lightly mist the outer blossoms at dawn for natural hydration.`,
          skill: "purchase-research",
          products: [],
          chips: ["View bestseller bouquets", "Delivery time slots", "Order now"]
        };
      } else if (lang === "ru") {
        return {
          reply: `🌿 **Секреты стойкости букетов Maison Peonia до 10-14 дней:**
1. **Подрезка под 45°**: Подрежьте стебли на 1-2 см острым ножом в холодной воде.
2. **Свежая вода и кризал**: Меняйте воду каждые 1-2 дня и используйте подкормку Chrysal из комплекта.
3. **Правильное место**: Берегите от прямых солнечных лучей, сквозняков и фруктов.
4. **Легкое опрыскивание**: Утреннее распыление капель продлевает свежесть.`,
          skill: "purchase-research",
          products: [],
          chips: ["Смотреть бестселлеры", "Условия доставки", "Оформить заказ"]
        };
      }
      return {
        reply: `🌿 **Bí quyết giữ hoa Maison Peonia tươi lâu 10-14 ngày:**
1. **Cắt gốc chéo 45 độ**: Dùng dao sắc cắt bỏ 1-2cm gốc cành dưới vòi nước chảy.
2. **Nước sạch & Thuốc dưỡng hoa**: Thay nước mát mỗi 1-2 ngày, hòa gói dưỡng hoa Chrysal tặng kèm trong mỗi hộp.
3. **Vị trí bài trí**: Tránh ánh nắng gắt trực tiếp, luồng gió máy lạnh phả thẳng hoặc gần đĩa trái cây chín.
4. **Phun sương nhẹ**: Dùng bình xịt phun sương mịn lên bề mặt hoa vào mỗi sớm mai.`,
        skill: "purchase-research",
        products: [],
        chips: ["Xem bó hoa bán chạy", "Thời gian giao hàng bao lâu?", "Đặt hoa ngay"]
      };
    }

    // Skill 3: planning-goals (anniversary, romantic)
    if (msg.includes("kỷ niệm") || msg.includes("tình yêu") || msg.includes("cầu hôn") || msg.includes("lãng mạn") || msg.includes("yêu") || msg.includes("anniversary") || msg.includes("proposal") || msg.includes("romantic") || msg.includes("love") || msg.includes("годовщин") || msg.includes("любов") || msg.includes("свидан")) {
      const p1 = this.backend.getProductById("peonia-first-bloom");
      const p2 = this.backend.getProductById("peonia-cloud");
      this.saveMemory({ occasions: [...new Set([...this.userMemory.occasions, "Anniversary"])] });
      
      if (lang === "en") {
        return {
          reply: `Congratulations on your celebration of love! 💖 For an unforgettable anniversary or romantic milestone, Maison Peonia recommends these poetic arrangements:`,
          skill: "planning-goals",
          products: [p1, p2],
          chips: ["Write romantic greeting card", "Evening delivery time slot", "Request bespoke bouquet"]
        };
      } else if (lang === "ru") {
        return {
          reply: `Поздравляем с праздником любви! 💖 Для незабываемой годовщины или романтического признания рекомендуем эти великолепные композиции:`,
          skill: "planning-goals",
          products: [p1, p2],
          chips: ["Добавить открытку с пожеланием", "Вечерняя доставка", "Индивидуальный заказ"]
        };
      }
      return {
        reply: `Chúc mừng khoảnh khắc tình yêu diệu kỳ của bạn! 💖 Cho ngày kỷ niệm hay lời tỏ tình chân thành, Maison Peonia gợi ý hai tác phẩm mang trọn ngôn từ của con tim:`,
        skill: "planning-goals",
        products: [p1, p2],
        chips: ["Viết thiệp mừng lãng mạn", "Giao hoa vào khung giờ tối", "Tư vấn thiết kế riêng"]
      };
    }

    // Skill 4: customer-care (delivery / policies)
    if (msg.includes("giao hàng") || msg.includes("ship") || msg.includes("đổi trả") || msg.includes("bảo hành") || msg.includes("địa chỉ") || msg.includes("delivery") || msg.includes("shipping") || msg.includes("refund") || msg.includes("доставк") || msg.includes("адрес")) {
      if (lang === "en") {
        return {
          reply: `🌹 **Maison Peonia Client Service Commitments:**
• **Cold-Chain Fresh Delivery**: Vehicles equipped with climate control and fresh water pouches.
• **Complimentary Delivery**: On all orders from $200.
• **100% Perfection Guarantee**: Complimentary 1-to-1 replacement within 2 hours if imperfect.
• **Studio & Atelier**: Moscow, Petrovka St. 17, bldg 1 | Hotline: +7 (495) 123-45-67 (09:00 - 21:00 daily).`,
          skill: "customer-care",
          products: [],
          chips: ["View seasonal collections", "VIP Guest access", "Consult with florist"]
        };
      } else if (lang === "ru") {
        return {
          reply: `🌹 **Сервисные обязательства Maison Peonia:**
• **Доставка в воде**: Автомобили с климат-контролем и аквабоксами для безупречной свежести букетов.
• **Бесплатная доставка**: При заказе от 20 000 ₽.
• **Гарантия свежести**: Замена букета в течение 2 часов, если вас что-то не устроит.
• **Студия**: Москва, ул. Петровка 17, стр. 1 | Тел: +7 (495) 123-45-67 (09:00 - 21:00 ежедневно).`,
          skill: "customer-care",
          products: [],
          chips: ["Смотреть коллекции", "Вход в кабинет", "Связаться с флористом"]
        };
      }
      return {
        reply: `🌹 **Chính sách chăm sóc khách hàng độc quyền tại Maison Peonia:**
• **Giao hoa chuyên dụng**: Xe giao hoa trang bị túi trữ nước lạnh chuyên dụng giúp hoa không bao giờ bị héo rũ trên đường đi.
• **Miễn phí vận chuyển**: Cho mọi đơn hoa từ 5.000.000 ₫ trở lên.
• **Cam kết hoàn hảo 100%**: Nếu hoa bị gãy dập hoặc không đạt chuẩn tươi mới khi nhận, Maison Peonia đổi mới 1-1 trong vòng 2 giờ hoàn toàn miễn phí.
• **Studio & Hotline**: Moskva, Petrovka 17, bldg 1 | Hotline: +7 (495) 123-45-67 (09:00 - 21:00 hàng ngày).`,
        skill: "customer-care",
        products: [],
        chips: ["Xem bộ sưu tập theo mùa", "Đăng nhập tài khoản VIP", "Tư vấn chọn hoa"]
      };
    }

    // Default intelligent greeting
    const defaultRecs = this.backend.searchProducts("");
    if (lang === "en") {
      return {
        reply: `Welcome to the poetic world of Maison Peonia! ✨
I am your AI Floral Concierge trained on the Anthropic Commerce framework. I can help you:
• Discover the ideal floral arrangement tailored to your occasion
• Explore fragrance notes, peony origins, and botanical stem compositions
• Provide vase care instructions for lasting bloom life
• Seamlessly stage and organize courier delivery.

What floral story would you like to create today?`,
        skill: "memory-personalization",
        products: defaultRecs.slice(0, 3),
        chips: ["Romantic anniversary bouquet", "Blush pink arrangements", "Bouquets under $150", "Peony care advice"]
      };
    } else if (lang === "ru") {
      return {
        reply: `Добро пожаловать в атмосферный мир Maison Peonia! ✨
Я ваш персональный AI-флорист. Я помогу вам:
• Подобрать букет к любому случаю (годовщина, признание, торжество)
• Рассказать о нотах аромата и составе редких сортов цветов
• Дать советы по уходу за букетом в вазе
• Быстро и бережно оформить доставку курьером.

Какую цветочную историю вы хотите создать сегодня?`,
        skill: "memory-personalization",
        products: defaultRecs.slice(0, 3),
        chips: ["Букет на романтическую годовщину", "Композиции в розовых тонах", "Букеты до 15 000 ₽", "Как ухаживать за пионами"]
      };
    }

    return {
      reply: `Chào mừng quý khách đến với không gian thơ mộng của Maison Peonia! ✨
Tôi là Chuyên viên Hoa AI được huấn luyện theo tiêu chuẩn Anthropic Commerce. Tôi có thể giúp bạn:
• Lựa chọn bó hoa hoàn hảo theo cảm xúc và dịp tặng (Kỷ niệm, Tỏ tình, Sinh nhật...)
• Tìm hiểu ý nghĩa, nốt hương và thành phần từng loại hoa mẫu đơn quý hiếm
• Hướng dẫn cách chăm sóc hoa tươi bền lâu đến 2 tuần
• Đặt hoa giao tận tay nhanh chóng và an toàn.

Bạn đang tìm kiếm một cảm xúc hoa như thế nào hôm nay?`,
      skill: "memory-personalization",
      products: defaultRecs.slice(0, 3),
      chips: ["Gợi ý bó hoa kỷ niệm lãng mạn", "Tìm hoa tone hồng phấn", "Bó hoa dưới 4.000.000 ₫", "Cách chăm sóc hoa"]
    };
  }
}
