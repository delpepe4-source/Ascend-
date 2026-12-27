
/* ========================================
   ASCEND - EXERCISE CATEGORIES
   Refined classification rules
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

    const UPPER_MUSCLES = new Set([
        "chest",
        "shoulders",
        "triceps",
        "biceps",
        "forearms",
        "lats",
        "back",
        "traps",
        "lower_back",
        "neck"
    ]);

    const LOWER_MUSCLES = new Set([
        "glutes",
        "quads",
        "hamstrings",
        "calves",
        "tibialis"
    ]);

    const CORE_MUSCLES = new Set([
        "core",
        "obliques"
    ]);

    const FULL_BODY_CATEGORIES = new Set([
        "compound",
        "conditioning"
    ]);

    const MOBILITY_CATEGORIES = new Set([
        "mobility",
        "stretch"
    ]);

    const MOBILITY_PATTERNS = new Set([
        "mobility",
        "stretch"
    ]);

    function getPrimaryMuscles(exercise) {
        return new Set(exercise?.muscles?.primary || []);
    }

    function hasMuscleGroup(muscles, group) {

        for (const muscle of muscles) {
            if (group.has(muscle)) return true;
        }

        return false;
    }

    function getCategoryIdsForExercise(exercise) {

        if (!exercise) return [];

        const muscles = getPrimaryMuscles(exercise);

        const hasUpper = hasMuscleGroup(
            muscles,
            UPPER_MUSCLES
        );

        const hasLower = hasMuscleGroup(
            muscles,
            LOWER_MUSCLES
        );

        const hasCore = hasMuscleGroup(
            muscles,
            CORE_MUSCLES
        );

        const categories = [];

        // A full-body exercise must have primary
        // upper and lower muscle involvement.
        // Compound and conditioning movements qualify.
        if (
            hasUpper &&
            hasLower &&
            (
                FULL_BODY_CATEGORIES.has(exercise.category) ||
                exercise.movementPattern === "plyo"
            )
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

        if (
            MOBILITY_CATEGORIES.has(exercise.category) ||
            MOBILITY_PATTERNS.has(exercise.movementPattern)
        ) {
            categories.push("flexibility");
        }

        return categories;
    }

    function getByCategory(categoryId) {

        if (!ExerciseLibrary.isReady()) return [];

        const valid = DEFINITIONS.some(
            category => category.id === categoryId
        );

        if (!valid) return [];

        return ExerciseLibrary.getAll()
            .filter(exercise =>
                getCategoryIdsForExercise(exercise)
                    .includes(categoryId)
            )
            .sort((a, b) =>
                a.name.localeCompare(b.name)
            );
    }

    function getCategory(categoryId) {

        const definition = DEFINITIONS.find(
            category => category.id === categoryId
        );

        if (!definition) return null;

        return {
            ...definition,
            count: getByCategory(categoryId).length
        };
    }

    function getAll() {

        return DEFINITIONS.map(category => ({
            ...category,
            count: getByCategory(category.id).length
        }));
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
