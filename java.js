// INTRO BUTTON
function showIntro() {
    const message = document.getElementById("introMessage");
    if (message) {
        message.classList.add("show");
    }
}

// LETTER BUTTON
function openLetter() {
    const letter = document.getElementById("letterBox");
    if (letter) {
        letter.classList.toggle("show");
    }
}

// REASON CARDS
function cardClicked(card) {
    card.classList.toggle("clicked");
}

// YES BUTTON
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

function sayYes() {
    const message = document.getElementById("yesMessage");
    if (message) {
        message.style.display = "block";
        message.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    if (noButton) {
        noButton.remove();
    }

    if (yesButton) {
        yesButton.style.transform = "scale(1)";
    }

    createHearts(25);
}

// NO BUTTON (runs away cleanly on desktop & mobile)
let dodgeCount = 0;

function moveNoButton(event) {
    if (!noButton) return;
    if (event && event.cancelable) {
        event.preventDefault();
    }

    const padding = 20;
    const btnWidth = noButton.offsetWidth || 120;
    const btnHeight = noButton.offsetHeight || 50;
    const maxX = Math.max(padding, window.innerWidth - btnWidth - padding);
    const maxY = Math.max(padding, window.innerHeight - btnHeight - padding);

    const x = padding + Math.random() * (maxX - padding);
    const y = padding + Math.random() * (maxY - padding);

    noButton.style.position = "fixed";
    noButton.style.left = `${x}px`;
    noButton.style.top = `${y}px`;
    noButton.style.zIndex = "20";

    dodgeCount += 1;
    if (yesButton) {
        const scale = Math.min(1.25, 1 + dodgeCount * 0.04);
        yesButton.style.transform = `scale(${scale})`;
    }
}

if (noButton) {
    noButton.addEventListener("mouseenter", moveNoButton);
    noButton.addEventListener("pointerenter", moveNoButton);
    noButton.addEventListener("touchstart", moveNoButton, { passive: false });
    noButton.addEventListener("click", moveNoButton);
}

// FLOATING HEARTS
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("floating-heart");
    heart.innerHTML = "❤️";
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.fontSize = `${15 + Math.random() * 20}px`;
    heart.style.animationDuration = `${3 + Math.random() * 3}s`;

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

function createHearts(amount) {
    for (let i = 0; i < amount; i++) {
        setTimeout(createHeart, i * 100);
    }
}

setInterval(createHeart, 700);

// MUSIC
const music = document.getElementById("music");
const musicIcon = document.getElementById("musicIcon");

function toggleMusic() {
    if (!music || !musicIcon) return;

    if (music.paused) {
        music.play().then(() => {
            musicIcon.className = "fa-solid fa-volume-high";
        }).catch(() => {
            musicIcon.className = "fa-solid fa-music";
        });
    } else {
        music.pause();
        musicIcon.className = "fa-solid fa-music";
    }
}