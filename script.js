
/* ==========================================
   ABDUL RAFAY — WEDDING INVITATION
   Final interactive version
========================================== */

"use strict";


// ==========================================
// 1. WEDDING DATE
// ==========================================

const weddingDate = new Date(
    "2027-01-26T19:00:00+05:00"
).getTime();


// ==========================================
// 2. HTML ELEMENTS
// ==========================================

const openButton = document.getElementById("openButton");
const openingScreen = document.getElementById("openingScreen");
const openingCard = document.getElementById("openingCard");
const invitation = document.getElementById("invitation");
const natureContainer = document.getElementById("flowers-container");

let invitationOpened = false;
let natureStarted = false;

let countdownTimer = null;
let natureTimer = null;

let musicFrame = null;
let musicButton = null;
let musicPlaying = false;



// ==========================================
// 3. OPEN THE ENVELOPE — CLICK FIX
// ==========================================

const openButton = document.getElementById("openButton");
const openingScreen = document.getElementById("openingScreen");
const openingCard = document.getElementById("openingCard");
const invitation = document.getElementById("invitation");

let invitationOpened = false;

if (openingScreen) {
    document.body.style.overflow = "hidden";
}

if (openButton) {

    openButton.disabled = false;

    openButton.addEventListener("click", function (event) {

        event.preventDefault();
        event.stopPropagation();

        if (invitationOpened) return;

        invitationOpened = true;
        openButton.disabled = true;

        // Start music after the visitor's click.
        if (typeof startBackgroundMusic === "function") {
            startBackgroundMusic();
        }

        // Open the envelope flap.
        if (openingCard) {
            openingCard.classList.add("opened");
        }

        // Animate the two birds.
        document.body.classList.add("invitation-unlocked");

        // Reveal the wedding invitation.
        setTimeout(function () {

            if (invitation) {
                invitation.classList.remove("hidden");
            }

            if (openingScreen) {
                openingScreen.classList.add("is-opening");
            }

            document.body.style.overflow = "auto";

            if (typeof startNatureAnimations === "function") {
                startNatureAnimations();
            }

            if (typeof updateCountdown === "function") {
                updateCountdown();
            }

        }, 1000);

        // Remove opening screen.
        setTimeout(function () {

            if (openingScreen) {
                openingScreen.style.display = "none";
            }

        }, 2050);

    });

}

// ==========================================
// 4. ASMA-UL-HUSNA BACKGROUND SOUND
// ==========================================

// Your supplied YouTube video.
const youtubeVideoID = "lgm3puP3tMA";

function startBackgroundMusic() {

    if (musicFrame) return;

    musicFrame = document.createElement("iframe");

    musicFrame.title = "Asma-ul-Husna background audio";

    const origin = encodeURIComponent(window.location.origin);

    musicFrame.src =
        "https://www.youtube-nocookie.com/embed/" +
        youtubeVideoID +
        "?autoplay=1" +
        "&loop=1" +
        "&playlist=" + youtubeVideoID +
        "&controls=0" +
        "&playsinline=1" +
        "&rel=0" +
        "&enablejsapi=1" +
        "&origin=" + origin;

    musicFrame.allow = "autoplay; encrypted-media";

    musicFrame.setAttribute("aria-hidden", "true");

    musicFrame.setAttribute("tabindex", "-1");

    musicFrame.style.cssText = `
        position: fixed;
        width: 1px;
        height: 1px;
        left: -5px;
        bottom: -5px;
        opacity: 0.01;
        pointer-events: none;
        border: 0;
    `;

    document.body.appendChild(musicFrame);

    createMusicButton();

    musicPlaying = true;

    // Backup play request after YouTube initializes.
    setTimeout(function () {
        sendMusicCommand("playVideo");
    }, 1500);

}


