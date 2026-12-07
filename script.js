
// =========================================
// WEDDING INVITATION JAVASCRIPT
// =========================================


// WEDDING DATE
// January 26, 2027 at 7 PM Pakistan time (+05:00)

const weddingDate = new Date(
    "2027-01-26T19:00:00+05:00"
).getTime();


// =========================================
// OPEN WEDDING CARD
// =========================================

const openButton = document.getElementById("openButton");
const openingScreen = document.getElementById("openingScreen");
const openingCard = document.getElementById("openingCard");
const invitation = document.getElementById("invitation");

let invitationOpened = false;

openButton.addEventListener("click", function () {

    if (invitationOpened) return;

    invitationOpened = true;

    // Animate the wedding card
    openingCard.classList.add("opened");

    // Reveal the main invitation
    setTimeout(function () {

        invitation.classList.remove("hidden");

        openingScreen.classList.add("is-opening");

        document.body.style.overflow = "auto";

        // Start falling flowers after opening
        startFlowers();

        // Start countdown
        updateCountdown();

    }, 550);

    // Remove opening screen after transition
    setTimeout(function () {

        openingScreen.style.display = "none";

    }, 1600);

});


// Prevent scrolling behind the opening card
document.body.style.overflow = "hidden";


// =========================================
// FALLING FLOWERS
// =========================================

function startFlowers() {

    const container = document.getElementById("flowers-container");

    // Respect the visitor's reduced-motion preference
    if (
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        return;
    }

    const flowers = ["❀", "✿", "❁", "✽", "✾"];

    let flowerCount = 0;

    const maxFlowers = 30;

    const flowerInterval = setInterval(function () {

        if (flowerCount >= maxFlowers) {

            clearInterval(flowerInterval);
            return;

        }

        const flower = document.createElement("span");

        flower.classList.add("petal");

        flower.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        const leftPosition = Math.random() * 100;

        const duration = 5 + Math.random() * 5;

        const size = 14 + Math.random() * 15;

        const sway = Math.floor(Math.random() * 160) - 80;

        const rotation = Math.floor(Math.random() * 720) + 180;

        flower.style.left = leftPosition + "vw";

        flower.style.fontSize = size + "px";

        flower.style.animationDuration = duration + "s";

        flower.style.setProperty("--sway", sway + "px");

        flower.style.setProperty("--rotation", rotation + "deg");

        container.appendChild(flower);

        flowerCount++;

        setTimeout(function () {
            flower.remove();
        }, duration * 1000);

    }, 250);

}


// =========================================
// COUNTDOWN TIMER
// =========================================

function updateCountdown() {

    const now = new Date().getTime();

    const difference = weddingDate - now;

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

    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        document.querySelector(".countdown-subtitle").textContent =
            "The special day has arrived!";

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


// Run the countdown every second
updateCountdown();

setInterval(updateCountdown, 1000);


// =========================================
// FAMILY CONTACT PLACEHOLDERS
// =========================================

// Update phone numbers directly inside index.html.
// Replace both the tel: number and visible placeholder.
// No numbers are invented or sent anywhere.

