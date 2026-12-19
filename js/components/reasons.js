import { REASONS } from "../data/reasons.js";
import { readStore, writeStore } from "../core/storage.js";

export function initReasons() {
  const grid = document.querySelector("[data-reasons-grid]");
  const progress = document.querySelector("[data-reasons-progress]");
  if (!grid) return;

  const found = new Set();
  const stored = readStore("reasons-found");
  if (stored) {
    try {
      const arr = JSON.parse(stored);
      if (Array.isArray(arr)) arr.forEach((i) => found.add(i));
    } catch {
      // corrupted storage — ignore
    }
  }

  function updateProgress() {
    if (progress) {
      progress.textContent = `${found.size} of ${REASONS.length} discovered.`;
    }
  }

  grid.innerHTML = "";
  REASONS.forEach((reason, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "reason-card";
    card.setAttribute("aria-label", `Reason number ${index + 1}`);

    const num = document.createElement("span");
    num.className = "reason-card__num";
    num.textContent = `#${index + 1}`;

    const text = document.createElement("span");
    text.className = "reason-card__text";
    text.textContent = reason;

    card.append(num, text);

    if (found.has(index)) {
      card.classList.add("is-revealed");
    }

    card.addEventListener("click", () => {
      if (card.classList.contains("is-revealed")) return;
      card.classList.add("is-revealed");
      found.add(index);
      writeStore("reasons-found", JSON.stringify([...found]));
      updateProgress();
    });

    grid.appendChild(card);
  });

  updateProgress();
}