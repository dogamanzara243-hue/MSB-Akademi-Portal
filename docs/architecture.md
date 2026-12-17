# Teknik Mimari

## Amaç

MSB Akademi Portalı, bağımsız modüllere yönlendirme yapan statik bir giriş katmanıdır.

## İlk sürüm bileşenleri

1. Sunum katmanı: HTML ve CSS.
2. Modül kayıt katmanı: `assets/js/modules.js`.
3. Görüntüleme katmanı: `assets/js/app.js`.
4. Yayın katmanı: GitHub Pages.

## Tasarım ilkeleri

- Modül uygulamaları kendi depolarında ve yayın adreslerinde kalır.
- Portal bir modülün veritabanına doğrudan bağlanmaz.
- İlk sürümde merkezi oturum açma uygulanmaz.
- Planlanan veya adresi doğrulanmamış modüller açılmaz.
- Dış bağlantılar yeni sekmede güvenli ilişki özellikleriyle açılır.
- Kullanıcı verisi toplanmaz.

## Gelecekte değerlendirilecek konular

- Ortak kimlik ve tek oturum açma (SSO).
- Merkezi rol/yetki modeli.
- Modül sağlık/durum göstergeleri.
- Ortak tasarım sistemi ve sürüm ilkeleri.

Bu konular, gereksinim ve güvenlik değerlendirmesi tamamlanmadan etkinleştirilmez.
