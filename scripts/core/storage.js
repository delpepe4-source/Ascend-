
/* =========================================
   ASCEND — CORE STORAGE
   Local data persistence
   File: scripts/core/storage.js
========================================= */

const STORAGE_PREFIX = "ascend_";


/* =========================================
   INTERNAL HELPERS
========================================= */

function isStoragePlainObject(value) {
    return (
        value !== null &&
        typeof value === "object" &&
        !Array.isArray(value)
    );
}


function cloneStorageValue(value) {
    if (Array.isArray(value)) {
        return value.map(item => cloneStorageValue(item));
    }

    if (isStoragePlainObject(value)) {
        const result = {};

        Object.keys(value).forEach(key => {
            result[key] = cloneStorageValue(value[key]);
        });

        return result;
    }

    return value;
}


/* =========================================
   SAVE DATA
========================================= */

function saveData(key, value) {
    try {
        const serializedData = JSON.stringify(value);

        localStorage.setItem(
            STORAGE_PREFIX + key,
            serializedData
        );

        return true;

    } catch (error) {
        console.error("ASCEND: Failed to save data.", error);
        return false;
    }
}


/* =========================================
   LOAD DATA
========================================= */

function loadData(key, defaultValue = null) {
    try {
        const storedData = localStorage.getItem(
            STORAGE_PREFIX + key
        );

        if (storedData === null) {
            return defaultValue;
        }

        return JSON.parse(storedData);

    } catch (error) {
        console.error("ASCEND: Failed to load data.", error);
        return defaultValue;
    }
}


/* =========================================
   REMOVE DATA
========================================= */

function removeData(key) {
    try {
        localStorage.removeItem(
            STORAGE_PREFIX + key
        );

        return true;

    } catch (error) {
        console.error("ASCEND: Failed to remove data.", error);
        return false;
    }
}


/* =========================================
   CLEAR ALL ASCEND DATA
========================================= */

function clearAllData() {
    try {
        const keysToRemove = [];

        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);

            if (key && key.startsWith(STORAGE_PREFIX)) {
                keysToRemove.push(key);
            }
        }

        keysToRemove.forEach(key => {
            localStorage.removeItem(key);
        });

        return true;

    } catch (error) {
        console.error("ASCEND: Failed to clear data.", error);
        return false;
    }
}


/* =========================================
   CREATE PERSISTENT STATE
========================================= */

function createPersistentState() {
    const persistentState = {};

    Object.keys(AppState).forEach(section => {
        // Application flags are temporary runtime state.
        if (section === "application") {
            return;
        }

        persistentState[section] = cloneStorageValue(
            AppState[section]
        );
    });

    return persistentState;
}


/* =========================================
   SAVE APPLICATION STATE
========================================= */

function saveAppState() {
    if (typeof AppState === "undefined") {
        console.warn("ASCEND: AppState is unavailable.");
        return false;
    }

    return saveData(
        "app_state",
        createPersistentState()
    );
}


/* =========================================
   SAFELY RESTORE OBJECT DATA
========================================= */

function restoreStorageObject(target, saved) {
    if (
        !isStoragePlainObject(target) ||
        !isStoragePlainObject(saved)
    ) {
        return false;
    }

    let restored = false;

    Object.keys(saved).forEach(property => {
        // Only restore properties that exist in the
        // current application's default state.
        if (!Object.prototype.hasOwnProperty.call(target, property)) {
            return;
        }

        const currentValue = target[property];
        const savedValue = saved[property];

        if (Array.isArray(currentValue)) {
            if (Array.isArray(savedValue)) {
                target[property] = cloneStorageValue(savedValue);
                restored = true;
            }

            return;
        }

        if (isStoragePlainObject(currentValue)) {
            if (isStoragePlainObject(savedValue)) {
                if (restoreStorageObject(currentValue, savedValue)) {
                    restored = true;
                }
            }

            return;
        }

        if (currentValue === null) {
            if (savedValue === null) {
                target[property] = null;
                restored = true;
            }

            return;
        }

        if (
            savedValue !== null &&
            typeof savedValue === typeof currentValue
        ) {
            target[property] = savedValue;
            restored = true;
        }
    });

    return restored;
}


/* =========================================
   RESTORE APPLICATION STATE
========================================= */

function restoreAppState() {
    if (typeof AppState === "undefined") {
        console.warn("ASCEND: AppState is unavailable.");
        return false;
    }

    const savedState = loadData("app_state");

    if (!isStoragePlainObject(savedState)) {
        return false;
    }

    let restoredAnySection = false;

    Object.keys(AppState).forEach(section => {
        // Never restore temporary application flags.
        if (section === "application") {
            return;
        }

        if (
            !Object.prototype.hasOwnProperty.call(savedState, section) ||
            !isStoragePlainObject(savedState[section])
        ) {
            return;
        }

        const restored = restoreStorageObject(
            AppState[section],
            savedState[section]
        );

        if (!restored) {
            return;
        }

        restoredAnySection = true;

        // Notify modules that this section has been restored.
        if (typeof emitEvent === "function") {
            emitEvent("state:changed", {
                section,
                updates: AppState[section],
                restored: true
            });
        }
    });

    return restoredAnySection;
}


/* =========================================
   STORAGE STATUS
========================================= */

function isStorageAvailable() {
    try {
        const testKey = STORAGE_PREFIX + "test";

        localStorage.setItem(testKey, "available");
        localStorage.removeItem(testKey);

        return true;

    } catch (error) {
        return false;
    }
}
