
/* ========================================
   ASCEND - MOTION MODULE
======================================== */

const MotionModule = (() => {

    let isInitialized = false;
    let internalElement = null;
    let contentElement = null;

    let currentView = "home";
    let selectedCategory = null;
    let selectedExercise = null;
    let exerciseReturnView = "exercise-browser";
    let workoutLoadToken = 0;
    let browserSearchQuery = "";
    let browserFilters = {
    muscle: "",
    equipment: "",
    difficulty: ""
};

    /* ========================================
       ELEMENT HELPER
    ======================================== */

    function createElement(tag, className, text) {

        const element = document.createElement(tag);

        if (className) element.className = className;
        if (text !== undefined) element.textContent = text;

        return element;
    }
/* ========================================
   EXERCISE INSTRUCTION LOOKUP
======================================== */

function findExerciseInstructions(exerciseId) {

    const root = window.ExerciseInstructions;

    if (!root || !exerciseId) return null;

    const visited = new Set();

    function search(group) {

        if (!group || visited.has(group)) {
            return null;
        }

        if (typeof group === "function") {
            return null;
        }

        if (typeof group !== "object") {
            return null;
        }

        visited.add(group);

        // Support instruction modules using getById()
        if (typeof group.getById === "function") {

            const result = group.getById(exerciseId);

            if (result) return result;

        }

        // Support ordinary exercise objects
        if (
            Object.prototype.hasOwnProperty.call(
                group,
                exerciseId
            )
        ) {
            return group[exerciseId];
        }

        // Search nested instruction groups
        for (const value of Object.values(group)) {

            const result = search(value);

            if (result) return result;

        }

        return null;
    }

    return search(root);
}
    /* ========================================
       MOTION HERO
    ======================================== */

    function createHero() {

        const hero = createElement("section", "motion-hero");
        const content = createElement("div", "motion-hero-content");

        content.appendChild(createElement(
            "p", "motion-eyebrow", "YOUR FITNESS JOURNEY"
        ));

        content.appendChild(createElement(
            "h2", "", "Become stronger, one day at a time."
        ));

        content.appendChild(createElement(
            "p", "", "Every session brings you closer to your goals."
        ));

        hero.appendChild(content);

        return hero;
    }

    /* ========================================
       ACTIVITY HISTORY
    ======================================== */

    function createActivityHistory() {

        const section = createElement("section", "motion-section");
        const header = createElement("div", "motion-section-header");

        header.appendChild(createElement("h2", "", "Activity History"));
        section.appendChild(header);

        const activityList = createElement("div", "motion-activity-list");

        activityList.appendChild(createElement(
            "p",
            "motion-empty-state",
            "No activity yet. Your completed sessions will appear here."
        ));

        section.appendChild(activityList);

        return section;
    }

    /* ========================================
       MOTION FEATURE CARDS
    ======================================== */

    function createFeatureCard(cardClass, title, description, action) {

        const card = createElement(
            "button",
            `motion-feature-card ${cardClass}`
        );

        card.type = "button";

        if (action) {
            card.dataset.motionAction = action;
        }

        const content = createElement("div", "motion-feature-content");

        content.appendChild(createElement("h2", "", title));
        content.appendChild(createElement("p", "", description));

        card.appendChild(content);

        return card;
    }

    /* ========================================
       MOTION SPACE
    ======================================== */

    function createMotionSpace() {

        const section = createElement("section", "motion-space");

        section.appendChild(createElement(
            "h2", "motion-section-heading", "YOUR MOTION SPACE"
        ));

        section.appendChild(createFeatureCard(
            "motion-workouts",
            "Workouts",
            "Explore training sessions",
            "open-workouts"
        ));

        section.appendChild(createFeatureCard(
            "motion-plans",
            "Workout Plans",
            "Your training routines"
        ));

        return section;
    }

    /* ========================================
       CLOSING THOUGHT
    ======================================== */

    function createClosingThought() {

        const section = createElement("section", "motion-closing-thought");

        section.appendChild(createElement(
            "p", "motion-eyebrow", "A THOUGHT TO CARRY"
        ));

        section.appendChild(createElement(
            "h2", "",
            "Strength is built in the moments you choose to show up."
        ));

        section.appendChild(createElement(
            "p", "", "Keep moving. Keep becoming."
        ));

        return section;
    }

    /* ========================================
       MOTION HOME
    ======================================== */

    function renderMotionHome() {

        contentElement.replaceChildren();

        contentElement.appendChild(createElement(
            "p",
            "motion-subtitle",
            "Build strength. Find your rhythm."
        ));

        contentElement.appendChild(createHero());
        contentElement.appendChild(createActivityHistory());
        contentElement.appendChild(createMotionSpace());
        contentElement.appendChild(createClosingThought());
    }

    /* ========================================
       WORKOUT CATEGORY DATA
    ======================================== */

    function getWorkoutCategories() {

        const categories = Object.values(
            ExerciseCategoryMap.categories
        );

        categories.push({
            id: "warmUps",
            name: "Warm-up / Activation",
            description: "Prepare your body for movement.",
            isWarmUp: true
        });

        return categories;
    }

    function getCategoryExercises(category) {

        const allExercises = ExerciseLibrary.getAll();

        if (category.isWarmUp) {

            return ExerciseCategoryMap.getWarmUps()
                .map(id => ExerciseLibrary.getById(id))
                .filter(Boolean);

        }

        return ExerciseCategoryMap.getByCategory(
            category.id,
            allExercises
        );
    }

    /* ========================================
       WORKOUT SCREEN HEADER
    ======================================== */

    function createWorkoutHeader(title, description) {

    const header = createElement(
        "div",
        "workout-screen-header"
    );

    header.appendChild(createElement(
        "p",
        "motion-eyebrow",
        "YOUR TRAINING SPACE"
    ));

    header.appendChild(createElement(
        "h2",
        "workout-screen-title",
        title
    ));

    header.appendChild(createElement(
        "p",
        "workout-screen-description",
        description
    ));

    return header;
}

    /* ========================================
       CATEGORY CARD
    ======================================== */

    function createWorkoutCategoryCard(category, exercise) {

        const card = createElement(
            "button",
            "workout-category-card"
        );

        card.type = "button";
        card.dataset.motionAction = "open-category";
        card.dataset.categoryId = category.id;

        const imageContainer = createElement(
            "div",
            "workout-category-image"
        );

        if (exercise) {

            const image = createElement("img");

            image.alt = exercise.name;
            image.loading = "lazy";

            imageContainer.appendChild(image);

            ExerciseLibrary.getImage(exercise)
                .then(imageURL => {

                    if (image.isConnected) {
                        image.src = imageURL;
                    }

                })
                .catch(error => {

                    console.warn(
                        "ASCEND: Category image unavailable.",
                        exercise.id,
                        error
                    );

                });

        }

        const overlay = createElement(
            "div",
            "workout-category-overlay"
        );

        const information = createElement(
            "div",
            "workout-category-information"
        );

        information.appendChild(createElement(
            "h3", "", category.name
        ));

        information.appendChild(createElement(
            "p", "", category.description
        ));

        const arrow = createElement(
            "span",
            "workout-category-arrow",
            "→"
        );

        overlay.appendChild(information);
        overlay.appendChild(arrow);

        card.appendChild(imageContainer);
        card.appendChild(overlay);

        return card;
    }

    /* ========================================
       EXERCISE CARD
    ======================================== */

    function createExerciseCard(exercise) {

        const card = createElement(
    "button",
    "workout-exercise-card"
);

card.type = "button";
card.dataset.motionAction = "open-exercise";
card.dataset.exerciseId = exercise.id;

        const imageContainer = createElement(
            "div",
            "workout-exercise-image"
        );

        const image = createElement("img");

        image.alt = exercise.name;
        image.loading = "lazy";

        imageContainer.appendChild(image);

        ExerciseLibrary.getImage(exercise)
            .then(imageURL => {

                if (image.isConnected) {
                    image.src = imageURL;
                }

            })
            .catch(error => {

                console.warn(
                    "ASCEND: Exercise image unavailable.",
                    exercise.id,
                    error
                );

                imageContainer.classList.add(
                    "workout-exercise-image-unavailable"
                );

            });

        const information = createElement(
            "div",
            "workout-exercise-information"
        );

        information.appendChild(createElement(
            "h3",
            "",
            exercise.name
        ));

        if (exercise.level) {

            information.appendChild(createElement(
                "p",
                "workout-exercise-level",
                exercise.level
            ));

        }

        card.appendChild(imageContainer);
        card.appendChild(information);

        return card;
    }

    /* ========================================
       WORKOUT LOADING SCREEN
    ======================================== */

    function renderWorkoutLoading(message) {

        contentElement.replaceChildren();

        const header = createWorkoutHeader(
            "Choose your workout.",
            "Explore exercises and find the right movement for your training.",
            "back-to-motion",
            "←  BACK TO MOTION"
        );

        contentElement.appendChild(header);

        contentElement.appendChild(createElement(
            "p",
            "workout-loading",
            message || "Loading your exercise library..."
        ));
    }

/* ========================================
   ASCEND - EXERCISE BROWSER
======================================== */

function getBrowserFilterOptions(exercises) {

    const muscles = new Set();
    const equipment = new Set();
    const difficulties = new Set();

    exercises.forEach(exercise => {

        (exercise.muscles?.primary || []).forEach(item =>
            muscles.add(item)
        );

        (exercise.muscles?.secondary || []).forEach(item =>
            muscles.add(item)
        );

        (exercise.equipment || []).forEach(item =>
            equipment.add(item)
        );

        if (exercise.level) {
            difficulties.add(exercise.level);
        }

    });

    return {
        muscles: [...muscles].sort(),
        equipment: [...equipment].sort(),
        difficulties: [...difficulties].sort()
    };
}

function createBrowserSelect(label, options, value, onChange) {

    const wrapper = createElement(
        "label",
        "workout-browser-filter"
    );

    wrapper.appendChild(createElement(
        "span",
        "",
        label
    ));

    const select = createElement("select");

    const defaultOption = createElement(
        "option",
        "",
        "All " + label
    );

    defaultOption.value = "";

    select.appendChild(defaultOption);

    options.forEach(option => {

        const item = createElement(
            "option",
            "",
            option
        );

        item.value = option;

        select.appendChild(item);

    });

    select.value = value;

    select.addEventListener("change", () => {
        onChange(select.value);
    });

    wrapper.appendChild(select);

    return wrapper;
}

function renderExerciseBrowser() {

    currentView = "exercise-browser";
    selectedCategory = null;

    const allExercises = ExerciseLibrary.getAll();
    const options = getBrowserFilterOptions(allExercises);

    contentElement.replaceChildren();

    contentElement.appendChild(createWorkoutHeader(
        "Exercise Browser",
        "Find the right movement for your training."
    ));

    /* SEARCH */

    const searchWrapper = createElement(
        "div",
        "workout-browser-search"
    );

    const searchIcon = createElement(
        "span",
        "",
        "⌕"
    );

    const searchInput = createElement("input");

    searchInput.type = "search";
    searchInput.placeholder = "Search exercises...";
    searchInput.value = browserSearchQuery;

    searchWrapper.appendChild(searchIcon);
    searchWrapper.appendChild(searchInput);

    contentElement.appendChild(searchWrapper);

    /* FILTERS */

    const filterGrid = createElement(
        "div",
        "workout-browser-filter-grid"
    );

    filterGrid.appendChild(createBrowserSelect(
        "Muscle",
        options.muscles,
        browserFilters.muscle,
        value => {
            browserFilters.muscle = value;
            updateResults();
        }
    ));

    filterGrid.appendChild(createBrowserSelect(
        "Equipment",
        options.equipment,
        browserFilters.equipment,
        value => {
            browserFilters.equipment = value;
            updateResults();
        }
    ));

    contentElement.appendChild(filterGrid);

    /* RESULTS */

    const resultsHeader = createElement(
        "div",
        "workout-browser-results-header"
    );

    const resultsTitle = createElement(
        "h3",
        "",
        "Exercise Results"
    );

    const resultsCount = createElement(
        "span",
        "workout-exercise-count"
    );

    resultsHeader.appendChild(resultsTitle);
    resultsHeader.appendChild(resultsCount);

    contentElement.appendChild(resultsHeader);

    const resultsContainer = createElement(
        "div",
        "workout-exercise-list"
    );

    contentElement.appendChild(resultsContainer);

    function updateResults() {

        const query = browserSearchQuery.trim().toLowerCase();

        const filtered = allExercises.filter(exercise => {

            const nameMatches =
                exercise.name.toLowerCase().includes(query) ||
                (exercise.aliases || []).some(alias =>
                    alias.toLowerCase().includes(query)
                );

            const primary = exercise.muscles?.primary || [];
            const secondary = exercise.muscles?.secondary || [];

            const muscleMatches =
                !browserFilters.muscle ||
                primary.includes(browserFilters.muscle) ||
                secondary.includes(browserFilters.muscle);

            const equipmentMatches =
                !browserFilters.equipment ||
                (exercise.equipment || []).includes(
                    browserFilters.equipment
                );

            return (
                nameMatches &&
                muscleMatches &&
                equipmentMatches
            );

        });

        resultsContainer.replaceChildren();

        resultsCount.textContent =
            filtered.length + " exercises";

        if (filtered.length === 0) {

            resultsContainer.appendChild(createElement(
                "p",
                "workout-empty-state",
                "No matching exercises found. Try changing your search or filters."
            ));

            return;
        }

        filtered.forEach(exercise => {

            resultsContainer.appendChild(
                createExerciseCard(exercise)
            );

        });
    }

    searchInput.addEventListener("input", () => {

        browserSearchQuery = searchInput.value;

        updateResults();

    });

    updateResults();
}

    /* ========================================
       WORKOUT CATEGORY SCREEN
    ======================================== */

    
async function renderWorkoutScreen() {

    currentView = "workouts";
    selectedCategory = null;

    const token = ++workoutLoadToken;

    renderWorkoutLoading();

    try {

        if (
            typeof ExerciseLibrary === "undefined" ||
            typeof ExerciseCategoryMap === "undefined"
        ) {
            throw new Error(
                "Workout library modules are unavailable."
            );
        }

        await ExerciseLibrary.load();

        if (
            token !== workoutLoadToken ||
            currentView !== "workouts"
        ) {
            return;
        }

        const categories = getWorkoutCategories();

        /* EXERCISE BROWSER ENTRY */

        const browserEntry = createElement(
            "button",
            "workout-browser-entry"
        );

        browserEntry.type = "button";
        browserEntry.dataset.motionAction = "open-exercise-browser";

        const browserContent = createElement(
            "div",
            "workout-browser-content"
        );

        browserContent.appendChild(createElement(
            "span",
            "workout-browser-eyebrow",
            "EXPLORE"
        ));

        browserContent.appendChild(createElement(
            "h3",
            "workout-browser-title",
            "Exercise Browser"
        ));

        browserContent.appendChild(createElement(
            "p",
            "workout-browser-description",
            "Search and discover exercises from the entire library."
        ));

        browserEntry.appendChild(browserContent);

        browserEntry.appendChild(createElement(
            "span",
            "workout-browser-arrow",
            "→"
        ));

        /* WORKOUT CATEGORY GRID */

        const grid = createElement(
            "div",
            "workout-category-grid"
        );

        categories.forEach(category => {

            const exercises = getCategoryExercises(category);
            const previewExercise = exercises[0] || null;

            grid.appendChild(
                createWorkoutCategoryCard(
                    category,
                    previewExercise
                )
            );

        });

        /* DISPLAY SCREEN */

        contentElement.replaceChildren();

        contentElement.appendChild(createWorkoutHeader(
            "Choose your workout.",
            "Explore exercises and find the right movement for your training."
        ));

        contentElement.appendChild(browserEntry);
        contentElement.appendChild(grid);

    } catch (error) {

        console.error(
            "ASCEND Workout: Could not display categories.",
            error
        );

        if (
            token !== workoutLoadToken ||
            currentView !== "workouts"
        ) {
            return;
        }

        const loadingMessage = contentElement.querySelector(
            ".workout-loading"
        );

        if (loadingMessage) {
            loadingMessage.textContent =
                "We couldn't load your exercises. Please try again.";
        }
    }
}

    /* ========================================
       CATEGORY EXERCISE LIST
    ======================================== */

    async function renderCategoryExercises(categoryId) {

        const category = getWorkoutCategories().find(
            item => item.id === categoryId
        );

        if (!category) {
            console.warn(
                "ASCEND Workout: Unknown category.",
                categoryId
            );
            return;
        }

        currentView = "exercise-list";
        selectedCategory = category;

        const token = ++workoutLoadToken;

        contentElement.replaceChildren();

        contentElement.appendChild(createWorkoutHeader(
            category.name,
            category.description,
            "back-to-categories",
            "←  BACK TO CATEGORIES"
        ));

        contentElement.appendChild(createElement(
            "p",
            "workout-loading",
            "Loading exercises..."
        ));

        try {

            await ExerciseLibrary.load();

            if (
                token !== workoutLoadToken ||
                currentView !== "exercise-list"
            ) {
                return;
            }

            const exercises = getCategoryExercises(category);

            contentElement.replaceChildren();

            contentElement.appendChild(createWorkoutHeader(
                category.name,
                category.description,
                "back-to-categories",
                "←  BACK TO CATEGORIES"
            ));

            contentElement.appendChild(createElement(
                "p",
                "workout-exercise-count",
                `${exercises.length} exercises`
            ));

            if (exercises.length === 0) {

                contentElement.appendChild(createElement(
                    "p",
                    "workout-empty-state",
                    "No exercises are available in this category yet."
                ));

                return;
            }

            const list = createElement(
                "div",
                "workout-exercise-list"
            );

            exercises.forEach(exercise => {

                list.appendChild(
                    createExerciseCard(exercise)
                );

            });

            contentElement.appendChild(list);

        } catch (error) {

            console.error(
                "ASCEND Workout: Could not load category exercises.",
                error
            );

            if (
                token !== workoutLoadToken ||
                currentView !== "exercise-list"
            ) {
                return;
            }

            const loadingMessage = contentElement.querySelector(
                ".workout-loading"
            );

            if (loadingMessage) {
                loadingMessage.textContent =
                    "We couldn't load these exercises. Please try again.";
            }
        }
    }

   /* ========================================
   EXERCISE DETAIL SCREEN
======================================== */

function createInstructionSection(title, content) {

    const section = createElement(
        "section",
        "exercise-detail-instruction"
    );

    section.appendChild(createElement(
        "h3",
        "",
        title
    ));

    const text = Array.isArray(content)
        ? content.join(" ")
        : content;

    section.appendChild(createElement(
        "p",
        "",
        text || "Instructions for this section are not available yet."
    ));

    return section;
}

function createDetailField(labelText, inputType, name, placeholder) {

    const wrapper = createElement(
        "label",
        "exercise-detail-field"
    );

    wrapper.appendChild(createElement(
        "span",
        "",
        labelText
    ));

    const input = createElement("input");

    input.type = inputType;
    input.name = name;
    input.placeholder = placeholder || "";
    input.min = "0";
    input.step = inputType === "number" ? "any" : "1";

    wrapper.appendChild(input);

    return wrapper;
}

function renderExerciseDetail() {

    if (!selectedExercise) return;

    currentView = "exercise-detail";

    const exercise = selectedExercise;
    const instructions = findExerciseInstructions(exercise.id);

    contentElement.replaceChildren();

    contentElement.appendChild(createWorkoutHeader(
        exercise.name,
        "Review the movement and prepare your training settings."
    ));

    /* EXERCISE IMAGE */

    const imageContainer = createElement(
        "div",
        "exercise-detail-image"
    );

    const image = createElement("img");

    image.alt = exercise.name;
    image.loading = "eager";

    imageContainer.appendChild(image);
    contentElement.appendChild(imageContainer);

    ExerciseLibrary.getImage(exercise)
        .then(imageURL => {

            if (
                image.isConnected &&
                selectedExercise === exercise
            ) {
                image.src = imageURL;
            }

        })
        .catch(error => {

            console.warn(
                "ASCEND: Exercise detail image unavailable.",
                exercise.id,
                error
            );

            imageContainer.classList.add(
                "exercise-detail-image-unavailable"
            );

        });

    /* EXERCISE INFORMATION */

    const information = createElement(
        "section",
        "exercise-detail-information"
    );

    information.appendChild(createElement(
        "p",
        "motion-eyebrow",
        "MOVEMENT GUIDE"
    ));

    if (exercise.muscles?.primary?.length) {

        information.appendChild(createElement(
            "p",
            "exercise-detail-meta",
            "Primary muscles: " +
            exercise.muscles.primary.join(", ")
        ));

    }

    if (exercise.equipment?.length) {

        information.appendChild(createElement(
            "p",
            "exercise-detail-meta",
            "Equipment: " + exercise.equipment.join(", ")
        ));

    }

    contentElement.appendChild(information);

    /* INSTRUCTIONS */

    const instructionHeading = createElement(
        "h2",
        "exercise-detail-heading",
        "Exercise Instructions"
    );

    contentElement.appendChild(instructionHeading);

    const instructionList = createElement(
        "div",
        "exercise-detail-instructions"
    );

    instructionList.appendChild(createInstructionSection(
        "Starting Position",
        instructions?.startingPosition
    ));

    instructionList.appendChild(createInstructionSection(
        "Execution",
        instructions?.execution
    ));

    instructionList.appendChild(createInstructionSection(
        "Breathing",
        instructions?.breathing
    ));

    instructionList.appendChild(createInstructionSection(
        "Safety Tips",
        instructions?.safetyTips
    ));

    contentElement.appendChild(instructionList);

    /* WORKOUT SETTINGS */

    const settings = createElement(
        "section",
        "exercise-detail-settings"
    );

    settings.appendChild(createElement(
        "h2",
        "exercise-detail-heading",
        "Your Workout Settings"
    ));

    /* WEIGHT UNIT */

    const unitWrapper = createElement(
        "label",
        "exercise-detail-field"
    );

    unitWrapper.appendChild(createElement(
        "span",
        "",
        "Weight Unit"
    ));

    const unitSelect = createElement("select");
    unitSelect.name = "weightUnit";

    ["KG", "LBS"].forEach(unit => {

        const option = createElement(
            "option",
            "",
            unit
        );

        option.value = unit;
        unitSelect.appendChild(option);

    });

    unitWrapper.appendChild(unitSelect);
    settings.appendChild(unitWrapper);

    /* WEIGHT AND REPS */

    const fieldGrid = createElement(
        "div",
        "exercise-detail-field-grid"
    );

    fieldGrid.appendChild(createDetailField(
        "Weight",
        "number",
        "weight",
        "e.g. 10"
    ));

    fieldGrid.appendChild(createDetailField(
        "Target Reps",
        "number",
        "reps",
        "e.g. 12"
    ));

    settings.appendChild(fieldGrid);

    /* OPTIONAL TARGET TIME */

    settings.appendChild(createDetailField(
        "Target Time (minutes) — Optional",
        "number",
        "targetTime",
        "e.g. 2"
    ));

    /* CUSTOM REST DURATION */

    settings.appendChild(createDetailField(
        "Rest Duration (seconds)",
        "number",
        "restDuration",
        "90"
    ));

    const restInput = settings.querySelector(
        '[name="restDuration"]'
    );

    restInput.value = "90";
    restInput.min = "0";
    restInput.step = "1";

    contentElement.appendChild(settings);

    /* START BUTTON — SESSION BEHAVIOR COMES NEXT */

    const startButton = createElement(
        "button",
        "exercise-detail-start",
        "START EXERCISE"
    );

    startButton.type = "button";
    startButton.disabled = true;
    startButton.title = "Workout timer will be connected in the next step.";

    contentElement.appendChild(startButton);
}
    /* ========================================
       MAIN RENDER
    ======================================== */

    function render() {

    if (!isInitialized || !contentElement) {
        return false;
    }

    internalElement.classList.add("motion-active");

    if (currentView === "workouts") {

        renderWorkoutScreen();

    } else if (currentView === "exercise-browser") {

        renderExerciseBrowser();

    } else if (currentView === "exercise-list" && selectedCategory) {

       } else if (
    currentView === "exercise-detail" &&
    selectedExercise
) {
       renderExerciseDetail();
       
        renderCategoryExercises(selectedCategory.id);

    } else {

        renderMotionHome();

    }

    return true;
}

    /* ========================================
       MOTION INTERNAL BACK NAVIGATION
    ======================================== */

    function handleBack() {
if (currentView === "exercise-detail") {

    selectedExercise = null;

    if (exerciseReturnView === "exercise-list" && selectedCategory) {
        renderCategoryExercises(selectedCategory.id);
    } else {
        renderExerciseBrowser();
    }

    return true;
}
       
if (currentView === "exercise-browser") {

    renderWorkoutScreen();
    return true;

}
       
        if (currentView === "exercise-list") {

            renderWorkoutScreen();
            return true;

        }

        if (currentView === "workouts") {

            workoutLoadToken++;
            selectedCategory = null;
            currentView = "home";

            renderMotionHome();
            return true;

        }

        return false;
    }

    /* ========================================
       MOTION ACTIONS
    ======================================== */

    function handleMotionActions(event) {

    const actionButton = event.target.closest(
        "[data-motion-action]"
    );

    if (!actionButton || !contentElement.contains(actionButton)) {
        return;
    }

    const action = actionButton.dataset.motionAction;

    if (action === "open-workouts") {
        renderWorkoutScreen();
        return;
    }

    if (action === "open-exercise-browser") {
        renderExerciseBrowser();
        return;
    }

    if (action === "open-category") {

        const categoryId = actionButton.dataset.categoryId;

        if (categoryId) {
            renderCategoryExercises(categoryId);
        }

        return;
    }
if (action === "open-exercise") {

    const exerciseId = actionButton.dataset.exerciseId;

    const exercise = ExerciseLibrary.getById(exerciseId);

    if (!exercise) {
        console.warn(
            "ASCEND: Exercise not found.",
            exerciseId
        );
        return;
    }

    exerciseReturnView = currentView;
    selectedExercise = exercise;

    renderExerciseDetail();
    return;
}
    if (action === "back-to-categories") {
        renderWorkoutScreen();
        return;
    }

    if (action === "back-to-motion") {

        workoutLoadToken++;
        selectedCategory = null;
        currentView = "home";

        renderMotionHome();
        return;
    }
}

    /* ========================================
       SCREEN CHANGE HANDLING
    ======================================== */

    function handleScreenNavigation(event) {

        const screenButton = event.target.closest("[data-screen]");

        if (!screenButton) return;

        queueMicrotask(() => {

            if (!isInitialized) return;

            const currentScreen =
                NavigationModule.getCurrentScreen();

            if (currentScreen === "motion") {

                currentView = "home";
                selectedCategory = null;
                selectedExercise = null;
               workoutLoadToken++;

                render();

            } else {

                currentView = "home";
                selectedCategory = null;
                workoutLoadToken++;

                internalElement.classList.remove("motion-active");

            }

        });
    }

    /* ========================================
       INITIALIZATION
    ======================================== */

    function initialize() {

        if (isInitialized) return true;

        internalElement = document.getElementById(
            "internalScreen"
        );

        contentElement = document.getElementById(
            "screenContent"
        );

        if (!internalElement || !contentElement) {

            console.error(
                "ASCEND Motion: Required screen elements are missing."
            );

            return false;
        }

        if (
            typeof NavigationModule === "undefined" ||
            typeof NavigationModule.getCurrentScreen !== "function"
        ) {

            console.error(
                "ASCEND Motion: Navigation module is unavailable."
            );

            return false;
        }

        document.addEventListener(
            "click",
            handleScreenNavigation
        );

        document.addEventListener(
            "click",
            handleMotionActions
        );

        isInitialized = true;

        console.log("ASCEND Motion: Initialized.");

        return true;
    }

    /* ========================================
       CLEANUP
    ======================================== */

    function destroy() {

        if (!isInitialized) return;

        document.removeEventListener(
            "click",
            handleScreenNavigation
        );

        document.removeEventListener(
            "click",
            handleMotionActions
        );

        workoutLoadToken++;

        internalElement.classList.remove("motion-active");

        isInitialized = false;
        currentView = "home";
        selectedCategory = null;
         selectedExercise = null;
       
       internalElement = null;
        contentElement = null;

        console.log("ASCEND Motion: Destroyed.");
    }

    /* ========================================
       PUBLIC API
    ======================================== */

 return {
    initialize,
    render,
    destroy,
    handleBack,

    isInitialized() {
        return isInitialized;
    }
};

})();

/* ========================================
   GLOBAL CONNECTION
======================================== */

window.MotionModule = MotionModule;