// Send commands to the YouTube player.
function sendMusicCommand(command) {

    if (!musicFrame || !musicFrame.contentWindow) return;

    musicFrame.contentWindow.postMessage(
        JSON.stringify({
            event: "command",
            func: command,
            args: []
        }),
        "https://www.youtube-nocookie.com"
    );

}


// ==========================================
// 5. MUSIC PAUSE / RESUME BUTTON
// ==========================================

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

    musicButton.style.cssText = `
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: 1002;
        min-width: 75px;
        padding: 11px 19px;
        cursor: pointer;
        font-family: Poppins, sans-serif;
        font-size: 11px;
        letter-spacing: 1px;
        border-radius: 25px;
    `;

    musicButton.addEventListener("click", toggleMusic);

    document.body.appendChild(musicButton);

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


// ==========================================
// 6. FALLING FLOWERS AND LEAVES
// ==========================================

function createFallingDecoration() {

    if (!natureContainer) return;

    const decorations = [
        {
            symbol: "❀",
            color: "#bd8584",
            className: "petal"
        },
        {
            symbol: "✿",
            color: "#c59b91",
            className: "petal"
        },
        {
            symbol: "❁",
            color: "#d2b18e",
            className: "petal"
        },
        {
            symbol: "🍃",
            color: "#82977a",
            className: "falling-leaf"
        },
        {
            symbol: "❧",
            color: "#879b7e",
            className: "falling-leaf"
        }
    ];

    const selected =
        decorations[Math.floor(Math.random() * decorations.length)];

    const element = document.createElement("span");

    element.className = selected.className;

    element.textContent = selected.symbol;

    const duration = 8 + Math.random() * 6;

    const size = 13 + Math.random() * 12;

    const drift = Math.floor(Math.random() * 130) - 65;

    const rotation = Math.floor(Math.random() * 500) - 250;

    element.style.position = "absolute";

    element.style.left = Math.random() * 100 + "vw";

    element.style.fontSize = size + "px";

    element.style.color = selected.color;

    element.style.animationDuration = duration + "s";

    element.style.setProperty("--sway", drift + "px");

    element.style.setProperty("--rotation", rotation + "deg");

    element.style.pointerEvents = "none";

    natureContainer.appendChild(element);

    setTimeout(function () {
        element.remove();
    }, duration * 1000 + 300);

}


// ==========================================
// 7. START NATURAL ANIMATIONS
// ==========================================

function startNatureAnimations() {

    if (natureStarted || !natureContainer) return;

    natureStarted = true;

    const reducedMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) return;

    // A few decorations appear immediately.
    for (let i = 0; i < 12; i++) {

        setTimeout(function () {
            createFallingDecoration();
        }, i * 250);

    }

    // Gentle, ongoing falling petals and leaves.
    natureTimer = setInterval(function () {

        const activeDecorations =
            natureContainer.querySelectorAll(".petal, .falling-leaf").length;

        // Prevent excessive elements on slower phones.
        if (activeDecorations < 18) {
            createFallingDecoration();
        }

    }, 1100);

}


// ==========================================
// 8. TWO BIRDS
// ==========================================

// The blue and yellow bird pair is included directly
// in index.html as SVG artwork.
// Its flight and wing animations are controlled by CSS.
//
// The body receives this class as the envelope opens:
//
// body.invitation-unlocked
//
// No additional bird elements are needed here.


// ==========================================
// 9. COUNTDOWN
// ==========================================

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

    const now = Date.now();

    const difference = weddingDate - now;


    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        const subtitle = document.querySelector(".countdown-subtitle");

        if (subtitle) {
            subtitle.textContent = "The special day has arrived!";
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


// Run countdown on page load.
updateCountdown();

countdownTimer = setInterval(updateCountdown, 1000);


// ==========================================
// 10. FAMILY CONTACTS
// ==========================================

// Contact numbers are stored in index.html.
// No forms, emails or databases are used.


// ==========================================
// END OF WEDDING INVITATION
// ==========================================
