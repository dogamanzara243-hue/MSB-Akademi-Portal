# MSB Akademi Portalı

MSB Akademi, bağımsız eğitim ve gelişim modüllerine tek bir başlangıç noktasından erişim sağlamak amacıyla geliştirilen merkezi portaldır.

## İlk sürüm

- Modül tanıtım kartları
- Mevcut Eğitim Modülüne yönlendirme
- Gelecek modüller için pasif/planlanan kartlar
- Mobil uyumlu ve erişilebilir arayüz
- Modül adreslerinin tek bir kayıt dosyasından yönetimi

## Mevcut modül

- **Eğitim Modülü:** https://dogamanzara243-hue.github.io/Mst-Academi/

## Planlanan modüller

- Yapay Zekâ Modülü
- Simülasyon Merkezi
- Bilgi Merkezi
- Analiz ve Raporlama

Planlanan modüller henüz bağlantı içermez ve tıklanabilir değildir.

## Dosya yapısı

- `index.html`: Portal sayfası
- `assets/css/style.css`: Görsel tasarım ve duyarlı düzen
- `assets/js/modules.js`: Merkezi modül kayıtları
- `assets/js/app.js`: Modül kartlarının güvenli oluşturulması
- `docs/`: Mimari ve geliştirme belgeleri

## Yerel önizleme

Dosyaları indirdikten sonra `index.html` dosyasını tarayıcıda açabilirsiniz. Geliştirme sırasında basit bir yerel HTTP sunucusu kullanılması önerilir.

## Yayın

GitHub deposunda Settings > Pages bölümünden `main` dalı ve `/ (root)` klasörü seçilerek GitHub Pages etkinleştirilebilir.

## Güvenlik notları

Bu sürümde kullanıcı girişi, kişisel veri işleme veya veritabanı bağlantısı bulunmaz. Harici modüller yeni sekmede `noopener noreferrer` ile açılır. Yeni modüller bağlanmadan önce adresleri doğrulanmalıdır.

## Geliştirme ilkesi

Mevcut Eğitim Modülü bu depoya taşınmaz ve bu projeden bağımsız tutulur. Her yeni modül ayrı bir depoda geliştirilecektir.
