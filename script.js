
const openBtn = document.getElementById("openBtn");
const letterWrap = document.getElementById("letterWrap");

// Membuka surat
openBtn.addEventListener("click", () => {
    openBtn.style.display = "none";

    letterWrap.classList.add("show");

    setTimeout(() => {
        letterWrap.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 300);
});

// Floating hearts
function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 17) + "px";
    heart.style.animationDuration = (7 + Math.random() * 6) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 13000);
}

setInterval(createHeart, 1100);

// Subtle sparkle effect
function createSparkle() {
    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";
    sparkle.innerHTML = "✧";

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparkle.style.fontSize = (8 + Math.random() * 10) + "px";
    sparkle.style.animationDelay = Math.random() * 2 + "s";

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 5000);
}

setInterval(createSparkle, 1300);
