// Copy-email button. Only runs when the page has a button with a real email in data-email.
const status = document.querySelector<HTMLElement>("[data-copy-status]");

document.querySelectorAll<HTMLButtonElement>("button[data-email]").forEach((button) => {
  let timer: number | undefined;

  button.addEventListener("click", async () => {
    const email = button.dataset.email ?? "";
    try {
      await navigator.clipboard.writeText(email);
      if (status) status.textContent = button.dataset.copied ?? "Copied!";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (status) status.textContent = "";
      }, 3000);
    } catch {
      // Clipboard blocked: select nothing, stay quiet. The email is visible as text to copy by hand.
    }
  });
});
