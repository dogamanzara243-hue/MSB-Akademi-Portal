# Modül Kayıt Rehberi

Yeni bir modül eklemek veya mevcut modül bağlantısını değiştirmek için `assets/js/modules.js` dosyasını güncelleyin.

Alanlar:

- `id`: Benzersiz, küçük harfli kimlik.
- `name`: Kart başlığı.
- `description`: Kısa açıklama.
- `icon`: Kartta kullanılan metin sembolü.
- `status`: `active` veya `planned`.
- `url`: Aktif modül için doğrulanmış HTTPS adresi; planlanan modül için `null`.
- `action`: İnsan tarafından okunabilir eylem etiketi.

Bir kart yalnızca `status` değeri `active` ve URL değeri HTTPS olduğunda bağlantıya dönüşür.

## Ana portala bağlı modüller

- Eğitim Modülü — yayımlanmış eğitim uygulaması.
- Bilgi Merkezi — bağımsız bilgi ve kaynak kataloğu.
- Duyurular Merkezi — bağımsız duyuru modülü.
- Sınav ve Değerlendirme Merkezi — statik demo; gerçek kimlik doğrulama veya sunucu tarafı yetkilendirme içermez.
- Yapay Zekâ Modülü — arayüz prototipi; gerçek model/API bağlantısı henüz etkin değildir.

Simülasyon Merkezi ve Analiz ve Raporlama modülleri henüz planlama aşamasındadır.

Not: Bağımsız modüller ayrı depolarda kalır. Ana portal yalnızca bu modüllere bağlantı verir; modül kodlarını veya verilerini birleştirmez.
