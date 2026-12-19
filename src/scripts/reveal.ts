// Scroll reveals (SPEC.md §6.7, §6.8). Each [data-reveal] element fades in and rises once.
// Nothing is hidden until this script runs, so no script, no support or reduced motion = all visible.
const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (targets.length && !reduce && "IntersectionObserver" in window) {
  const show = (el: Element) => el.classList.add("is-revealed");

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        show(entry.target);
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );

  document.documentElement.classList.add("reveal-ready");
  targets.forEach((el) => observer.observe(el));

  // Tabbing into something that is still faded out shows it straight away.
  document.addEventListener("focusin", (e) => {
    const el = (e.target as Element).closest("[data-reveal]");
    if (el) show(el);
  });
}