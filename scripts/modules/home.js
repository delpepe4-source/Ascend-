
/* ========================================
   ASCEND — HOME MODULE
   File: scripts/modules/home.js
======================================== */

const HomeModule = (() => {

    // HOME MUSIC TRACKS
    const tracks = [
        {
            title: "The Quiet Within",
            artist: "A moment to slow down",
            image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85"
        },
        {
            title: "Into the Open",
            artist: "Find your own direction",
            image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85"
        },
        {
            title: "Beyond the Horizon",
            artist: "Keep moving forward",
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85"
        }
    ];

    let currentTrack = 0;
    let isPlaying = false;

    // UPDATE THE MUSIC PLAYER DISPLAY
    function renderTrack() {
        const image = document.getElementById("musicImage");
        const title = document.getElementById("trackTitle");
        const artist = document.getElementById("trackArtist");

        if (!image || !title || !artist) return;

        const track = tracks[currentTrack];

        image.style.opacity = "0.2";

        title.textContent = track.title;
        artist.textContent = track.artist;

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

    // NEXT TRACK
    function nextTrack() {
        currentTrack = (currentTrack + 1) % tracks.length;
        renderTrack();
    }

    // PREVIOUS TRACK
    function previousTrack() {
        currentTrack =
            (currentTrack - 1 + tracks.length) % tracks.length;

        renderTrack();
    }

    // PLAY / PAUSE DISPLAY
    function togglePlay() {
        isPlaying = !isPlaying;

        const button = document.getElementById("playButton");

        if (button) {
            button.textContent = isPlaying ? "Ⅱ" : "▶";
            button.setAttribute(
                "aria-label",
                isPlaying ? "Pause" : "Play"
            );
        }
    }

    // INITIALIZE HOME MODULE
    function initialize() {
        const homeScreen = document.getElementById("homeScreen");

        if (!homeScreen) {
            console.warn("ASCEND Home: Home screen not found.");
            return;
        }

        renderTrack();

        console.log("ASCEND Home module initialized.");
    }

    return {
        initialize,
        nextTrack,
        previousTrack,
        togglePlay
    };

})();


// CONNECT TO EXISTING HTML BUTTONS
window.nextTrack = HomeModule.nextTrack;
window.previousTrack = HomeModule.previousTrack;
window.togglePlay = HomeModule.togglePlay;


// INITIALIZE WHEN THE PAGE IS READY
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", HomeModule.initialize);
} else {
    HomeModule.initialize();
}

