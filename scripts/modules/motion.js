
/* ========================================
   ASCEND - MOTION MODULE
======================================== */

const MotionModule = (() => {

    let isInitialized = false;

    let internalElement = null;
    let contentElement = null;

    /* ========================================
       ELEMENT HELPER
    ======================================== */

    function createElement(tag, className, text) {

        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    }

    /* ========================================
       MOTION HERO
    ======================================== */

    function createHero() {

        const hero = createElement("section", "motion-hero");

        const content = createElement(
            "div",
            "motion-hero-content"
        );

        content.appendChild(
            createElement(
                "p",
                "motion-eyebrow",
                "YOUR FITNESS JOURNEY"
            )
        );

        content.appendChild(
            createElement(
                "h2",
                "",
                "Become stronger, one day at a time."
            )
        );

        content.appendChild(
            createElement(
                "p",
                "",
                "Every session brings you closer to your goals."
            )
        );

        hero.appendChild(content);

        return hero;
    }

    /* ========================================
       ACTIVITY HISTORY
    ======================================== */

    function createActivityHistory() {

        const section = createElement(
            "section",
            "motion-section"
        );

        const header = createElement(
            "div",
            "motion-section-header"
        );

        header.appendChild(
            createElement(
                "h2",
                "",
                "Activity History"
            )
        );

        section.appendChild(header);

        const activityList = createElement(
            "div",
            "motion-activity-list"
        );

        const emptyState = createElement(
            "p",
            "motion-empty-state",
            "No activity yet. Your completed sessions will appear here."
        );

        activityList.appendChild(emptyState);
        section.appendChild(activityList);

        return section;
    }

    /* ========================================
       MOTION FEATURE CARDS
    ======================================== */

    function createFeatureCard(
        cardClass,
        title,
        description
    ) {

        const card = createElement(
            "article",
            `motion-feature-card ${cardClass}`
        );

        const content = createElement(
            "div",
            "motion-feature-content"
        );

        content.appendChild(
            createElement("h3", "", title)
        );

        content.appendChild(
            createElement("p", "", description)
        );

        card.appendChild(content);

        return card;
    }

    /* ========================================
       MOTION SPACE
    ======================================== */

    function createMotionSpace() {

        const section = createElement(
            "section",
            "motion-space"
        );

        section.appendChild(
            createElement(
                "h2",
                "motion-section-heading",
                "YOUR MOTION SPACE"
            )
        );

        section.appendChild(
            createFeatureCard(
                "motion-workouts",
                "Workouts",
                "Explore training sessions"
            )
        );

        section.appendChild(
            createFeatureCard(
                "motion-plans",
                "Workout Plans",
                "Your training routines"
            )
        );

        return section;
    }

    /* ========================================
       CLOSING THOUGHT
    ======================================== */

    function createClosingThought() {

        const section = createElement(
            "section",
            "motion-closing-thought"
        );

        section.appendChild(
            createElement(
                "p",
                "motion-eyebrow",
                "A THOUGHT TO CARRY"
            )
        );

        section.appendChild(
            createElement(
                "h2",
                "",
                "Strength is built in the moments you choose to show up."
            )
        );

        section.appendChild(
            createElement(
                "p",
                "",
                "Keep moving. Keep becoming."
            )
        );

        return section;
    }

    /* ========================================
       RENDER MOTION
    ======================================== */

    function render() {

        if (!isInitialized || !contentElement) {
            return false;
        }

        internalElement.classList.add("motion-active");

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

        return true;
    }

    /* ========================================
       SCREEN CHANGE HANDLING
    ======================================== */

    function handleScreenNavigation(event) {

        const screenButton = event.target.closest(
            "[data-screen], [data-action='go-home']"
        );

        if (!screenButton) return;

        // NavigationModule handles the click first.
        // Wait until it has updated the current screen.
        queueMicrotask(() => {

            if (!isInitialized) return;

            const currentScreen =
                NavigationModule.getCurrentScreen();

            if (currentScreen === "motion") {
                render();
            } else {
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

        internalElement.classList.remove("motion-active");

        isInitialized = false;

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

        isInitialized() {
            return isInitialized;
        }
    };

})();

/* ========================================
   GLOBAL CONNECTION
======================================== */

window.MotionModule = MotionModule;

