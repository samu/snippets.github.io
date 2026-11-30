// Inlined before styles on the homepage. CSS still owns positions and motion.
(() => {
  const root = document.documentElement;
  let frame = 0;
  let dockThreshold = Infinity;
  let scene;

  function updateDockState() {
    if (!scene) return;
    const state = window.scrollY >= dockThreshold ? "header" : "intro";
    if (root.getAttribute("data-intro-dock") !== state) {
      root.setAttribute("data-intro-dock", state);
    }
  }

  function measureDockThreshold() {
    if (!scene) return;
    // CSS owns the distance (including small viewport units). Only read layout
    // on initialization/resize, never on each scroll event.
    dockThreshold = scene.getBoundingClientRect().top + window.scrollY;
    updateDockState();
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!CSS.supports("animation-timeline: scroll()")) return;
    scene = document.querySelector(".note-scene");
    if (!scene) return;
    // An ordinary style change reliably starts transitions in mobile engines
    // that skip them when a container query changes during timeline sampling.
    measureDockThreshold();
    window.addEventListener("scroll", updateDockState, { passive: true });
    window.addEventListener("resize", measureDockThreshold);
    matchMedia("(prefers-reduced-motion: reduce)").addEventListener(
      "change",
      measureDockThreshold,
    );
  });

  function holdTransitions() {
    cancelAnimationFrame(frame);
    root.setAttribute("data-intro-restoring", "");
  }

  function restoreTransitions() {
    holdTransitions();
    // Let native scroll restoration and CSS timeline sampling settle first.
    frame = requestAnimationFrame(() => {
      measureDockThreshold();
      frame = requestAnimationFrame(() => {
        updateDockState();
        root.removeAttribute("data-intro-restoring");
      });
    });
  }

  holdTransitions();
  window.addEventListener("pageshow", restoreTransitions);
  window.addEventListener("pagehide", holdTransitions);
})();
