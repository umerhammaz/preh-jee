import { JAR_NOTES } from "../data/jarNotes.js";

export function initMemoryJar() {
  const button = document.querySelector("[data-jar-draw]");
  const note = document.querySelector("[data-jar-note]");
  if (!button || !note) return;

  if (!note.textContent.trim()) {
    note.textContent = "Tap to draw a note from the jar.";
  }

  let lastIndex = -1;

  button.addEventListener("click", () => {
    let index;
    if (JAR_NOTES.length === 1) {
      index = 0;
    } else {
      do {
        index = Math.floor(Math.random() * JAR_NOTES.length);
      } while (index === lastIndex);
    }
    lastIndex = index;
    note.textContent = JAR_NOTES[index];
  });
}