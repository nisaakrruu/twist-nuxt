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
| 9 | Express API ve veri | PDF'teki gereksinimlere göre Express API, tipler ve örnek veri üret. | Kod önce test edilerek verildi. Uçları tarayıcıdan elle denedim, hatalı sort ve olmayan ürün için hata yanıtlarını kontrol ettim. |