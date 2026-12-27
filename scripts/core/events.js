
/* =========================================
   ASCEND — EVENT SYSTEM
   File: scripts/core/events.js
========================================= */

const AppEvents = {};

/* -----------------------------------------
   REGISTER EVENT LISTENER
----------------------------------------- */

function onEvent(eventName, callback) {
    if (typeof eventName !== "string" || !eventName.trim()) {
        console.error("AppEvents: Invalid event name.");
        return () => {};
    }

    if (typeof callback !== "function") {
        console.error("AppEvents: Callback must be a function.");
        return () => {};
    }

    if (!AppEvents[eventName]) {
        AppEvents[eventName] = [];
    }

    // Prevent the same callback from being registered twice.
    if (AppEvents[eventName].includes(callback)) {
        return () => offEvent(eventName, callback);
    }

    AppEvents[eventName].push(callback);

    // Return an unsubscribe function.
    return () => offEvent(eventName, callback);
}


/* -----------------------------------------
   EMIT EVENT
----------------------------------------- */

function emitEvent(eventName, data = null) {
    const listeners = AppEvents[eventName];

    if (!listeners || listeners.length === 0) {
        return false;
    }

    // Use a copy so listeners can safely unsubscribe
    // while an event is being processed.
    const activeListeners = listeners.slice();

    activeListeners.forEach(callback => {
        try {
            callback(data);
        } catch (error) {
            console.error(
                `AppEvents: Error in listener for "${eventName}".`,
                error
            );
        }
    });

    return true;
}


/* -----------------------------------------
   REMOVE EVENT LISTENER
----------------------------------------- */

function offEvent(eventName, callback) {
    const listeners = AppEvents[eventName];

    if (!listeners || !Array.isArray(listeners)) {
        return false;
    }

    const index = listeners.indexOf(callback);

    if (index === -1) {
        return false;
    }

    listeners.splice(index, 1);

    if (listeners.length === 0) {
        delete AppEvents[eventName];
    }

    return true;
}


/* -----------------------------------------
   CLEAR ONE EVENT
----------------------------------------- */

function clearEvent(eventName) {
    if (!AppEvents[eventName]) {
        return false;
    }

    delete AppEvents[eventName];

    return true;
}


/* -----------------------------------------
   CLEAR ALL EVENTS
----------------------------------------- */

function clearAllEvents() {
    Object.keys(AppEvents).forEach(eventName => {
        delete AppEvents[eventName];
    });

    return true;
}


/* -----------------------------------------
   CHECK EVENT LISTENERS
----------------------------------------- */

function hasEventListeners(eventName) {
    const listeners = AppEvents[eventName];

    return Array.isArray(listeners) && listeners.length > 0;
}


/* -----------------------------------------
   INITIALIZE EVENT SYSTEM
----------------------------------------- */

function initializeEvents() {
    // Important:
    // Initialization must never clear registered listeners.
    // Only clearEvent() and clearAllEvents() should do that.

    console.log("ASCEND: Event system initialized.");

    return true;
}
