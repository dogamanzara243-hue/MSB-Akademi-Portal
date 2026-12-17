# Modül Yönetimi ve Değişiklik Güvenliği

## Amaç

Bu belge, MSB Akademi Portalı'na yeni modül eklenirken veya mevcut modül kaydı güncellenirken ana portalın ve bağımsız modüllerin korunmasını sağlar.

## Değişmez mimari kurallar

1. Her modül kendi GitHub deposunda ve kendi yayın adresinde kalır.
2. Ana portal modüllerin uygulama kodunu, veritabanını veya kullanıcı kayıtlarını barındırmaz.
3. Mevcut Eğitim Modülü `dogamanzara243-hue/Mst-Academi` bağımsızdır; açık talep ve ayrı inceleme olmadan bu depoda değişiklik yapılmaz.
4. Portalda yalnızca doğrulanmış HTTPS adresi ve `active` durumu bulunan modül bağlantı olarak gösterilir.
5. Planlanan modüller pasif kalır; çalışmayan veya henüz doğrulanmamış adresler etkinleştirilmez.
6. İlk sürümde merkezi giriş, ortak veritabanı, API anahtarı veya gizli bilgi portal JavaScript dosyalarına eklenmez.
7. Her değişiklik ayrı bir dalda hazırlanır ve ana dala PR incelemesi olmadan doğrudan gönderilmez.

## Değişiklik süreci

1. Değişikliğin amacı ve etkilenecek dosyalar belirlenir.
2. Yeni bir dal açılır; `main` üzerinde doğrudan çalışma yapılmaz.
3. Mümkün olan en küçük değişiklik yapılır. İlgisiz dosyalar değiştirilmez.
4. Değişiklik özeti ve test adımları PR açıklamasına yazılır.
5. PR önizlemesi ve dosya farkı incelenir.
6. Testler başarılıysa ve onay verilirse PR birleştirilir.
7. GitHub Pages yayını kontrol edilir; sorun varsa geri dönüş uygulanır.

## Yayın öncesi kontrol

- Ana sayfa yükleniyor mu?
- CSS ve JavaScript dosyaları doğru yükleniyor mu?
- Eğitim Modülü bağlantısı doğru adrese gidiyor mu?
- Planlanan modüller tıklanabilir değil mi?
- Mobil görünümde taşma veya okunabilirlik sorunu var mı?
- Tarayıcı konsolunda kritik JavaScript hatası var mı?
- Yeni değişiklik mevcut modül kayıtlarını veya bağlantıları bozuyor mu?

## Geri dönüş prosedürü

Yayından sonra kritik hata görülürse:
1. Yeni özellik eklemeyi durdurun.
2. Sorunun hangi PR/commit ile geldiğini belirleyin.
3. Önceki çalışan sürüme GitHub üzerinden geri dönün veya hatalı PR için `revert` PR oluşturun.
4. Geri dönüşten sonra ana sayfa ve Eğitim Modülü bağlantısını tekrar test edin.
5. Hatanın nedeni ve alınan önlem kayıt altına alınmadan aynı değişikliği yeniden yayınlamayın.

## Güvenlik sınırları

- Gizli anahtar, parola, erişim belirteci veya kişisel veri statik dosyalara yazılmaz.
- Merkezi kimlik doğrulama ve rol/yetki sistemi, ayrı güvenlik tasarımı ve sunucu tarafı doğrulama olmadan eklenmez.
- Dış bağlantılar yeni sekmede açılırken `noopener noreferrer` kullanılır.
- Modülün yalnızca portalda görünmesi, o modüle erişim yetkisi verildiği anlamına gelmez. Yetkilendirme ilgili modülün kendi güvenliğinde yapılır.

## Kapsam dışı

Bu belge herhangi bir modülün kodunu, veritabanını, oturum sistemini veya yayın ayarlarını değiştirmez.
