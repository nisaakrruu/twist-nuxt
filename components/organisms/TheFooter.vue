<script setup lang="ts">
const { data: categories } = useCategories()

const categoryLinks = computed(() =>
  (categories.value ?? []).slice(0, 6).map((c) => ({ label: c.name, to: `/category/${c.slug}` })),
)

const shopLinks = [{ label: 'Sepetim', to: '/cart' }]
</script>

<template>
  <footer class="footer">
    <div class="footer__groups">
      <FooterLinkGroup title="Kategoriler" :links="categoryLinks" />
      <FooterLinkGroup title="Alışveriş" :links="shopLinks" />
    </div>
    <p class="footer__copy">© 2026 Twist Klon Projesi. Ders ödevi amacıyla hazırlanmıştır.</p>
  </footer>
</template>

<style scoped>
.footer { padding: var(--space-5); border-top: 1px solid var(--color-border); background: #f7f7f7; }
.footer__groups { display: flex; flex-wrap: wrap; gap: var(--space-5); margin-bottom: var(--space-4); }
.footer__copy { font-size: 12px; color: var(--color-muted); }
@media (max-width: 700px) { .footer { padding: var(--space-4) var(--space-3); } }
</style>
