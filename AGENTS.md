# AGENTS.md — Yapay Zeka Ajanı Kuralları

Bu dosya, projede çalışan yapay zeka araçlarının uyması gereken kuralları içerir.

## Proje
Twist (twist.com.tr) e-ticaret sitesinin eğitim amaçlı ön yüz klonu. Web Programlama dersi dönem projesi.

## Teknoloji yığını
- Nuxt 3 (Nuxt 4 kullanılmaz), Vue 3 Composition API
- TypeScript (`strict: true`)
- Pinia (global durum)
- Express (yerel JSON API, `server-api/`)
- Firebase Authentication + Firestore (kullanıcıya özel veri)

## Kodlama kuralları
- Tüm bileşenler `<script setup lang="ts">` ile yazılır. Options API kullanılmaz.
- Açık `any` kullanımı yasaktır. Tipler `types/` klasöründe tutulur.
- Bileşen dosyaları PascalCase (`ProductCard.vue`), composable'lar `useXxx.ts`, store'lar `xxx.ts`.
- Stiller `assets/css/main.css` içindeki CSS değişkenlerini kullanır, sabit renk yazılmaz.

## Atomic Design kuralları
- **Atom:** Tek sorumlu, store veya API çağrısı içermez.
- **Molecule:** Birkaç atomun birleşimi. Yalnızca prop/emit ile çalışır, store'a erişmez.
- **Organism:** Bağımsız arayüz bölümü. Composable veya store kullanabilir.
- **Template (`layouts/`):** Sadece yerleşim ve slot, veri içermez.
- **Page (`pages/`):** Veriyi çeker (`useAsyncData` / `useFetch`), organism'leri birleştirir.
- Bağımlılık yönü yalnızca yukarıya doğrudur: atom molecule'ü, molecule organism'i içe aktaramaz.

## Yapılmaması gerekenler
- Gizli anahtar, Firebase yapılandırması veya `.env` içeriği koda ve ajan bağlamına konmaz.
- Hedef sitenin logosu, fotoğrafları ve metinleri kopyalanmaz. Yer tutucu görsel ve örnek veri kullanılır.
- Hedef sitenin gerçek API'lerine istek atılmaz.
- `json-server` gibi hazır API araçları kullanılmaz.
- Çalıştırılıp test edilmemiş kod commit edilmez.
- Tek seferde büyük commit atılmaz, değişiklikler anlamlı parçalara bölünür.

## Çalışma düzeni
- Büyük özelliklerde önce plan çıkarılır, gözden geçirilir, sonra kod yazılır.
- Ajanın ürettiği her kod öğrenci tarafından okunur, anlaşılır ve doğrulanır.
- Önemli istemler ve sonuçlar `AI-LOG.md` dosyasına kaydedilir.