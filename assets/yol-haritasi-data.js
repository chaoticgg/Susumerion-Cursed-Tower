// Yol haritası ve wiki verisi — wiki.html, yol-haritasi.html ve ana sayfa buradan okur.
// GÜNCELLEME KURALI: bir aşama bitip test sürümü çıktığı gün
//   1) ROADMAP'te o satırın status'u "done" olur (tarih kaydıysa date güncellenir, note'a kısa sebep),
//   2) WIKI'de ilgili sayfanın status'u "test" olur ve body doldurulur,
//   3) UPDATES'in başına bir satır eklenir.
// Tarihler hedeftir. İç kodlar, dosya adları ve geliştirme ayrıntıları buraya yazılmaz.
// status: live = oyunda · test = testte · dev = geliştiriliyor · planned = planlandı · done = tamamlandı
window.SITE_DATA = {
  updated: "2026-12-09",

  UPDATES: [
    { date: "2026-12-09",
      tr: "Yol haritası ve wiki açıldı. Gelecek özellikler ve hedef tarihleri artık burada.",
      en: "Roadmap and wiki are live. Upcoming features and their target dates are now listed here." }
  ],

  // Kilometre taşları. build: test sürümünün testçilere çıkacağı hedef gün.
  ROADMAP: [
    { id: "m0", status: "dev", start: "2026-12-10", build: "2026-12-21",
      tr: { t: "Sağlamlaştırma", d: "Mevcut sürümdeki hataların ayıklanması, özel yerler, zindan ve kule düzeltmeleri, büyük şehirler.",
            test: ["Özel yerler ve diriltici hizmeti", "Zindan ve kule odaları, kırılan duvarlar", "Büyük şehirlerde dolaşma ve yükleme süresi"] },
      en: { t: "Hardening", d: "Fixing bugs in the current build, special places, dungeon and tower fixes, large cities.",
            test: ["Special places and the reviver service", "Dungeon and tower rooms, breakable walls", "Walking around large cities and loading time"] },
      days: [
        ["2026-12-10", "Çalışma kopyası ve açılış kontrolleri", "Workspace and startup checks"],
        ["2026-12-14", "Savaş sonrası düzeltmeler, özel yerler", "Post-combat fixes, special places"],
        ["2026-12-16", "Zindan ve kule, his ve denge", "Dungeon and tower, feel and balance"],
        ["2026-12-17", "Yetenek davranışları, büyük şehirler", "Skill behaviours, large cities"],
        ["2026-12-21", "Test sürümü", "Test build"] ] },

    { id: "m1", status: "planned", start: "2026-12-22", build: "2027-01-11",
      tr: { t: "Tek savaş sistemi", d: "Eski sıra tabanlı savaş tamamen kalkıyor; bütün çatışmalar dünyada, gerçek zamanlı. Yoldaşlar dünyada seni takip ediyor, yeni eylem çubuğu.",
            test: ["Her savaşın dünyada geçtiği", "Yoldaşların takibi ve dizilimi", "Eylem çubuğu, diriltme parşömeni"] },
      en: { t: "One combat system", d: "The old turn-based combat is removed; every fight happens in the world, in real time. Companions follow you in the world, new action bar.",
            test: ["Every fight taking place in the world", "Companion following and formation", "Action bar, revival scroll"] },
      days: [
        ["2026-12-22", "Eski savaşın kaldırılmasına hazırlık", "Preparing to remove old combat"],
        ["2026-12-30", "Yoldaşlar dünyada, eylem çubuğu (yılbaşı payı dahil)", "Companions in the world, action bar (holiday buffer included)"],
        ["2027-01-06", "Gerçek donanımlı düşmanlar, diriltme parşömeni", "Enemies with real gear, revival scroll"],
        ["2027-01-11", "Test sürümü", "Test build"] ] },

    { id: "m2", status: "planned", start: "2027-01-12", build: "2027-02-01",
      tr: { t: "Kontroller ve oyun temeli", d: "Serbest dolaşma ve savaş için ayrı kontroller, tıkla-etkileş, sağ tık menüsü, tuş atama, köy kenarında başlangıç kampı, oyun hızı ve duraklatma.",
            test: ["Tuş atama ve çakışmalar", "G ile etkileşim, sağ tık menüsü", "Oyun hızı (0,5×–3×) ve duraklatma"] },
      en: { t: "Controls and core play", d: "Separate controls for free roaming and combat, click-to-interact, right-click menu, key rebinding, a starting camp at a village edge, game speed and pause.",
            test: ["Key rebinding and conflicts", "Interact with G, right-click menu", "Game speed (0.5×–3×) and pause"] } },

    { id: "m3", status: "planned", start: "2027-02-01", build: "2027-02-22",
      tr: { t: "Görüş, harita ve geçişler", d: "Herkes için gerçekçi görüş alanı, harita simgeleri, menüden oyuna siyah ekransız geçiş, menüde yeraltı gösterisi, ölüm zarı.",
            test: ["Gizlice yaklaşma ve görülme", "Harita simgeleri", "Menüden oyuna geçiş", "Baygınlık ve ölüm zarı"] },
      en: { t: "Vision, map and transitions", d: "Realistic vision for everyone, map icons, menu-to-game transition without a black screen, an underground show in the menu, death saves.",
            test: ["Sneaking up and being seen", "Map icons", "Menu to game transition", "Downed state and death saves"] } },

    { id: "m4", status: "planned", start: "2027-02-08", build: "2027-03-15",
      tr: { t: "Performans ve ekonomi", d: "Dünya simülasyonu yeni motor yapısına taşınıyor: daha akıcı oyun. Tüccarlar kâr payıyla alıp satıyor; platin, altın, gümüş, bakır; mücevherler.",
            test: ["Takılma ve kare hızı", "Alış-satış fiyatları, beceriksiz tüccarlar", "Para birimleri ve sarraf"] },
      en: { t: "Performance and economy", d: "The world simulation moves to a new engine structure: smoother play. Merchants buy and sell with a margin; platinum, gold, silver, copper; gems.",
            test: ["Stutter and frame rate", "Buy and sell prices, clumsy merchants", "Currencies and the money changer"] } },

    { id: "m5", status: "planned", start: "2027-02-22", build: "2027-04-12",
      tr: { t: "İçerik altyapısı ve sınıflar", d: "Bütün yetenek, yaratık ve eşyalar yeni yapıya aktarılıyor. 22 sınıf.",
            test: ["Sınıfların yetenekleri", "Yaratık saldırıları", "Silahların sol ve sağ tık saldırıları"] },
      en: { t: "Content foundation and classes", d: "All skills, creatures and items move to the new structure. 22 classes.",
            test: ["Class skills", "Creature attacks", "Weapon left and right click attacks"] } },

    { id: "m6", status: "planned", start: "2027-04-12", build: "2027-07-05",
      tr: { t: "Yetenek sistemi", d: "Yeteneklerin yapı taşları: tetikler, hasar ve şifa akışı, durumlar, koruma, alanlar, çağırma, kanalize büyüler. Ara test sürümleri: 10 Mayıs, 31 Mayıs, 21 Haziran.",
            test: ["Her ara sürümde yeni yetenek türleri", "Durum etkileri ve korumalar", "Çağrılan yaratıklar"] },
      en: { t: "Skill system", d: "Skill building blocks: triggers, damage and healing flow, statuses, protection, areas, summoning, channelled spells. Interim test builds: May 10, May 31, June 21.",
            test: ["New skill types in every interim build", "Status effects and protection", "Summoned creatures"] } },

    { id: "m7", status: "planned", start: "2027-07-05", build: "2027-08-02",
      tr: { t: "Başlangıç senaryoları ve kayıt", d: "Başlangıç geçmişleri, yeni kayıt sürümü, sınıf testleri. Ardından iki hafta yedek.",
            test: ["Başlangıç geçmişleri", "Eski kayıtların açılması"] },
      en: { t: "Starting scenarios and saves", d: "Starting backgrounds, a new save version, class tests. Followed by two buffer weeks.",
            test: ["Starting backgrounds", "Opening old saves"] } },

    { id: "m8", status: "planned", start: "2027-08-16", build: "2027-10-11",
      tr: { t: "Yaşayan yerleşimler", d: "Nüfustan gelen muhafızlar, karakollar, suç ve kovalama, tarım, kişilikli NPC'ler, NPC'ler arası sohbet, ticaret yolları, krallık ilişkileri.",
            test: ["Muhafızlar ve suç", "NPC kişilikleri ve sohbetleri", "Ticaret yolları"] },
      en: { t: "Living settlements", d: "Guards drawn from the population, outposts, crime and pursuit, farming, NPCs with personalities, NPC-to-NPC talk, trade routes, kingdom relations.",
            test: ["Guards and crime", "NPC personalities and conversations", "Trade routes"] } },

    { id: "m9", status: "planned", start: "2027-09-06", build: "2027-11-29",
      tr: { t: "Parça sistemleri ve karakter", d: "Parçalardan kurulan yetenek ve eşyalar, element tepkileri ve yüzeyler, karakter yaratma, başlangıç hikâyesi, gövde ve sağlık, dayanıklılık, binekler, türe göre animasyonlar. Ara test: 25 Ekim.",
            test: ["Element tepkileri", "Karakter yaratma", "Eşya dayanıklılığı ve bakım", "Binekler"] },
      en: { t: "Part systems and character", d: "Skills and items built from parts, element reactions and surfaces, character creation, an opening story, body and health, durability, mounts, per-species animation. Interim test: October 25.",
            test: ["Element reactions", "Character creation", "Item durability and repair", "Mounts"] } },

    { id: "m10", status: "planned", start: "2027-11-29", build: "2028-02-28",
      tr: { t: "Doğa, hava ve yeraltı", d: "Ormanlar ve mevsimler, hava olayları ve etkileri, ekosistem, ısı ve hastalık, yeraltına inen zindanlar, kazı, madenler, Kule'nin çevresi, ay evreleri ve özel geceler. Ara test: 10 Ocak.",
            test: ["Hava ve mevsimler", "Yeraltı ve kazı", "Karanlık geceler ve ay"] },
      en: { t: "Nature, weather and underground", d: "Forests and seasons, weather and its effects, ecosystem, heat and disease, dungeons reaching underground, digging, mines, the Tower's surroundings, moon phases and special nights. Interim test: January 10.",
            test: ["Weather and seasons", "Underground and digging", "Dark nights and the moon"] } },

    { id: "m11", status: "planned", start: "2028-03-01", build: "2028-05-29",
      tr: { t: "Uyarlanır dünya ve profil", d: "Dünyayı izleyen ve seçtiğin zorluğa göre olayları ayarlayan gözcü; oyuncu profili ve çevrim içi hesap. Ara test: 10 Nisan.",
            test: ["Zorluk seçimine göre dünya tepkisi", "Profil ve giriş"] },
      en: { t: "Adaptive world and profile", d: "A watcher that observes the world and adjusts events to your chosen difficulty; player profile and online account. Interim test: April 10.",
            test: ["World reaction to chosen difficulty", "Profile and sign-in"] } }
  ],

  // Wiki sayfaları. body boşsa sayfa "yakında" olarak görünür; iş bitince doldurulur.
  WIKI: [
    { id: "oyun", group: "basla", status: "live",
      tr: { t: "Oyun hakkında", s: "Susumerion nedir, nasıl oynanır.",
            body: "<p>Susumerion: Cursed Tower, gerçek zamanlı savaşlı bir açık dünya aksiyon RPG'sidir. Çağlar boyu mühürlerle zapt edilen Kule uyanıyor; lanet dünyaya yayılıyor.</p><p>Yoldaşlarını toplar, köyler ve şehirler arasında dolaşır, ticaret yapar, yaratıklarla savaşır ve sonunda Kule'ye tırmanırsın. Dünya sen yokken de yaşar: yerleşimler büyür, tüccarlar alıp satar, muhafızlar devriye gezer.</p><p>Oyun şu an <strong>kapalı alfa testinde</strong>. Bu wikideki çoğu sayfa ileride gelecek özellikleri anlatır; her sayfanın üstündeki etiket özelliğin durumunu gösterir.</p>" },
      en: { t: "About the game", s: "What Susumerion is and how it plays.",
            body: "<p>Susumerion: Cursed Tower is an open world action RPG with real-time combat. The Tower, bound by seals for ages, is waking; the curse is spreading across the world.</p><p>You gather companions, travel between villages and cities, trade, fight creatures and finally climb the Tower. The world lives on without you: settlements grow, merchants trade, guards patrol.</p><p>The game is in <strong>closed alpha testing</strong>. Most pages in this wiki describe features still to come; the tag at the top of each page shows its status.</p>" } },

    { id: "test", group: "basla", status: "live",
      tr: { t: "Testçi rehberi", s: "Launcher, test sürümleri, kayıt gönderme.",
            body: "<h3>Başlarken</h3><ol><li>Ana sayfadan <strong>Test Launcher</strong>'ı indir ve çalıştır.</li><li>Ekipten aldığın <strong>test erişim kodunu</strong> gir.</li><li>Launcher oyunu indirir ve yeni sürüm çıktığında kendisi günceller.</li></ol><h3>Test sürümleri ne zaman çıkar?</h3><p>Her aşamanın sonunda bir test sürümü çıkar. Hedef günler <a href=\"yol-haritasi.html\">yol haritasında</a>. Her sürümün satırında <strong>“Bu sürümde ne denemeli”</strong> listesi vardır; önce onlara bak.</p><h3>Hata bildirmek</h3><ul><li>Oyunda bir sorun gördüğün anda <strong>F8</strong>'e bas ve kısa bir not yaz. O anın kaydı işaretlenir.</li><li>Oyun kapanınca kayıtlar ekibe kendiliğinden gönderilir; oyun çökerse launcher sorar.</li><li>Ekran görüntüsü ve “ne yapıyordum” notu en çok işe yarayan bilgidir.</li></ul><h3>Bilmen gerekenler</h3><ul><li>Alfa sürümleri eksik ve hatalıdır; kayıtlar yeni sürümlerde bozulabilir.</li><li>Tarihler hedeftir, kayabilir. Kayarsa yol haritasında yeni tarih ve kısa sebebi yazar.</li><li>Test içeriğini paylaşmadan önce ekibe sor.</li></ul>" },
      en: { t: "Tester guide", s: "Launcher, test builds, sending logs.",
            body: "<h3>Getting started</h3><ol><li>Download the <strong>Test Launcher</strong> from the home page and run it.</li><li>Enter the <strong>test access code</strong> you got from the team.</li><li>The launcher downloads the game and updates it when a new version is out.</li></ol><h3>When do test builds come out?</h3><p>A test build comes out at the end of every stage. Target days are on the <a href=\"yol-haritasi.html\">roadmap</a>. Each build row has a <strong>“What to test in this build”</strong> list; start there.</p><h3>Reporting bugs</h3><ul><li>The moment you see a problem, press <strong>F8</strong> and write a short note. That moment of the log is marked.</li><li>Logs reach the team automatically when the game closes; if the game crashes, the launcher asks.</li><li>A screenshot and a “what I was doing” note help most.</li></ul><h3>Good to know</h3><ul><li>Alpha builds are incomplete and buggy; saves may break in new versions.</li><li>Dates are targets and may slip. If one does, the roadmap shows the new date and a short reason.</li><li>Ask the team before sharing test content.</li></ul>" } },

    { id: "savas", group: "oyun", status: "dev", eta: "2027-01-11",
      tr: { t: "Savaş", s: "Dünyada geçen gerçek zamanlı çatışmalar, yoldaşlar, eylem çubuğu.", body: "" },
      en: { t: "Combat", s: "Real-time fights in the world, companions, action bar.", body: "" } },
    { id: "kontroller", group: "oyun", status: "planned", eta: "2027-02-01",
      tr: { t: "Kontroller", s: "Serbest dolaşma ve savaş kontrolleri, etkileşim, tuş atama, oyun hızı.", body: "" },
      en: { t: "Controls", s: "Roaming and combat controls, interaction, key rebinding, game speed.", body: "" } },
    { id: "gorus", group: "oyun", status: "planned", eta: "2027-02-22",
      tr: { t: "Görüş ve gizlilik", s: "Kim neyi, nereden görür; gizlice yaklaşmak.", body: "" },
      en: { t: "Vision and stealth", s: "Who sees what and from where; sneaking up.", body: "" } },
    { id: "harita", group: "dunya", status: "planned", eta: "2027-02-22",
      tr: { t: "Harita", s: "Dünya haritası, bina ve dükkân simgeleri.", body: "" },
      en: { t: "Map", s: "World map, building and shop icons.", body: "" } },
    { id: "olum", group: "oyun", status: "planned", eta: "2027-02-22",
      tr: { t: "Baygınlık, ölüm ve diriltme", s: "Ölüm zarı, dostların yardımı, diriltme parşömeni.", body: "" },
      en: { t: "Downed, death and revival", s: "Death saves, help from allies, revival scrolls.", body: "" } },
    { id: "ekonomi", group: "dunya", status: "planned", eta: "2027-03-15",
      tr: { t: "Ekonomi ve para", s: "Tüccarlar, alış-satış, para birimleri, mücevherler ve sarraf.", body: "" },
      en: { t: "Economy and money", s: "Merchants, buying and selling, currencies, gems and money changers.", body: "" } },
    { id: "siniflar", group: "karakter", status: "planned", eta: "2027-04-12",
      tr: { t: "Sınıflar", s: "22 sınıf ve oynanış tarzları.", body: "" },
      en: { t: "Classes", s: "22 classes and their play styles.", body: "" } },
    { id: "yetenekler", group: "karakter", status: "planned", eta: "2027-07-05",
      tr: { t: "Yetenekler", s: "Yetenek yuvaları, türler, durum etkileri, çağırma.", body: "" },
      en: { t: "Skills", s: "Skill slots, types, status effects, summoning.", body: "" } },
    { id: "baslangic", group: "karakter", status: "planned", eta: "2027-08-02",
      tr: { t: "Başlangıç geçmişi", s: "Hikâyeni seç: geçmişine göre yetenek, eşya ve ilişkiler.", body: "" },
      en: { t: "Starting background", s: "Choose your story: skills, items and relations by background.", body: "" } },
    { id: "yerlesim", group: "dunya", status: "planned", eta: "2027-10-11",
      tr: { t: "Yerleşimler ve NPC'ler", s: "Köyler, şehirler, muhafızlar, suç, NPC kişilikleri.", body: "" },
      en: { t: "Settlements and NPCs", s: "Villages, cities, guards, crime, NPC personalities.", body: "" } },
    { id: "ticaret", group: "dunya", status: "planned", eta: "2027-10-11",
      tr: { t: "Ticaret yolları ve krallıklar", s: "Kervanlar, yol güvenliği, krallıklar arası ilişkiler.", body: "" },
      en: { t: "Trade routes and kingdoms", s: "Caravans, road safety, relations between kingdoms.", body: "" } },
    { id: "elementler", group: "oyun", status: "planned", eta: "2027-11-29",
      tr: { t: "Elementler ve yüzeyler", s: "Ateş, buz, su, zehir…; tepkiler, yanan çimen, buzlanan zemin.", body: "" },
      en: { t: "Elements and surfaces", s: "Fire, ice, water, poison…; reactions, burning grass, icy ground.", body: "" } },
    { id: "karakter", group: "karakter", status: "planned", eta: "2027-11-29",
      tr: { t: "Karakter yaratma", s: "Irk, beden, statlar; gövde ve sağlık.", body: "" },
      en: { t: "Character creation", s: "Race, build, stats; body and health.", body: "" } },
    { id: "ekipman", group: "karakter", status: "planned", eta: "2027-11-29",
      tr: { t: "Ekipman ve dayanıklılık", s: "Parçalardan eşya, aşınma ve bakım.", body: "" },
      en: { t: "Equipment and durability", s: "Items from parts, wear and repair.", body: "" } },
    { id: "yoldaslar", group: "karakter", status: "planned", eta: "2027-11-29",
      tr: { t: "Yoldaşlar ve binekler", s: "Ekibin, kamp, binek olarak kullanılabilen canlılar.", body: "" },
      en: { t: "Companions and mounts", s: "Your party, camp, creatures you can ride.", body: "" } },
    { id: "doga", group: "dunya", status: "planned", eta: "2028-01-10",
      tr: { t: "Doğa, hava ve mevsimler", s: "Hava olayları, rüzgâr, ıslanma, ekosistem.", body: "" },
      en: { t: "Nature, weather and seasons", s: "Weather, wind, getting wet, ecosystem.", body: "" } },
    { id: "yeralti", group: "dunya", status: "planned", eta: "2028-02-28",
      tr: { t: "Yeraltı ve zindanlar", s: "Yeraltına inen zindanlar, kazı, madenler.", body: "" },
      en: { t: "Underground and dungeons", s: "Dungeons reaching underground, digging, mines.", body: "" } },
    { id: "ay", group: "dunya", status: "planned", eta: "2028-02-28",
      tr: { t: "Ay ve geceler", s: "Ay evreleri, karanlık geceler, özel aylar.", body: "" },
      en: { t: "Moon and nights", s: "Moon phases, dark nights, special moons.", body: "" } },
    { id: "kule", group: "dunya", status: "planned", eta: "2028-02-28",
      tr: { t: "Kule", s: "Lanetli Kule, çevresi ve tarikatlar.", body: "" },
      en: { t: "The Tower", s: "The cursed Tower, its surroundings and cults.", body: "" } },
    { id: "zorluk", group: "oyun", status: "planned", eta: "2028-05-29",
      tr: { t: "Zorluk ve uyarlanır dünya", s: "Seçtiğin zorluğa göre dünyayı ayarlayan gözcü.", body: "" },
      en: { t: "Difficulty and adaptive world", s: "A watcher that tunes the world to your chosen difficulty.", body: "" } },
    { id: "profil", group: "basla", status: "planned", eta: "2028-04-10",
      tr: { t: "Profil ve hesap", s: "Oyuncu profili, çevrim içi giriş.", body: "" },
      en: { t: "Profile and account", s: "Player profile, online sign-in.", body: "" } }
  ],

  GROUPS: {
    basla: { tr: "Başlarken", en: "Getting started" },
    oyun: { tr: "Oynanış", en: "Gameplay" },
    karakter: { tr: "Karakter", en: "Character" },
    dunya: { tr: "Dünya", en: "World" }
  },

  STATUS: {
    live: { tr: "Oyunda", en: "In game" },
    test: { tr: "Testte", en: "In testing" },
    dev: { tr: "Geliştiriliyor", en: "In development" },
    planned: { tr: "Planlandı", en: "Planned" },
    done: { tr: "Tamamlandı", en: "Done" }
  }
};
