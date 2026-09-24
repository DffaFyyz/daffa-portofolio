// Paste into the browser console on the running homepage, after the opening.
// Checks focus entry/restoration, native modality, image selection, and cleanup.
(async () => {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const wait = () => new Promise((resolve) => setTimeout(resolve, 600));
  const trigger = document.querySelector('#projects button[aria-label^="Open details"]');
  assert(trigger, "Project trigger missing");
  const previousOverflow = document.body.style.overflow;
  trigger.click();
  await wait();
  const dialog = document.querySelector("dialog:modal");
  assert(dialog, "Project must open as a native modal");
  assert(document.activeElement?.getAttribute("aria-label") === "Close project details", "Close button must receive focus");
  assert(document.body.style.overflow === "hidden", "Background scrolling must be locked");
  const thumbnails = dialog.querySelectorAll("button[aria-pressed]");
  assert(thumbnails.length > 1, "Expected multiple project images");
  thumbnails[1].click();
  await wait();
  assert(thumbnails[1].getAttribute("aria-pressed") === "true", "Thumbnail selection must update");
  dialog.dispatchEvent(new Event("cancel", { cancelable: true }));
  await wait();
  assert(!document.querySelector("dialog:modal"), "Modal must close after cancel");
  assert(document.activeElement === trigger, "Focus must return to the project trigger");
  assert(document.body.style.overflow === previousOverflow, "Scroll lock must be restored");
  console.info("Project modal checks passed. Also verify Tab/Shift+Tab containment and Escape manually.");
})();
