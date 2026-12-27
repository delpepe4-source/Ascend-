
/* ========================================
   ASCEND - EXERCISE CACHE
   IndexedDB storage for exercise data
   and downloaded illustrations
======================================== */

const ExerciseCache = (() => {

    const DB_NAME = "ascend-exercise-cache";
    const DB_VERSION = 1;

    const memory = {
        records: new Map(),
        images: new Map()
    };

    let databasePromise = null;

    function openDatabase() {

        if (!("indexedDB" in window)) {
            return Promise.resolve(null);
        }

        if (databasePromise) {
            return databasePromise;
        }

        databasePromise = new Promise((resolve, reject) => {

            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onupgradeneeded = () => {

                const db = request.result;

                if (!db.objectStoreNames.contains("records")) {
                    db.createObjectStore("records");
                }

                if (!db.objectStoreNames.contains("images")) {
                    db.createObjectStore("images");
                }
            };

            request.onsuccess = () => resolve(request.result);

            request.onerror = () => {
                databasePromise = null;
                reject(request.error);
            };

        });

        return databasePromise;
    }

    async function getValue(storeName, key) {

        try {

            const db = await openDatabase();

            if (!db) {
                return memory[storeName].get(key) || null;
            }

            return await new Promise((resolve, reject) => {

                const transaction = db.transaction(storeName, "readonly");
                const request = transaction.objectStore(storeName).get(key);

                request.onsuccess = () => resolve(request.result || null);
                request.onerror = () => reject(request.error);

            });

        } catch (error) {

            console.warn("ASCEND: Cache read failed.", error);
            return memory[storeName].get(key) || null;

        }
    }

    async function setValue(storeName, key, value) {

        memory[storeName].set(key, value);

        try {

            const db = await openDatabase();

            if (!db) return false;

            await new Promise((resolve, reject) => {

                const transaction = db.transaction(storeName, "readwrite");

                transaction.objectStore(storeName).put(value, key);

                transaction.oncomplete = resolve;
                transaction.onerror = () => reject(transaction.error);
                transaction.onabort = () => reject(transaction.error);

            });

            return true;

        } catch (error) {

            console.warn("ASCEND: Cache storage failed.", error);
            return false;

        }
    }

    async function getJSON(key, url) {

        try {

            const response = await fetch(url, {
                cache: "no-cache"
            });

            if (!response.ok) {
                throw new Error("Exercise data request failed: " + response.status);
            }

            const data = await response.json();

            await setValue("records", key, data);

            return data;

        } catch (error) {

            const cached = await getValue("records", key);

            if (cached) {
                console.warn("ASCEND: Using cached exercise data.");
                return cached;
            }

            throw error;

        }
    }

    async function getImage(path, url) {

        const cached = await getValue("images", path);

        if (cached) {
            return URL.createObjectURL(cached);
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Exercise image download failed: " + path);
        }

        const blob = await response.blob();

        await setValue("images", path, blob);

        return URL.createObjectURL(blob);
    }

    async function getStats() {

        const db = await openDatabase();

        if (!db) {
            return {
                imageCount: memory.images.size,
                dataCached: memory.records.size > 0
            };
        }

        return new Promise((resolve, reject) => {

            const transaction = db.transaction(
                ["records", "images"],
                "readonly"
            );

            const recordsRequest = transaction
                .objectStore("records")
                .count();

            const imagesRequest = transaction
                .objectStore("images")
                .count();

            transaction.oncomplete = () => {

                resolve({
                    imageCount: imagesRequest.result,
                    dataCached: recordsRequest.result > 0
                });

            };

            transaction.onerror = () => reject(transaction.error);

        });
    }

    return {
        getJSON,
        getImage,
        getStats
    };

})();

window.ExerciseCache = ExerciseCache;
