
/* ========================================
   ASCEND - NAVIGATION
======================================== */

const NavigationModule = (() => {

    const screens = {
        home: "Home",
        motion: "Motion",
        nourish: "Nourish",
        fortune: "Fortune",
        rhythm: "Rhythm",
        profile: "Profile"
    };

    let currentScreen = "home";
    let isInitialized = false;

    let homeElement = null;
    let internalElement = null;
    let titleElement = null;
    let contentElement = null;

    /* ========================================
       SCREEN VISIBILITY
    ======================================== */

    function showHome() {
        homeElement.hidden = false;
        internalElement.hidden = true;

        homeElement.classList.add("active");
        internalElement.classList.remove("active");

        homeElement.setAttribute("aria-hidden", "false");
        internalElement.setAttribute("aria-hidden", "true");
    }

    function showInternalScreen() {
        homeElement.hidden = true;
        internalElement.hidden = false;

        homeElement.classList.remove("active");
        internalElement.classList.add("active");

        homeElement.setAttribute("aria-hidden", "true");
        internalElement.setAttribute("aria-hidden", "false");
    }

    /* ========================================
       PLACEHOLDER CONTENT
    ======================================== */

    function renderPlaceholder(screen) {
        const screenName = screens[screen];

        if (!contentElement) return;

        contentElement.replaceChildren();

        const message = document.createElement("p");

        message.className = "screen-placeholder";
        message.textContent =
            `${screenName} content will appear here.`;

        contentElement.appendChild(message);
    }

    /* ========================================
       NAVIGATE TO SCREEN
    ======================================== */

    function navigateTo(screen) {
        const destination = String(screen || "")
            .trim()
            .toLowerCase();

        if (!Object.prototype.hasOwnProperty.call(screens, destination)) {
            console.warn(
                `ASCEND Navigation: Unknown screen "${destination}".`
            );
            return false;
        }

        currentScreen = destination;

        if (typeof setState === "function") {
            setState("application", "currentScreen", destination);
        }

        if (destination === "home") {

    showHome();

} else {

    titleElement.textContent = screens[destination];
    showInternalScreen();

    if (destination === "motion") {

        if (
            window.MotionModule &&
            typeof window.MotionModule.render === "function"
        ) {
            window.MotionModule.render();
        } else {
            renderPlaceholder(destination);
        }

    } else {

        renderPlaceholder(destination);

    }
}

        return true;
    }

    /* ========================================
       BACK TO HOME
    ======================================== */

    function goHome() {
        return navigateTo("home");
    }

    /* ========================================
       CLICK HANDLING
    ======================================== */

    function handleDocumentClick(event) {

        const backButton = event.target.closest(
            '[data-action="go-home"]'
        );

        if (backButton) {

    event.preventDefault();

 if (
    window.MotionModule &&
    typeof window.MotionModule.handleBack === "function" &&
    window.MotionModule.handleBack()
) {
    return;
}

    goHome();
    return;
}

        const screenButton = event.target.closest("[data-screen]");

        if (!screenButton) return;

        const destination = screenButton.dataset.screen;

        if (!destination) return;

        event.preventDefault();
        navigateTo(destination);
    }

    /* ========================================
       INITIALIZATION
    ======================================== */

    function initialize() {

        if (isInitialized) return true;

        homeElement = document.getElementById("homeScreen");
        internalElement = document.getElementById("internalScreen");
        titleElement = document.getElementById("screenTitle");
        contentElement = document.getElementById("screenContent");

        if (
            !homeElement ||
            !internalElement ||
            !titleElement ||
            !contentElement
        ) {
            console.error(
                "ASCEND Navigation: Required screen elements are missing."
            );
            return false;
        }

        document.addEventListener("click", handleDocumentClick);

        navigateTo("home");

        isInitialized = true;

        console.log("ASCEND Navigation: Initialized.");

        return true;
    }

    /* ========================================
       CLEANUP
    ======================================== */

    function destroy() {

        if (!isInitialized) return;

        document.removeEventListener("click", handleDocumentClick);

        isInitialized = false;

        homeElement = null;
        internalElement = null;
        titleElement = null;
        contentElement = null;

        currentScreen = "home";

        console.log("ASCEND Navigation: Destroyed.");
    }

    /* ========================================
       PUBLIC API
    ======================================== */

    return {
        initialize,
        destroy,
        navigateTo,
        goHome,

        getCurrentScreen() {
            return currentScreen;
        },

        isInitialized() {
            return isInitialized;
        }
    };

})();

/* ========================================
   GLOBAL CONNECTION
======================================== */

window.NavigationModule = NavigationModule;

