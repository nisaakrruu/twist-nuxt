<template>
  <div class="auth-layout">
    <header class="auth-layout__header">
      <Logo />
    </header>
    <main class="auth-layout__content">
      <slot />
    </main>
    <TheToast />
  </div>
</template>

<style scoped>
.auth-layout { min-height: 100vh; display: flex; flex-direction: column; background: #f7f7f7; }
.auth-layout__header { display: flex; justify-content: center; padding: var(--space-4); }
.auth-layout__content { flex: 1; display: flex; justify-content: center; align-items: flex-start; padding: var(--space-3); }
</style>
