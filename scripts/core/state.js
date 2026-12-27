
/* =========================================
   ASCEND — APPLICATION STATE
   File: scripts/core/state.js
========================================= */

/* -----------------------------------------
   DEFAULT STATE
----------------------------------------- */

function createDefaultState() {
    return {
        application: {
            currentScreen: "home",
            isInitialized: false
        },

        user: {
            name: "",
            photo: "",
            bio: ""
        },

        motion: {
            activities: [],
            workouts: [],
            workoutPlans: []
        },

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

        fortune: {
            balance: 0,
            transactions: [],
            savingsGoals: [],
            budget: {}
        },

        rhythm: {
            schedule: [],
            upcoming: [],
            selectedDate: null
        }
    };
}


/* -----------------------------------------
   SHARED APPLICATION STATE
----------------------------------------- */

const AppState = createDefaultState();


/* -----------------------------------------
   INTERNAL HELPERS
----------------------------------------- */

function isPlainObject(value) {
    return (
        value !== null &&
        typeof value === "object" &&
        !Array.isArray(value)
    );
}


function matchesStateType(expected, value) {
    if (Array.isArray(expected)) {
        return Array.isArray(value);
    }

    if (isPlainObject(expected)) {
        return isPlainObject(value);
    }

    if (expected === null) {
        return value === null;
    }

    return typeof value === typeof expected;
}


function cloneStateValue(value) {
    if (Array.isArray(value)) {
        return value.map(item => cloneStateValue(item));
    }

    if (isPlainObject(value)) {
        const result = {};

        Object.keys(value).forEach(key => {
            result[key] = cloneStateValue(value[key]);
        });

        return result;
    }

    return value;
}


/* -----------------------------------------
   GET STATE
----------------------------------------- */

function getState(section) {
    if (section === undefined) {
        return AppState;
    }

    if (!Object.prototype.hasOwnProperty.call(AppState, section)) {
        console.error(`AppState: Unknown section "${section}".`);
        return undefined;
    }

    return AppState[section];
}


/* -----------------------------------------
   SET STATE PROPERTY
----------------------------------------- */

function setState(section, property, value) {
    if (!Object.prototype.hasOwnProperty.call(AppState, section)) {
        console.error(`AppState: Unknown section "${section}".`);
        return false;
    }

    const sectionState = AppState[section];

    if (!Object.prototype.hasOwnProperty.call(sectionState, property)) {
        console.error(
            `AppState: Unknown property "${property}" in "${section}".`
        );
        return false;
    }

    const expectedValue = sectionState[property];

    if (!matchesStateType(expectedValue, value)) {
        console.error(
            `AppState: Invalid value type for "${section}.${property}".`
        );
        return false;
    }

    sectionState[property] = value;

    if (typeof emitEvent === "function") {
        emitEvent("state:changed", {
            section,
            property,
            value
        });
    }

    return true;
}


/* -----------------------------------------
   UPDATE MULTIPLE PROPERTIES
----------------------------------------- */

function updateState(section, updates) {
    if (!Object.prototype.hasOwnProperty.call(AppState, section)) {
        console.error(`AppState: Unknown section "${section}".`);
        return false;
    }

    if (!isPlainObject(updates)) {
        console.error("AppState: Updates must be an object.");
        return false;
    }

    const sectionState = AppState[section];
    const properties = Object.keys(updates);

    // Validate every property before changing anything.
    for (const property of properties) {
        if (!Object.prototype.hasOwnProperty.call(sectionState, property)) {
            console.error(
                `AppState: Unknown property "${property}" in "${section}".`
            );
            return false;
        }

        if (!matchesStateType(sectionState[property], updates[property])) {
            console.error(
                `AppState: Invalid value type for "${section}.${property}".`
            );
            return false;
        }
    }

    Object.assign(sectionState, updates);

    if (typeof emitEvent === "function") {
        emitEvent("state:changed", {
            section,
            updates
        });
    }

    return true;
}


/* -----------------------------------------
   RESET STATE
----------------------------------------- */

function resetState() {
    const defaults = createDefaultState();

    function restoreObject(target, source) {
        Object.keys(target).forEach(key => {
            if (!Object.prototype.hasOwnProperty.call(source, key)) {
                delete target[key];
            }
        });

        Object.keys(source).forEach(key => {
            const defaultValue = source[key];
            const currentValue = target[key];

            if (
                isPlainObject(defaultValue) &&
                isPlainObject(currentValue)
            ) {
                restoreObject(currentValue, defaultValue);
            } else if (
                Array.isArray(defaultValue) &&
                Array.isArray(currentValue)
            ) {
                currentValue.splice(
                    0,
                    currentValue.length,
                    ...cloneStateValue(defaultValue)
                );
            } else {
                target[key] = cloneStateValue(defaultValue);
            }
        });
    }

    Object.keys(defaults).forEach(section => {
        restoreObject(AppState[section], defaults[section]);

        if (typeof emitEvent === "function") {
            emitEvent("state:changed", {
                section,
                updates: AppState[section],
                reset: true
            });
        }
    });

    return true;
}


/* -----------------------------------------
   INITIALIZE STATE
----------------------------------------- */

function initializeState() {
    AppState.application.isInitialized = true;

    return true;
}
