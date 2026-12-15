// Theme toggle: saves the choice in localStorage. No saved choice = follow the device.
const root = document.documentElement;
const media = window.matchMedia("(prefers-color-scheme: dark)");

function current(): "light" | "dark" {
  const set = root.getAttribute("data-theme");
  if (set === "light" || set === "dark") return set;
  return media.matches ? "dark" : "light";
}

function sync(): void {
  const next = current() === "dark" ? "light" : "dark";
  document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((btn) => {
    btn.setAttribute("aria-label", `Switch to ${next} theme`);
  });
}

document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage blocked: the choice just won't persist */
    }
    sync();
  });
});

media.addEventListener("change", sync);
sync();
