export default defineNuxtRouteMiddleware((to) => {
    if (to.path !== '/consulting-chat') return;

    const {isLoggedIn} = useAuth();
    if (!isLoggedIn.value) {
        return navigateTo('/')
    }
})
