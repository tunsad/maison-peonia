/**
 * Maison Peonia - Floral Catalog & Product Data
 * Designed according to Anthropic Commerce-Agents specifications
 * Rich poetic descriptions, sensory fragrance notes, and stem composition
 * Fully translated for English (EN), Vietnamese (VI), and Russian (RU).
 */

const FLORAL_CATALOG = [
  {
    id: "peonia-first-bloom",
    sku: "MP-FL-01",
    title: "Первое цветение",
    title_en: "First Bloom",
    title_vi: "Chớm Nở Đầu Mùa",
    tag: "Хит",
    tag_en: "Bestseller",
    tag_vi: "Bán chạy",
    price: 29000,
    price_formatted: "от 29 000 ₽",
    approx_vnd: "7.800.000 ₫",
    approx_usd: "$320",
    prices: {
      vi: { amount: 7800000, formatted: "7.800.000 ₫", display: "7.800.000 ₫" },
      en: { amount: 320, formatted: "$320", display: "$320" },
      ru: { amount: 29000, formatted: "29 000 ₽", display: "от 29 000 ₽" }
    },
    composition_short: "Гениста красная, Тюльпаны",
    composition_short_en: "Red Genista, Peony-Tulips",
    composition_short_vi: "Hoa linh lan đỏ, Tulip cánh kép",
    composition_full: [
      "Гениста красная (Genista rubra) — 5 веток",
      "Пионовидные тюльпаны сорт Columbus — 15 шт",
      "Ранункулюс пастельно-розовый — 7 шт",
      "Французские розы сорта Pink Mondial — 5 шт",
      "Шелковая дизайнерская лента и крафтовая упаковка"
    ],
    composition_full_en: [
      "Scarlet Genista rubra stems — 5 branches",
      "Double Peony-Tulips Columbus — 15 stems",
      "Pastel pink French Ranunculus — 7 stems",
      "Garden roses Pink Mondial — 5 stems",
      "Artisanal silk ribbon and botanical parchment wrap"
    ],
    composition_full_vi: [
      "Cành genista đỏ tự nhiên — 5 nhánh",
      "Hoa tulip cánh kép Columbus — 15 bông",
      "Mao lương Ranunculus hồng phấn — 7 bông",
      "Hoa hồng Pháp Pink Mondial — 5 bông",
      "Dải ruy băng lụa tơ tằm thủ công và giấy gói nghệ thuật"
    ],
    image: "assets/images/first-bloom.jpg",
    fallback_image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800&auto=format&fit=crop",
    poetic_story_vi: "Khoảnh khắc khu vườn thức giấc sau cơn mưa sớm. Từng cánh hoa tulip kép e ấp bung nở ôm ấp giọt sương mai, hòa quyện cùng sắc đỏ đằm thắm của nhánh genista dại. Bó hoa như một lời tự tình ngọt ngào của buổi hẹn đầu tiên, đong đầy sự bẽn lẽn, rung động và niềm khát khao tinh khôi của tình yêu chớm nở.",
    poetic_story_en: "The morning garden awakening after a gentle spring rain. Delicate double peony-tulips unfurl around glistening dew drops, embraced by scarlet wild genista branches. An ode to tender beginnings, whispers of a first romance, and the purest fluttering of the heart.",
    poetic_story: "Момент пробуждения утреннего сада после теплого дождя. Махровые пионовидные тюльпаны бережно раскрывают лепестки навстречу первым лучам, оттененные яркими веточками красной генисты. Букет несет трепет и чистоту первого признания в любви.",
    scent_profile: {
      intensity: 3,
      label_vi: "Thanh tao & Ngọt dịu",
      label_en: "Ethereal & Sweet Dew",
      label_ru: "Свежий и сладковатый",
      notes_vi: "Sương sớm, mật ong hoa tulip, cỏ tươi mùa xuân",
      notes_en: "Morning dew, tulip nectar, sweet spring meadow",
      notes_ru: "Утренняя роса, мед тюльпанов, свежая зелень"
    },
    vase_life_vi: "7 - 10 ngày",
    vase_life_en: "7 - 10 days",
    vase_life: "7 - 10 дней",
    dimensions: "Ø ~40cm, H ~50cm",
    occasions: ["romance", "anniversary", "first-date", "spring"],
    color_palette: ["#f4a6b8", "#b83b5e", "#fff0f5", "#3a4d39"]
  },
  {
    id: "peonia-cloud",
    sku: "MP-FL-02",
    title: "Пионовое облако",
    title_en: "Peony Cloud",
    title_vi: "Mây Mẫu Đơn",
    tag: "Новинка",
    tag_en: "New Arrival",
    tag_vi: "Tuyệt tác mới",
    price: 49500,
    price_formatted: "от 49 500 ₽",
    approx_vnd: "13.300.000 ₫",
    approx_usd: "$545",
    prices: {
      vi: { amount: 13300000, formatted: "13.300.000 ₫", display: "13.300.000 ₫" },
      en: { amount: 545, formatted: "$545", display: "$545" },
      ru: { amount: 49500, formatted: "49 500 ₽", display: "от 49 500 ₽" }
    },
    composition_short: "Пион, Гортензия (гиацинт)",
    composition_short_en: "Royal Peonies, Hydrangea, Hyacinth",
    composition_short_vi: "Mẫu đơn hoàng gia, Cẩm tú cầu, Dạ lan hương",
    composition_full: [
      "Королевские пионы Sarah Bernhardt — 21 шт",
      "Голландская гортензия розовая — 3 соцветия",
      "Гиацинт персиковый ароматный — 5 шт",
      "Эвкалипт цинерея — 4 ветки",
      "Премиальный матовый батист с шелковым кантом"
    ],
    composition_full_en: [
      "Royal Sarah Bernhardt Peonies — 21 stems",
      "Dutch blush pink Hydrangea — 3 large blooms",
      "Fragrant peach Hyacinths — 5 stems",
      "Cinerea Eucalyptus — 4 branches",
      "Handcrafted matte batiste wrap with silk piping"
    ],
    composition_full_vi: [
      "Mẫu đơn hoàng gia Sarah Bernhardt — 21 đóa",
      "Cẩm tú cầu hồng nhập khẩu Hà Lan — 3 cầu hoa",
      "Dạ lan hương đào ngát hương — 5 cành",
      "Khuynh diệp lá bạc Cinerea — 4 nhánh",
      "Vải batiste mờ cao cấp viền lụa thủ công"
    ],
    image: "assets/images/maymaudon.jpg",
    fallback_image: "assets/images/peony-cloud.jpg",
    poetic_story_vi: "Một đám mây mẫu đơn bồng bềnh tựa giấc mơ cổ tích Paris. Từng lớp cánh hoa xốp mềm như lụa organza bung toả hương thơm quyến rũ vương giả. Đây là tuyệt phẩm dành riêng cho những dịp trọng đại nhất — nơi mỗi đóa hoa đều tôn vinh vẻ đẹp kiêu sa và vị thế độc tôn của người nhận.",
    poetic_story_en: "A floating cloud of royal peonies evoking an ethereal Parisian fairytale. Feathery layers of fragrant organza-soft petals unfold, releasing a noble, captivating aura. Tailored for milestones where only the most majestic celebration will suffice.",
    poetic_story: "Пышное облако королевских пионов, словно сошедшее со страниц парижской сказки. Сотни шелковистых лепестков источают благородный манящий аромат. Шедевр для самых грандиозных торжеств и признаний.",
    scent_profile: {
      intensity: 5,
      label_vi: "Nồng nàn & Quý phái",
      label_en: "Opulent & Regal",
      label_ru: "Насыщенный и царственный",
      notes_vi: "Phấn hoa mẫu đơn Pháp, cánh hoa hồng nhung, hổ phách ấm áp",
      notes_en: "French peony pollen, velvety rose petals, warm amber",
      notes_ru: "Французский пион, бархатная роза, амбра"
    },
    vase_life_vi: "8 - 12 ngày",
    vase_life_en: "8 - 12 days",
    vase_life: "8 - 12 дней",
    dimensions: "Ø ~55cm, H ~55cm",
    occasions: ["luxury", "proposal", "wedding", "anniversary"],
    color_palette: ["#ffb6c1", "#e07a93", "#f8e9ec", "#4c2834"]
  },
  {
    id: "peonia-lilac-morning",
    sku: "MP-FL-03",
    title: "Сиреневое утро",
    title_en: "Lilac Morning",
    title_vi: "Sớm Mai Tím Biếc",
    tag: null,
    tag_en: null,
    tag_vi: null,
    price: 11300,
    price_formatted: "от 11 300 ₽",
    approx_vnd: "3.050.000 ₫",
    approx_usd: "$125",
    prices: {
      vi: { amount: 3050000, formatted: "3.050.000 ₫", display: "3.050.000 ₫" },
      en: { amount: 125, formatted: "$125", display: "$125" },
      ru: { amount: 11300, formatted: "11 300 ₽", display: "от 11 300 ₽" }
    },
    composition_short: "Нигелла, Пион, Вибурнум, Агапантус",
    composition_short_en: "Nigella, Peony, Viburnum, Agapanthus",
    composition_short_vi: "Nigella biếc, Mẫu đơn, Viburnum xanh, Thanh anh",
    composition_full: [
      "Нигелла дамасская синяя — 9 шт",
      "Пион молочноцветковый Duchesse de Nemours — 3 шт",
      "Вибурнум сноуболл изумрудный — 4 ветки",
      "Агапантус нежно-лавандовый — 3 стрелы",
      "Астильба перистая сиреневая — 6 шт"
    ],
    composition_full_en: [
      "Damask blue Nigella — 9 stems",
      "Duchesse de Nemours white peonies — 3 stems",
      "Snowball green Viburnum — 4 branches",
      "Soft lavender Agapanthus lilies — 3 stems",
      "Lilac feather Astilbe — 6 stems"
    ],
    composition_full_vi: [
      "Hoa nigella xanh biếc — 9 bông",
      "Mẫu đơn trắng Duchesse de Nemours — 3 bông",
      "Cành viburnum snowball xanh mướt — 4 nhánh",
      "Hoa thanh anh Agapanthus tím nhạt — 3 cành",
      "Astilbe tím lông chim — 6 cành"
    ],
    image: "assets/images/lilac-morning.jpg",
    fallback_image: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=800&auto=format&fit=crop",
    poetic_story_vi: "Gợi nhớ làn sương lạnh bao phủ khu vườn thảo mộc lúc 5 giờ sáng tại vùng thôn dã nước Pháp. Sắc tím u sầu dịu ngọt của hoa nigella đan xen cùng những chùm viburnum xanh non tạo nên một bức tranh thanh tao, chữa lành tâm hồn và xoa dịu mọi mỏi mệt thường nhật.",
    poetic_story_en: "Reminiscent of cool morning mist sweeping through a French herbal estate at dawn. Serene blue nigella blooms intertwined with fresh snowball viburnum create a soothing visual melody, bringing tranquility and poetic restoration.",
    poetic_story: "Напоминает свежую утреннюю дымку французского сада в пять утра. Нежный шепот синей нигеллы и изумрудного вибурнума дарят душевный покой и умиротворение.",
    scent_profile: {
      intensity: 2,
      label_vi: "Thảo mộc thanh mát",
      label_en: "Crisp Herbal Dew",
      label_ru: "Травянистая свежесть",
      notes_vi: "Lá xanh dập nhẹ, sương núi, xạ hương tím thoang thoảng",
      notes_en: "Crushed green leaves, morning dew, subtle violet musk",
      notes_ru: "Свежая зелень, горная роса, тонкий мускус"
    },
    vase_life_vi: "6 - 9 ngày",
    vase_life_en: "6 - 9 days",
    vase_life: "6 - 9 дней",
    dimensions: "Ø ~35cm, H ~45cm",
    occasions: ["gratitude", "self-care", "birthday", "friendship"],
    color_palette: ["#b39ddb", "#d1c4e9", "#c8e6c9", "#4a148c"]
  },
  {
    id: "peonia-bordeaux",
    sku: "MP-FL-04",
    title: "Пион и бордо",
    title_en: "Peony & Bordeaux",
    title_vi: "Mẫu Đơn & Rượu Vang Bordeaux",
    tag: "Эксклюзив",
    tag_en: "Exclusive",
    tag_vi: "Độc bản",
    price: 24900,
    price_formatted: "от 24 900 ₽",
    approx_vnd: "6.700.000 ₫",
    approx_usd: "$275",
    prices: {
      vi: { amount: 6700000, formatted: "6.700.000 ₫", display: "6.700.000 ₫" },
      en: { amount: 275, formatted: "$275", display: "$275" },
      ru: { amount: 24900, formatted: "24 900 ₽", display: "от 24 900 ₽" }
    },
    composition_short: "Астильба розовая, Астранция, Антирринум...",
    composition_short_en: "Red Charm Peonies, Astrantia, Astilbe",
    composition_short_vi: "Mẫu đơn Red Charm, Hoa sao vang, Astilbe khói",
    composition_full: [
      "Пион бордовый Red Charm — 7 шт",
      "Астильба дымчато-розовая — 6 шт",
      "Астранция винная сорт Ruby Wedding — 8 шт",
      "Антирринум розовый высочайший — 5 шт",
      "Оксипеталум лазурный и ветви темного котиуса"
    ],
    composition_full_en: [
      "Red Charm velvet bordeaux Peonies — 7 stems",
      "Smoky rose Astilbe — 6 stems",
      "Wine Astrantia Ruby Wedding — 8 stems",
      "Tall pink Antirrhinum snapdragons — 5 stems",
      "Sky-blue Oxypetalum and dark cotinus foliage"
    ],
    composition_full_vi: [
      "Mẫu đơn nhung đỏ rượu Red Charm — 7 bông",
      "Astilbe hồng khói khẽ rủ — 6 cành",
      "Hoa sao rượu vang Ruby Wedding — 8 bông",
      "Mõm sói hồng Antirrhinum cao quý — 5 cành",
      "Hoa cánh bướm lam Oxypetalum và lá khói sẫm"
    ],
    image: "assets/images/peony-bordeaux.jpg",
    fallback_image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?q=80&w=800&auto=format&fit=crop",
    poetic_story_vi: "Hơi thở của một đêm tiệc nhung huyền bí bên ly vang Bordeaux sóng sánh ánh nến. Gam màu đỏ rượu trầm ấm kết hợp hài hòa cùng cánh hoa mẫu đơn đậm đà truyền tải thông điệp về một tình yêu mãnh liệt, đam mê không bao giờ phai nhạt theo năm tháng.",
    poetic_story_en: "The velvet allure of a candlelight gala sipping vintage Bordeaux. Deep crimson petals harmonized with smoky plum tones declare a love fueled by boundless passion, sophistication, and everlasting devotion.",
    poetic_story: "Бархатное дыхание таинственного вечера при мерцании свечей. Глубокие винные тона и насыщенные лепестки пионов говорят о страстной, зрелой и неподвластной времени любви.",
    scent_profile: {
      intensity: 4,
      label_vi: "Nồng ấm & Huyền bí",
      label_en: "Warm & Mysterious",
      label_ru: "Теплый и загадочный",
      notes_vi: "Gỗ tuyết tùng, quả mọng chín mọng, cánh hoa hồng cổ điển",
      notes_en: "Cedarwood, dark wild berries, classic heirloom rose",
      notes_ru: "Кедр, спелые темные ягоды, старинная роза"
    },
    vase_life_vi: "7 - 11 ngày",
    vase_life_en: "7 - 11 days",
    vase_life: "7 - 11 дней",
    dimensions: "Ø ~45cm, H ~52cm",
    occasions: ["romance", "anniversary", "passion", "vip-evening"],
    color_palette: ["#4a0e17", "#722f37", "#b5536f", "#1c1117"]
  },
  {
    id: "peonia-silk-garden",
    sku: "MP-FL-05",
    title: "Шёлковый сад",
    title_en: "Silk Garden",
    title_vi: "Vườn Lụa Bạch Trà",
    tag: null,
    tag_en: null,
    tag_vi: null,
    price: 8100,
    price_formatted: "от 8 100 ₽",
    approx_vnd: "2.180.000 ₫",
    approx_usd: "$90",
    prices: {
      vi: { amount: 2180000, formatted: "2.180.000 ₫", display: "2.180.000 ₫" },
      en: { amount: 90, formatted: "$90", display: "$90" },
      ru: { amount: 8100, formatted: "8 100 ₽", display: "от 8 100 ₽" }
    },
    composition_short: "Гвоздика, Лизиантус, Роза О'Хара",
    composition_short_en: "Garden Rose White O'Hara, Lisianthus, Mattiola",
    composition_short_vi: "Hồng thơm White O'Hara, Cát tường, Cẩm chướng",
    composition_full: [
      "Французская садовая роза White O'Hara — 5 шт",
      "Лизиантус махровый кремовый — 5 веток",
      "Маттиола ароматная белая — 4 шт",
      "Гвоздика пастельная сорт Antique Pink — 6 шт",
      "Питтоспорум вариегатный и плестия"
    ],
    composition_full_en: [
      "Fragrant Garden Rose White O'Hara — 5 stems",
      "Double creamy Lisianthus — 5 stems",
      "White scented Mattiola — 4 stems",
      "Antique Pink pastel Carnations — 6 stems",
      "Variegated Pittosporum and greenery"
    ],
    composition_full_vi: [
      "Hoa hồng thơm Pháp White O'Hara — 5 bông",
      "Cát tường kép màu kem mịn — 5 nhánh",
      "Mattiola trắng ngát hương đêm — 4 cành",
      "Cẩm chướng Antique Pink cổ điển — 6 bông",
      "Nhánh phụ đi kèm Pittosporum sang trọng"
    ],
    image: "assets/images/silk-garden.jpg",
    fallback_image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=800&auto=format&fit=crop",
    poetic_story_vi: "Nhẹ nhàng tựa dải lụa là vuốt ve làn da. Những đóa hồng thơm White O'Hara trứ danh ngát hương thảo mộc kết hợp cùng hoa chuông cát tường tạo nên sự thuần khiết tuyệt đối. Một lựa chọn tinh tế, thanh nhã và vô cùng dễ mến cho bất kỳ khoảnh khắc tri ân nào.",
    poetic_story_en: "Soft as silk caressing skin. Legendary White O'Hara garden roses infused with herbal sweetness meet creamy bell blooms, embodying pure grace and heartfelt gratitude.",
    poetic_story: "Нежен, как прикосновение тончайшего шелка. Легендарные ароматные розы White O'Hara в сочетании со сливочным лизиантусом создают образ чистоты и утонченности.",
    scent_profile: {
      intensity: 4,
      label_vi: "Hương hoa hồng cổ & Trà trắng",
      label_en: "Heirloom Rose & White Tea",
      label_ru: "Старинная роза и белый чай",
      notes_vi: "Hoa hồng O'Hara, trà trắng, cam bergamot thoảng nhẹ",
      notes_en: "White O'Hara rose, white tea leaves, faint bergamot",
      notes_ru: "Роза О'Хара, белый чай, нотки бергамота"
    },
    vase_life_vi: "8 - 14 ngày",
    vase_life_en: "8 - 14 days",
    vase_life: "8 - 14 дней",
    dimensions: "Ø ~32cm, H ~40cm",
    occasions: ["gratitude", "birthday", "healing", "apology"],
    color_palette: ["#fffbf0", "#f5e6d3", "#e0cec0", "#69795b"]
  },
  {
    id: "peonia-aquarelle",
    sku: "MP-FL-06",
    title: "Акварель",
    title_en: "Aquarelle",
    title_vi: "Vũ Điệu Màu Nước",
    tag: null,
    tag_en: null,
    tag_vi: null,
    price: 15600,
    price_formatted: "от 15 600 ₽",
    approx_vnd: "4.200.000 ₫",
    approx_usd: "$170",
    prices: {
      vi: { amount: 4200000, formatted: "4.200.000 ₫", display: "4.200.000 ₫" },
      en: { amount: 170, formatted: "$170", display: "$170" },
      ru: { amount: 15600, formatted: "15 600 ₽", display: "от 15 600 ₽" }
    },
    composition_short: "Гортензия Дельфи, Амарант, Антуриум...",
    composition_short_en: "Delphi Hydrangea, Coral Anthurium, Amaranth",
    composition_short_vi: "Cẩm tú cầu Delphi, Hồng môn san hô, Dền rủ",
    composition_full: [
      "Гортензия градиентная Delphi — 2 соцветия",
      "Антуриум коралловый с шелковым глянцем — 3 шт",
      "Амарант ниспадающий винный — 4 ветки",
      "Дельфиниум небесно-голубой — 3 стрелы",
      "Французские гвоздики Caramel — 6 шт"
    ],
    composition_full_en: [
      "Delphi gradient Hydrangea — 2 heads",
      "Silken coral Anthurium — 3 stems",
      "Cascading wine Amaranth — 4 stems",
      "Sky-blue Delphinium spikes — 3 stems",
      "Caramel French Carnations — 6 stems"
    ],
    composition_full_vi: [
      "Cẩm tú cầu chuyển màu Delphi — 2 bông lớn",
      "Hồng môn san hô óng ả — 3 cành",
      "Cành dền rủ đỏ rượu Amaranth — 4 nhánh",
      "Tháp hoa phi yến Delphinium xanh trời — 3 cành",
      "Cẩm chướng Pháp Caramel — 6 bông"
    ],
    image: "assets/images/aquarelle.jpg",
    fallback_image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?q=80&w=800&auto=format&fit=crop",
    poetic_story_vi: "Như một nét cọ phóng khoáng loang màu trên mặt giấy của danh họa trường phái ấn tượng. Sự bất quy tắc đầy tự do của cành hoa buông rủ mang đến nguồn năng lượng nghệ thuật mãnh liệt, thắp sáng mọi không gian sống với phong thái phóng khoáng, hiện đại.",
    poetic_story_en: "Like vivid brushstrokes melting across textured watercolor canvas. The artistic asymmetry of trailing stems infuses modern spaces with vibrant, impressionistic flair.",
    poetic_story: "Словно смелый мазок кисти художника-импрессиониста. Свободная, ниспадающая форма букета наполняет пространство вдохновением и эстетикой авангарда.",
    scent_profile: {
      intensity: 3,
      label_vi: "Gió đại dương & Hoa dại",
      label_en: "Sea Breeze & Wild Blooms",
      label_ru: "Морской бриз и полевые цветы",
      notes_vi: "Sóng nước trong vắt, phấn hoa mùa hạ, hoa chuông xanh",
      notes_en: "Clear spring water, wild meadow pollen, bluebells",
      notes_ru: "Чистая вода, летняя пыльца, лесные колокольчики"
    },
    vase_life_vi: "7 - 10 ngày",
    vase_life_en: "7 - 10 days",
    vase_life: "7 - 10 дней",
    dimensions: "Ø ~42cm, H ~60cm",
    occasions: ["art", "opening", "creative", "congratulations"],
    color_palette: ["#89cff0", "#f4a460", "#9370db", "#2e8b57"]
  },
  {
    id: "peonia-blush",
    sku: "MP-FL-07",
    title: "Румянец",
    title_en: "Blush Glow",
    title_vi: "Má Hồng E Ấp",
    tag: "Сезонное",
    tag_en: "Seasonal",
    tag_vi: "Hoa theo mùa",
    price: 10300,
    price_formatted: "от 10 300 ₽",
    approx_vnd: "2.780.000 ₫",
    approx_usd: "$115",
    prices: {
      vi: { amount: 2780000, formatted: "2.780.000 ₫", display: "2.780.000 ₫" },
      en: { amount: 115, formatted: "$115", display: "$115" },
      ru: { amount: 10300, formatted: "10 300 ₽", display: "от 10 300 ₽" }
    },
    composition_short: "Гиацинт, Гвоздика, Маттиола...",
    composition_short_en: "Dutch Hyacinth, Spray Carnations, Mattiola",
    composition_short_vi: "Dạ lan hương Hà Lan, Cẩm chướng chùm, Mattiola",
    composition_full: [
      "Гиацинт голландский нежно-розовый — 5 шт",
      "Гвоздика пастельная персиковая — 7 шт",
      "Кустовая гвоздика сорт Whisper — 5 веток",
      "Маттиола сиреневая густомахровая — 4 шт",
      "Эустома кремово-розовая — 4 ветки"
    ],
    composition_full_en: [
      "Dutch pastel pink Hyacinths — 5 stems",
      "Peach pastel Carnations — 7 stems",
      "Spray carnations Whisper — 5 stems",
      "Double lilac Mattiola — 4 stems",
      "Cream-pink Eustoma lisianthus — 4 stems"
    ],
    composition_full_vi: [
      "Dạ lan hương hồng phấn Hà Lan — 5 bông",
      "Cẩm chướng đào pastel — 7 cành",
      "Cẩm chướng chùm Whisper — 5 nhánh",
      "Mattiola tím cánh kép — 4 cành",
      "Cát tường kem phớt hồng — 4 nhánh"
    ],
    image: "assets/images/blush-glow.jpg",
    fallback_image: "https://images.unsplash.com/photo-1533616688419-b7a585564566?q=80&w=800&auto=format&fit=crop",
    poetic_story_vi: "Tái hiện ánh ửng hồng trên đôi gò má người thiếu nữ khi đón nhận ánh nhìn yêu thương. Từng nụ hoa nhỏ nhắn kết chùm dịu dàng tỏa hương thơm thanh khiết của mùa hoa nở rộ, đem đến cảm giác ấm áp, an yên và tràn đầy chở che.",
    poetic_story_en: "Capturing the tender blush upon a lover's cheek at a sweet compliment. Petite, clustered blossoms exude gentle springtime warmth, bringing comfort and heartfelt affection.",
    poetic_story: "Воплощение застенчивого девичьего румянца. Нежные соцветия гиацинта и пастельной гвоздики дарят весеннее тепло, ласку и бережную заботу.",
    scent_profile: {
      intensity: 4,
      label_vi: "Hương hoa cỏ & Phấn ngọt",
      label_en: "Spring Blossom & Sweet Powder",
      label_ru: "Весенние цветы и сладкая пудра",
      notes_vi: "Dạ lan hương, cánh đào non, mật hoa xuân",
      notes_en: "Hyacinth nectar, young peach blossom, sweet pollen",
      notes_ru: "Гиацинт, персиковый цвет, весенний мед"
    },
    vase_life_vi: "9 - 14 ngày",
    vase_life_en: "9 - 14 days",
    vase_life: "9 - 14 дней",
    dimensions: "Ø ~34cm, H ~42cm",
    occasions: ["birthday", "sweet-16", "romance", "morning-gift"],
    color_palette: ["#ffc0cb", "#ffe4e1", "#ffdab9", "#8fbc8f"]
  }
];

