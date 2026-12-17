# Yapay Zekâ Modülü — Gereksinim Taslağı

## 1. Amaç ve kapsam

Yapay Zekâ Modülü, MSB Akademi kapsamındaki eğitim faaliyetlerine kaynak temelli öğrenme desteği sunan bağımsız bir uygulama olarak tasarlanacaktır. Kullanıcıların eğitim konularını anlamasına, ders materyallerinde arama yapmasına, çalışma planı oluşturmasına ve kaynakları takip etmesine yardımcı olur.

Bu modül bir karar veya emir sistemi değildir. Kurumsal görev, operasyon, personel veya güvenlik kararlarının yerine geçmez.

## 2. Mimari sınırlar

- Modül ayrı bir GitHub deposunda geliştirilir ve ayrı bir HTTPS adresinde yayımlanır.
- Merkezi portal yalnızca doğrulanmış modül bağlantısını gösterir.
- İlk sürümde portal ile ortak veritabanı veya merkezi oturum açma kurulmaz.
- Yapay zekâ sağlayıcı anahtarları tarayıcı koduna veya herkese açık depoya konulmaz; yalnızca sunucu tarafında güvenli sır olarak tutulur.
- Eğitim Modülü deposu değiştirilmez.
- Entegrasyonlar ve veri paylaşımı ayrıca onaylanmadan etkinleştirilmez.

## 3. Hedef kullanıcılar

- Eğitim alan personel
- Eğitmenler ve içerik hazırlayan yetkili kullanıcılar
- İlerleyen aşamada, yetkisi tanımlanmış içerik yöneticileri

İlk prototipte gerçek personel verisi kullanılmaz. Testler sentetik veya kamuya açık örnek içerikle yapılır.

## 4. Temel kullanım senaryoları

1. Kullanıcı bir eğitim konusunu sade, orta veya ileri seviyede açıklatır.
2. Kullanıcı yüklenmiş/onaylanmış ders kaynakları içinde soru sorar.
3. Sistem yanıtın dayandığı belgeyi ve mümkünse sayfa/bölüm bilgisini gösterir.
4. Kullanıcı konu özeti, kavram sözlüğü veya çalışma soruları oluşturur.
5. Eğitmen, taslak eğitim içeriğini gözden geçirip düzenler.
6. Sistem yeterli kaynak bulamazsa bunu açıkça belirtir; kaynak uydurmaz.

## 5. MVP — İlk sürümde bulunması gerekenler

- Türkçe soru-cevap arayüzü.
- Onaylı kaynaklardan arama ve kaynak temelli yanıt üretimi (RAG).
- Yanıt içinde kaynak adı ve sayfa/bölüm atfı.
- Kaynak bulunamadığında belirsizlik bildirimi.
- Konu özeti ve terim açıklama modu.
- Kullanıcının yanıtı hatalı/yararsız olarak işaretleyebilmesi.
- Temel hata kaydı ve kullanım ölçümü; mümkün olan en az kişisel veri.
- Mobil uyumlu arayüz.
- Yönetici için kaynak ekleme/çıkarma ve indeks yenileme süreci.

## 6. Sonraki sürümlere bırakılacaklar

- Kullanıcıya özel öğrenme geçmişi ve kişiselleştirilmiş öneriler.
- Sınav/quiz sistemine doğrudan entegrasyon.
- Sesli etkileşim ve video üretimi.
- Merkezi SSO ve rol senkronizasyonu.
- Harici uygulamalarla otomatik veri alışverişi.

Bu özellikler ilk sürüm kapsamına alınmayacaktır.

## 7. Kaynak ve içerik ilkeleri

- Yalnızca kullanım hakkı ve güncelliği kontrol edilmiş, yetkili veya açıkça kullanılabilir kaynaklar sisteme alınır.
- Her kaynak için başlık, kurum/yazar, sürüm/tarih, erişim sınıfı ve kullanım hakkı bilgisi tutulur.
- Yanıtlar kaynak içeriği ile modelin genel açıklamasını birbirinden ayırır.
- Kaynakta bulunmayan özel prosedür, mevzuat hükmü veya sayısal bilgi kesinmiş gibi sunulmaz.
- Çelişen kaynaklar varsa çelişki belirtilir ve insan incelemesine yönlendirilir.
- Eğitim içeriği yayımlanmadan önce yetkili eğitmen/uzman kontrolünden geçer.

## 8. Güvenlik ve veri koruma

- Gizli, kişisel, operasyonel veya erişim kısıtlı veriler açık izin ve uygun güvenlik değerlendirmesi olmadan sisteme yüklenmez.
- Kullanıcı girdileri sağlayıcıya gönderilmeden önce veri sınıflandırma ve maskeleme ihtiyacı değerlendirilir.
- API anahtarları yalnızca sunucu tarafında tutulur.
- Yönetici işlemleri kimlik doğrulama ve yetki kontrolü arkasında olur.
- Yüklenen dosyalar tür, boyut ve kötü amaçlı içerik kontrollerinden geçirilir.
- Günlüklerde parola, token veya gereksiz kişisel veri tutulmaz.
- Saklama süresi, silme ve yedekleme kuralları geliştirme öncesinde belirlenir.
- Üretim ortamına geçmeden önce tehdit modellemesi ve güvenlik testi yapılır.

## 9. Yanıt kalitesi ve insan denetimi

- Sistem kaynaklı yanıt ile öneri/taslak niteliğindeki çıktıyı açıkça ayırır.
- Kritik veya belirsiz konularda kullanıcıyı yetkili eğitmen ya da resmî kaynağa yönlendirir.
- Otomatik üretilen içerik, yetkili onayı olmadan resmî talimat veya kurumsal doküman olarak yayımlanmaz.
- Değerlendirme seti Türkçe, alan terimleri ve kaynak atfı doğruluğunu kapsar.
- Halüsinasyon, yanlış atıf ve erişim kontrolü testleri sürüm öncesi yapılır.

## 10. Başarı ölçütleri

- Kaynak gösterme oranı ve atıfların doğruluğu.
- Kaynakta bulunmayan bilgi üretme oranı.
- Türkçe yanıt kalitesi ve kullanıcı geri bildirimi.
- Yanıt süresi ve sistem kullanılabilirliği.
- Yetkisiz kaynak erişimi veya veri sızıntısı testlerinin sonucu.
- Eğitmenlerin düzeltme/onay yükü.

Sayısal hedefler pilot uygulama ve test verisi görüldükten sonra belirlenir; başlangıçta ölçülmemiş hedefler taahhüt edilmez.

## 11. Uygulama aşamaları

1. Kullanım senaryoları ve veri sınıflandırmasının kurum içinde netleştirilmesi.
2. Kaynak envanteri ve kullanım haklarının doğrulanması.
3. Sentetik/kamuya açık verilerle teknik prototip.
4. Kaynak atfı ve güvenlik testleri.
5. Sınırlı pilot ve eğitmen değerlendirmesi.
6. Onay sonrası kontrollü yayın.
7. Portalda modül kaydının ancak canlı adres doğrulandıktan sonra etkinleştirilmesi.

## 12. Henüz karara bağlanmamış konular

- Kullanılmasına izin verilen kaynak sınıfları ve veri sahipleri.
- Kurumun kabul ettiği yapay zekâ sağlayıcısı ve barındırma modeli.
- Kimlik doğrulama ve yetki gereksinimleri.
- Veri saklama, silme ve denetim politikaları.
- Pilot kullanıcı grubu ve onay sorumluları.
- Bütçe ve işletim maliyeti sınırları.

Bu konular netleşmeden gerçek kurumsal veriyle üretim sistemi kurulmayacaktır.
