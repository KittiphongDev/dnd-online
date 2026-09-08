class Storage {
    static save(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (e) {
            console.error('Error saving to local storage', e);
        }
    }

    static load(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Error loading from local storage', e);
            return defaultValue;
        }
    }

    static remove(key) {
        localStorage.removeItem(key);
    }
    
    static clearAll() {
        localStorage.clear();
    }
}
