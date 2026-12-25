<template>
  <div class="layout">
    <TheHeader />
    <main class="layout__content">
      <slot />
    </main>
    <TheFooter />
    <TheToast />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.layout__content { flex: 1; }
</style>
