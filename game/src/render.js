// render.js — draws Letter Tide state into the page: drifting letter
// bubbles, the spelling tray, score/chain/tide HUD and start/end overlay.

import { TARGET_SCORE, trayWord } from "./state.js";

// Fixed cosy spots in the pool so bubbles never overlap at 1280x800.
const SPOTS = [
  [4, 6], [26, 2], [48, 8], [70, 3], [86, 14],
  [12, 44], [36, 50], [60, 44], [82, 52],
];

const el = (id) => document.getElementById(id);

export function renderPool(state, onPick) {
  const pool = el("pool");
  pool.innerHTML = "";
  state.pool.forEach((tile, i) => {
    const [x, y] = SPOTS[i % SPOTS.length];
    const bubble = document.createElement("button");
    bubble.type = "button";
    bubble.className = "bubble" + (tile.glow ? " glow" : "") +
      (state.tray.includes(tile.id) ? " used" : "");
    bubble.style.left = x + "%";
    bubble.style.top = y + "%";
    bubble.style.animationDelay = (i * 0.37) + "s";
    bubble.textContent = tile.letter.toUpperCase();
    if (tile.glow) {
      const star = document.createElement("span");
      star.className = "star";
      star.textContent = "⭐";
      bubble.appendChild(star);
    }
    bubble.title = tile.glow ? "Glowing tide-letter: doubles your word!" : "Click to catch this letter";
    bubble.addEventListener("click", () => onPick(tile.id));
    pool.appendChild(bubble);
  });
}

export function renderTray(state) {
  const tray = el("tray");
  const word = trayWord(state);
  tray.innerHTML = "";
  if (!word) {
    const empty = document.createElement("span");
    empty.className = "trayempty";
    empty.textContent = "— your word drifts here —";
    tray.appendChild(empty);
    return;
  }
  for (const ch of word) {
    const tile = document.createElement("span");
    tile.className = "traytile";
    tile.textContent = ch.toUpperCase();
    tray.appendChild(tile);
  }
}

export function renderHud(state) {
  el("score").textContent = state.score;
  el("chain").textContent = "×" + state.chain;
  el("wordcount").textContent = state.history.length;
  el("tidefill").style.width = state.tide + "%";
  const feedback = el("feedback");
  feedback.textContent = state.message;
  feedback.className = state.messageKind;
  el("historylist").textContent = state.history.length
    ? state.history.map((w) => w.toUpperCase()).join(" · ")
    : "—";
}

export function renderOverlay(state) {
  const overlay = el("overlay");
  if (state.phase === "playing") { overlay.className = "hidden"; return; }
  overlay.className = "";
  const title = el("overlaytitle");
  const text = el("overlaytext");
  const start = el("start");
  if (state.phase === "won") {
    title.textContent = "🏆 You beat the tide!";
    text.textContent = `Score ${state.score} with ${state.history.length} words: ` +
      state.history.map((w) => w.toUpperCase()).join(", ") +
      `. The pool is yours — play again and chase a longer chain!`;
    start.textContent = "↻ Play again";
  } else if (state.phase === "lost") {
    title.textContent = "🌊 The tide flooded in!";
    text.textContent = `You scored ${state.score} of ${TARGET_SCORE} with ${state.history.length} words. ` +
      "Tip: longer words and the ⭐ glowing letter push the tide back furthest.";
    start.textContent = "↻ Try again";
  } else {
    title.textContent = "🌊 Letter Tide";
    text.textContent = "Catch drifting letters, spell words, use the ⭐ glowing letter to double " +
      "your score, chain word-endings into word-beginnings, and reach 300 points before the tide floods the pool.";
    start.textContent = "▶ Start playing";
  }
}

export function renderAll(state, onPick) {
  renderPool(state, onPick);
  renderTray(state);
  renderHud(state);
  renderOverlay(state);
}
