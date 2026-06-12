export default {
    set(key: string, val: any) {
        localStorage.setItem(key, JSON.stringify(val));
    },
    get<T>(key: string): T {
        const val = localStorage.getItem(key);
        if (!val) {
            return "" as T;
        }
        try {
            return JSON.parse(val) as T;
        } catch {
            return val as T;
        }

    },
    remove(key: string) {
        localStorage.removeItem(key);
    },
    clear() {
        localStorage.clear();
    },
}