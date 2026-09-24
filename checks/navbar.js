// Paste into the browser console after the opening finishes.
(async () => {
  const root = document.documentElement;
  const previousBehavior = root.style.scrollBehavior;
  const previousY = window.scrollY;
  const wait = () => new Promise((resolve) => setTimeout(resolve, 500));
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const active = () => [...document.querySelectorAll('nav a[aria-current="location"]')];
  root.style.scrollBehavior = "auto";
  try {
    window.scrollTo(0, 0);
    await wait();
    assert(active().length === 0, "Hero must have no active section link");
    for (const id of ["about", "projects", "experience", "resume", "contact"]) {
      document.getElementById(id).scrollIntoView();
      await wait();
      assert(active().length === 2 && active().every((link) => link.hash === `#${id}`), `${id}: desktop and mobile active links must match`);
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await wait();
    assert(active().every((link) => link.hash === "#contact"), "Page bottom must select Contact");
    console.info("Navbar checks passed");
  } finally {
    window.scrollTo(0, previousY);
    root.style.scrollBehavior = previousBehavior;
  }
})();
