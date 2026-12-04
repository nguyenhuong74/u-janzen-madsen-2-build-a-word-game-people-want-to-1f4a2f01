// input.js — keyboard and button controls for Letter Tide.

import { pickLetter, undoPick, clearTray, sendWord, useHint } from "./state.js";

/** Wire buttons + keys to state changes; `refresh` redraws after each move. */
export function bindControls(state, refresh, startRound) {
  const act = (fn) => () => { fn(state); refresh(); };
  document.getElementById("undo").addEventListener("click", act(undoPick));
  document.getElementById("clear").addEventListener("click", act(clearTray));
  document.getElementById("hint").addEventListener("click", act(useHint));
  document.getElementById("send").addEventListener("click", act(sendWord));
  document.getElementById("start").addEventListener("click", startRound);

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (state.phase !== "playing" && (key === "Enter" || key === " ")) {
      event.preventDefault(); startRound(); return;
    }
    if (/^[a-zA-Z]$/.test(key) && key.toLowerCase() !== "h") {
      pickLetter(state, key.toLowerCase());
    } else if (key.toLowerCase() === "h") {
      useHint(state);
    } else if (key === "Backspace") {
      event.preventDefault(); undoPick(state);
    } else if (key === "Enter") {
      sendWord(state);
    } else if (key === "Escape") {
      clearTray(state);
    } else {
      return;
    }
    refresh();
  });
}
