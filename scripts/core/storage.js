
/* =========================================
   ASCEND — CORE STORAGE
   Local data persistence
========================================= */

const STORAGE_PREFIX = "ascend_";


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
   SAVE APPLICATION STATE
========================================= */

function saveAppState() {

  if (typeof AppState === "undefined") {
    console.warn("ASCEND: AppState is unavailable.");
    return false;
  }

  return saveData("app_state", AppState);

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

  if (!savedState || typeof savedState !== "object") {
    return false;
  }

  Object.keys(AppState).forEach(section => {

    if (
      Object.prototype.hasOwnProperty.call(savedState, section) &&
      savedState[section] &&
      typeof savedState[section] === "object" &&
      !Array.isArray(savedState[section])
    ) {

      Object.assign(
        AppState[section],
        savedState[section]
      );

    }

  });

  return true;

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

