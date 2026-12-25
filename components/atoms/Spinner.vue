<template>
  <span class="spinner" role="status" aria-label="Yükleniyor"></span>
</template>

<style scoped>
.spinner { display: inline-block; width: 24px; height: 24px; border: 2px solid var(--color-border); border-top-color: var(--color-primary); border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
