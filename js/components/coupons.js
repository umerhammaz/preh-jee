import { COUPONS } from "../data/coupons.js";
import { readStore, writeStore } from "../core/storage.js";

export function initCoupons() {
  const grid = document.querySelector("[data-coupons-grid]");
  if (!grid) return;

  const redeemed = new Set();
  const stored = readStore("coupons-redeemed");
  if (stored) {
    try {
      const arr = JSON.parse(stored);
      if (Array.isArray(arr)) arr.forEach((id) => redeemed.add(id));
    } catch {
      // corrupted storage — ignore
    }
  }

  grid.innerHTML = "";
  COUPONS.forEach((coupon) => {
    const card = document.createElement("article");
    card.className = "coupon";

    const title = document.createElement("h3");
    title.className = "coupon__title";
    title.textContent = coupon.title;

    const desc = document.createElement("p");
    desc.className = "coupon__desc";
    desc.textContent = coupon.description;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn--secondary coupon__btn";

    const isRedeemed = redeemed.has(coupon.id);
    btn.textContent = isRedeemed ? "Redeemed" : "Redeem";
    if (isRedeemed) {
      card.classList.add("is-redeemed");
      btn.disabled = true;
    }

    btn.addEventListener("click", () => {
      if (redeemed.has(coupon.id)) return;
      redeemed.add(coupon.id);
      writeStore("coupons-redeemed", JSON.stringify([...redeemed]));
      card.classList.add("is-redeemed");
      btn.textContent = "Redeemed";
      btn.disabled = true;
    });

    card.append(title, desc, btn);
    grid.appendChild(card);
  });
}