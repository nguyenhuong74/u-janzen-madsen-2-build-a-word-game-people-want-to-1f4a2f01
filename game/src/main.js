// main.js — Letter Tide entry point: owns the round, the tide clock and
// redraws. Hash states (#play, #end) seed realistic mid/end rounds so
// screenshots show the real game exactly as a player meets it.

import { newRound, pickTile, tickTide } from "./state.js";
import { renderAll } from "./render.js";
import { bindControls } from "./input.js";

const state = newRound();
let lastTick = performance.now();

function refresh() {
  renderAll(state, (tileId) => { pickTile(state, tileId); refresh(); });
}

function startRound() {
  Object.assign(state, newRound(), { phase: "playing" });
  lastTick = performance.now();
  refresh();
}

function tideClock(now) {
  const seconds = Math.min((now - lastTick) / 1000, 0.25);
  lastTick = now;
  if (state.phase === "playing") {
    tickTide(state, seconds);
    refresh();
  }
  requestAnimationFrame(tideClock);
}

/** Replace the pool with fixed letters; returns tile ids by position. */
function seedPool(letters, glowIndex) {
  state.pool = letters.map((letter, i) => ({
    id: 9000 + i, letter, glow: i === glowIndex,
  }));
  return state.pool.map((t) => t.id);
}

function seedMidGame() {
  state.phase = "playing";
  const ids = seedPool([..."shelletid"], 5); // glowing second E still drifting
  state.tray = [ids[0], ids[1], ids[2], ids[3], ids[4]]; // SHELL in the tray
  state.score = 168;
  state.chain = 3;
  state.lastLetter = "e";
  state.history = ["ocean", "wave", "tide"];
  state.usedWords = new Set(state.history);
  state.tide = 46;
  state.message = "✅ TIDE +96 (⭐ glow ×2 · 🔗 chain ×3) — SHELL is ready, press SEND!";
  state.messageKind = "good";
}

function seedEndGame() {
  state.phase = "won";
  seedPool([..."seashells"], 2);
  state.score = 342;
  state.chain = 4;
  state.history = ["ocean", "wave", "tide", "shell", "pearl", "storm"];
  state.usedWords = new Set(state.history);
  state.tide = 38;
  state.message = "✅ STORM +120 (🔗 chain ×4) — target reached!";
  state.messageKind = "good";
}

bindControls(state, refresh, startRound);
if (location.hash === "#play") seedMidGame();
else if (location.hash === "#end") seedEndGame();
refresh();
requestAnimationFrame(tideClock);
