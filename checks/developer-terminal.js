// Paste into the browser console after the opening finishes.
(async () => {
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  const wait = () => new Promise((resolve) => setTimeout(resolve, 500));
  const trigger = [...document.querySelectorAll("#about button")].find((button) => button.textContent.includes("Open terminal"));
  assert(trigger, "Terminal trigger missing");
  trigger.click();
  await wait();
  const dialog = document.querySelector('dialog[aria-labelledby="developer-terminal-title"]');
  const input = dialog.querySelector("input");
  assert(dialog.matches(":modal") && document.activeElement === input, "Terminal must open modally with input focus");
  const run = async (command) => {
    [...dialog.querySelectorAll('[aria-label="Command suggestions"] button')].find((button) => button.textContent === command).click();
    await wait();
  };
  await run("fastfetch");
  assert(dialog.querySelector('[role="log"]').textContent.includes("Focus:"), "neofetch output missing");
  input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
  await wait();
  assert(input.value === "fastfetch", "History must recall last command");
  const typeCommand = async (command) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, command);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await wait();
    input.form.requestSubmit();
    await wait();
  };
  await typeCommand("projects");
  const project = dialog.querySelector('[role="log"] button');
  assert(project, "Project links missing");
  project.click();
  await wait();
  const preview = [...document.querySelectorAll("dialog:modal")].find((item) => item !== dialog);
  assert(preview, "Nested project preview missing");
  preview.dispatchEvent(new Event("cancel", { cancelable: true }));
  await wait();
  assert(document.activeElement === project, "Project close must restore terminal focus");
  await run("clear");
  assert(!dialog.querySelector('[role="log"]').textContent.includes("$"), "clear must remove command output");
  await run("exit");
  assert(!dialog.isConnected && document.activeElement === trigger, "exit must close and restore trigger focus");
  console.info("Terminal checks passed; also check physical Escape, Tab containment, and mobile keyboard.");
})();
