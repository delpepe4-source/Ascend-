
/* ========================================
   ASCEND - APPLICATION STARTUP
======================================== */

const AscendApp = (() => {

    let isStarted = false;

    function initialize() {

        if (isStarted) return;

        console.log("ASCEND: Starting application...");

        try {

            // 1. Prepare the event system
            if (typeof initializeEvents === "function") {
                initializeEvents();
            }

            // 2. Restore previously saved data
            if (typeof restoreAppState === "function") {
                restoreAppState();
            }

            // 3. Initialize application state
            if (typeof initializeState === "function") {
                initializeState();
            }

            // 4. Initialize navigation
            if (
                typeof NavigationModule !== "undefined" &&
                typeof NavigationModule.initialize === "function"
            ) {
                NavigationModule.initialize();
            }

            // 5. Initialize Home
            if (
                typeof HomeModule !== "undefined" &&
                typeof HomeModule.initialize === "function"
            ) {
                HomeModule.initialize();
            }

            // 6. Initialize Motion
            if (
                typeof MotionModule !== "undefined" &&
                typeof MotionModule.initialize === "function"
            ) {
                MotionModule.initialize();

               console.log(
    "ASCEND Motion ready:",
    MotionModule.isInitialized()
);
            }

            isStarted = true;

            console.log(
                "ASCEND: Application started successfully."
            );

        } catch (error) {

            console.error(
                "ASCEND: Application startup failed.",
                error
            );

        }
    }

    function isInitialized() {
        return isStarted;
    }

    return {
        initialize,
        isInitialized
    };

})();

/* ========================================
   START APPLICATION
======================================== */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        AscendApp.initialize,
        { once: true }
    );

} else {

    AscendApp.initialize();

}
