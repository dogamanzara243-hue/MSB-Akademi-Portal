# Modül Kayıt Rehberi

Yeni bir modül eklemek için `assets/js/modules.js` dosyasına kayıt ekleyin.

Alanlar:

- `id`: Benzersiz, küçük harfli kimlik.
- `name`: Kart başlığı.
- `description`: Kısa açıklama.
- `icon`: Kartta kullanılan metin sembolü.
- `status`: `active` veya `planned`.
- `url`: Aktif modül için doğrulanmış HTTPS adresi; planlanan modül için `null`.
- `action`: İnsan tarafından okunabilir eylem etiketi.

Bir kart yalnızca `status` değeri `active` ve URL değeri HTTPS olduğunda bağlantıya dönüşür.