const STORE_CONFIG = {
  currencies: {
    vi: {
      code: "VND",
      symbol: "₫",
      free_shipping_threshold: 5000000,
      standard_shipping_fee: 150000,
      budget_threshold: 4000000,
      exclusive_threshold: 6000000,
      format: (amount) => `${Number(amount).toLocaleString("vi-VN")} ₫`,
      free_shipping_text_success: "🎉 <strong>Tuyệt vời!</strong> Bạn được Miễn phí giao hoa tận nơi!",
      free_shipping_text_progress: (rem) => `Thêm <strong>${Number(rem).toLocaleString("vi-VN")} ₫</strong> để nhận Miễn phí giao hàng!`,
      bespoke_budgets: [
        { value: "4000000", label: "Dưới 4.000.000 ₫" },
        { value: "8000000", label: "4.000.000 – 8.000.000 ₫", selected: true },
        { value: "15000000", label: "8.000.000 – 15.000.000 ₫" },
        { value: "30000000", label: "Đại tiệc nghệ thuật từ 15.000.000 ₫" }
      ],
      promo_codes: {
        "PEONIA10": { type: "percent", value: 0.10, description: "Ưu đãi 10% cho khách hàng thân thiết" },
        "VALENTINE": { type: "fixed", value: 800000, description: "Giảm 800.000 ₫ mùa lễ tình nhân" },
        "WELCOME": { type: "percent", value: 0.05, description: "Ưu đãi 5% cho đơn hàng đầu tiên" }
      }
    },
    en: {
      code: "USD",
      symbol: "$",
      free_shipping_threshold: 200,
      standard_shipping_fee: 20,
      budget_threshold: 150,
      exclusive_threshold: 250,
      format: (amount) => `$${Number(amount).toLocaleString("en-US")}`,
      free_shipping_text_success: "🎉 <strong>Congratulations!</strong> You have unlocked complimentary delivery!",
      free_shipping_text_progress: (rem) => `Add <strong>$${Number(rem).toLocaleString("en-US")}</strong> more for complimentary delivery!`,
      bespoke_budgets: [
        { value: "150", label: "Under $150" },
        { value: "300", label: "$150 – $300", selected: true },
        { value: "600", label: "$300 – $600" },
        { value: "1000", label: "Grand Gala starting from $600" }
      ],
      promo_codes: {
        "PEONIA10": { type: "percent", value: 0.10, description: "10% off for VIP loyalty members" },
        "VALENTINE": { type: "fixed", value: 30, description: "$30 off Valentine gift bouquet" },
        "WELCOME": { type: "percent", value: 0.05, description: "5% off your first floral order" }
      }
    },
    ru: {
      code: "RUB",
      symbol: "₽",
      free_shipping_threshold: 20000,
      standard_shipping_fee: 1500,
      budget_threshold: 15000,
      exclusive_threshold: 20000,
      format: (amount) => `${Number(amount).toLocaleString("ru-RU")} ₽`,
      free_shipping_text_success: "🎉 <strong>Поздравляем!</strong> Вам доступна бесплатная доставка!",
      free_shipping_text_progress: (rem) => `Добавьте еще <strong>${Number(rem).toLocaleString("ru-RU")} ₽</strong> для бесплатной доставки!`,
      bespoke_budgets: [
        { value: "15000", label: "10 000 – 15 000 ₽" },
        { value: "25000", label: "15 000 – 30 000 ₽", selected: true },
        { value: "50000", label: "30 000 – 60 000 ₽" },
        { value: "100000", label: "Гранд-оформление от 60 000 ₽" }
      ],
      promo_codes: {
        "PEONIA10": { type: "percent", value: 0.10, description: "Скидка 10% для постоянных гостей" },
        "VALENTINE": { type: "fixed", value: 3000, description: "Скидка 3 000 ₽ к празднику" },
        "WELCOME": { type: "percent", value: 0.05, description: "Скидка 5% на первый заказ" }
      }
    }
  },
  currency_symbol: "₫",
  currency_code: "VND",
  free_shipping_threshold: 5000000,
  standard_shipping_fee: 150000,
  tax_rate: 0.00,
  available_time_slots: [
    "09:00 - 13:00 (Sáng sớm & Hoa tươi nhất)",
    "13:00 - 18:00 (Chiều êm dịu)",
    "18:00 - 21:00 (Tối lãng mạn & Ánh nến)"
  ],
  available_time_slots_en: [
    "09:00 - 13:00 (Morning Fresh Bloom)",
    "13:00 - 18:00 (Gentle Afternoon)",
    "18:00 - 21:00 (Romantic Evening Gala)"
  ],
  available_time_slots_ru: [
    "09:00 - 13:00 (Утреннее время)",
    "13:00 - 18:00 (Дневное время)",
    "18:00 - 21:00 (Вечерний ужин)"
  ],
  promo_codes: {
    "PEONIA10": { type: "percent", value: 0.10, description: "Ưu đãi 10% cho khách hàng thân thiết" },
    "VALENTINE": { type: "fixed", value: 800000, description: "Giảm 800.000 ₫ mùa lễ tình nhân" },
    "WELCOME": { type: "percent", value: 0.05, description: "Ưu đãi 5% cho đơn hàng đầu tiên" }
  }
};
