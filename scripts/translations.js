/**
 * Maison Peonia - Multilingual Translation Dictionary
 * Comprehensive localization between Vietnamese (VI), English (EN), and Russian (RU).
 */

const TRANSLATIONS = {
  vi: {
    nav_catalog: "Bộ Sưu Tập",
    nav_about: "Về Studio",
    nav_delivery: "Giao Hoa",
    nav_contacts: "Liên Hệ",
    
    hero_title: "Fresh From Our Garden",
    hero_subtitle: "Những tuyệt tác hoa nghệ thuật và bộ sưu tập theo mùa, tuyển chọn tỉ mỉ từng sắc độ, dáng hoa và hơi thở thơ mộng của khoảnh khắc.",
    hero_cta_catalog: "Khám phá bộ sưu tập",
    hero_cta_bespoke: "Tư vấn thiết kế riêng",
    
    collections_heading: "Bộ Sưu Tập<br>Theo Mùa",
    collections_desc: "Những bó hoa nghệ thuật và thiết kế hoa tươi tinh tuyển. Mỗi tác phẩm được thổi hồn bằng sự tỉ mỉ và tình yêu thuần khiết dành cho cái đẹp.",
    collections_btn_all: "Xem tất cả bộ sưu tập",
    
    filter_all: "Tất cả bó hoa",
    filter_peony: "Mẫu đơn & Hoa hồng",
    filter_budget: "Dưới 4.000.000 ₫",
    filter_exclusive: "Tuyệt tác độc bản",
    filter_count: "7 tuyệt tác hoa nghệ thuật",
    
    view_bouquet: "Xem chi tiết →",
    add_to_cart: "Thêm vào giỏ",
    
    promo_wedding_title: "Hoa Cưới Nghệ Thuật",
    promo_wedding_desc: "Giải pháp hoa nghệ thuật tinh tế tôn vinh ngày trọng đại nhất cuộc đời bạn",
    promo_wedding_btn: "Tìm hiểu thêm",
    
    promo_bespoke_title: "Tư Vấn Thiết Kế Riêng",
    promo_bespoke_desc: "Hãy chia sẻ về câu chuyện và dịp đặc biệt của bạn — chúng tôi sẽ tạo tác bó hoa hoàn hảo",
    promo_bespoke_btn: "Gửi yêu cầu ngay",
    
    footer_manifesto: "Studio hoa nghệ thuật với tình yêu thiên nhiên và sự trân trọng từng chi tiết nhỏ. Thổi hồn cảm xúc vào từng bó hoa trao tay.",
    footer_contacts_title: "Liên Hệ",
    footer_address: "Moskva, phố Petrovka 17, toà nhà 1",
    footer_hours: "Mở cửa hàng ngày 09:00 - 21:00 • Giao hoa chuyên dụng giữ nước mát",
    footer_newsletter_title: "Đón Nhận Cảm Hứng Mới Nhất",
    footer_newsletter_desc: "Đăng ký nhận bản tin từ Maison Peonia và trở thành người đầu tiên đón nhận các sáng tạo hoa theo mùa.",
    footer_newsletter_btn: "Đăng ký",
    footer_newsletter_placeholder: "Email của bạn...",
    footer_copyright: "© Maison Peonia, 2026",
    footer_privacy: "Chính sách bảo mật",
    footer_terms: "Điều khoản dịch vụ",
    
    cart_title: "Giỏ Hoa Nghệ Thuật",
    cart_empty_title: "Giỏ hoa của bạn đang trống",
    cart_empty_desc: "Hãy chọn những đóa hoa tuyệt mỹ nhất để gửi trao yêu thương.",
    cart_free_shipping_threshold: "Thêm hoa từ 5.000.000 ₫ để nhận Miễn phí giao hàng tận nơi!",
    cart_card_msg_label: "💌 Lời chúc viết tay trên thiệp (Miễn phí):",
    cart_card_msg_placeholder: "Viết những lời nhắn gửi chân thành đến người thương...",
    cart_delivery_slot_label: "⏱ Khung giờ giao hoa:",
    cart_subtotal_label: "Tạm tính:",
    cart_shipping_label: "Phí vận chuyển:",
    cart_discount_label: "Ưu đãi giảm giá:",
    cart_total_label: "Tổng thanh toán:",
    cart_checkout_btn: "Tiến hành đặt hoa (Đặt lịch giao)",
    cart_promo_btn: "Áp dụng",
    
    auth_title: "Tài Khoản & Thành Viên",
    auth_tab_login: "Đăng Nhập",
    auth_tab_register: "Đăng Ký",
    auth_quick_guest: "✨ 1-Chạm: Trải nghiệm với tư cách Khách Quý VIP (Không cần nhập form)",
    
    agent_title: "Maison Peonia AI Florist",
    agent_greeting: "Xin chào! Tôi là Chuyên viên Hoa AI của Maison Peonia. 🌹\n\nTôi sẵn sàng lắng nghe mong muốn, gợi ý bó hoa đong đầy cảm xúc, chia sẻ cách chăm sóc hoa tươi bền hoặc chuẩn bị hoa cho dịp đặc biệt của bạn.",
    agent_chips: [
      "Gợi ý hoa kỷ niệm lãng mạn",
      "Tìm hoa tone hồng phấn",
      "Bó hoa dưới 4.000.000 ₫",
      "Cách chăm sóc hoa mẫu đơn"
    ],
    agent_input_placeholder: "Nhắn tin cho chuyên viên hoa AI...",
    
    bespoke_modal_title: "Tư Vấn Thiết Kế Bó Hoa Riêng",
    bespoke_modal_desc: "Chia sẻ mong muốn của bạn. Nghệ nhân hoa Maison Peonia sẽ liên hệ và thiết kế 3 bản phác thảo hoa độc bản dành riêng cho bạn.",
    bespoke_occasion_label: "Dịp tặng hoa:",
    bespoke_palette_label: "Tone màu mong muốn:",
    bespoke_budget_label: "Ngân sách mong muốn:",
    bespoke_contact_label: "Số điện thoại hoặc Zalo/Telegram:",
    bespoke_submit_btn: "Gửi yêu cầu tới nghệ nhân hoa",
    
    sensory_scent_label: "Nốt hương:",
    sensory_intensity_label: "Độ toả hương:",
    sensory_life_label: "Độ tươi bền:",
    sensory_dimensions_label: "Kích thước:",
    sensory_stems_label: "Thành phần phối hoa:"
  },

  en: {
    nav_catalog: "Catalog",
    nav_about: "About Studio",
    nav_delivery: "Delivery",
    nav_contacts: "Contacts",
    
    hero_title: "Fresh From Our Garden",
    hero_subtitle: "Bespoke bouquets and seasonal floral compositions, assembled with meticulous attention to shades, form, and the mood of the moment.",
    hero_cta_catalog: "Explore Catalog",
    hero_cta_bespoke: "Bespoke Floral Consultation",
    
    collections_heading: "Seasonal<br>Collections",
    collections_desc: "Bespoke bouquets and fresh flower arrangements. Each order is created with meticulous detail and passion for pure natural beauty.",
    collections_btn_all: "View All Collections",
    
    filter_all: "All Bouquets",
    filter_peony: "Peonies & Roses",
    filter_budget: "Under $150",
    filter_exclusive: "Grand Creations",
    filter_count: "7 Bespoke Floral Pieces",
    
    view_bouquet: "View Bouquet →",
    add_to_cart: "Add to Cart",
    
    promo_wedding_title: "Wedding Floristry",
    promo_wedding_desc: "Exquisite floral bespoke solutions for your most memorable celebration",
    promo_wedding_btn: "Learn More",
    
    promo_bespoke_title: "Bespoke Consultation",
    promo_bespoke_desc: "Tell us about your story and occasion — our master florist will craft your dream bouquet",
    promo_bespoke_btn: "Request Consultation",
    
    footer_manifesto: "Floral design atelier with a deep devotion to nature and fine details. Creating poetry and emotion in every stem.",
    footer_contacts_title: "Contacts",
    footer_address: "Moscow, Petrovka St. 17, bldg 1",
    footer_hours: "Daily 09:00 - 21:00 • Cold-chain fresh water delivery",
    footer_newsletter_title: "Be The First To Experience Our New Blooms",
    footer_newsletter_desc: "Subscribe to our private seasonal newsletter and receive floral inspiration directly to your inbox.",
    footer_newsletter_btn: "Subscribe",
    footer_newsletter_placeholder: "Your e-mail address...",
    footer_copyright: "© Maison Peonia, 2026",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms of Service",
    
    cart_title: "Floral Cart",
    cart_empty_title: "Your cart is currently empty",
    cart_empty_desc: "Discover our seasonal blooms to begin your floral journey.",
    cart_free_shipping_threshold: "Add blooms above $200 for complimentary courier delivery!",
    cart_card_msg_label: "💌 Complimentary Handwritten Card Message:",
    cart_card_msg_placeholder: "Write your heartfelt message for the recipient...",
    cart_delivery_slot_label: "⏱ Delivery Time Slot:",
    cart_subtotal_label: "Subtotal:",
    cart_shipping_label: "Delivery:",
    cart_discount_label: "Discount:",
    cart_total_label: "Estimated Total:",
    cart_checkout_btn: "Proceed to Checkout",
    cart_promo_btn: "Apply",
    
    auth_title: "Account & Concierge Access",
    auth_tab_login: "Sign In",
    auth_tab_register: "Register",
    auth_quick_guest: "✨ 1-Click: Enter as VIP Guest (No form required)",
    
    agent_title: "Maison Peonia AI Florist",
    agent_greeting: "Hello! I am your Maison Peonia AI Floral Concierge. 🌹\n\nI am delighted to assist you in discovering the perfect floral arrangement, explaining fragrance notes, sharing vase care advice, or preparing for your special celebration.",
    agent_chips: [
      "Romantic anniversary bouquet",
      "Blush pink floral arrangements",
      "Bouquets under $150",
      "Peony vase care guide"
    ],
    agent_input_placeholder: "Message your AI floral concierge...",
    
    bespoke_modal_title: "Bespoke Floral Consultation",
    bespoke_modal_desc: "Share your vision. Maison Peonia master florists will craft 3 custom arrangement concepts designed exclusively for your moment.",
    bespoke_occasion_label: "Occasion:",
    bespoke_palette_label: "Desired Color Palette:",
    bespoke_budget_label: "Estimated Budget:",
    bespoke_contact_label: "Your Phone or WhatsApp/Telegram:",
    bespoke_submit_btn: "Submit Bespoke Request",
    
    sensory_scent_label: "Fragrance Notes:",
    sensory_intensity_label: "Scent Sillage:",
    sensory_life_label: "Vase Longevity:",
    sensory_dimensions_label: "Dimensions:",
    sensory_stems_label: "Botanical Composition:"
  },

  ru: {
    nav_catalog: "Каталог",
    nav_about: "О студии",
    nav_delivery: "Доставка",
    nav_contacts: "Контакты",
    
    hero_title: "Fresh From Our Garden",
    hero_subtitle: "Авторские букеты и сезонные композиции, собранные с вниманием к оттенкам, форме и настроению момента.",
    hero_cta_catalog: "Смотреть каталог",
    hero_cta_bespoke: "Индивидуальный подбор",
    
    collections_heading: "Коллекции<br>сезона",
    collections_desc: "Авторские букеты и композиции из свежих цветов. Каждый заказ создаётся с вниманием к деталям и любовью к красоте.",
    collections_btn_all: "Смотреть все коллекции",
    
    filter_all: "Все букеты",
    filter_peony: "Пионы & Розы",
    filter_budget: "До 15 000 ₽",
    filter_exclusive: "Гранд-композиции",
    filter_count: "7 авторских позиций",
    
    view_bouquet: "Смотреть букет →",
    add_to_cart: "Добавить в корзину",
    
    promo_wedding_title: "Свадебная флористика",
    promo_wedding_desc: "Изысканные цветочные решения для вашего особенного дня",
    promo_wedding_btn: "Узнать больше",
    
    promo_bespoke_title: "Индивидуальный подбор",
    promo_bespoke_desc: "Расскажите о вашем событии — мы создадим идеальный букет",
    promo_bespoke_btn: "Оставить заявку",
    
    footer_manifesto: "Цветочная студия с любовью к природе и вниманием к деталям. Создаем настроение в каждом букете.",
    footer_contacts_title: "Контакты",
    footer_address: "Москва, ул. Петровка 17, стр. 1",
    footer_hours: "Ежедневно 09:00 - 21:00 • Доставка в воде",
    footer_newsletter_title: "Будьте в курсе наших новинок",
    footer_newsletter_desc: "Подпишитесь на нашу рассылку и получайте вдохновение первыми.",
    footer_newsletter_btn: "Подписаться",
    footer_newsletter_placeholder: "Ваш e-mail",
    footer_copyright: "© Maison Peonia, 2026",
    footer_privacy: "Политика конфиденциальности",
    footer_terms: "Пользовательское соглашение",
    
    cart_title: "Корзина",
    cart_empty_title: "Ваша корзина пока пуста",
    cart_empty_desc: "Добавьте прекрасные цветы для особенного момента.",
    cart_free_shipping_threshold: "Добавьте букеты на сумму от 20 000 ₽ для бесплатной доставки",
    cart_card_msg_label: "💌 Текст открытки (Бесплатно):",
    cart_card_msg_placeholder: "Напишите теплые слова для получателя...",
    cart_delivery_slot_label: "⏱ Время доставки:",
    cart_subtotal_label: "Сумма:",
    cart_shipping_label: "Доставка:",
    cart_discount_label: "Скидка:",
    cart_total_label: "Итого к оплате:",
    cart_checkout_btn: "Оформить заказ",
    cart_promo_btn: "Применить",
    
    auth_title: "Личный кабинет",
    auth_tab_login: "Вход",
    auth_tab_register: "Регистрация",
    auth_quick_guest: "✨ 1-Клик: Войти как VIP Гость",
    
    agent_title: "Maison Peonia AI Florist",
    agent_greeting: "Здравствуйте! Я ваш персональный AI-флорист Maison Peonia. 🌹\n\nЯ с радостью помогу вам подобрать идеальный букет, расскажу о нотах аромата, правилах ухода за цветами или подготовлю композицию для особенного события.",
    agent_chips: [
      "Букет на романтическую годовщину",
      "Композиции в розовых тонах",
      "Букеты до 15 000 ₽",
      "Как ухаживать за пионами"
    ],
    agent_input_placeholder: "Напишите ваш вопрос или пожелание...",
    
    bespoke_modal_title: "Индивидуальный подбор букета",
    bespoke_modal_desc: "Расскажите о поводе и ваших предпочтениях. Шеф-флорист Maison Peonia свяжется с вами и предложит 3 эксклюзивных эскиза композиции.",
    bespoke_occasion_label: "Повод:",
    bespoke_palette_label: "Желаемая цветовая гамма:",
    bespoke_budget_label: "Ориентировочный бюджет:",
    bespoke_contact_label: "Ваш телефон или мессенджер (WhatsApp/Telegram):",
    bespoke_submit_btn: "Отправить заявку шеф-флористу",
    
    sensory_scent_label: "Нотки аромата:",
    sensory_intensity_label: "Интенсивность:",
    sensory_life_label: "Стойкость в вазе:",
    sensory_dimensions_label: "Размеры:",
    sensory_stems_label: "Состав букета:"
  }
};
