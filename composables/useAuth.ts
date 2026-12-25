// Sayfaların ve bileşenlerin giriş durumuna tek yerden erişmesi için
export function useAuth() {
  const store = useAuthStore()
  const { user } = storeToRefs(store)
  const isLoggedIn = computed(() => user.value !== null)

  return {
    user,
    isLoggedIn,
    login: store.login,
    register: store.register,
    logout: store.logout,
    resetPassword: store.resetPassword,
  }
}
