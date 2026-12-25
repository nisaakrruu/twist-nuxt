# AI-LOG.md — Yapay Zeka Kullanım Günlüğü

Kullanılan araç: Claude (Anthropic) sohbet arayüzü.

| # | Konu | İstem (özet) | Çıktının değerlendirmesi / Elle yapılan düzeltme |
|---|---|---|---|
| 1 | Başlangıç planı | Hocanın "Vue + moleküler bileşen" notuna göre Twist sitesine nereden başlanır? | Atomic Design katmanları ve adım adım plan çıktı. Plan yönlendirici oldu, uygulamayı kendim yaptım. |
| 2 | PowerShell hatası | `npm -v` "running scripts is disabled" hatası verdi. | `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` çözümü işe yaradı. Nedenini (script güvenlik politikası) öğrendim. |
| 3 | Yanlış kurulum seçimi | Vue kurulumunda Router ve Pinia yerine yanlış özellikler seçildi. | Ekran görüntüsünden hatayı fark edip kurulumu iptal ettim ve baştan başlattım. |
| 4 | İlk atom ve molekül | `BaseButton`, `BaseInput`, `SearchBar` yazdırıldı. | Çalıştırıp tarayıcıda test ettim. `defineModel` ve `emit` mantığını anladım. |
| 5 | Parantez hatası | `TheHeader.vue` "Unexpected token" hatası verdi. | Fazladan bir `}` kalmıştı, hata mesajındaki satır numarasından buldum, script bloğunu yeniden yazdım. |
| 6 | Sepet ve favoriler | Pinia store'ları ve `localStorage` ile kalıcılık eklendi. | Sepet ve favori davranışlarını elle test ettim. |
| 7 | Gereksinim analizi | Hocanın PDF'ini verip mevcut projeyi karşılaştırmasını istedim. | Mevcut projenin Nuxt/TypeScript/API/Firebase gereksinimlerini karşılamadığı tespit edildi, yeni bir Nuxt 3 projesine geçmeye karar verdim. |
| 8 | Nuxt sürümü | Yeni projelerin varsayılanı Nuxt 4 olduğu için hangi sürüm kullanılmalı? | PDF'te Nuxt 3 yazdığı için `-t v3` şablonuyla Nuxt 3 kurmaya karar verdim. |
| 9 | Express API ve veri | PDF'teki gereksinimlere göre Express API, tipler ve örnek veri üret. | Kod önce test edilerek verildi. Uçları tarayıcıdan elle denedim, hatalı sort ve olmayan ürün için hata yanıtlarını kontrol ettim.
| 10 | Nuxt'ı API'ye bağlama | Nuxt 3'te useFetch ile Express API'den ürün çeken composable ve sayfa yaz. | Kod önce test projesinde çalıştırıldı (tip denetimi ve sunucu çıktısı). Ürün adlarının sayfa kaynağında geldiğini (SSR) kontrol ettim. API'yi kapatıp hata ve tekrar dene ekranını denedim. |
| 11 | Git e-posta hatası | git push komutu GH007 (özel e-posta adresi) hatası verdi. | Hata mesajını okuyup GitHub'ın noreply adresini git ayarına yazdım ve gönderilmemiş commit'lerin yazar bilgisini düzelttim. .env dosyasının repoya gitmediğini git ls-files ile kontrol ettim. |
| 12 | Tip hatası | useCategories içinde "unknown is not assignable to string" hatası çıktı. | nuxt.config.ts içindeki runtimeConfig bloğunu düzeltip .nuxt klasörünü silerek çözdüm. Nuxt'ın tipleri kendisinin ürettiğini ve eski kalınca hata verdiğini öğrendim. |
| 13 | Ürün detay ve sepet store'u | Nuxt 3'te ürün detay sayfası, sepet ve bildirim store'larını yaz. | Kod önce test projesinde çalıştırıldı. Sepet store'unu ayrı bir testle denedim (aynı ürün farklı beden, miktar 0 olunca silme). Olmayan ürün id'sinin 404 döndürdüğünü kontrol ettim. |
| 14 | Dosya kopyalama hatası | Zip'i sürükleyip bırakınca dosyalar pages klasörünün içine de kopyalandı. | Hata mesajındaki yoldan (pages/pages/...) fark ettim, fazla klasörleri sildim ve .nuxt klasörünü temizledim. Sonrasında zip'i Expand-Archive komutuyla açmaya başladım. |
| 15 | Header, listeleme ve sepet sayfası | Nuxt 3'te header/footer, kategori ve arama sayfası, tarayıcıda çalışan (CSR) sepet sayfası yaz. | Önce test projesinde çalıştırıldı. Sıralamanın fiyata göre doğru çalıştığını, olmayan kategorinin 404 verdiğini ve /cart sayfasının sunucuda boş geldiğini kontrol ettim.