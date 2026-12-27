
/* =========================================
   ASCEND — CORE EVENTS
   Application-wide event communication
========================================= */

const AppEvents = {};


/* =========================================
   SUBSCRIBE TO EVENT
========================================= */

function onEvent(eventName, callback) {

  if (typeof callback !== "function") {
    console.warn("ASCEND: Event callback must be a function.");
    return false;
  }

  if (!AppEvents[eventName]) {
    AppEvents[eventName] = [];
  }

  AppEvents[eventName].push(callback);

  // Return an unsubscribe function
  return function unsubscribe() {
    offEvent(eventName, callback);
  };

}


/* =========================================
   EMIT EVENT
========================================= */

function emitEvent(eventName, data = null) {

  const listeners = AppEvents[eventName];

  if (!listeners || listeners.length === 0) {
    return false;
  }

  listeners.slice().forEach(callback => {

    try {
      callback(data);
    } catch (error) {
      console.error(
        `ASCEND: Error in event "${eventName}".`,
        error
      );
    }

  });

  return true;

}


/* =========================================
   REMOVE EVENT LISTENER
========================================= */

function offEvent(eventName, callback) {

  const listeners = AppEvents[eventName];

  if (!listeners) {
    return false;
  }

  AppEvents[eventName] = listeners.filter(
    listener => listener !== callback
  );

  if (AppEvents[eventName].length === 0) {
    delete AppEvents[eventName];
  }

  return true;

}


/* =========================================
   REMOVE ALL LISTENERS FOR EVENT
========================================= */

function clearEvent(eventName) {

  if (!AppEvents[eventName]) {
    return false;
  }

  delete AppEvents[eventName];

  return true;

}


/* =========================================
   REMOVE ALL EVENT LISTENERS
========================================= */

function clearAllEvents() {

  Object.keys(AppEvents).forEach(eventName => {
    delete AppEvents[eventName];
  });

}


/* =========================================
   CHECK EVENT LISTENERS
========================================= */

function hasEventListeners(eventName) {

  return Boolean(
    AppEvents[eventName] &&
    AppEvents[eventName].length > 0
  );

}


/* =========================================
   INITIALIZE EVENT SYSTEM
========================================= */

function initializeEvents() {

  clearAllEvents();

  console.log("ASCEND: Event system initialized.");

}

