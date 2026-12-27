/* ========================================
   ASCEND — APPLICATION STARTUP
   File: scripts/app.js
======================================== */

const AscendApp = (() => {

    let isStarted = false;

    /* =====================================
       INITIALIZE APPLICATION
    ===================================== */

    function initialize() {
        if (isStarted) return;

        console.log("ASCEND: Starting application...");

        try {

            // 1. Initialize event system
            if (typeof initializeEvents === "function") {
                initializeEvents();
            }

            // 2. Restore previously saved user data
            if (typeof restoreAppState === "function") {
                restoreAppState();
            }

            // 3. Initialize application state
            if (typeof initializeState === "function") {
                initializeState();
            }

            // 4. Initialize Home module
            if (
                typeof HomeModule !== "undefined" &&
                typeof HomeModule.initialize === "function"
            ) {
                HomeModule.initialize();
            }

            isStarted = true;

            console.log("ASCEND: Application started successfully.");

        } catch (error) {

            console.error(
                "ASCEND: Application startup failed.",
                error
            );

        }
    }


    /* =====================================
       APPLICATION STATUS
    ===================================== */

    function isInitialized() {
        return isStarted;
    }


    /* =====================================
       PUBLIC API
    ===================================== */

    return {
        initialize,
        isInitialized
    };

})();


/* ========================================
   APPLICATION ENTRY POINT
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
