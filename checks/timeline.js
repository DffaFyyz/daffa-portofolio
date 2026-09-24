// Paste into the browser console after the opening finishes.
(async () => {
  const root = document.documentElement;
  const previousBehavior = root.style.scrollBehavior;
  const previousY = window.scrollY;
  const wait = () => new Promise((resolve) => setTimeout(resolve, 900));
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  root.style.scrollBehavior = "auto";
  try {
    const section = document.getElementById("experience");
    section.scrollIntoView();
    await wait();
    const fill = section.querySelector("[data-timeline-fill]");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      assert(!fill, "Reduced motion must omit animated fills");
    } else {
      assert(fill, "Timeline fill missing");
      const track = fill.parentElement;
      const start = track.getBoundingClientRect().top + window.scrollY;
      const scale = () => new DOMMatrixReadOnly(getComputedStyle(fill).transform).m22;
      window.scrollTo(0, start - innerHeight * 0.7 - 40);
      await wait();
      assert(scale() < 0.05, "Trail must start empty");
      window.scrollTo(0, start + track.offsetHeight - innerHeight * 0.7 + 40);
      await wait();
      assert(scale() > 0.95, "Trail must fill downwards");
      window.scrollTo(0, start - innerHeight * 0.7 - 40);
      await wait();
      assert(scale() < 0.05, "Trail must retract scrolling upward");
    }
    console.info("Timeline checks passed; visually check marker and border flashes.");
  } finally {
    window.scrollTo(0, previousY);
    root.style.scrollBehavior = previousBehavior;
  }
})();
