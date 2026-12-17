# Yeni Modül Ekleme Kontrol Listesi

Bu kontrol listesi, bağımsız bir modülün MSB Akademi Portalı'na güvenli biçimde eklenmesi içindir.

## A. Modül hazır olma kontrolü

- [ ] Modül için ayrı GitHub deposu oluşturuldu.
- [ ] Modül kendi başına açılıyor ve temel işlevleri test edildi.
- [ ] Yayın adresi HTTPS kullanıyor.
- [ ] Mobil ve masaüstü görünümü kontrol edildi.
- [ ] Modülün sahibi/bakım sorumlusu belirlendi.
- [ ] Kullanılan veri türleri ve erişim gereksinimleri belgelendi.
- [ ] Modülün kendi kimlik doğrulama ve yetkilendirme kontrolleri değerlendirildi.
- [ ] Yayında kullanılacak adresin doğru olduğu doğrulandı.

## B. Portal kaydı

`assets/js/modules.js` dosyasına kayıt eklenirken:

- [ ] `id` benzersiz ve küçük harfli.
- [ ] `name` kısa ve anlaşılır.
- [ ] `description` modülün amacını doğru anlatıyor.
- [ ] `icon` mevcut kart tasarımına uygun.
- [ ] Testler tamamlanana kadar `status` değeri `planned`.
- [ ] Yalnızca yayın doğrulandıktan sonra `status: "active"` yapılır.
- [ ] `url` yalnızca doğrulanmış HTTPS adresidir.
- [ ] Kullanılmayan veya test edilmemiş adres etkinleştirilmez.

## C. PR ve test

- [ ] Değişiklik ayrı bir dalda yapıldı.
- [ ] PR yalnızca gerekli dosyaları içeriyor.
- [ ] Ana sayfa açılıyor.
- [ ] Yeni kart doğru başlık ve açıklamayı gösteriyor.
- [ ] Aktif modül bağlantısı doğru hedefe gidiyor.
- [ ] Planlanan modül bağlantı oluşturmuyor.
- [ ] Mevcut Eğitim Modülü bağlantısı çalışıyor.
- [ ] Mobil görünüm kontrol edildi.
- [ ] Tarayıcı konsolunda kritik hata yok.
- [ ] PR incelendi ve açık onayla birleştirildi.

## D. Yayın sonrası

- [ ] GitHub Pages dağıtımı tamamlandı.
- [ ] Canlı portal yeniden yüklendi ve kontrol edildi.
- [ ] Yeni modül bağlantısı canlı ortamda test edildi.
- [ ] Geri dönüş için önceki çalışan sürüm/commit belirlendi.

## Önemli

Yeni modülün portala eklenmesi, mevcut Eğitim Modülü deposunda değişiklik yapılmasını gerektirmez. Her modül kendi deposunda bağımsız kalır.
