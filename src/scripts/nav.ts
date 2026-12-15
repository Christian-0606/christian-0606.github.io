// Mobile menu enhancement. The <details>/<summary> already works without JS;
// this adds Escape to close, close on link click, and focus back to the button.
document.querySelectorAll<HTMLDetailsElement>("details.menu").forEach((menu) => {
  const summary = menu.querySelector<HTMLElement>("summary");

  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      summary?.focus();
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.open = false;
    });
  });
});
