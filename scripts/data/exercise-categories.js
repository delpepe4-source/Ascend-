
/* ========================================
   ASCEND - EXERCISE CATEGORIES
   Organizes the original exercise library
   into ASCEND's five workout categories.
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

    function getPrimaryMuscles(exercise) {

        return new Set(
            exercise?.muscles?.primary || []
        );
    }

    function hasMuscleGroup(muscles, group) {

        for (const muscle of muscles) {
            if (group.has(muscle)) {
                return true;
            }
        }

        return false;
    }

    function getCategoryIdsForExercise(exercise) {

        if (!exercise) return [];

        const muscles = getPrimaryMuscles(exercise);
        const categories = [];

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

        // Full body requires primary upper and lower
        // muscle involvement and a compound movement.
        if (
            exercise.category === "compound" &&
            hasUpper &&
            hasLower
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

        // Use the dataset's explicit mobility metadata.
        if (
            exercise.category === "mobility" ||
            exercise.category === "stretch" ||
            exercise.movementPattern === "mobility" ||
            exercise.movementPattern === "stretch"
        ) {
            categories.push("flexibility");
        }

        return categories;
    }

    function getAll() {

        if (!ExerciseLibrary.isReady()) {
            return [];
        }

        return DEFINITIONS.map(category => ({
            ...category,
            count: getByCategory(category.id).length
        }));
    }

    function getByCategory(categoryId) {

        if (!ExerciseLibrary.isReady()) {
            return [];
        }

        const validCategory = DEFINITIONS.some(
            category => category.id === categoryId
        );

        if (!validCategory) {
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

        return DEFINITIONS.map(category => ({
            id: category.id,
            name: category.name,
            count: getByCategory(category.id).length
        }));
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
        isReady
    };

})();

window.ExerciseCategories = ExerciseCategories;
