const card = document.getElementById("card");
const counterE1 = document.getElementById("counter");
const emojiE1 = document.getElementById("emoji");
const messageE1 = document.getElementById("message");

const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

let count = 0;

const levels = [
{ min: -999, emoji: "😢", message: "Oh non... trop bas !", color: "#7f1d1d" },
{ min: 0, emoji: "😐", message: "Clique pour commencer !", color: "#16213e" },
{ min: 5, emoji: "🙂", message: "Pas mal !", color: "#1e3a8a" },
{ min: 10, emoji: "😄", message: "Tu chauffes !", color: "#065f46" },
{ min: 20, emoji: "🤩", message: "Excellent !", color: "#6d28d9" },
{ min: 50, emoji: "🔥", message: "Incroyable !!!", color: "#b45309" },
];

function currentLevel() {
  let current = levels[0];
  for (let i = levels.length - 1; i >= 0; i--) {
    if (count >= levels[i].min) {
      current = levels[i];
      break;
    }
  }
  return current;
}

function updateDisplay() {
  const current = currentLevel();

  counterE1.textContent = String(count);
  emojiE1.textContent = current.emoji;
  messageE1.textContent = current.message;
  card.style.background = current.color;

  emojiE1.style.transform = "scale(1.28)";
  window.setTimeout(() => {
    emojiE1.style.transform = "scale(1)";
  }, 160);
}

incrementBtn.addEventListener("click", () => {
  count += 1;
  updateDisplay();
});

decrementBtn.addEventListener("click", () => {
  count -= 1;
  updateDisplay();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});

document.addEventListener("keydown", (event) => {
  const tag = event.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") 
    return;

  if (event.key === "+" || event.key === "=") {
    count += 1;
    updateDisplay();
  } else if (event.key === "-" || event.key === "_") {
    count -= 1;
    updateDisplay();
  } else if (event.key === "0" || event.key === "r" || event.key === "R") {
    count = 0;
    updateDisplay();
  }
})

updateDisplay();
