# K&Y Studios — Website

Statik site (HTML + CSS + JS, bağımlılık yok). GitHub Pages ile doğrudan yayınlanır.

## Yayınlama (GitHub Pages)
1. Bu klasördeki tüm dosyaları reponun köküne yükle (`index.html` kökte olmalı).
2. Repo → **Settings → Pages** → *Source: Deploy from a branch* → `main` / `/ (root)` → Save.
3. Birkaç dakika içinde `https://<kullanici-adi>.github.io/<repo>/` adresinde yayında olur.
   - Repo adı `<kullanici-adi>.github.io` ise adres direkt `https://<kullanici-adi>.github.io/` olur.
   - Kendi domainini bağlamak için Settings → Pages → Custom domain.

## Yapı
```
index.html        Tüm sayfa içeriği
css/style.css     Renkler, tipografi, animasyonlar, responsive kurallar
js/main.js        Preloader, menü, scroll animasyonları, TR/EN dil, mouse efektleri
assets/           Logo (beyaz/koyu, şeffaf), favicon, sosyal medya kapak görseli
brand/youtube/    YouTube kanalı (@kystudiosgames) görselleri, açıklamalar ve 20 dil çevirisi
brand/instagram/  Instagram hesabı (@kystudiosgame) bilgileri ve biyografi
brand/tiktok/     TikTok hesabı (@kystudiosgame) bilgileri
brand/x/          X hesabı (@kystudiosgame) bilgileri, profil resmi ve kapak
brand/facebook/   Facebook sayfası (facebook.com/kystudiosgame) bilgileri, profil resmi ve kapak
brand/kampanya_linkleri.md  MatchMind App Store kampanya bağlantıları (platform başına ct=)
```

## Düzenleme ipuçları
- **Renkler:** `css/style.css` en üstteki `:root` değişkenleri.
- **Proje linkleri:** `index.html` içindeki `card__link` öğelerinin `href="#"` kısmına App Store / Play Store linklerini yaz.
- **Metinler:** Türkçe metinler `index.html`'de; İngilizce ve Rusça metinler `js/main.js` içindeki `dict.en` ve `dict.ru` nesnelerinde. (Poppins Kiril harf desteklemediği için Rusçada otomatik olarak Montserrat kullanılır.)
- **Yeni proje kartı:** `<article class="card reveal tilt">` bloğunu kopyala.

## Sitenin yasal sayfaları
- `/privacy/` — web sitesinin gizlilik politikası
- `/terms/` — web sitesinin kullanım koşulları
Her sayfanın footer'ında bağlantıları var. Metinler `js/projects.js` içindeki "STUDIO (website) LEGAL PAGES" bölümünde.

## Projeler ve yasal sayfalar
Her projenin kendi sayfası, **gizlilik politikası**, **destek** ve **kullanım koşulları** sayfası vardır:

| Sayfa | Adres |
|---|---|
| Proje | `/projects/<slug>/` |
| Gizlilik | `/projects/<slug>/privacy/` |
| Destek | `/projects/<slug>/support/` |
| Koşullar | `/projects/<slug>/terms/` |

Bu adresleri App Store Connect'te (Privacy Policy URL, Support URL) ve Google Play Console'da kullanabilirsin.

**Tüm içerik tek dosyada:** `data/projects.js`. İsim, açıklama, özellikler, SSS, store linkleri ve
gizlilik ayarları (`ads`, `analytics`, `crashReports`, `purchases`, `account`) burada.
Gizlilik politikası ve koşullar bu ayarlara göre **otomatik** yazılır; bir ayarı `true` yapınca ilgili bölüm eklenir.

### Yeni proje eklemek
1. `data/projects.js` içine yeni bir blok ekle (mevcut birini kopyala, `slug`'ı değiştir).
2. Terminalde: `./tools/new-project.sh yeni-slug`
3. Commit + push. Ana sayfadaki kart ve 4 sayfa kendiliğinden oluşur.

## Google Analytics ve Search Console
- **Analytics:** `js/config.js` içindeki `gaId: ""` alanına GA4 ölçüm kimliğini yaz (örn. `"G-AB12CD34EF"`).
  Ziyaretçiye çerez bandı çıkar; Analytics yalnızca "Kabul et" derse yüklenir.
  Sitenin gizlilik politikasına Analytics bölümü otomatik eklenir. Footer'da "Çerez ayarları" linki çıkar.
- **Search Console:** `index.html` içindeki `<meta name="google-site-verification" content="">` satırına Google'ın verdiği kodu yaz.
- **Sitemap:** `sitemap.xml` → Search Console'da "Sitemaps" bölümüne `sitemap.xml` olarak gönder.
  Yeni proje eklediğinde `new-project.sh` sitemap'i otomatik günceller (elle: `./tools/sitemap.sh`).

### Takip edilen tıklamalar (GA4 olayları)
Yalnızca ziyaretçi çerezleri kabul ederse gönderilir. Kod: `js/consent.js` → "CLICK TRACKING".

**Her proje kendi adıyla ayrı olay gönderir** (proje adı = slug, tiresiz: `match-mind` → `matchmind`).
Yeni bir proje eklediğinde olaylar kendiliğinden o projenin adıyla oluşur.

| Olay | Ne zaman |
|---|---|
| `matchmind_app_store_click` | MatchMind → App Store butonu |
| `matchmind_google_play_click` | MatchMind → Google Play butonu (`status`: live / coming_soon) |
| `matchmind_card_click` | Ana sayfada MatchMind kartı |
| `matchmind_support_click` / `_privacy_click` / `_terms_click` | MatchMind destek ve yasal sayfa linkleri |
| `matchmind_email_click` | MatchMind sayfalarından e-posta |
| `matchmind_faq_open` | MatchMind SSS sorusu açıldı |
| `turnwise_…` | Aynı olaylar Turnwise için |

**Site geneli olaylar:** `email_click`, `social_click` (LinkedIn, YouTube, Instagram, TikTok, X, Facebook; `network` parametresiyle), `cta_click`, `nav_click`, `footer_click`,
`language_change`, `menu_toggle`, `site_privacy_click`, `site_terms_click`, `outbound_click`, `internal_click`.

Tüm olaylarda `page_type` ve `location`; proje olaylarında `project` parametresi de gelir.
Sayfa görüntülemeleri **İçerik grubu** (`content_group`) ile ayrılır: `matchmind`, `turnwise`, `studio`.
