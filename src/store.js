class Store {
    constructor() {
        this.data = new Map(); // Bellekteki ana depomuz
    }

    // SET komutu için
    set(key, value) {
        this.data.set(key, value);
        return true;
    }

    // GET komutu için
    get(key) {
        // Map.get() adresi bulur ve değeri döner
        return this.data.get(key) || null;
    }

    // EXISTS komutu için (Senin bahsettiğin adresten kontrol)
    has(key) {
        return this.data.has(key);
    }

    // DEL komutu için
    del(key) {
        return this.data.delete(key);
    }
}

module.exports = Store;