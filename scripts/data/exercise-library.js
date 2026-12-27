
/* ========================================
   ASCEND - EXERCISE LIBRARY
   Original repository integration
======================================== */

const ExerciseLibrary = (() => {

    const SOURCE =
        "https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/main/";

    const DATA_URL = SOURCE + "exercises.json";

    const CACHE_KEY = "ascend-exercise-library-v1";

    let exercises = [];
    let isLoaded = false;
    let loadingPromise = null;

    async function load() {

        if (isLoaded) {
            return exercises;
        }

        if (loadingPromise) {
            return loadingPromise;
        }

        loadingPromise = (async () => {

            try {

                const data = await ExerciseCache.getJSON(
                    CACHE_KEY,
                    DATA_URL
                );

                if (!data || !Array.isArray(data.exercises)) {
                    throw new Error("Invalid exercise library format.");
                }

                exercises = data.exercises;
                isLoaded = true;

                console.log(
                    "ASCEND: Exercise library loaded.",
                    exercises.length,
                    "exercises."
                );

                return exercises;

            } catch (error) {

                console.error(
                    "ASCEND: Could not load exercise library.",
                    error
                );

                throw error;

            } finally {

                loadingPromise = null;

            }

        })();

        return loadingPromise;
    }

    function getAll() {
        return exercises.slice();
    }

    function getById(id) {

        return exercises.find(exercise => exercise.id === id) || null;
    }

    function search(query) {

        const term = String(query || "").trim().toLowerCase();

        if (!term) {
            return getAll();
        }

        return exercises.filter(exercise => {

            const nameMatches = exercise.name.toLowerCase().includes(term);

            const aliasMatches = (exercise.aliases || []).some(alias =>
                alias.toLowerCase().includes(term)
            );

            return nameMatches || aliasMatches;

        });
    }

    function getByMovementPattern(pattern) {

        return exercises.filter(exercise =>
            exercise.movementPattern === pattern
        );
    }

    function getByMuscle(muscle) {

        return exercises.filter(exercise => {

            const primary = exercise.muscles?.primary || [];
            const secondary = exercise.muscles?.secondary || [];

            return primary.includes(muscle) ||
                   secondary.includes(muscle);

        });
    }

    function getByEquipment(equipment) {

        return exercises.filter(exercise =>
            (exercise.equipment || []).includes(equipment)
        );
    }

    function getImagePath(exercise, frame = "start") {

        if (!exercise || !exercise.images) {
            return null;
        }

        if (exercise.images[frame]) {
            return exercise.images[frame];
        }

        const firstFrame = exercise.frames?.[0];

        if (firstFrame && exercise.images[firstFrame]) {
            return exercise.images[firstFrame];
        }

        return null;
    }

    async function getImage(exercise, frame = "start") {

        const path = getImagePath(exercise, frame);

        if (!path) {
            throw new Error("No image available for this exercise.");
        }

        return ExerciseCache.getImage(
            path,
            SOURCE + path
        );
    }

    function getFrames(exercise) {

        if (!exercise || !exercise.frames) {
            return [];
        }

        return exercise.frames.slice();
    }

    function isReady() {
        return isLoaded;
    }

    return {
        load,
        getAll,
        getById,
        search,
        getByMovementPattern,
        getByMuscle,
        getByEquipment,
        getImagePath,
        getImage,
        getFrames,
        isReady
    };

})();

window.ExerciseLibrary = ExerciseLibrary;
