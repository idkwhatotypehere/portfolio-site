// Safe localStorage/sessionStorage helpers (private browsing can throw).

export function safeGet(storage, key) {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSet(storage, key, value) {
  try {
    storage.setItem(key, value);
  } catch {
    // Storage unavailable (e.g. blocked cookies): preference just won't persist.
  }
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
