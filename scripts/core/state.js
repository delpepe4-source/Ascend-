
/* =========================================
   ASCEND — CORE STATE
   Central application state management
========================================= */

const AppState = {

  // Application
  currentScreen: "home",
  isInitialized: false,

  // User Profile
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

  return AppState[section];

}


/* =========================================
   SET STATE
========================================= */

function setState(section, property, value) {

  if (
    !Object.prototype.hasOwnProperty.call(AppState, section)
  ) {
    console.warn(`ASCEND: Unknown section "${section}"`);
    return false;
  }

  if (
    typeof AppState[section] !== "object" ||
    AppState[section] === null
  ) {
    console.warn(`ASCEND: Invalid section "${section}"`);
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

  AppState.currentScreen = "home";
  AppState.isInitialized = false;

}


/* =========================================
   INITIALIZE STATE
========================================= */

function initializeState() {

  AppState.isInitialized = true;

  console.log("ASCEND: State initialized.");

}

