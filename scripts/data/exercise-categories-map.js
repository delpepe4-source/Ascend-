
/* ========================================
   ASCEND - EXERCISE CATEGORIES
   Refined exercise classification
======================================== */

const ExerciseCategories = (() => {

    const DEFINITIONS = [
        {
            id: "full-body",
            name: "Full Body Workout",
            description: "Movements that train your upper and lower body together."
        },
        {
            id: "upper-body",
            name: "Upper Body",
            description: "Build strength across your chest, back, shoulders and arms."
        },
        {
            id: "lower-body",
            name: "Lower Body",
            description: "Train your glutes, thighs and lower legs."
        },
        {
            id: "core",
            name: "Core Workout",
            description: "Strengthen your abdominals and obliques."
        },
        {
            id: "flexibility",
            name: "Flexibility & Mobility",
            description: "Improve movement, mobility and flexibility."
        }
    ];

    const UPPER = new Set([
        "chest", "shoulders", "triceps", "biceps",
        "forearms", "lats", "back", "traps",
        "lower_back", "neck"
    ]);

    const LOWER = new Set([
        "glutes", "quads", "hamstrings",
        "calves", "tibialis"
    ]);

    const CORE = new Set([
        "core", "obliques"
    ]);

    const FULL_BODY_PATTERNS = new Set([
        "squat", "hinge", "lunge", "carry", "plyo"
    ]);

    const STRETCH_CATEGORIES = new Set([
        "stretch"
    ]);

    const MOBILITY_EXCLUSIONS = new Set([
        "calf-raises",
        "dumbbell-calf-raise",
        "seated-calf-raise",
        "seated-calf-raise-machine",
        "single-leg-calf-raise",
        "smith-machine-calf-raise",
        "standing-calf-raise-machine"
    ]);

    function primaryMuscles(exercise) {
        return new Set(exercise?.muscles?.primary || []);
    }

    function containsAny(muscles, group) {
        return [...muscles].some(muscle => group.has(muscle));
    }

    function isStretchOrMobility(exercise) {

        return (
            exercise.category === "stretch" ||
            exercise.category === "mobility" ||
            exercise.movementPattern === "stretch" ||
            exercise.movementPattern === "mobility"
        );
    }

    function isStrengthEligible(exercise) {

        if (exercise.isWarmUp === true) return false;

        if (isStretchOrMobility(exercise)) return false;

        return true;
    }

    function getCategoryIdsForExercise(exercise) {

        if (!exercise) return [];

        const muscles = primaryMuscles(exercise);

        const hasUpper = containsAny(muscles, UPPER);
        const hasLower = containsAny(muscles, LOWER);
        const hasCore = containsAny(muscles, CORE);

        const categories = [];

        if (isStrengthEligible(exercise)) {

            if (
                hasUpper &&
                hasLower &&
                ["compound", "conditioning"].includes(exercise.category) &&
                FULL_BODY_PATTERNS.has(exercise.movementPattern)
            ) {
                categories.push("full-body");
            }

            if (hasUpper) {
                categories.push("upper-body");
            }

            if (hasLower) {
                categories.push("lower-body");
            }

            if (hasCore) {
                categories.push("core");
            }
        }

        const isExplicitStretch =
            STRETCH_CATEGORIES.has(exercise.category) ||
            exercise.movementPattern === "stretch";

        const isMobility =
            exercise.category === "mobility" ||
            exercise.movementPattern === "mobility";

        const isExcludedMobility =
            MOBILITY_EXCLUSIONS.has(exercise.id);

        if (
            isExplicitStretch ||
            (
                isMobility &&
                !isExcludedMobility &&
                exercise.isWarmUp !== true
            )
        ) {
            categories.push("flexibility");
        }

        return categories;
    }

    function getByCategory(categoryId) {

        if (!ExerciseLibrary.isReady()) return [];

        if (!DEFINITIONS.some(item => item.id === categoryId)) {
            return [];
        }

        return ExerciseLibrary.getAll()
            .filter(exercise =>
                getCategoryIdsForExercise(exercise)
                    .includes(categoryId)
            )
            .sort((a, b) =>
                a.name.localeCompare(b.name)
            );
    }

    function getAll() {

        return DEFINITIONS.map(category => ({
            ...category,
            count: getByCategory(category.id).length
        }));
    }

    function getCategory(categoryId) {

        const category = DEFINITIONS.find(
            item => item.id === categoryId
        );

        if (!category) return null;

        return {
            ...category,
            count: getByCategory(categoryId).length
        };
    }

    function getCounts() {
        return getAll().map(category => ({
            id: category.id,
            name: category.name,
            count: category.count
        }));
    }

    function getUncategorized() {

        if (!ExerciseLibrary.isReady()) return [];

        return ExerciseLibrary.getAll().filter(exercise =>
            getCategoryIdsForExercise(exercise).length === 0
        );
    }

    function isReady() {
        return ExerciseLibrary.isReady();
    }

    return {
        getAll,
        getCategory,
        getByCategory,
        getCategoryIdsForExercise,
        getCounts,
        getUncategorized,
        isReady
    };

})();

window.ExerciseCategories = ExerciseCategories;
