export const useAuth = () => {
    const user = useState<{ phone?: string; } | null>('user', () => null)

    const isLoggedIn = computed(() => !!user?.value?.phone)

    function setUserPhone(phone: string) {
        user.value = {phone};
        if (import.meta.client) {
            localStorage.setItem('userPhone', phone);
        }
    }

    if (import.meta.client && !user.value) {
        const saved = localStorage.getItem('userPhone');
        if (saved) {
            user.value = {phone: saved};
        }
    }
    return {user, isLoggedIn, setUserPhone};
}
