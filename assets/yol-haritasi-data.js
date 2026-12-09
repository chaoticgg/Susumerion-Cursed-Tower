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
      tr: "Testçilerimizin son kayıtlarını inceledik. Dünyaya girişi yeniden hızlandıran ve şehirlerin çevresini güvenli kılan bir düzeltme sürümü 14 Aralık'ta geliyor. Yol haritamız da netleşti: 2028 baharına kadar her sürüm ve hedef tarihi burada.",
      en: "We went through our testers' latest logs. A fix build arrives on December 14, making world entry fast again and keeping city outskirts safe. Our roadmap is set, too: every build and its target date through spring 2028 is right here." },
    { date: "2026-12-09",
      tr: "Yol haritası ve wiki açıldı. Gelecek özellikler ve hedef tarihleri artık burada.",
      en: "Roadmap and wiki are live. Upcoming features and their target dates are now listed here." }
  ],

  // Kilometre taşları. build: test sürümünün testçilere çıkacağı hedef gün.
  ROADMAP: [
    { id: "m0", status: "dev", start: "2026-12-10", build: "2026-12-21",
      tr: { t: "Cilalı bir alfa", d: "Bugünkü sürümü daha sağlam ve daha keyifli hâle getiriyoruz: dünyaya çok daha hızlı giriş, güvenli şehir çevreleri, özel yerler ve diriltici, zindanlarda ve Kule'de yenilenen odalar, kırılabilen duvarlar, daha canlı büyük şehirler.",
            test: ["Yeni dünyaya ve kayıtlı oyununa gir, ne kadar sürdüğüne bak", "Şehrin dışına çık: yaratıklar ne kadar uzakta?", "Özel yerleri bul ve diriltici hizmetini dene", "Zindan ve Kule odalarında dolaş, duvarları kır", "Büyük şehirlerde gez, açılış süresine dikkat et"] },
      en: { t: "A polished alpha", d: "We're making today's build sturdier and more fun: much faster world entry, safe city outskirts, special places and the reviver, refreshed dungeon and Tower rooms, breakable walls, livelier large cities.",
            test: ["Enter a new world and your saved game, see how long it takes", "Step outside a city: how far away are the monsters?", "Find special places and try the reviver", "Explore dungeon and Tower rooms, break the walls", "Walk around large cities, note the loading time"] },
      days: [
        ["2026-12-14", "Düzeltme sürümü: dünyaya hızlı giriş, güvenli şehir çevreleri", "Fix build: fast world entry, safe city outskirts"],
        ["2026-12-15", "Özel yerler ve diriltici", "Special places and the reviver"],
        ["2026-12-16", "Zindanlar ve Kule", "Dungeons and the Tower"],
        ["2026-12-17", "Yetenekler ve büyük şehirler", "Skills and large cities"],
        ["2026-12-21", "Test sürümü yayında", "Test build released"] ] },

    { id: "m1", status: "planned", start: "2026-12-22", build: "2027-01-11",
      tr: { t: "Savaş dünyada", d: "Her çatışma artık dünyanın içinde, gerçek zamanlı yaşanıyor. Yoldaşların yolculukta seni takip ediyor; yeni eylem çubuğuyla yeteneklerin hep elinin altında.",
            test: ["Yolda, köyde, zindanda savaşa gir", "Yoldaşlarının seni nasıl takip ettiğine bak", "Eylem çubuğunu ve diriltme parşömenini kullan"] },
      en: { t: "Combat in the world", d: "Every fight now happens right in the world, in real time. Your companions follow you on the road, and the new action bar keeps your skills at hand.",
            test: ["Fight on the road, in villages, in dungeons", "Watch how your companions follow you", "Use the action bar and the revival scroll"] },
      days: [
        ["2026-12-30", "Yoldaşlar yanında, yeni eylem çubuğu", "Companions at your side, new action bar"],
        ["2027-01-06", "Daha güçlü düşmanlar, diriltme parşömeni", "Tougher enemies, revival scroll"],
        ["2027-01-11", "Test sürümü yayında", "Test build released"] ] },

    { id: "m2", status: "planned", start: "2027-01-12", build: "2027-02-01",
      tr: { t: "Elinin altında", d: "Dolaşırken ve savaşırken sana uyan kontroller, tek tıkla etkileşim, sağ tık menüsü, tuşları dilediğin gibi atama. Maceran bir köyün kenarındaki kampında başlıyor; oyunu yavaşlatıp hızlandırabilir, istediğin an durdurabilirsin.",
            test: ["Tuşları kendine göre ata", "G ile ve tıklayarak etkileşime gir", "Oyun hızını değiştir, duraklat"] },
      en: { t: "At your fingertips", d: "Controls that suit roaming and fighting, one-click interaction, a right-click menu and fully rebindable keys. Your journey starts at a camp on a village's edge; slow the game down, speed it up or pause it any time.",
            test: ["Rebind keys to your liking", "Interact with G and by clicking", "Change game speed, pause"] } },

    { id: "m3", status: "planned", start: "2027-02-01", build: "2027-03-01",
      tr: { t: "Görmek ve görünmemek", d: "Herkes dünyayı kendi gözünden görüyor: arkasından sessizce yaklaşabilir, gölgede kalabilirsin. Şehirler ferahlıyor: binalar arasında nefes alacak boşluk, yola bakan kapılar, şehrin çevresinden dolanan yollar. Haritada dükkânlar ve binalar simgeleriyle; menüden oyuna kesintisiz geçiş. Düştüğünde son bir şansın var: ölüm zarı.",
            test: ["Gizlice yaklaşmayı dene", "Haritada dükkân ara", "Menüden oyuna geçişi izle", "Baygınken yoldaşlarının seni kurtarmasını bekle", "Köy ve şehirlerde dolaş: sıkışık yer kaldı mı?"] },
      en: { t: "Seeing and unseen", d: "Everyone sees the world through their own eyes: sneak up from behind, stay in the shadows. Cities open up: room to breathe between buildings, doors facing the road, roads circling the town. Shops and buildings marked with icons on the map; a seamless step from menu to game. When you fall, you get one last chance: the death save.",
            test: ["Try sneaking up", "Find a shop on the map", "Watch the menu to game transition", "Wait for your companions to save you when downed", "Walk around villages and cities: anywhere still cramped?"] } },

    { id: "m4", status: "planned", start: "2027-02-08", build: "2027-03-29",
      tr: { t: "Akıcı dünya, canlı pazar", d: "Daha akıcı, takılmayan bir dünya. Tüccarlar artık gerçek tüccar gibi: ucuz alıp kârla satıyorlar, bazıları da beceriksiz. Platin, altın, gümüş ve bakır; servetini taşımak için mücevherler ve sarraflar.",
            test: ["Uzun yolculuklarda akıcılığa dikkat et", "Farklı tüccarlarla pazarlık et", "Paranı sarrafta mücevhere çevir"] },
      en: { t: "Smooth world, living market", d: "A smoother world without stutter. Merchants now trade like real merchants: buy low, sell at a profit, and some are just bad at it. Platinum, gold, silver and copper; gems and money changers to carry your fortune.",
            test: ["Watch smoothness on long journeys", "Haggle with different merchants", "Turn your coins into gems at a money changer"] } },

    { id: "m5", status: "planned", start: "2027-02-22", build: "2027-04-12",
      tr: { t: "22 sınıf", d: "Kahramanlar ve yaratıklar yeni yeteneklerle geliyor. 22 sınıf, her silahın kendi hafif ve ağır saldırısı.",
            test: ["Farklı sınıfları dene", "Yaratıkların saldırılarını tanı", "Silahların sol ve sağ tık saldırılarını karşılaştır"] },
      en: { t: "22 classes", d: "Heroes and creatures arrive with new skills. 22 classes, and every weapon has its own light and heavy attack.",
            test: ["Try different classes", "Learn creature attacks", "Compare weapon left and right click attacks"] } },

    { id: "m6", status: "planned", start: "2027-04-12", build: "2027-07-05",
      tr: { t: "Yeteneklerin gücü", d: "Birbirini tetikleyen yetenekler, can çalan büyüler, kalkanlar, alan büyüleri, çağrılan yaratıklar ve uzun süren güçlü büyüler. Yol boyunca 10 Mayıs, 31 Mayıs ve 21 Haziran'da ara test sürümleri.",
            test: ["Her ara sürümde gelen yeni yetenekleri dene", "Durum etkilerini ve kalkanları birleştir", "Yaratık çağır ve yönet"] },
      en: { t: "The power of skills", d: "Skills that trigger each other, life-stealing spells, shields, area spells, summoned creatures and long, powerful channelled spells. Interim test builds along the way: May 10, May 31 and June 21.",
            test: ["Try new skills in every interim build", "Combine status effects and shields", "Summon and command creatures"] } },

    { id: "m7", status: "planned", start: "2027-07-05", build: "2027-08-02",
      tr: { t: "Hikâyeni seç", d: "Oyuna kim olarak başlayacağını sen seçiyorsun: geçmişin sana yetenekler, eşyalar ve tanıdıklar kazandırıyor.",
            test: ["Farklı geçmişlerle başla", "Eski kayıtlarını aç"] },
      en: { t: "Choose your story", d: "You choose who you start as: your background gives you skills, items and acquaintances.",
            test: ["Start with different backgrounds", "Open your old saves"] } },

    { id: "m8", status: "planned", start: "2027-08-16", build: "2027-11-01",
      tr: { t: "Yaşayan yerleşimler", d: "Köyler ve şehirler kendi hayatını yaşıyor: halkın içinden çıkan muhafızlar, karakollar, suç ve kovalamaca, tarlalar. Her NPC'nin bir kişiliği var; birbirleriyle konuşuyorlar, sen de katılabilirsin. Kervan yolları ve krallıklar arası ilişkiler.",
            test: ["Bir suç işle ve muhafızlardan kaç", "NPC'lerin sohbetlerine kulak ver", "Kervan yollarında yolculuk et"] },
      en: { t: "Living settlements", d: "Villages and cities live their own lives: guards drawn from the people, outposts, crime and pursuit, farms. Every NPC has a personality; they talk to each other and you can join in. Caravan routes and relations between kingdoms.",
            test: ["Commit a crime and escape the guards", "Listen in on NPC conversations", "Travel the caravan routes"] } },

    { id: "m9", status: "planned", start: "2027-09-06", build: "2027-11-29",
      tr: { t: "Kahramanını yarat", d: "Irkını, bedenini ve güçlerini seç; açılış hikâyesiyle dünyaya adım at. Ateş çimeni tutuşturur, su buzlanır: elementler birbirine tepki veriyor. Eşyalar aşınıyor ve bakım istiyor; binek olarak sürülebilen canlılar ve her türe özgü hareketler.",
            test: ["Karakterini yarat", "Elementleri birleştir", "Eşyalarının bakımını yap", "Bir bineğe atla"] },
      en: { t: "Create your hero", d: "Pick your race, build and strengths, and step into the world with an opening story. Fire sets grass ablaze, water freezes: elements react to each other. Items wear down and need care; creatures you can ride, and movement unique to every species.",
            test: ["Create your character", "Combine elements", "Maintain your gear", "Hop on a mount"] } },

    { id: "m10", status: "planned", start: "2027-11-29", build: "2028-02-28",
      tr: { t: "Doğa ve derinlikler", d: "Ormanlar, mevsimler, fırtınalar ve tipiler; ıslanmak, üşümek, hastalanmak. Zindanlar yerin derinliklerine iniyor; kazmanı al ve kaz. Kule'nin çevresinde tarikatlar; karanlık geceler ve ayın evreleri.",
            test: ["Fırtınada yolculuk et", "Yeraltına in ve kaz", "Karanlık bir gecede dışarı çık"] },
      en: { t: "Nature and the depths", d: "Forests, seasons, storms and blizzards; getting wet, cold and sick. Dungeons reach deep underground; grab a pickaxe and dig. Cults around the Tower; dark nights and the phases of the moon.",
            test: ["Travel through a storm", "Go underground and dig", "Head out on a dark night"] } },

    { id: "m11", status: "planned", start: "2028-03-01", build: "2028-05-29",
      tr: { t: "Seni izleyen dünya", d: "Dünya seni izliyor ve seçtiğin zorluğa göre karşılık veriyor: kızıl ay doğar, yollar tehlikeli olur ya da şans yüzüne güler. Kendi oyuncu profilin ve çevrim içi hesabın.",
            test: ["Farklı zorluklarda oyna", "Profilini oluştur ve giriş yap"] },
      en: { t: "A world that watches you", d: "The world watches you and responds to your chosen difficulty: a red moon rises, roads grow dangerous, or luck smiles on you. Your own player profile and online account.",
            test: ["Play on different difficulties", "Create your profile and sign in"] } }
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
            body: "<h3>Başlarken</h3><ol><li>Ana sayfadan <strong>Test Launcher</strong>'ı indir ve çalıştır.</li><li>Ekipten aldığın <strong>test erişim kodunu</strong> gir.</li><li>Launcher oyunu indirir ve yeni sürüm çıktığında kendisi günceller.</li></ol><h3>Test sürümleri ne zaman çıkar?</h3><p>Yeni özellikler test sürümleriyle gelir. Çıkış günleri <a href=\"yol-haritasi.html\">yol haritasında</a>. Her sürümün satırında <strong>“Bu sürümde ne denemeli”</strong> listesi vardır; önce onlara bak.</p><h3>Hata bildirmek</h3><ul><li>Oyunda bir sorun gördüğün anda <strong>F8</strong>'e bas ve kısa bir not yaz. O anın kaydı işaretlenir.</li><li>Oyun kapanınca kayıtlar ekibe kendiliğinden gönderilir; oyun çökerse launcher sorar.</li><li>Ekran görüntüsü ve “ne yapıyordum” notu en çok işe yarayan bilgidir.</li></ul><h3>Kayıtların ne işe yarıyor?</h3><p>Gönderdiğin her kayıt bir sonraki sürümü şekillendiriyor. Son kayıtlar sayesinde dünyaya girişi yavaşlatan bir sorunu bulduk; düzeltmesi 14 Aralık'ta geliyor. Bulduğumuz her sorun ve düzeltme günü yol haritasında.</p><h3>Bilmen gerekenler</h3><ul><li>Alfa sürümleri eksik ve hatalıdır; kayıtlar yeni sürümlerde bozulabilir.</li><li>Tarihler hedeftir; bir tarih değişirse yol haritasında duyururuz.</li><li>Test içeriğini paylaşmadan önce ekibe sor.</li></ul>" },
      en: { t: "Tester guide", s: "Launcher, test builds, sending logs.",
            body: "<h3>Getting started</h3><ol><li>Download the <strong>Test Launcher</strong> from the home page and run it.</li><li>Enter the <strong>test access code</strong> you got from the team.</li><li>The launcher downloads the game and updates it when a new version is out.</li></ol><h3>When do test builds come out?</h3><p>New features arrive with test builds. Release days are on the <a href=\"yol-haritasi.html\">roadmap</a>. Each build row has a <strong>“What to test in this build”</strong> list; start there.</p><h3>Reporting bugs</h3><ul><li>The moment you see a problem, press <strong>F8</strong> and write a short note. That moment of the log is marked.</li><li>Logs reach the team automatically when the game closes; if the game crashes, the launcher asks.</li><li>A screenshot and a “what I was doing” note help most.</li></ul><h3>What do your logs do?</h3><p>Every log you send shapes the next build. Thanks to the latest logs we found an issue that slowed down world entry; the fix arrives on December 14. Every issue we find and its fix date is on the roadmap.</p><h3>Good to know</h3><ul><li>Alpha builds are incomplete and buggy; saves may break in new versions.</li><li>Dates are targets; if one changes, we announce it on the roadmap.</li><li>Ask the team before sharing test content.</li></ul>" } },

    { id: "savas", group: "oyun", status: "dev", eta: "2027-01-11",
      tr: { t: "Savaş", s: "Dünyada geçen gerçek zamanlı çatışmalar, yoldaşlar, eylem çubuğu.", body: "" },
      en: { t: "Combat", s: "Real-time fights in the world, companions, action bar.", body: "" } },
    { id: "kontroller", group: "oyun", status: "planned", eta: "2027-02-01",
      tr: { t: "Kontroller", s: "Serbest dolaşma ve savaş kontrolleri, etkileşim, tuş atama, oyun hızı.", body: "" },
      en: { t: "Controls", s: "Roaming and combat controls, interaction, key rebinding, game speed.", body: "" } },
    { id: "gorus", group: "oyun", status: "planned", eta: "2027-03-01",
      tr: { t: "Görüş ve gizlilik", s: "Kim neyi, nereden görür; gizlice yaklaşmak.", body: "" },
      en: { t: "Vision and stealth", s: "Who sees what and from where; sneaking up.", body: "" } },
    { id: "harita", group: "dunya", status: "planned", eta: "2027-03-01",
      tr: { t: "Harita", s: "Dünya haritası, bina ve dükkân simgeleri.", body: "" },
      en: { t: "Map", s: "World map, building and shop icons.", body: "" } },
    { id: "olum", group: "oyun", status: "planned", eta: "2027-03-01",
      tr: { t: "Baygınlık, ölüm ve diriltme", s: "Ölüm zarı, dostların yardımı, diriltme parşömeni.", body: "" },
      en: { t: "Downed, death and revival", s: "Death saves, help from allies, revival scrolls.", body: "" } },
    { id: "ekonomi", group: "dunya", status: "planned", eta: "2027-03-29",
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
    { id: "yerlesim", group: "dunya", status: "planned", eta: "2027-11-01",
      tr: { t: "Yerleşimler ve NPC'ler", s: "Köyler, şehirler, muhafızlar, suç, NPC kişilikleri.", body: "" },
      en: { t: "Settlements and NPCs", s: "Villages, cities, guards, crime, NPC personalities.", body: "" } },
    { id: "ticaret", group: "dunya", status: "planned", eta: "2027-11-01",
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
  },

  // Her kilometre taşında gelecek özellikler (yol haritası kartında "Neler geliyor").
  FEATURES: {
    "m0": {
      "tr": [
        "Dünyaya çok daha hızlı giriş",
        "Şehirlerin çevresi güvende: yaratıklar surların dibinde dolaşmıyor",
        "Ana menü zayıf bilgisayarlarda da akıcı",
        "Eski bir sürümün kaydını açtığında oyun neyin yenilendiğini söylüyor; karakterin ve eşyaların korunuyor",
        "Özel yerler: gizli tapınaklar, harabeler ve diriltici hizmeti",
        "Zindan ve Kule odalarında yeni düzen, kırılabilen ve kırık kalan duvarlar",
        "Hazine odaları ve oda kapıları",
        "Daha kalabalık ve canlı büyük şehirler",
        "Yeteneklerde yavaşlatma, hızlandırma, zift ve atılma etkileri"
      ],
      "en": [
        "Much faster world entry",
        "Safe city outskirts: monsters no longer prowl right outside the walls",
        "A smooth main menu even on modest PCs",
        "Open a save from an older build and the game tells you what was refreshed; your character and items are kept",
        "Special places: hidden shrines, ruins and the reviver service",
        "New layouts for dungeon and Tower rooms, walls that break and stay broken",
        "Treasure rooms and room doors",
        "Bigger, livelier large cities",
        "Slow, haste, tar and dash effects on skills"
      ]
    },
    "m1": {
      "tr": [
        "Bütün savaşlar dünyanın içinde, gerçek zamanlı",
        "Üç yoldaşın yolculukta seni dizilimle takip ediyor",
        "Yeni eylem çubuğu",
        "Düşmanlar kendi silah ve zırhlarıyla",
        "Ölen yoldaşı diriltme parşömeniyle geri getirme",
        "Uzaktaki gruplar daha akıcı görünüyor"
      ],
      "en": [
        "Every fight takes place in the world, in real time",
        "Your three companions follow you in formation",
        "New action bar",
        "Enemies fight with their own weapons and armour",
        "Bring fallen companions back with a revival scroll",
        "Distant groups look smoother"
      ]
    },
    "m2": {
      "tr": [
        "Serbest dolaşma ve savaş için ayrı, rahat kontroller",
        "Tek tıkla yanına git ve etkileş, G ile etkileşim",
        "Sağ tıkla her şeyin eylem listesi",
        "Bütün tuşları kendine göre ata",
        "Kamera: serbest döndürme, savaşta hedefi takip",
        "Maceran bir köyün kenarındaki kampta başlıyor",
        "Oyunu durdur, yavaşlat, 3 kata kadar hızlandır",
        "Yeteneklerin için iki ayrı dizilim"
      ],
      "en": [
        "Separate, comfortable controls for roaming and combat",
        "One click to walk over and interact, interact with G",
        "Right-click action list on everything",
        "Rebind every key",
        "Camera: free rotation, follows your target in combat",
        "Your journey starts at a camp on a village's edge",
        "Pause, slow down, or speed up to 3×",
        "Two separate skill layouts"
      ]
    },
    "m3": {
      "tr": [
        "Herkes kendi gözünden görür: arkadan yaklaş, gölgede kal",
        "Haritada dükkân ve bina simgeleri",
        "Haritada gördüğün ve duyduğun yerler ayrı görünür",
        "Menüden oyuna siyah ekran olmadan geçiş",
        "Menüde yeraltından fışkıran Kule yaratıkları",
        "Baygınken ölüm zarı: yoldaşların seni kurtarabilir",
        "Daha ferah şehirler: binalar arasında boşluk, her kapıya uzanan patika",
        "Şehrin çevresinden dolanan yollar; atölyeler ve çiftlikler yol boyunca, ana yol açık",
        "Köylerin çevresinde tarlalar, bostanlar ve ağıllar eksiksiz"
      ],
      "en": [
        "Everyone sees through their own eyes: sneak up, stay in the shadows",
        "Shop and building icons on the map",
        "Places you've seen and places you've heard of shown differently",
        "From menu to game without a black screen",
        "Tower creatures bursting from underground in the menu",
        "Death saves while downed: your companions can save you",
        "Roomier cities: space between buildings, a path to every door",
        "Roads circling each town; workshops and farms along them, main road kept clear",
        "Fields, gardens and pens all around the villages"
      ]
    },
    "m4": {
      "tr": [
        "Daha akıcı, takılmayan bir dünya",
        "Tüccarlar ucuz alıp kârla satıyor; bazıları beceriksiz",
        "Platin, altın, gümüş ve bakır",
        "Mücevherler ve sarraflar",
        "Yepyeni oyun arayüzü: ekip, karakter, envanter, görev günlüğü",
        "Arayüz ölçeği ve renk körü kipi",
        "Dünya olayları ve haberler daha tutarlı"
      ],
      "en": [
        "A smoother world without stutter",
        "Merchants buy low and sell at a profit; some are clumsy",
        "Platinum, gold, silver and copper",
        "Gems and money changers",
        "A brand-new game interface: party, character, inventory, quest log",
        "Interface scale and colour-blind mode",
        "More consistent world events and news"
      ]
    },
    "m5": {
      "tr": [
        "22 sınıf, her biri kendi oyun tarzıyla",
        "Her silahın hafif ve ağır saldırısı, kalkanla blok",
        "Yaratıkların yeni saldırıları",
        "Oyun Türkçe, İngilizce ve Almanca"
      ],
      "en": [
        "22 classes, each with its own play style",
        "Light and heavy attacks for every weapon, blocking with shields",
        "New creature attacks",
        "The game in Turkish, English and German"
      ]
    },
    "m6": {
      "tr": [
        "Birbirini tetikleyen yetenekler",
        "Can çalan büyüler, kalkanlar, yansıtma",
        "Alan, zincir ve dalga büyüleri",
        "Yaratık, totem ve iskelet çağırma",
        "Uzun süren, bölünebilen güçlü büyüler",
        "Gizlilik, korku ve kafa karıştırma etkileri"
      ],
      "en": [
        "Skills that trigger each other",
        "Life-stealing spells, shields, reflection",
        "Area, chain and wave spells",
        "Summon creatures, totems and skeletons",
        "Long, interruptible powerful spells",
        "Stealth, fear and confusion effects"
      ]
    },
    "m7": {
      "tr": [
        "Kim olarak başlayacağını seç: memleket, aile, geçmiş",
        "Geçmişine göre yetenek, eşya ve tanıdıklar",
        "Yeni görevler ve görev günlüğü"
      ],
      "en": [
        "Choose who you start as: homeland, family, past",
        "Skills, items and acquaintances from your background",
        "New quests and quest log"
      ]
    },
    "m8": {
      "tr": [
        "Halkın içinden muhafızlar, karakollar ve devriyeler",
        "Suç, kovalamaca, rüşvet",
        "Kişilikli NPC'ler; birbirleriyle konuşuyorlar",
        "Söylentiler ve haberler köyden köye yayılıyor",
        "Dünyadan doğan görevler, yaşayan ilan panoları",
        "Loncalar, unvanlar ve itibar",
        "Kervanla, binekle yolculuk; yolda sürprizler",
        "Tarlalar, hane ekonomisi, krallıklar arası ilişkiler"
      ],
      "en": [
        "Guards from the people, outposts and patrols",
        "Crime, pursuit, bribery",
        "NPCs with personalities who talk to each other",
        "Rumours and news spread from village to village",
        "Quests born from the world, living notice boards",
        "Guilds, titles and reputation",
        "Travel by caravan or mount, surprises on the road",
        "Farms, household economy, relations between kingdoms"
      ]
    },
    "m9": {
      "tr": [
        "Irkını, bedenini ve güçlerini seçerek karakter yaratma",
        "Açılış hikâyesi",
        "Parçalardan kurulan yetenek ve eşyalar",
        "Elementler birbirine tepki veriyor: ateş, buz, su, zehir",
        "Eşyalar aşınıyor ve bakım istiyor",
        "Binekler ve kampta bekleyen ekip",
        "Açlık, susuzluk, uyku ve yorgunluk daha gerçekçi",
        "Dünyada kurulan kamp ve kalıcı üs",
        "Her türe özgü hareketler"
      ],
      "en": [
        "Character creation: race, build and strengths",
        "An opening story",
        "Skills and items built from parts",
        "Elements react to each other: fire, ice, water, poison",
        "Items wear down and need care",
        "Mounts, and a party that waits at camp",
        "More realistic hunger, thirst, sleep and fatigue",
        "Camps built in the world and a permanent base",
        "Movement unique to every species"
      ]
    },
    "m10": {
      "tr": [
        "Ormanlar, mevsimler ve mevsim renkleri",
        "Fırtına, tipi, sis; rüzgâr okları saptırıyor",
        "Islanmak, üşümek, hastalanmak",
        "Yeraltına inen zindanlar, kazı ve madenler",
        "Kule'nin çevresi: tarikat kampları",
        "Ay evreleri, karanlık geceler",
        "Açılıp kapanan, kilitlenebilen kapılar",
        "Daha çeşitli bina biçimleri ve iç mekânlar",
        "Yerleşimlerde salgınlar"
      ],
      "en": [
        "Forests, seasons and seasonal colours",
        "Storms, blizzards, fog; wind deflects arrows",
        "Getting wet, cold and sick",
        "Dungeons reaching underground, digging and mines",
        "Around the Tower: cult camps",
        "Moon phases, dark nights",
        "Doors that open, close and lock",
        "More varied building shapes and interiors",
        "Epidemics in settlements"
      ]
    },
    "m11": {
      "tr": [
        "Dünyayı izleyen ve seçtiğin zorluğa göre karşılık veren gözcü",
        "Kızıl ay ve mavi ay geceleri",
        "Kendi oyuncu profilin",
        "Çevrim içi hesap"
      ],
      "en": [
        "A watcher that observes the world and responds to your chosen difficulty",
        "Red moon and blue moon nights",
        "Your own player profile",
        "Online account"
      ]
    }
  },

  // Bugün oyunda olan ve güncellenecek sistemler (ayrıntı yazılmaz; yalnız güncelleme tarihi).
  READY: [
    {
      "tr": "Gerçek zamanlı savaş",
      "en": "Real-time combat",
      "date": "2027-01-11"
    },
    {
      "tr": "Açık dünya, köyler ve şehirler",
      "en": "Open world, villages and cities",
      "date": "2027-03-01"
    },
    {
      "tr": "Yoldaşlar",
      "en": "Companions",
      "date": "2027-11-29"
    },
    {
      "tr": "Dükkânlar ve ticaret",
      "en": "Shops and trade",
      "date": "2027-03-29"
    },
    {
      "tr": "Görevler",
      "en": "Quests",
      "date": "2027-11-01"
    },
    {
      "tr": "Kamp ve dinlenme",
      "en": "Camping and rest",
      "date": "2027-11-29"
    },
    {
      "tr": "Zindanlar ve Kule",
      "en": "Dungeons and the Tower",
      "date": "2028-02-28"
    },
    {
      "tr": "Harita ve hızlı yolculuk",
      "en": "Map and fast travel",
      "date": "2027-11-01"
    },
    {
      "tr": "Dünya olayları ve haberler",
      "en": "World events and news",
      "date": "2027-11-01"
    },
    {
      "tr": "NPC'lerin günlük hayatı",
      "en": "NPC daily life",
      "date": "2027-11-01"
    },
    {
      "tr": "Ana menü",
      "en": "Main menu",
      "date": "2027-03-01"
    },
    {
      "tr": "Oyun arayüzü",
      "en": "Game interface",
      "date": "2027-03-29"
    }
  ]
};
