
// ==============================================
// ABDUL RAFAY WEDDING INVITATION
// Complete final JavaScript
// ==============================================

"use strict";


// ----------------------------------------------
// 1. ELEMENTS
// ----------------------------------------------

const openButton = document.getElementById("openButton");
const openingScreen = document.getElementById("openingScreen");
const openingCard = document.getElementById("openingCard");
const invitation = document.getElementById("invitation");

const flowersContainer = document.getElementById("flowers-container");
const birdFlight = document.getElementById("birdFlight");
const venueMap = document.getElementById("venueMap");
const mapFallback = document.getElementById("mapFallback");


// ----------------------------------------------
// 2. SETTINGS
// ----------------------------------------------

const WEDDING_DATE = new Date(
    "2027-01-26T19:00:00+05:00"
).getTime();

const YOUTUBE_VIDEO_ID = "lgm3puP3tMA";

let invitationOpened = false;
let musicFrame = null;
let musicButton = null;
let musicPlaying = false;

let countdownTimer = null;
let decorationTimer = null;
let birdRestartTimer = null;


// Lock scrolling until the invitation opens.
if (openingScreen) {
    document.body.style.overflow = "hidden";
}


// ----------------------------------------------
// 3. HEART CLICK — OPEN THE ENVELOPE
// ----------------------------------------------

if (openButton) {

    openButton.addEventListener("click", openInvitation);

} else {

    console.error(
        "Wedding invitation: openButton was not found."
    );

}


function openInvitation(event) {

    if (event) {
        event.preventDefault();
    }

    // Prevent multiple clicks.
    if (invitationOpened) return;

    invitationOpened = true;

    // Disable the heart after the first click.
    openButton.disabled = true;
    openButton.setAttribute("aria-busy", "true");

    // Start music directly from the visitor's click.
    startBackgroundMusic();

    // Play envelope opening animation.
    if (openingCard) {
        openingCard.classList.add("opened");
    }

    // Show the invitation after the letter starts emerging.
    setTimeout(function () {

        if (invitation) {
            invitation.classList.remove("hidden");
            invitation.classList.add("invitation-open");
        }

        if (openingScreen) {
            openingScreen.classList.add("is-opening");
        }

        document.body.style.overflow = "auto";

        // Start decorations and birds.
        startDecorations();
        startBirdFlight();

        // Show the countdown.
        updateCountdown();

    }, 1150);


    // Completely remove opening screen.
    setTimeout(function () {

        if (openingScreen) {
            openingScreen.style.display = "none";
        }

    }, 2050);

}


// ----------------------------------------------
// 4. ASMA-UL-HUSNA BACKGROUND MUSIC
// ----------------------------------------------

function startBackgroundMusic() {

    if (musicFrame) return;

    musicFrame = document.createElement("iframe");

    const encodedOrigin = encodeURIComponent(
        window.location.origin
    );

    musicFrame.title = "Asma-ul-Husna background sound";

    musicFrame.src =
        "https://www.youtube-nocookie.com/embed/" +
        YOUTUBE_VIDEO_ID +
        "?autoplay=1" +
        "&loop=1" +
        "&playlist=" + YOUTUBE_VIDEO_ID +
        "&controls=0" +
        "&playsinline=1" +
        "&rel=0" +
        "&enablejsapi=1" +
        "&origin=" + encodedOrigin;

    musicFrame.allow = "autoplay; encrypted-media; picture-in-picture";

    musicFrame.setAttribute("tabindex", "-1");
    musicFrame.setAttribute("aria-hidden", "true");

    // Keep a valid YouTube player size, but off screen.
    musicFrame.style.cssText = `
        position: fixed;
        left: -10000px;
        top: 0;
        width: 200px;
        height: 200px;
        border: 0;
        pointer-events: none;
    `;

    document.body.appendChild(musicFrame);

    // Add Pause / Resume control.
    createMusicButton();

    musicPlaying = true;

    // Retry play command after player initialization.
    setTimeout(function () {
        sendMusicCommand("playVideo");
    }, 1800);

}


// ----------------------------------------------
// 5. YOUTUBE PLAYER COMMANDS
// ----------------------------------------------

function sendMusicCommand(command) {

    if (!musicFrame || !musicFrame.contentWindow) {
        return;
    }

    musicFrame.contentWindow.postMessage(
        JSON.stringify({
            event: "command",
            func: command,
            args: []
        }),
        "https://www.youtube-nocookie.com"
    );

}


// ----------------------------------------------
// 6. PAUSE / RESUME BUTTON
// ----------------------------------------------

function createMusicButton() {

    if (musicButton) return;

    musicButton = document.createElement("button");

    musicButton.type = "button";
    musicButton.className = "music-toggle";

    musicButton.textContent = "Pause";

    musicButton.setAttribute(
        "aria-label",
        "Pause background sound"
    );

    document.body.appendChild(musicButton);

    musicButton.addEventListener("click", toggleMusic);

}


