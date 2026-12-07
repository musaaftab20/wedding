
/* ==========================================
   WEDDING INVITATION
   Custom interactions and animations
========================================== */

// Wedding: 26 January 2027, 7:00 PM Pakistan Time
const weddingDate = new Date(
    "2027-01-26T19:00:00+05:00"
).getTime();


// ==========================================
// ELEMENTS
// ==========================================

const openButton = document.getElementById("openButton");
const openingScreen = document.getElementById("openingScreen");
const openingCard = document.getElementById("openingCard");
const invitation = document.getElementById("invitation");
const natureContainer = document.getElementById("flowers-container");

let invitationOpened = false;
let natureStarted = false;
let countdownTimer = null;


// ==========================================
// OPEN / UNLOCK WEDDING INVITATION
// ==========================================

if (openingScreen) {
    document.body.style.overflow = "hidden";
}

if (openButton) {
    openButton.addEventListener("click", unlockInvitation);
}

function unlockInvitation() {

    if (invitationOpened) return;

    invitationOpened = true;

    // Card unlocking animation
    if (openingCard) {
        openingCard.classList.add("opened");
    }

    // Start background music from the visitor's click
    startBackgroundMusic();

    setTimeout(() => {

        if (invitation) {
            invitation.classList.remove("hidden");
            invitation.classList.add("invitation-open");
        }

        if (openingScreen) {
            openingScreen.classList.add("is-opening");
        }

        document.body.style.overflow = "auto";

        // Start natural decorations
        startNatureAnimations();

        // Update countdown
        updateCountdown();

    }, 550);

    // Remove opening screen
    setTimeout(() => {

        if (openingScreen) {
            openingScreen.style.display = "none";
        }

    }, 1600);
}


// ==========================================
// BACKGROUND MUSIC - ASMA UL HUSNA
// ==========================================

// Your supplied YouTube video
const youtubeVideoID = "lgm3puP3tMA";

let musicFrame = null;
let musicPlaying = true;
let musicButton = null;

function startBackgroundMusic() {

    if (musicFrame) return;

    // Create YouTube player
    musicFrame = document.createElement("iframe");

    musicFrame.title = "Wedding background music";

    musicFrame.src =
        "https://www.youtube-nocookie.com/embed/" +
        youtubeVideoID +
        "?autoplay=1" +
        "&loop=1" +
        "&playlist=" + youtubeVideoID +
        "&controls=0" +
        "&playsinline=1" +
        "&rel=0" +
        "&enablejsapi=1";

    musicFrame.allow = "autoplay; encrypted-media";

    musicFrame.setAttribute("aria-hidden", "true");

    musicFrame.style.cssText = `
        position: fixed;
        width: 1px;
        height: 1px;
        left: -10px;
        bottom: -10px;
        opacity: 0.01;
        pointer-events: none;
        border: 0;
    `;

    document.body.appendChild(musicFrame);

    createMusicButton();

    // Send a play command after the player loads
    setTimeout(() => {
        sendMusicCommand("playVideo");
    }, 1500);
}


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


function createMusicButton() {

    if (musicButton) return;

    musicButton = document.createElement("button");

    musicButton.className = "music-toggle";
    musicButton.type = "button";
    musicButton.setAttribute("aria-label", "Pause background music");

    musicButton.innerHTML = "♫ <span>Pause Music</span>";

    musicButton.style.cssText = `
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: 1002;
        padding: 13px 20px;
        border: 1px solid #c9aa79;
        border-radius: 30px;
        background: #244b3d;
        color: #fffaf0;
        font-family: inherit;
        font-size: 12px;
        letter-spacing: 1px;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(0,0,0,0.12);
        transition: 0.3s;
    `;

    musicButton.addEventListener("click", toggleMusic);

    document.body.appendChild(musicButton);

}


function toggleMusic() {

    if (!musicFrame) return;

    musicPlaying = !musicPlaying;

    if (musicPlaying) {

        sendMusicCommand("playVideo");

        musicButton.innerHTML = "♫ <span>Pause Music</span>";

        musicButton.setAttribute(
            "aria-label",
            "Pause background music"
        );

    } else {

        sendMusicCommand("pauseVideo");

        musicButton.innerHTML = "♫ <span>Play Music</span>";

        musicButton.setAttribute(
            "aria-label",
            "Play background music"
        );

    }

}


// ==========================================
// DECORATIVE ANIMATION STYLES
// ==========================================

