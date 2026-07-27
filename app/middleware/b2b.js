export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return

  const auth = useAuthStore()
  if (!auth.isAuthenticated) {
    return navigateTo('/signin')
  }
  if (!auth.isWholesale && !auth.isAdmin) {
    return navigateTo('/signup/wholesale')
  }
})
