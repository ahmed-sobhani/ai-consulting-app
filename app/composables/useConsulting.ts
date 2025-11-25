export const useConsulting = () => {
    const initialMessage = useState<string | null>('consulting.initialMessage', () => null);
    return {initialMessage};
}
