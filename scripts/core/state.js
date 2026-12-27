
/* =========================================
   ASCEND — CORE STATE
   Central application state management
========================================= */

const AppState = {

  // APPLICATION
  application: {
    currentScreen: "home",
    isInitialized: false
  },

  // USER PROFILE
  user: {
    name: "",
    photo: "",
    bio: ""
  },

  // MOTION
  motion: {
    activities: [],
    workouts: [],
    workoutPlans: []
  },

  // NOURISH
  nourish: {
    meals: [],
    recipes: [],
    nutritionGoals: {
      calories: 0,
      protein: 0,
      carbohydrates: 0,
      fats: 0
    }
  },

  // FORTUNE
  fortune: {
    balance: 0,
    transactions: [],
    savingsGoals: [],
    budget: {}
  },

  // RHYTHM
  rhythm: {
    schedule: [],
    upcoming: [],
    selectedDate: null
  }

};


/* =========================================
   GET STATE
========================================= */

function getState(section) {

  if (!section) {
    return AppState;
  }

  if (!Object.prototype.hasOwnProperty.call(AppState, section)) {
    console.warn(`ASCEND: Unknown section "${section}"`);
    return undefined;
  }

  return AppState[section];

}


/* =========================================
   SET STATE
========================================= */

function setState(section, property, value) {

  if (
    !Object.prototype.hasOwnProperty.call(AppState, section) ||
    typeof AppState[section] !== "object" ||
    AppState[section] === null ||
    !Object.prototype.hasOwnProperty.call(AppState[section], property)
  ) {
    console.warn(`ASCEND: Invalid state property "${section}.${property}"`);
    return false;
  }

  AppState[section][property] = value;

  if (typeof emitEvent === "function") {
    emitEvent("state:changed", {
      section,
      property,
      value
    });
  }

  return true;

}


/* =========================================
   UPDATE STATE
========================================= */

function updateState(section, updates) {

  if (
    !Object.prototype.hasOwnProperty.call(AppState, section) ||
    typeof AppState[section] !== "object" ||
    AppState[section] === null ||
    !updates ||
    typeof updates !== "object" ||
    Array.isArray(updates)
  ) {
    console.warn(`ASCEND: Cannot update section "${section}"`);
    return false;
  }

  const invalidProperty = Object.keys(updates).find(
    property => !Object.prototype.hasOwnProperty.call(AppState[section], property)
  );

  if (invalidProperty) {
    console.warn(`ASCEND: Unknown property "${section}.${invalidProperty}"`);
    return false;
  }

  Object.assign(AppState[section], updates);

  if (typeof emitEvent === "function") {
    emitEvent("state:changed", {
      section,
      updates
    });
  }

  return true;

}


/* =========================================
   RESET STATE
========================================= */

function resetState() {

  AppState.application.currentScreen = "home";
  AppState.application.isInitialized = false;

}


/* =========================================
   INITIALIZE STATE
========================================= */

function initializeState() {

  AppState.application.isInitialized = true;

  console.log("ASCEND: State initialized.");

}
