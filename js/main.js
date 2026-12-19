import { SITE_CONFIG } from "./config/site.config.js";
import { initTimeline } from "./components/timeline.js";
import { initReasons } from "./components/reasons.js";
import { initMemoryJar } from "./components/memoryJar.js";
import { initCoupons } from "./components/coupons.js";
import { initSecretLetter } from "./components/secretLetter.js";
import { initFinalSurprise } from "./components/finalSurprise.js";
import { initHearts } from "./components/hearts.js";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function typeWriter(el, text, speed = 55) {
  if (!el) return;
  if (prefersReducedMotion()) {
    el.textContent = text;
    return;
  }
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

  initTimeline();
  initReasons();
  initMemoryJar();
  initCoupons();
  initSecretLetter();
  initFinalSurprise();
  initHearts();
}

document.addEventListener("DOMContentLoaded", init);