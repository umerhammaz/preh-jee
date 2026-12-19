import { MEMORIES } from "../data/memories.js";

export function initTimeline() {
  const list = document.querySelector("[data-timeline-list]");
  if (!list) return;

  list.innerHTML = "";
  MEMORIES.forEach((memory) => {
    const item = document.createElement("li");
    item.className = "timeline__item";

    const dot = document.createElement("span");
    dot.className = "timeline__dot";
    dot.setAttribute("aria-hidden", "true");

    const date = document.createElement("p");
    date.className = "timeline__date";
    date.textContent = memory.date;

    const title = document.createElement("h3");
    title.className = "timeline__title";
    title.textContent = memory.title;

    const text = document.createElement("p");
    text.className = "timeline__text";
    text.textContent = memory.text;

    item.append(dot, date, title, text);
    list.appendChild(item);
  });
}