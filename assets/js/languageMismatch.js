// Language mismatch detection
(function () {
  const DISMISSED_KEY = "langMismatchDismissed";

  // Check if already dismissed
  if (localStorage.getItem(DISMISSED_KEY)) {
    return;
  }

  // Suggest the first browser language the site supports (switcher options carry data-lang + dialog strings;
  // hreflang is invalid on <option>, so the selector keys off a data attribute)
  const options = document.querySelectorAll(
    ".header__navigation__lang option[data-lang]",
  );
  let link;
  for (const pref of navigator.languages) {
    const code = pref.toLowerCase().split("-")[0];
    link = [...options].find((o) => o.getAttribute("data-lang") === code);
    if (link) break;
  }
  if (!link || link.getAttribute("data-lang") === document.documentElement.lang)
    return;

  // Create dialog
  const dialog = document.createElement("div");
  dialog.className = "lang-dialog-container";
  dialog.style.cssText = `
    position: fixed;
    bottom: 16px;
    right: 16px;
    border-radius: 6px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    padding: 14px 16px;
    max-width: calc(100vw - 32px);
    width: max-content;
    z-index: 10000;
    font-family: system-ui, -apple-system, sans-serif;
    animation: slideIn 0.3s ease-out;
  `;

  dialog.innerHTML = `
    <style>
      .lang-dialog-container {
        --bg: white;
        --text: #333;
        --accent: #15803d; /* WCAG 1.4.3: >=4.5:1 auf weissem Hintergrund */
        --accent-dark: #15803d;
        --accent-light: #f0fdf4;
        --border-width: 2px;
      }

      @media (prefers-color-scheme: dark) {
        .lang-dialog-container {
          --bg: #1f2937;
          --text: #f1f1f4;
          --accent: #0fdd42;
          --accent-dark: #00002d;
          --accent-light: #374151;
        }
      }

      @keyframes slideIn {
        from {
          transform: translateY(100px);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }

      .lang-dialog-container {
        background: var(--bg);
      }

      .lang-dialog-message {
        margin: 0 0 12px 0;
        color: var(--text);
        font-size: 14px;
        line-height: 1.4;
      }

      .lang-dialog-buttons {
        display: flex;
        gap: 8px;
        flex-wrap: nowrap;
      }

      .lang-dialog-btn {
        padding: 8px 16px;
        border: none;
        border-radius: 4px;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
        text-decoration: none;
        text-align: center;
        white-space: nowrap;
      }

      .lang-dialog-btn-primary {
        background: var(--accent);
        color: var(--bg);
        border: var(--border-width) solid var(--accent);
      }

      .lang-dialog-btn-primary:hover {
        background: var(--accent-dark);
        color: var(--bg);
      }

      .lang-dialog-btn-secondary {
        background: var(--bg);
        color: var(--accent);
        border: var(--border-width) solid var(--accent);
      }

      .lang-dialog-btn-secondary:hover {
        background: var(--accent-light);
      }

      @media (prefers-color-scheme: dark) {
        .lang-dialog-btn-primary {
          color: var(--accent-dark);
        }

        .lang-dialog-btn-primary:hover {
          background: var(--accent);
          color: var(--accent-dark);
        }

        .lang-dialog-btn-secondary {
          background: transparent;
        }
      }
    </style>
    <p class="lang-dialog-message"></p>
    <div class="lang-dialog-buttons">
      <button class="lang-dialog-btn lang-dialog-btn-secondary" id="langDialogStay"></button>
      <a href="/" class="lang-dialog-btn lang-dialog-btn-primary"></a>
    </div>
  `;

  // texts and target come from the DOM, so set them as text/path, never as HTML
  dialog.querySelector("p").textContent = link.dataset.msg;
  dialog.querySelector("#langDialogStay").textContent = link.dataset.stay;
  const $switch = dialog.querySelector("a");
  $switch.textContent = link.dataset.switch;
  $switch.pathname = link.value;

  document.body.appendChild(dialog);

  // Handle dismiss
  dialog
    .querySelector("#langDialogStay")
    .addEventListener("click", function () {
      localStorage.setItem(DISMISSED_KEY, "true");
      dialog.style.animation = "slideIn 0.3s ease-out reverse";
      setTimeout(() => dialog.remove(), 300);
    });
})();