function installNatureStyles() {

    if (document.getElementById("nature-animation-styles")) return;

    const style = document.createElement("style");

    style.id = "nature-animation-styles";

    style.textContent = `

        #flowers-container {
            position: fixed;
            inset: 0;
            overflow: hidden;
            pointer-events: none;
            z-index: 5;
        }

        .falling-leaf {
            position: absolute;
            top: -60px;
            opacity: 0;
            pointer-events: none;
            color: #879b76;
            animation: leafDrift linear forwards;
            user-select: none;
            will-change: transform, opacity;
        }

        @keyframes leafDrift {

            0% {
                transform: translate3d(0, -20px, 0) rotate(0deg);
                opacity: 0;
            }

            12% {
                opacity: 0.65;
            }

            85% {
                opacity: 0.7;
            }

            100% {
                transform:
                    translate3d(var(--drift), 110vh, 0)
                    rotate(var(--spin));
                opacity: 0;
            }

        }

        .flying-bird {
            position: absolute;
            left: -70px;
            pointer-events: none;
            animation: birdFlight linear forwards;
            will-change: transform;
        }

        .flying-bird svg {
            width: 38px;
            height: 25px;
            overflow: visible;
            fill: none;
            stroke: #70816d;
            stroke-width: 2.2;
            stroke-linecap: round;
        }

        @keyframes birdFlight {

            0% {
                transform: translate3d(-60px, 0, 0) scale(.75);
                opacity: 0;
            }

            10% {
                opacity: .8;
            }

            50% {
                transform: translate3d(50vw, -22px, 0) scale(1);
            }

            90% {
                opacity: .8;
            }

            100% {
                transform: translate3d(calc(100vw + 100px), 8px, 0) scale(.8);
                opacity: 0;
            }

        }

        @media (prefers-reduced-motion: reduce) {

            .falling-leaf,
            .flying-bird {
                animation: none !important;
                display: none !important;
            }

        }

        @media (max-width: 480px) {

            .music-toggle {
                right: 12px !important;
                bottom: 12px !important;
                padding: 11px 15px !important;
                font-size: 11px !important;
            }

        }

    `;

    document.head.appendChild(style);

}


// ==========================================
// FALLING LEAVES AND FLOWERS
// ==========================================

function createFallingLeaf() {

    if (!natureContainer) return;

    const leafSymbols = [
        "❧",
        "❦",
        "🍃",
        "✿",
        "❀"
    ];

    const leaf = document.createElement("span");

    leaf.className = "falling-leaf";

    leaf.textContent =
        leafSymbols[Math.floor(Math.random() * leafSymbols.length)];

    const duration = 7 + Math.random() * 6;

    const size = 13 + Math.random() * 17;

    const drift = Math.floor(Math.random() * 180) - 90;

    const spin = Math.floor(Math.random() * 500) - 250;

    leaf.style.left = Math.random() * 100 + "vw";

    leaf.style.fontSize = size + "px";

    leaf.style.animationDuration = duration + "s";

    leaf.style.setProperty("--drift", drift + "px");

    leaf.style.setProperty("--spin", spin + "deg");

    // Slightly different colors
    const colors = [
        "#9aaa82",
        "#b0a17e",
        "#c49b9e",
        "#a6ad8b",
        "#d2b58b"
    ];

    leaf.style.color =
        colors[Math.floor(Math.random() * colors.length)];

    natureContainer.appendChild(leaf);

    setTimeout(() => {
        leaf.remove();
    }, duration * 1000 + 200);

}


// ==========================================
// FLYING BIRDS
// ==========================================

function createFlyingBird() {

    if (!natureContainer) return;

    const bird = document.createElement("div");

    bird.className = "flying-bird";

    const height = 10 + Math.random() * 45;

    const duration = 13 + Math.random() * 7;

    const size = 0.7 + Math.random() * 0.5;

    bird.style.top = height + "vh";

    bird.style.animationDuration = duration + "s";

    bird.style.transform = `scale(${size})`;

    // Simple handmade bird silhouette using SVG
    bird.innerHTML = `
        <svg viewBox="0 0 50 30" aria-hidden="true">
            <path d="M3 17 Q12 5 25 17 Q37 5 47 17" />
            <path d="M11 13 Q16 8 22 14" />
            <path d="M28 14 Q35 8 40 13" />
        </svg>
    `;

    natureContainer.appendChild(bird);

    setTimeout(() => {
        bird.remove();
    }, duration * 1000 + 300);

}


// ==========================================
// START ALL NATURE ANIMATIONS
// ==========================================

function startNatureAnimations() {

    if (natureStarted || !natureContainer) return;

    natureStarted = true;

    // Stop animations for visitors who request reduced motion
    if (
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        return;
    }

    installNatureStyles();

    // Gentle falling leaves and flower petals
    const leafInterval = setInterval(() => {
        createFallingLeaf();
    }, 700);

    // Birds fly across the screen occasionally
    const birdInterval = setInterval(() => {
        createFlyingBird();
    }, 5000);

    // Initial decorative petals and leaves
    for (let i = 0; i < 12; i++) {

        setTimeout(() => {
            createFallingLeaf();
        }, i * 180);

    }

    // First bird group
    setTimeout(createFlyingBird, 1200);

    // Keep references available if needed later
    natureContainer.dataset.animations = "active";

}


// ==========================================
// COUNTDOWN TIMER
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


// Start countdown immediately
updateCountdown();

countdownTimer = setInterval(updateCountdown, 1000);


// ==========================================
// FAMILY CONTACTS
// ==========================================

// Edit the four contact numbers in index.html.
// Use international format for tel: links.
// No contact information is automatically collected.


// ==========================================
// END OF WEDDING INVITATION SCRIPT
// ==========================================
