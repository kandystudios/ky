# MatchMind App Store kampanya bağlantıları

Her platformdan gelen App Store ziyaretlerini ve indirmeleri ayrı görmek için
App Store Connect kampanya bağlantıları. Sonuçlar: App Store Connect → Match Mind →
Analytics → Acquisition → **Campaigns** (oluşturuldu: 6 Aralık 2026).

Biçim: `https://apps.apple.com/app/apple-store/id6803246135?pt=128142251&ct=<kampanya>&mt=8`

- `pt=128142251`: sağlayıcı kodu (Campaign Generator'dan; gizli değil, her bağlantıda görünür)
- `ct=`: kampanya adı (en fazla 40 karakter). Apple kampanyayı, bağlantıdan ilk
  indirme gelince listeye ekler; önceden kaydetmek gerekmez.

| Nerede | Kampanya | Bağlantı |
|---|---|---|
| Web sitesi (proje sayfası, App Store düğmesi) | `website` | https://apps.apple.com/app/apple-store/id6803246135?pt=128142251&ct=website&mt=8 |
| Instagram (bio bağlantısı, gönderiler) | `instagram` | https://apps.apple.com/app/apple-store/id6803246135?pt=128142251&ct=instagram&mt=8 |
| TikTok (ileride bio, açıklamalar) | `tiktok` | https://apps.apple.com/app/apple-store/id6803246135?pt=128142251&ct=tiktok&mt=8 |
| YouTube (kanal bağlantısı, video açıklamaları) | `youtube` | https://apps.apple.com/app/apple-store/id6803246135?pt=128142251&ct=youtube&mt=8 |
| X (gönderiler) | `x` | https://apps.apple.com/app/apple-store/id6803246135?pt=128142251&ct=x&mt=8 |
| Facebook (gönderiler) | `facebook` | https://apps.apple.com/app/apple-store/id6803246135?pt=128142251&ct=facebook&mt=8 |
| LinkedIn (gönderiler) | `linkedin` | https://apps.apple.com/app/apple-store/id6803246135?pt=128142251&ct=linkedin&mt=8 |

## Sınırlar

- Yalnızca Apple'la veri paylaşmayı kabul eden kullanıcılar sayılır; Apple bir
  kampanyayı en az 5 farklı Apple hesabı indirince gösterir. Veriler 1–2 gün gecikir.
- Firebase Analytics iOS'ta indirmenin kaynağını görmez (Apple iletmez); orada bu
  kullanıcılar "(direct)" / "(not set)" görünür. Kaynak için App Store Connect'e bakılır.
- Android çıkınca Google Play bağlantısına `utm_source=<platform>` eklenir; Play bunu
  uygulamaya iletir ve Firebase'de "first user source" olarak görünür.
- Bağlantılar değiştirilmeden önceki indirmeler kaynaksız kalır.

## Nerede kullanılıyor (6 Aralık 2026)

- [x] Web sitesi: MatchMind proje sayfasındaki App Store düğmesi (`data/projects.js`, `ct=website`)
- [x] YouTube: kanal bağlantısı, kanal açıklaması ve 19 dil çevirisi, kanal fragmanı
  (NvwXbr_3Jtw) ve Shorts (0edPaY2H8DI) açıklamaları (`ct=youtube`)
- [x] Facebook: ilk gönderinin (reel 1523809746294148) metni (`ct=facebook`)
- [ ] Instagram: bio'daki "IOS MatchMind" bağlantısı (`ct=instagram`; yalnızca telefondaki uygulamadan)
- [ ] X: ücretsiz hesapta gönderi düzenlenemiyor; yeni gönderilerde `ct=x`
- [ ] TikTok: bio bağlantısı 1000 takipçide açılır (`ct=tiktok`)

