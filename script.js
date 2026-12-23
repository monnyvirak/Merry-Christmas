
// =====================================
// CUTE GIRLY CHRISTMAS 2026
// Main JavaScript
// =====================================

// 1. Falling snow animation
const snowContainer = document.getElementById("snow");

function createSnow() {
    const snow = document.createElement("div");

    snow.className = "snowflake";
    snow.textContent = Math.random() > 0.5 ? "❄" : "✧";

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = (10 + Math.random() * 18) + "px";
    snow.style.animationDuration = (4 + Math.random() * 5) + "s";

    snowContainer.appendChild(snow);

    setTimeout(() => snow.remove(), 10000);
}

setInterval(createSnow, 180);


// 2. Floating hearts animation
const heartsContainer = document.getElementById("hearts");

function createHeart() {
    const heart = document.createElement("div");

    heart.className = "floating-heart";

    const hearts = ["💗", "💕", "💖", "💝", "🎀"];
    heart.textContent = hearts[
        Math.floor(Math.random() * hearts.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 600);


// 3. Christmas countdown
const timer = document.getElementById("timer");

function updateCountdown() {

    // Christmas Day 2026
    const christmas = new Date(2026, 11, 25, 0, 0, 0);

    const now = new Date();
    const difference = christmas.getTime() - now.getTime();

    if (difference <= 0) {
        timer.textContent = "🎄 Merry Christmas! 🎄";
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

    timer.textContent =
        `${days} Days : ${hours} Hrs : ${minutes} Min : ${seconds} Sec`;
}

updateCountdown();
setInterval(updateCountdown, 1000);


// 4. Surprise popup
const modal = document.getElementById("modal");

document.getElementById("surpriseBtn").addEventListener("click", () => {
    modal.classList.add("show");
});

function closeModal() {
    modal.classList.remove("show");
}

document.getElementById("closeBtn").addEventListener("click", closeModal);
document.getElementById("okayBtn").addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModal();
    }
});


// 5. Send love button
document.getElementById("heartBtn").addEventListener("click", () => {

    for (let i = 0; i < 20; i++) {
        setTimeout(createHeart, i * 100);
    }

    document.getElementById("heartBtn").textContent =
        "💗 Love Sent!";
});


// 6. Christmas bell melody
let audioContext = null;
let musicInterval = null;
let musicPlaying = false;
let noteIndex = 0;

const melody = [
    659, 659, 659, 659, 659, 659,
    659, 784, 523, 587, 659,
    698, 698, 698, 698, 698,
    659, 659, 659, 587, 587,
    659, 587, 784
];

function playBell() {

    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value =
        melody[noteIndex % melody.length];

    gain.gain.setValueAtTime(
        0.12,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.4
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.4);

    noteIndex++;
}


// Play / Pause music
const musicButton = document.getElementById("musicBtn");

musicButton.addEventListener("click", async () => {

    if (!musicPlaying) {

        audioContext = audioContext ||
            new (window.AudioContext || window.webkitAudioContext)();

        await audioContext.resume();

        playBell();

        musicInterval = setInterval(playBell, 450);

        musicPlaying = true;

        musicButton.textContent = "🔇 Stop Music";

    } else {

        clearInterval(musicInterval);

        musicPlaying = false;

        musicButton.textContent = "🎵 Play Music";
    }
});


// 7. Console welcome
console.log("🎀 Welcome to Cute Christmas 2026!");
console.log("Made with love and Christmas magic 💗");
