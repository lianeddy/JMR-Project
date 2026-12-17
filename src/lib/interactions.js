/**
 * Small, dependency-free interaction layer shared by both pages:
 *  - hover glow that follows the mouse on .btn (sets --mx / --my)
 *  - ripple on .btn presses (skipped under reduced motion)
 *  - smooth page-to-page navigation: browsers without cross-document View Transitions get a
 *    short fade-out before leaving; browsers with them use the CSS @view-transition rules.
 */
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Cross-document view transitions ship together with the `pagereveal` event. */
const supportsViewTransitions = () => "onpagereveal" in window;

function onPointerDown(e) {
  if (e.button !== 0 || reduced()) return;
  const btn = e.target.closest?.(".btn");
  if (!btn || btn.disabled) return;
  const r = btn.getBoundingClientRect();
  const size = Math.max(r.width, r.height) * 2.2;
  const dot = document.createElement("span");
  dot.className = "ripple";
  dot.style.width = dot.style.height = `${size}px`;
  dot.style.left = `${e.clientX - r.left - size / 2}px`;
  dot.style.top = `${e.clientY - r.top - size / 2}px`;
  btn.appendChild(dot);
  dot.addEventListener("animationend", () => dot.remove(), { once: true });
}

let raf = 0;
let last = null;
function onPointerMove(e) {
  if (e.pointerType !== "mouse") return;
  last = e;
  if (raf) return;
  raf = requestAnimationFrame(() => {
    raf = 0;
    const btn = last.target.closest?.(".btn");
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    btn.style.setProperty("--mx", `${last.clientX - r.left}px`);
    btn.style.setProperty("--my", `${last.clientY - r.top}px`);
  });
}

function onClick(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest?.("a[href]");
  if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
  const url = new URL(a.href, window.location.href);
  const samePage = url.pathname === window.location.pathname;
  if (url.origin !== window.location.origin || samePage) return;
  if (supportsViewTransitions() || reduced()) return; // CSS handles it, or no motion wanted
  e.preventDefault();
  document.documentElement.classList.add("is-leaving");
  window.setTimeout(() => { window.location.href = url.href; }, 180);
}

export function installInteractions() {
  if (!supportsViewTransitions()) document.documentElement.classList.add("fallback-enter");
  document.addEventListener("pointerdown", onPointerDown, { passive: true });
  document.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("click", onClick);
  // Back/forward cache restores the faded page — undo the fade.
  window.addEventListener("pageshow", () => document.documentElement.classList.remove("is-leaving"));
}
