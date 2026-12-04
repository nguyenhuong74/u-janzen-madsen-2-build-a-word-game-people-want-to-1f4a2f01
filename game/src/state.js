// state.js — one round of Letter Tide: the drifting pool, the tray, score,
// chain bonus and the rising tide. Pure logic; render.js draws it.

import { SEED_WORDS, isRealWord, bestHint } from "./words.js";

export const TARGET_SCORE = 300;
export const POOL_SIZE = 9;
const EXTRA_LETTERS = "aeioustnrleaioustnrlbcdfghmpwy";
const TIDE_PER_SECOND = 1.15; // a round lasts roughly 90 seconds of idling

let nextTileId = 1;

function randomOf(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function shuffled(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * A fair pool: the letters of one real seed word (so a long word always
 * exists) topped up with common letters, shuffled into drifting tiles.
 * One tile is the glowing tide-letter that doubles a word using it.
 */
export function makePool() {
  const seed = randomOf(SEED_WORDS);
  const letters = [...seed];
  while (letters.length < POOL_SIZE) letters.push(randomOf([...EXTRA_LETTERS]));
  const tiles = shuffled(letters.slice(0, POOL_SIZE)).map((letter) => ({
    id: nextTileId++, letter, glow: false,
  }));
  randomOf(tiles).glow = true;
  return tiles;
}

export function newRound() {
  return {
    phase: "ready", // ready -> playing -> won | lost
    pool: makePool(),
    tray: [], // tile ids, in spelling order
    score: 0,
    chain: 1,
    lastLetter: null, // chain: next word starting with this letter bonuses
    usedWords: new Set(),
    history: [],
    tide: 12, // percent flooded
    message: "Click letters or type to build your first word!",
    messageKind: "",
  };
}

export function trayWord(state) {
  return state.tray
    .map((id) => state.pool.find((t) => t.id === id)?.letter ?? "")
    .join("");
}

export function pickTile(state, tileId) {
  if (state.phase !== "playing" || state.tray.includes(tileId)) return;
  state.tray.push(tileId);
}

export function pickLetter(state, letter) {
  const tile = state.pool.find((t) => t.letter === letter && !state.tray.includes(t.id));
  if (tile) pickTile(state, tile.id);
}

export function undoPick(state) {
  state.tray.pop();
}

export function clearTray(state) {
  state.tray = [];
}

/** Score a word: length squared, doubled by the glow tile, times chain. */
export function wordScore(state, word, usedGlow, chained) {
  const base = word.length * word.length * 2;
  return base * (usedGlow ? 2 : 1) * (chained ? state.chain : 1);
}

/**
 * Send the tray word. Returns a feedback line; on success the used tiles
 * drift away and fresh letters float in, and the tide is pushed back.
 */
export function sendWord(state) {
  const word = trayWord(state);
  const fail = (text) => { state.message = text; state.messageKind = "bad"; return text; };
  if (state.phase !== "playing") return fail("Press Start first!");
  if (word.length < 3) return fail("Too short — words need 3+ letters.");
  if (state.usedWords.has(word)) return fail(`“${word.toUpperCase()}” already caught — try another!`);
  if (!isRealWord(word)) return fail(`“${word.toUpperCase()}” is not in the tide dictionary. Hint (H) helps!`);

  const usedGlow = state.tray.some((id) => state.pool.find((t) => t.id === id)?.glow);
  const chained = state.lastLetter !== null && word[0] === state.lastLetter;
  const points = wordScore(state, word, usedGlow, chained);
  state.score += points;
  state.usedWords.add(word);
  state.history.push(word);
  state.chain = chained ? Math.min(state.chain + 1, 5) : 1;
  state.lastLetter = word[word.length - 1];
  state.tide = Math.max(4, state.tide - word.length * 2.2);

  // Replace spent tiles with fresh drifting letters; keep one glow tile.
  const spent = new Set(state.tray);
  state.pool = state.pool.map((tile) =>
    spent.has(tile.id)
      ? { id: nextTileId++, letter: randomOf([...EXTRA_LETTERS]), glow: false }
      : tile);
  if (!state.pool.some((t) => t.glow)) randomOf(state.pool).glow = true;
  // Guarantee the pool can still spell something: reseed if it went dry.
  if (!bestHint(state.pool.map((t) => t.letter), state.usedWords)) state.pool = makePool();
  state.tray = [];

  const extras = [usedGlow ? "⭐ glow ×2" : "", chained ? `🔗 chain ×${state.chain}` : ""]
    .filter(Boolean).join(" · ");
  state.message = `✅ ${word.toUpperCase()} +${points}${extras ? " (" + extras + ")" : ""} — next word starting with “${state.lastLetter.toUpperCase()}” chains!`;
  state.messageKind = "good";
  if (state.score >= TARGET_SCORE) state.phase = "won";
  return state.message;
}

export function useHint(state) {
  if (state.phase !== "playing") return;
  const hint = bestHint(state.pool.map((t) => t.letter), state.usedWords);
  if (!hint) { state.message = "No word left in this pool — fresh letters drift in!"; state.pool = makePool(); return; }
  state.score = Math.max(0, state.score - 15);
  state.message = `💡 Hint (−15): try “${hint.toUpperCase()}” (${hint.length} letters).`;
  state.messageKind = "";
}

/** Advance the tide; returns true when the round just ended by flooding. */
export function tickTide(state, seconds) {
  if (state.phase !== "playing") return false;
  state.tide += TIDE_PER_SECOND * seconds;
  if (state.tide >= 100) { state.tide = 100; state.phase = "lost"; return true; }
  return false;
}
