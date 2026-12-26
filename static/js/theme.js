/**
 * Dark/Light theme toggle with localStorage persistence.
 * The initial theme is already applied inline in base.html to avoid a flash;
 * this file only wires up the toggle button.
 */
(function () {
  const STORAGE_KEY = "portfolio-theme";
  const root = document.documentElement;
  const toggleButton = document.getElementById("themeToggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (toggleButton) {
      toggleButton.setAttribute("aria-pressed", String(theme === "light"));
    }
  }

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  if (toggleButton) {
    toggleButton.addEventListener("click", () => {
      const nextTheme = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem(STORAGE_KEY, nextTheme);
    });
  }

  applyTheme(currentTheme());
})();
