/*
------------------------------------------------------------
01. DOM ELEMENT REFERENCES
------------------------------------------------------------

Retrieve the HTML elements responsible for displaying
the counter state and handling user interactions.
*/

const card = document.getElementById("card");
const counterE1 = document.getElementById("counter");
const emojiE1 = document.getElementById("emoji");
const messageE1 = document.getElementById("message");

// Interactive buttons for modifying the counter value.
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

/*
------------------------------------------------------------
02. APPLICATION STATE
------------------------------------------------------------

Store the current counter value.
The counter starts at zero.
*/

let count = 0;

/*
------------------------------------------------------------
03. COUNTER LEVEL CONFIGURATION
------------------------------------------------------------

Define the visual feedback associated with each counter
threshold.

Each level contains:
- min: Minimum value required to activate the level.
- emoji: Visual representation of the current state.
- message: Feedback displayed to the user.
- color: Background color applied to the application card.

Levels are ordered from the lowest to the highest threshold.
*/

const levels = [
{ min: -999, emoji: "😢", message: "Oh non... trop bas !", color: "#7f1d1d" },
{ min: 0, emoji: "😐", message: "Clique pour commencer !", color: "#16213e" },
{ min: 5, emoji: "🙂", message: "Pas mal !", color: "#1e3a8a" },
{ min: 10, emoji: "😄", message: "Tu chauffes !", color: "#065f46" },
{ min: 20, emoji: "🤩", message: "Excellent !", color: "#6d28d9" },
{ min: 50, emoji: "🔥", message: "Incroyable !!!", color: "#b45309" },
];

/*
------------------------------------------------------------
04. CURRENT LEVEL DETECTION
------------------------------------------------------------
*/

/**
 * Determines the appropriate feedback level based on
 * the current counter value.
 *
 * Iterates through the levels in reverse order to find
 * the highest threshold reached by the counter.
 *
 * @returns {Object} The matching level configuration.
 */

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

/*
------------------------------------------------------------
05. DYNAMIC INTERFACE UPDATE
------------------------------------------------------------
*/

/**
 * Updates the user interface to reflect the current
 * counter value and its corresponding feedback level.
 *
 * Synchronizes the numerical display, emoji, feedback
 * message, and background color.
 *
 * Applies a short scaling animation to the emoji
 * whenever the counter changes.
 *
 * @returns {void}
 */

function updateDisplay() {
  const current = currentLevel();

  // Synchronize the interface with the application state.
  counterE1.textContent = String(count);
  emojiE1.textContent = current.emoji;
  messageE1.textContent = current.message;
  card.style.background = current.color;

  // Apply a temporary scaling effect to the emoji.
  emojiE1.style.transform = "scale(1.28)";
  window.setTimeout(() => {
    emojiE1.style.transform = "scale(1)";
  }, 160);
}

/*
------------------------------------------------------------
06. BUTTON EVENT LISTENERS
------------------------------------------------------------

Handle user interactions with the increment, decrement,
and reset buttons.
*/

// Increment the counter by one.
incrementBtn.addEventListener("click", () => {
  count += 1;
  updateDisplay();
});

// Decrement the counter by one.
decrementBtn.addEventListener("click", () => {
  count -= 1;
  updateDisplay();
});

// Restore the counter to its initial value.
resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});

/*
------------------------------------------------------------
07. KEYBOARD SHORTCUTS
------------------------------------------------------------

Provide alternative controls for keyboard navigation.

Supported shortcuts:
+ or = : Increment the counter.
- or _ : Decrement the counter.
0 or R : Reset the counter.

Keyboard shortcuts are ignored when the user is typing
inside an input or textarea element.
*/

document.addEventListener("keydown", (event) => {
  const tag = event.target.tagName;
  // Avoid interfering with text input.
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

/*
------------------------------------------------------------
08. APPLICATION INITIALIZATION
------------------------------------------------------------

Render the initial counter value and its corresponding
visual feedback when the application loads.
*/
updateDisplay();
