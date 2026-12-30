/* =========================================================
   K&Y Studios — PROJE VERİLERİ
   ---------------------------------------------------------
   Yeni proje eklemek için:
   1) Aşağıya yeni bir blok ekle (en kolayı mevcut birini kopyalamak).
   2) Terminalde:  ./tools/new-project.sh yeni-proje-slug
      (projects/<slug>/ klasörünü ve 4 sayfayı otomatik oluşturur)
   3) Commit + push. Ana sayfadaki kart ve tüm alt sayfalar kendiliğinden oluşur.

   Metinler { tr, en, ru } şeklinde. Bir dil boş kalırsa İngilizce gösterilir.
   ========================================================= */

window.KY_PROJECTS = [
  {
    slug: "match-mind",           // URL'de kullanılan ad (değiştirme: linkler bozulur)
    name: "MatchMind",
    visual: "match",              // "match" | "screw" | "turn" | "icon"  (icon → aşağıdaki icon görseli)
    icon: "",                     // örn. "assets/projects/match-mind/icon.png"
    status: "live",               // "live" (yayında) | "soon" (yakında)
    platforms: ["ios", "android"], // "ios" | "android" | "web"  (store linki boşsa "Yakında" görünür)
    stores: {
      appStore: "https://apps.apple.com/app/apple-store/id6803246135?pt=128142251&ct=website&mt=8",
      googlePlay: "https://play.google.com/store/apps/details?id=com.matchmindcards.app&utm_source=website",
      web: "",
    },
    // ⚠️ GİZLİLİK AYARLARI — App Store'daki "App Privacy" beyanıyla aynı olmalı.
    // Gizlilik politikası bu değerlerden otomatik yazılır.
    privacy: {
      ads: true,                  // Reklam SDK'sı (ör. Google AdMob) — App Store: "Contains Advertising"
      analytics: true,            // Kullanım verisi (Product Interaction) — App Store beyanında var
      crashReports: true,         // Diagnostics (Crash / Performance Data) — App Store beyanında var
      purchases: false,           // Uygulama içi satın alma yok
      account: false,             // Hesap yok, ilerleme cihazda
      gameCenter: true,           // Game Center liderlik tabloları ve başarımlar
      playGames: false,           // Android 2.2.0'da kaldırıldı
      kidsAndroid: true,          // Android sürümü çocukları da kapsar: analitik/hata raporu yalnızca iOS, reklamlar çocuğa uygun
      notifications: true,        // İsteğe bağlı günlük hatırlatıcı (yerel bildirim)
    },
    updated: "2026-12-22",        // Yasal sayfaların "son güncelleme" tarihi
    tags: { tr: ["Bulmaca", "Hafıza"], en: ["Puzzle", "Memory"], ru: ["Головоломка", "Память"] },
    tagline: {
      tr: "Eşleri bul, hafızanı zorla — her gün yeni bir görev.",
      en: "Find the pairs, train your memory — a new challenge every day.",
      ru: "Находите пары, тренируйте память — новое испытание каждый день.",
    },
    summary: {
      tr: "Her gün yeni bir Günlük Görev, dört dünyada 60 bölüm ve sürpriz kurallar. Hafızanı zorlayan, sade ve akıcı bir kart eşleştirme oyunu.",
      en: "A new Daily Challenge every day, 60 levels across four worlds and surprising twists. A clean, smooth card-matching game that pushes your memory.",
      ru: "Новое ежедневное испытание, 60 уровней в четырёх мирах и неожиданные повороты. Лаконичная и плавная игра на поиск пар, которая тренирует память.",
    },
    description: {
      tr: "MatchMind, kartları çevirip eşlerini bulduğun, sade ama derinleşen bir hafıza oyunu. Her gün tüm oyuncular için aynı olan Günlük Görev’i çöz ve serini koru ya da dört dünyaya yayılmış 60 bölümde ilerle. Karıştırma ve birbirine benzeyen kartlar gibi sürprizler işleri ilginç tutar; takıldığında Peek ile tüm tahtaya göz atabilir, Rahat modda süre ve hamle sınırı olmadan oynayabilirsin.",
      en: "MatchMind is a clean but surprisingly deep memory game: flip the cards and find the pairs. Solve the Daily Challenge — the same puzzle for every player — and keep your streak alive, or work through 60 levels across four worlds. Twists like shuffles and look-alike cards keep things interesting; when you’re stuck, use Peek to see the whole board, or switch to Relaxed mode to play without a timer or move limit.",
      ru: "MatchMind — лаконичная, но удивительно глубокая игра на память: переворачивайте карточки и находите пары. Решайте Ежедневное испытание — одну и ту же головоломку для всех игроков — и сохраняйте серию или проходите 60 уровней в четырёх мирах. Перемешивание и похожие карточки не дают заскучать, а если застряли — используйте Peek, чтобы увидеть всё поле, или включите спокойный режим без таймера и лимита ходов.",
    },
    features: {
      tr: [
        ["Günlük Görev", "Herkes için aynı bulmaca; skorunu paylaş, serini koru."],
        ["60 bölüm, 4 dünya", "Meyve & Sebze, Hayvanlar, İkonlar ve Desenler; 6’dan 12 çifte büyüyen tahtalar."],
        ["Sürpriz kurallar", "Karıştırma ve birbirine benzeyen kartlarla yeni zorluklar."],
        ["Rahat ve erişilebilir", "Rahat mod, Peek, çevrimdışı oyun, VoiceOver ve Dynamic Type desteği."],
      ],
      en: [
        ["Daily Challenge", "The same puzzle for everyone — share your score and keep your streak."],
        ["60 levels, 4 worlds", "Fruit & Veg, Animals, Icons and Patterns, with boards growing from 6 to 12 pairs."],
        ["Twists", "Shuffles and look-alike cards add fresh challenges."],
        ["Relaxed & accessible", "Relaxed mode, Peek, offline play, VoiceOver and Dynamic Type support."],
      ],
      ru: [
        ["Ежедневное испытание", "Одна головоломка для всех — делитесь результатом и сохраняйте серию."],
        ["60 уровней, 4 мира", "Фрукты и овощи, Животные, Иконки и Узоры — поля от 6 до 12 пар."],
        ["Неожиданные правила", "Перемешивание и похожие карточки добавляют новых задач."],
        ["Спокойно и доступно", "Спокойный режим, Peek, игра офлайн, поддержка VoiceOver и Dynamic Type."],
      ],
    },
    faq: {
      tr: [
        ["Hesap açmam gerekiyor mu?", "Hayır. İlerlemen cihazında saklanır."],
        ["Peek nedir, nasıl kazanırım?", "Peek, takıldığında tüm tahtayı gösterir. Günlük çarktan veya isteğe bağlı ödüllü videolardan kazanabilirsin."],
        ["Serimi nasıl korurum?", "Her beş Günlük Görev’de bir seri dondurucu kazanırsın; böylece bir günü kaçırdığında serin bozulmaz."],
        ["Oyun sırasında reklam çıkar mı?", "Hayır. Kısa reklamlar yalnızca bazen bölümler arasında gösterilir; oyun sırasında, eğitimde ve Günlük Görev’de asla çıkmaz."],
        ["İnternet bağlantısı gerekiyor mu?", "Hayır, MatchMind çevrimdışı oynanabilir."],
      ],
      en: [
        ["Do I need an account?", "No. Your progress is saved on your device."],
        ["What is Peek and how do I get more?", "Peek reveals the whole board when you’re stuck. You can earn more from the daily wheel or optional rewarded videos."],
        ["How do I protect my streak?", "Every five Daily Challenges you complete earns a streak freeze, so missing a day won’t break your streak."],
        ["Will ads interrupt my game?", "No. Short ads occasionally appear between levels — never during play, in the tutorial or in the Daily Challenge."],
        ["Do I need an internet connection?", "No, MatchMind can be played offline."],
      ],
      ru: [
        ["Нужна ли учётная запись?", "Нет. Прогресс сохраняется на вашем устройстве."],
        ["Что такое Peek и как получить больше?", "Peek показывает всё поле, если вы застряли. Его можно получить в ежедневном колесе или за просмотр необязательного рекламного ролика."],
        ["Как сохранить серию?", "За каждые пять ежедневных испытаний вы получаете «заморозку» серии, и пропущенный день не прервёт её."],
        ["Будет ли реклама мешать игре?", "Нет. Короткая реклама иногда показывается между уровнями — но никогда во время игры, обучения или ежедневного испытания."],
        ["Нужен ли интернет?", "Нет, в MatchMind можно играть офлайн."],
      ],
    },
  },

  {
    slug: "noris-dice-journey",
    name: "Nori's Dice Journey",
    visual: "icon",
    icon: "assets/projects/noris-dice-journey/icon.png",
    status: "live",
    platforms: ["android", "ios"],
    stores: {
      appStore: "https://apps.apple.com/app/id6840954875",
      googlePlay: "https://play.google.com/store/apps/details?id=com.kystudios.dicejourney&referrer=utm_source%3Dkysite%26utm_medium%3Dwebsite",
      web: "",
    },
    // ⚠️ GİZLİLİK AYARLARI — Play Console "Veri güvenliği" ve App Store "App Privacy" beyanıyla aynı olmalı.
    privacy: {
      ads: true,                  // Google AdMob, yalnızca isteğe bağlı ödüllü videolar (UMP onay penceresi var)
      analytics: true,            // Google Analytics for Firebase: oyun olayları (bölüm, öğretici, hızlı oyun), kişisel veri yok
      crashReports: false,        // Crashlytics vb. yok
      purchases: true,            // Google Play / App Store uygulama içi satın alma
      account: false,             // Hesap yok, ilerleme cihazda (JSON)
      gameCenter: false,
      notifications: true,        // İsteğe bağlı yerel hatırlatma (canlar doldu)
    },
    updated: "2026-12-06",
    tags: { tr: ["Zar", "Masa oyunu"], en: ["Dice", "Board"], ru: ["Кости", "Настольная"] },
    tagline: {
      tr: "Zar at, bankala, Nori ile şehir şehir gez.",
      en: "Roll, bank and travel city to city with Nori.",
      ru: "Бросайте кости, фиксируйте очки и путешествуйте с Нори.",
    },
    summary: {
      tr: "Klasik Farkle zar oyunu, internetsiz. Kaşif kedi Nori ile beş şehirde 55 bölüm, akıllı rakipler ve aynı telefonda iki kişilik oyun.",
      en: "The classic Farkle dice game, offline. Join Nori the explorer cat on a journey through five cities and 55 levels, with clever rivals and two-player games on one phone.",
      ru: "Классическая игра в кости Farkle без интернета. Отправляйтесь с котом-путешественником Нори в пять городов: 55 уровней, хитрые соперники и игра вдвоём на одном телефоне.",
    },
    description: {
      tr: "Nori'nin Zar Yolculuğu, Farkle (10000, Zilch, Greed veya Hot Dice olarak da bilinir) zar oyununu bir yolculuğa dönüştürür. Zarları at, puanlı zarları ayır ve karar ver: puanı bankalayacak mısın, yoksa risk alıp tekrar mı atacaksın? Kaşif kedi Nori ile beş şehri gez, her bölümün hedefini tamamla, yıldız topla ve yeni şehirlerin kilidini aç. Güçlendiriciler, şehir zarları ve yolculuk albümü seni bekliyor. Oyun internetsiz oynanır; reklamlar sadece senin seçtiğin ödüllü videolardır.",
      en: "Nori's Dice Journey turns Farkle (also known as 10000, Zilch, Greed or Hot Dice) into a journey. Roll the dice, set aside the scoring ones and decide: bank your points or risk another roll? Travel through five cities with Nori the explorer cat, beat each level's goal, collect stars and unlock new cities. Boosters, city dice and a travel album are waiting. The game plays offline, and the only ads are rewarded videos you choose to watch.",
      ru: "Nori's Dice Journey превращает Farkle (также известную как 10000, Zilch или Greed) в путешествие. Бросайте кости, откладывайте выигрышные и решайте: зафиксировать очки или рискнуть ещё одним броском? Путешествуйте с котом-исследователем Нори по пяти городам, выполняйте цели уровней, собирайте звёзды и открывайте новые города. Вас ждут усилители, кости городов и альбом путешествий. Игра работает без интернета, а реклама — только видео с наградой, которые вы смотрите по желанию.",
    },
    features: {
      tr: [
        ["Klasik Farkle", "Zar at, bankala ya da riske gir. Kolay öğrenilir, her tur yeni bir karar."],
        ["Beş şehir, 55 bölüm", "Her bölümde farklı hedefler, yıldızlar ve şehir patronları."],
        ["Rakipler ve iki kişilik oyun", "Yapay zekâya karşı oyna ya da aynı telefonda bir arkadaşınla."],
        ["Rahat ve internetsiz", "Hesap yok, internet gerekmez; günlük ödüller, görevler ve albüm."],
      ],
      en: [
        ["Classic Farkle", "Roll, bank or push your luck. Easy to learn, a new decision every turn."],
        ["Five cities, 55 levels", "Different goals, stars and city bosses in every level."],
        ["Rivals and two-player games", "Play against the AI or with a friend on the same phone."],
        ["Cosy and offline", "No account, no internet needed; daily rewards, missions and an album."],
      ],
      ru: [
        ["Классический Farkle", "Бросайте, фиксируйте или рискуйте. Легко научиться, каждый ход — новое решение."],
        ["Пять городов, 55 уровней", "Разные цели, звёзды и боссы городов на каждом уровне."],
        ["Соперники и игра вдвоём", "Играйте против ИИ или с другом на одном телефоне."],
        ["Уютно и офлайн", "Без учётной записи и интернета; ежедневные награды, задания и альбом."],
      ],
    },
    faq: {
      tr: [
        ["Hesap açmam gerekiyor mu?", "Hayır. İlerlemen cihazında saklanır."],
        ["İnternet bağlantısı gerekiyor mu?", "Hayır, oyun internetsiz oynanır. Sadece ödüllü video izlemek için internet gerekir."],
        ["Oyun sırasında reklam çıkar mı?", "Hayır. Araya giren reklam yoktur; yalnızca ödül almak için kendi seçtiğin videoları izlersin."],
        ["Canlar nasıl çalışır?", "Bir bölümü kaybedince bir can gider, kazanmak can harcamaz. Canlar zamanla kendiliğinden dolar."],
      ],
      en: [
        ["Do I need an account?", "No. Your progress is saved on your device."],
        ["Do I need an internet connection?", "No, the game plays offline. Internet is only needed to watch rewarded videos."],
        ["Will ads interrupt my game?", "No. There are no interrupting ads; you only watch videos you choose, to earn rewards."],
        ["How do lives work?", "Losing a level costs one life; winning is free. Lives refill on their own over time."],
      ],
      ru: [
        ["Нужна ли учётная запись?", "Нет. Прогресс сохраняется на вашем устройстве."],
        ["Нужен ли интернет?", "Нет, игра работает офлайн. Интернет нужен только для просмотра видео с наградой."],
        ["Будет ли реклама мешать игре?", "Нет. Навязчивой рекламы нет: вы смотрите видео только по желанию, чтобы получить награду."],
        ["Как работают жизни?", "Проигрыш уровня стоит одну жизнь, победа — бесплатна. Жизни восстанавливаются со временем."],
      ],
    },
  },

  {
    slug: "turnwise",
    name: "Turnwise",
    visual: "screw",
    icon: "",
    status: "soon",
    platforms: ["ios", "android"],
    stores: { appStore: "", googlePlay: "", web: "" },
    // ⚠️ GİZLİLİK AYARLARI — yayına çıkmadan önce uygulamanın gerçekte kullandıklarına göre düzelt
    // ve App Store / Play Console'daki veri beyanıyla aynı yap.
    privacy: {
      ads: true,                  // Google AdMob (geçiş + ödüllü reklam)
      rewardedAds: true,          // İsteğe bağlı ödüllü reklam (coin, güçlendirici)
      adConsent: "choices",       // EEA/UK için Google UMP izin formu, Ayarlar'da "Gizlilik tercihleri"
      analytics: true,            // Google Analytics for Firebase: oyun olayları, reklam kimliği yok
      crashReports: true,         // Firebase Crashlytics
      sharingChoice: true,        // AEA/BK/İsviçre'de önce sorulur, Ayarlar'dan her yerde kapatılır
      purchases: false,
      account: false,
      gameCenter: true,           // Game Center liderlik tabloları ve başarımlar (iOS)
      updateCheck: true,          // iOS: açılışta App Store'da yeni sürüm var mı diye Apple'a sorulur
      notifications: false,
    },
    updated: "2026-12-25",
    tags: { tr: ["Bulmaca", "Strateji"], en: ["Puzzle", "Strategy"], ru: ["Головоломка", "Стратегия"] },
    tagline: {
      tr: "Vidaları sök, plakaları serbest bırak.",
      en: "Unscrew the bolts, free the plates.",
      ru: "Откручивайте болты, освобождайте пластины.",
    },
    summary: {
      tr: "Doğru vidayı doğru sırayla sök, plakaları düşür ve tahtayı temizle. Her hamlenin önemli olduğu, rahatlatıcı ama zorlayıcı bir vida bulmacası.",
      en: "Unscrew the right bolt in the right order, drop the plates and clear the board. A relaxing yet tricky screw puzzle where every move counts.",
      ru: "Откручивайте нужные болты в правильном порядке, роняйте пластины и очищайте поле. Расслабляющая, но хитрая головоломка с болтами, где важен каждый ход.",
    },
    description: {
      tr: "Turnwise’ta tahtadaki plakalar vidalarla birbirine tutturulmuş. Vidalara dokunarak onları sök, plakaları serbest bırak ve tüm tahtayı temizle. Ama dikkat: yer sınırlı ve plakalar üst üste binmiş — hangi vidayı ne zaman sökeceğini planlamazsan sıkışabilirsin. Kısa, tatmin edici ve bir sonraki bölümü merak ettiren bir bulmaca deneyimi.",
      en: "In Turnwise, plates are held together by screws. Tap the screws to unscrew them, set the plates free and clear the whole board. But careful: space is limited and plates overlap — if you don’t plan which screw to take out and when, you can get stuck. Short, satisfying puzzles that keep you coming back for the next level.",
      ru: "В Turnwise пластины скреплены болтами. Нажимайте на болты, чтобы откручивать их, освобождайте пластины и очищайте всё поле. Но будьте внимательны: места мало, а пластины перекрывают друг друга — если не продумать, какой болт и когда откручивать, можно застрять. Короткие головоломки, которые приятно решать и хочется продолжать.",
    },
    features: {
      tr: [
        ["Vida bulmacası", "Vidaları sök, plakaları düşür, tahtayı temizle."],
        ["Sıralama önemli", "Üst üste binen plakalar her hamleyi düşündürür."],
        ["Giderek zorlaşır", "Her bölümde daha fazla plaka ve vida."],
        ["Tatmin edici his", "Akıcı animasyonlar ve rahatlatıcı bir oyun akışı."],
      ],
      en: [
        ["Screw puzzles", "Unscrew, drop the plates, clear the board."],
        ["Order matters", "Overlapping plates make every move a decision."],
        ["Rising challenge", "More plates and screws with every level."],
        ["Satisfying feel", "Smooth animation and a relaxing flow."],
      ],
      ru: [
        ["Головоломки с болтами", "Откручивайте, роняйте пластины, очищайте поле."],
        ["Важен порядок", "Перекрывающиеся пластины заставляют обдумывать каждый ход."],
        ["Растущая сложность", "С каждым уровнем больше пластин и болтов."],
        ["Приятные ощущения", "Плавная анимация и расслабляющий ритм."],
      ],
    },
    faq: {
      tr: [
        ["Turnwise ne zaman çıkacak?", "Çok yakında! Haberdar olmak için LinkedIn’de bizi takip et."],
        ["Bir bölümde sıkıştım, ne yapmalıyım?", "Önce en üstteki plakaları serbest bırakmaya odaklan ve boş yerleri idareli kullan. Hâlâ takılıysan bize yaz."],
      ],
      en: [
        ["When is Turnwise coming out?", "Very soon! Follow us on LinkedIn to hear first."],
        ["I’m stuck on a level. Any tips?", "Focus on freeing the top plates first and use empty spots wisely. Still stuck? Write to us."],
      ],
      ru: [
        ["Когда выйдет Turnwise?", "Совсем скоро! Подписывайтесь на нас в LinkedIn, чтобы узнать первыми."],
        ["Застрял на уровне. Что делать?", "Сначала освобождайте верхние пластины и бережно используйте свободные места. Всё ещё сложно? Напишите нам."],
      ],
    },
  },

  {
    slug: "tombala-party",
    name: "Tombala Party",
    visual: "icon",
    icon: "assets/projects/tombala-party/icon.png",
    status: "live",
    platforms: ["android", "ios"],
    stores: {
      appStore: "https://apps.apple.com/app/id6849231749",
      googlePlay: "https://play.google.com/store/apps/details?id=com.tambolaparty.game&referrer=utm_source%3Dkysite%26utm_medium%3Dwebsite",
      web: "",
    },
    // ⚠️ GİZLİLİK AYARLARI — Play Console "Veri güvenliği" ve App Store "App Privacy" beyanıyla aynı olmalı.
    privacy: {
      ads: true,                  // Google AdMob (banner + geçiş + ödüllü reklam)
      rewardedAds: true,          // İsteğe bağlı ödüllü reklam (coin)
      adConsent: true,            // EEA/UK için Google UMP izin formu, menüde "Gizlilik ayarları"
      analytics: true,            // Google Analytics for Firebase
      crashReports: true,         // Firebase Crashlytics
      purchases: false,           // Gerçek parayla satın alma yok; coin'ler sadece sanal
      account: false,             // E-posta/şifreli hesap yok
      online: true,               // Çevrimiçi odalar için sunucuda misafir hesap (oyuncu adı, coin, sonuçlar)
      accountDeletion: true,      // Ayarlar > Çevrimiçi hesabımı sil (DELETE /v1/me)
      gameCenter: "leaderboards", // Apple Game Center, yalnızca sıralama tabloları (iOS)
      playGames: "leaderboards",  // Google Play Games, yalnızca sıralama tabloları (başarım yok)
      notifications: false,
    },
    updated: "2026-12-19",
    tags: { tr: ["Tombala", "Parti"], en: ["Bingo", "Party"], ru: ["Лото", "Вечеринка"] },
    tagline: {
      tr: "Arkadaşlarınla tombala gecesi — aynı odada ya da çevrimiçi.",
      en: "Tambola night with friends — in the same room or online.",
      ru: "Вечер лото с друзьями — в одной комнате или онлайн.",
    },
    summary: {
      tr: "Klasik tombala (Tambola, Housie) masası telefonunda. Çevrimiçi oda kur, aynı Wi-Fi’da arkadaşlarınla oyna ya da bilgisayara karşı internetsiz oyna.",
      en: "The classic Tambola (Housie) table on your phone. Create an online room, play with friends on the same Wi-Fi or play offline against computer players.",
      ru: "Классическое лото (Tambola, Housie) в вашем телефоне. Создайте онлайн-комнату, играйте с друзьями в одной Wi-Fi сети или офлайн против компьютера.",
    },
    description: {
      tr: "Tombala Party, Hindistan’da Tambola ya da Housie olarak bilinen 90 toplu tombala oyununu arkadaş toplantılarına taşır. Bir oda kur, kodu paylaş ve sayılar çekilirken kartlarını işaretle. İlk Beş, Üst Çizgi, Orta Çizgi, Alt Çizgi ve Tombala (Full House) ödüllerini ilk sen yakala. Çevrimiçi odalarda coin kazan, günlük ödülünü al ve kart temaları, sayı stilleri gibi kozmetiklerle masanı süsle. İnternet yoksa aynı Wi-Fi’daki arkadaşlarınla ya da bilgisayar oyuncularına karşı oynamaya devam et.",
      en: "Tombala Party brings 90-ball Tambola, also known as Housie, to your get-togethers. Create a room, share the code and mark your tickets as the numbers are called. Be the first to grab Early Five, Top Line, Middle Line, Bottom Line and Full House. Earn coins in online rooms, collect your daily reward and dress up your table with ticket themes and number styles. No internet? Keep playing with friends on the same Wi-Fi or against computer players.",
      ru: "Tombala Party переносит лото на 90 бочонков, известное как Tambola или Housie, на ваши встречи с друзьями. Создайте комнату, поделитесь кодом и отмечайте числа на билетах по мере их выпадения. Первым соберите «Первые пять», верхний, средний и нижний ряд и «Полный дом». Зарабатывайте монеты в онлайн-комнатах, получайте ежедневную награду и украшайте стол темами билетов и стилями чисел. Нет интернета? Играйте с друзьями в одной Wi-Fi сети или против компьютера.",
    },
    features: {
      tr: [
        ["Çevrimiçi odalar", "Oda kur, kodu paylaş, arkadaşlarınla aynı masada oyna."],
        ["Aynı Wi-Fi’da oyna", "Aynı ağdaki telefonlarla internet olmadan parti."],
        ["Beş ödül", "İlk Beş, Üst, Orta ve Alt Çizgi ve Tombala."],
        ["Coin ve kozmetikler", "Günlük ödül, kart temaları ve sayı stilleri."],
      ],
      en: [
        ["Online rooms", "Create a room, share the code and play at the same table with friends."],
        ["Same Wi-Fi play", "Party with phones on the same network, no internet needed."],
        ["Five prizes", "Early Five, Top, Middle and Bottom Line, and Full House."],
        ["Coins and cosmetics", "Daily reward, ticket themes and number styles."],
      ],
      ru: [
        ["Онлайн-комнаты", "Создайте комнату, поделитесь кодом и играйте за одним столом с друзьями."],
        ["Игра по Wi-Fi", "Вечеринка на телефонах в одной сети без интернета."],
        ["Пять призов", "Первые пять, верхний, средний и нижний ряд и «Полный дом»."],
        ["Монеты и украшения", "Ежедневная награда, темы билетов и стили чисел."],
      ],
    },
    faq: {
      tr: [
        ["Hesap açmam gerekiyor mu?", "Hayır. Çevrimiçi oynamak için yalnızca bir oyuncu adı seçersin; sana otomatik olarak bir misafir hesap açılır."],
        ["Coin’leri gerçek parayla alabilir miyim?", "Hayır. Coin’ler yalnızca oyun içinde kazanılan sanal öğelerdir; satın alınamaz ve gerçek paraya çevrilemez."],
        ["İnternetsiz oynayabilir miyim?", "Evet. Çevrimdışı modda bilgisayara karşı, Aynı Wi-Fi modunda arkadaşlarınla internetsiz oynayabilirsin."],
        ["Reklam var mı?", "Evet, oyun ücretsizdir ve reklamlarla desteklenir."],
      ],
      en: [
        ["Do I need an account?", "No. To play online you just pick a player name and a guest account is created for you automatically."],
        ["Can I buy coins with real money?", "No. Coins are virtual items earned in the game; they cannot be bought or exchanged for real money."],
        ["Can I play without internet?", "Yes. Play against computer players in Offline mode, or with friends in Same Wi-Fi mode."],
        ["Are there ads?", "Yes, the game is free and supported by ads."],
      ],
      ru: [
        ["Нужна ли учётная запись?", "Нет. Для онлайн-игры достаточно выбрать имя игрока — гостевая учётная запись создаётся автоматически."],
        ["Можно ли купить монеты за реальные деньги?", "Нет. Монеты — виртуальные предметы, которые зарабатываются в игре; их нельзя купить или обменять на деньги."],
        ["Можно ли играть без интернета?", "Да. Играйте против компьютера в режиме «Офлайн» или с друзьями в режиме «Одна Wi-Fi сеть»."],
        ["Есть ли реклама?", "Да, игра бесплатная и поддерживается рекламой."],
      ],
    },
  },
  {
    // GİZLİ: ana sayfada ve sitemap'te görünmez; yalnızca /projects/clumsy-movers/privacy/ vardır.
    // Yayına çıkarken: hidden satırını sil, eksik alanları (visual, tags, summary, features, faq…)
    // doldur ve ./tools/new-project.sh clumsy-movers çalıştır.
    slug: "clumsy-movers",
    name: "Clumsy Movers",
    hidden: true,
    status: "soon",
    platforms: ["android"],
    stores: { appStore: "", googlePlay: "", web: "" },
    // ⚠️ GİZLİLİK AYARLARI — Play Console "Veri güvenliği" beyanıyla aynı olmalı.
    privacy: {
      localPlay: true,            // Yalnızca aynı Wi-Fi: telefonlar arasında doğrudan, sunucu yok, şifresiz
      teens: true,                // Hedef kitle 13 yaş ve üstü
    },
    updated: "2026-12-30",
  },
];
