const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");

const questionScreen = document.getElementById("question-screen");
const successScreen = document.getElementById("success-screen");

const heartsContainer = document.getElementById("hearts-container");

// YES button
yesBtn.addEventListener("click", () => {
  questionScreen.classList.add("hidden");
  successScreen.classList.remove("hidden");
  startHearts();
});

// NO button (moves randomly 😆)
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 300 - 150;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// Floating hearts function ❤️
function startHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "🍻";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 4000);
  }, 200);
}