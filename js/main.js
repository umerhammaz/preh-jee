import { SITE_CONFIG } from "./config/site.config.js";

function typeWriter(el, text, speed = 55) {
  if (!el) return;
  let i = 0;
  el.textContent = "";
  const tick = () => {
    if (i < text.length) {
      el.textContent += text[i++];
      setTimeout(tick, speed);
    }
  };
  tick();
}

function init() {
  document.title = SITE_CONFIG.siteTitle;

  const heroType = document.querySelector("[data-hero-typewriter]");
  if (heroType) {
    typeWriter(heroType, SITE_CONFIG.heroTypewriter);
  }
}

document.addEventListener("DOMContentLoaded", init);