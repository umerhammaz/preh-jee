const MAX_HEARTS = 24;
const HEARTS_PER_BURST = 10;

function spawnHearts(overlay) {
  for (let i = 0; i < HEARTS_PER_BURST; i++) {
    if (overlay.childElementCount >= MAX_HEARTS) return;
    const heart = document.createElement("span");
    heart.className = "heart-burst__heart";
    heart.textContent = "\u2665";
    heart.setAttribute("aria-hidden", "true");
    heart.style.setProperty("--heart-left", `${Math.random() * 100}vw`);
    heart.style.setProperty("--heart-top", `${Math.random() * 100}vh`);
    heart.style.setProperty("--heart-size", `${16 + Math.random() * 28}px`);
    heart.style.setProperty("--heart-drift", `${(Math.random() - 0.5) * 120}px`);
    heart.style.setProperty("--heart-rotate", `${(Math.random() - 0.5) * 60}deg`);
    heart.style.setProperty("--heart-duration", `${900 + Math.random() * 700}ms`);
    heart.addEventListener("animationend", () => heart.remove());
    overlay.appendChild(heart);
  }
}

export function initHearts() {
  const trigger = document.querySelector("[data-hearts-trigger]");
  if (!trigger) return;

  const overlay = document.createElement("div");
  overlay.className = "heart-burst";
  overlay.setAttribute("aria-hidden", "true");
  document.body.appendChild(overlay);

  trigger.addEventListener("click", () => spawnHearts(overlay));
}