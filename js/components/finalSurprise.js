import { SITE_CONFIG } from "../config/site.config.js";

export function initFinalSurprise() {
  const button = document.querySelector("[data-heart-button]");
  const msg = document.querySelector("[data-heart-message]");
  if (!button || !msg) return;

  const HOLD_MS = 900;
  let holdTimer = null;

  const start = () => {
    if (holdTimer) return;
    button.classList.add("is-beating");
    holdTimer = setTimeout(() => {
      msg.textContent = SITE_CONFIG.finalMessage;
      msg.hidden = false;
      holdTimer = null;
    }, HOLD_MS);
  };

  const stop = () => {
    button.classList.remove("is-beating");
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
  };

  button.addEventListener("pointerdown", start);
  button.addEventListener("pointerup", stop);
  button.addEventListener("pointerleave", stop);
  button.addEventListener("pointercancel", stop);

  button.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      start();
    }
  });
  button.addEventListener("keyup", (e) => {
    if (e.key === " " || e.key === "Enter") {
      stop();
    }
  });
}