
/* ========================================
   ASCEND — HOME MODULE
   File: scripts/modules/home.js
======================================== */

const HomeModule = (() => {

    /* =====================================
       1. MUSIC LIBRARY
    ===================================== */

    const tracks = [
        {
            title: "The Quiet Within",
            artist: "A moment to slow down",
            image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
            src: ""
        },
        {
            title: "Into the Open",
            artist: "Find your own direction",
            image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
            src: ""
        },
        {
            title: "Beyond the Horizon",
            artist: "Keep moving forward",
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
            src: ""
        }
    ];

    let currentTrack = 0;
    let isPlaying = false;
    let isInitialized = false;

    let audio = null;
    let eventHandler = null;
    let unsubscribeStateChange = null;

    const boundElements = [];


    /* =====================================
       2. DAILY THOUGHTS
    ===================================== */

    const dailyThoughts = [
        "Small steps, taken consistently, create extraordinary change.",
        "You do not need to have everything figured out. Just keep moving.",
        "Progress is built through the choices you make every day.",
        "Take care of the person you are becoming.",
        "Your journey is yours. Move at your own pace.",
        "Discipline is choosing what matters over what feels easy.",
        "Every new day is another opportunity to begin."
    ];

    function getDailyThought() {
        const today = new Date();

        const dayNumber = Math.floor(
            Date.UTC(
                today.getFullYear(),
                today.getMonth(),
                today.getDate()
            ) / 86400000
        );

        return dailyThoughts[
            ((dayNumber % dailyThoughts.length) + dailyThoughts.length)
            % dailyThoughts.length
        ];
    }

    function renderDailyThought() {
        const thoughtElement = document.querySelector(
            "[data-home-thought]"
        );

        if (!thoughtElement) return;

        thoughtElement.textContent = getDailyThought();
    }


    /* =====================================
       3. MUSIC PLAYER ENGINE
    ===================================== */

    function createAudioEngine() {
        if (audio) return;

        audio = new Audio();
        audio.preload = "metadata";

        audio.addEventListener("ended", nextTrack);

        audio.addEventListener("play", () => {
            isPlaying = true;
            updatePlayButton();
        });

        audio.addEventListener("pause", () => {
            isPlaying = false;
            updatePlayButton();
        });

        audio.addEventListener("error", () => {
            isPlaying = false;
            updatePlayButton();

            setMusicStatus("Unable to load this track.");
        });
    }

    function setMusicStatus(message = "") {
        const status = document.querySelector(
            "[data-music-status]"
        );

        if (status) {
            status.textContent = message;
        }
    }

    function updatePlayButton() {
        const button = document.getElementById("playButton");

        if (!button) return;

        button.textContent = isPlaying ? "Ⅱ" : "▶";

        button.setAttribute(
            "aria-label",
            isPlaying ? "Pause" : "Play"
        );

        button.setAttribute(
            "aria-pressed",
            String(isPlaying)
        );
    }

    function renderTrack() {
        const image = document.getElementById("musicImage");
        const title = document.getElementById("trackTitle");
        const artist = document.getElementById("trackArtist");

        const track = tracks[currentTrack];

        if (!track) return;

        if (title) title.textContent = track.title;
        if (artist) artist.textContent = track.artist;

        if (image && track.image) {
            image.style.transition = "opacity 0.35s ease";
            image.style.opacity = "0.2";

            const newImage = new Image();

            newImage.onload = () => {
                image.src = track.image;
                image.style.opacity = "0.88";
            };

            newImage.onerror = () => {
                image.style.opacity = "0.88";
            };

            newImage.src = track.image;
        }

        setMusicStatus("");
        updatePlayButton();
    }

    async function playTrack() {
        createAudioEngine();

        const track = tracks[currentTrack];

        if (!track || !track.src) {
            isPlaying = false;
            updatePlayButton();

            setMusicStatus("Music source not connected yet.");

            return;
        }

        try {
            if (
                audio.src !==
                new URL(track.src, document.baseURI).href
            ) {
                audio.src = track.src;
            }

            await audio.play();

            setMusicStatus("");

        } catch (error) {
            isPlaying = false;
            updatePlayButton();

            setMusicStatus(
                "Playback could not start. Please try again."
            );

            console.warn("ASCEND Music:", error);
        }
    }

    function pauseTrack() {
        if (audio) {
            audio.pause();
        }

        isPlaying = false;
        updatePlayButton();
    }

    function togglePlay() {
        if (isPlaying) {
            pauseTrack();
        } else {
            playTrack();
        }
    }

    function nextTrack() {
        currentTrack = (currentTrack + 1) % tracks.length;

        renderTrack();

        if (isPlaying && tracks[currentTrack].src) {
            playTrack();
        } else {
            pauseTrack();
        }
    }

    function previousTrack() {
        if (audio && audio.currentTime > 3) {
            audio.currentTime = 0;
            return;
        }

        currentTrack =
            (currentTrack - 1 + tracks.length) % tracks.length;

        renderTrack();

        if (isPlaying && tracks[currentTrack].src) {
            playTrack();
        } else {
            pauseTrack();
        }
    }


    /* =====================================
       4. TODAY'S RHYTHM
    ===================================== */

    function getRhythmState() {
        if (typeof getState === "function") {
            return getState("rhythm");
        }

        if (typeof AppState !== "undefined") {
            return AppState.rhythm;
        }

        return null;
    }

    function getLocalDateString(date = new Date()) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function renderTodaysRhythm() {
        const container = document.querySelector(
            "[data-todays-rhythm]"
        );

        if (!container) return;

        const rhythm = getRhythmState();

        if (!rhythm || !Array.isArray(rhythm.schedule)) {
            return;
        }

        const today = getLocalDateString();

        const todaysActivities = rhythm.schedule.filter(activity => {
            return !activity.date || activity.date === today;
        });

        container.replaceChildren();

        if (todaysActivities.length === 0) {
            const emptyState = document.createElement("p");

            emptyState.textContent = "Nothing scheduled for today.";

            container.appendChild(emptyState);

            return;
        }

        todaysActivities.forEach(activity => {
            const item = document.createElement("div");
            item.className = "schedule-item";

            const time = document.createElement("span");
            time.className = "schedule-time";
            time.textContent = activity.time || "";

            const info = document.createElement("div");
            info.className = "schedule-info";

            const name = document.createElement("h3");
            name.textContent =
                activity.title ||
                activity.name ||
                activity.activity ||
                "Scheduled activity";

            info.appendChild(name);

            if (activity.description) {
                const description = document.createElement("p");
                description.textContent = activity.description;
                info.appendChild(description);
            }

            const dot = document.createElement("span");
            dot.className = "schedule-dot";
            dot.setAttribute("aria-hidden", "true");

            item.append(time, info, dot);

            container.appendChild(item);
        });
    }


    /* =====================================
       5. SHARED STATE EVENTS
    ===================================== */

    function handleStateChange(detail) {
        const section = detail && detail.section;

        if (!section || section === "rhythm") {
            renderTodaysRhythm();
        }
    }

    function subscribeToEvents() {
        if (
            typeof onEvent === "function" &&
            !unsubscribeStateChange
        ) {
            eventHandler = handleStateChange;

            unsubscribeStateChange = onEvent(
                "state:changed",
                eventHandler
            );
        }
    }

    function unsubscribeFromEvents() {
        if (typeof unsubscribeStateChange === "function") {
            unsubscribeStateChange();
        } else if (
            eventHandler &&
            typeof offEvent === "function"
        ) {
            offEvent("state:changed", eventHandler);
        }

        unsubscribeStateChange = null;
        eventHandler = null;
    }


    /* =====================================
       6. HOME BUTTON CONNECTIONS
    ===================================== */

    function bindButton(selector, handler) {
        const elements = document.querySelectorAll(selector);

        elements.forEach(element => {
            element.addEventListener("click", handler);

            boundElements.push({
                element,
                handler
            });
        });
    }

    function bindControls() {
        bindButton(
            '[data-action="previous-track"]',
            previousTrack
        );

        bindButton(
            '[data-action="toggle-play"]',
            togglePlay
        );

        bindButton(
            '[data-action="next-track"]',
            nextTrack
        );
    }


    /* =====================================
       7. INITIALIZATION
    ===================================== */

    function initialize() {
        if (isInitialized) return;

        const homeScreen = document.getElementById("homeScreen");

        if (!homeScreen) {
            console.warn("ASCEND Home: Home screen not found.");
            return;
        }

        createAudioEngine();

        renderTrack();
        renderDailyThought();
        renderTodaysRhythm();

        bindControls();
        subscribeToEvents();

        isInitialized = true;

        console.log("ASCEND Home module initialized.");
    }


    /* =====================================
       8. CLEANUP
    ===================================== */

    function destroy() {
        boundElements.forEach(({ element, handler }) => {
            element.removeEventListener("click", handler);
        });

        boundElements.length = 0;

        unsubscribeFromEvents();

        if (audio) {
            audio.pause();
            audio.removeAttribute("src");
            audio.load();

            audio = null;
        }

        isPlaying = false;
        isInitialized = false;
    }


    /* =====================================
       9. PUBLIC MODULE API
    ===================================== */

    return {
        initialize,
        destroy,

        nextTrack,
        previousTrack,
        togglePlay,
        playTrack,
        pauseTrack,

        renderTrack,
        renderDailyThought,
        renderTodaysRhythm,

        getCurrentTrack: () => tracks[currentTrack],

        getTracks: () => tracks.map(track => ({ ...track }))
    };

})();


/* ========================================
   LEGACY BUTTON COMPATIBILITY
======================================== */

window.HomeModule = HomeModule;

window.nextTrack = HomeModule.nextTrack;
window.previousTrack = HomeModule.previousTrack;
window.togglePlay = HomeModule.togglePlay;


/* ========================================
   PAGE INITIALIZATION
======================================== */

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        HomeModule.initialize,
        { once: true }
    );
} else {
    HomeModule.initialize();
}
