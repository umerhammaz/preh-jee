import { SITE_CONFIG } from "../config/site.config.js";

export function readStore(key) {
  try {
    return localStorage.getItem(`${SITE_CONFIG.storagePrefix}:${key}`);
  } catch {
    return null;
  }
}

export function writeStore(key, value) {
  try {
    localStorage.setItem(`${SITE_CONFIG.storagePrefix}:${key}`, value);
  } catch {
    // storage unavailable — safe to ignore
  }
}