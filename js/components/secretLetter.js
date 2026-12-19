import { LETTER } from "../data/letter.js";

export function initSecretLetter() {
  const button = document.querySelector("[data-letter-open]");
  const content = document.querySelector("[data-letter-content]");
  if (!button || !content) return;

  button.addEventListener("click", () => {
    if (!content.hidden) return;

    content.innerHTML = "";
    LETTER.forEach((para, index) => {
      const p = document.createElement("p");
      p.className = "letter__para";
      p.textContent = para;
      if (index === 0) {
        p.classList.add("letter__greeting");
      }
      content.appendChild(p);
    });

    const sign = document.createElement("p");
    sign.className = "letter__sign";
    sign.textContent = "— Always yours";
    content.appendChild(sign);

    content.hidden = false;
    button.hidden = true;
  });
}