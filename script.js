// Text area character counter with a 280-character limit
const LIMIT = 280;
const text = document.getElementById("text");
const charsEl = document.getElementById("chars");
const wordsEl = document.getElementById("words");
const remainingEl = document.getElementById("remaining");
const warningEl = document.getElementById("warning");
const bar = document.getElementById("bar");

function update() {
  const value = text.value;
  const chars = value.length;
  // Words = groups of non-space characters; empty text means 0 words
  const words = value.trim() === "" ? 0 : value.trim().split(/\s+/).length;
  const remaining = LIMIT - chars;

  charsEl.textContent = chars;
  wordsEl.textContent = words;
  remainingEl.textContent = remaining;
  bar.style.width = Math.min(100, (chars / LIMIT) * 100) + "%";

  // Colour states: normal -> warning (last 30 chars) -> over limit
  const state = remaining < 0 ? "over" : remaining <= 30 ? "warn" : "";
  bar.className = state;
  remainingEl.className = state;
  text.classList.toggle("over", state === "over");

  warningEl.textContent =
    state === "over" ? "You have crossed the " + LIMIT + " character limit!" :
    state === "warn" ? "Careful — only " + remaining + " characters left." : "";
}

text.addEventListener("input", update);
document.getElementById("clear").onclick = () => { text.value = ""; update(); text.focus(); };
update();