function toggleMusic() {

    if (!musicFrame) return;

    musicPlaying = !musicPlaying;

    if (musicPlaying) {

        sendMusicCommand("playVideo");

        musicButton.textContent = "Pause";

        musicButton.setAttribute(
            "aria-label",
            "Pause background sound"
        );

    } else {

        sendMusicCommand("pauseVideo");

        musicButton.textContent = "Resume";

        musicButton.setAttribute(
            "aria-label",
            "Resume background sound"
        );

    }

}


// ----------------------------------------------
// 7. FALLING FLOWERS AND LEAVES
// ----------------------------------------------

function createDecoration() {

    if (!flowersContainer) return;

    const symbols = [
        { symbol: "❀", color: "#bd8585" },
        { symbol: "✿", color: "#c39791" },
        { symbol: "❁", color: "#c5aa83" },
        { symbol: "❧", color: "#819477" },
        { symbol: "🍃", color: "#819477" }
    ];

    const selected = symbols[
        Math.floor(Math.random() * symbols.length)
    ];

    const element = document.createElement("span");

    element.className =
        selected.symbol === "❧" || selected.symbol === "🍃"
            ? "falling-leaf"
            : "petal";

    element.textContent = selected.symbol;

    const duration = 8 + Math.random() * 6;
    const size = 13 + Math.random() * 12;
    const drift = Math.floor(Math.random() * 140) - 70;
    const spin = Math.floor(Math.random() * 500) - 250;

    element.style.left = Math.random() * 100 + "vw";
    element.style.fontSize = size + "px";
    element.style.color = selected.color;
    element.style.animationDuration = duration + "s";

    element.style.setProperty("--drift", drift + "px");
    element.style.setProperty("--spin", spin + "deg");

    flowersContainer.appendChild(element);

    setTimeout(function () {
        element.remove();
    }, (duration * 1000) + 300);

}


function startDecorations() {

    if (decorationTimer) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    // A few petals appear as the invitation opens.
    for (let i = 0; i < 10; i++) {

        setTimeout(createDecoration, i * 220);

    }

    // Continue gently, without overcrowding the screen.
    decorationTimer = setInterval(function () {

        const currentCount =
            flowersContainer.querySelectorAll(
                ".petal, .falling-leaf"
            ).length;

        if (currentCount < 16) {
            createDecoration();
        }

    }, 1200);

}


// ----------------------------------------------
// 8. TWO LITTLE BIRDS FLYING LEFT TO RIGHT
// ----------------------------------------------

function startBirdFlight() {

    if (!birdFlight) {
        console.warn("Bird animation element not found.");
        return;
    }

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    launchBirds();

}


function launchBirds() {

    if (!birdFlight) return;

    // Restart the same animation after a short pause.
    birdFlight.classList.remove("fly");

    void birdFlight.offsetWidth;

    birdFlight.classList.add("fly");

}


if (birdFlight) {

    birdFlight.addEventListener("animationend", function (event) {

        if (event.animationName !== "birdsAcross") return;

        birdFlight.classList.remove("fly");

        clearTimeout(birdRestartTimer);

        // Allow the birds to fly across again after a pause.
        birdRestartTimer = setTimeout(function () {

            if (invitationOpened) {
                launchBirds();
            }

        }, 4500);

    });

}


// ----------------------------------------------
// 9. COUNTDOWN
// ----------------------------------------------

function updateCountdown() {

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (
        !daysElement ||
        !hoursElement ||
        !minutesElement ||
        !secondsElement
    ) {
        return;
    }

    const difference = WEDDING_DATE - Date.now();

    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        const subtitle = document.querySelector(
            ".countdown-subtitle"
        );

        if (subtitle) {
            subtitle.textContent =
                "The special day has arrived!";
        }

        if (countdownTimer) {
            clearInterval(countdownTimer);
            countdownTimer = null;
        }

        return;

    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

}


// Start countdown immediately.
updateCountdown();

countdownTimer = setInterval(updateCountdown, 1000);


// ----------------------------------------------
// 10. MAP IMAGE CHECK
// ----------------------------------------------

if (venueMap) {

    venueMap.addEventListener("error", function () {

        venueMap.style.display = "none";

        if (mapFallback) {
            mapFallback.hidden = false;
        }

        console.error(
            "Venue map not found. Check that venue-map.webp is in the repository root."
        );

    });

    venueMap.addEventListener("load", function () {

        venueMap.style.display = "block";

        if (mapFallback) {
            mapFallback.hidden = true;
        }

    });

}


// ----------------------------------------------
// END
// ----------------------------------------------
