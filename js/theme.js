(function () {
  const storageKey = "portfolio-theme";
  const storedTheme = window.localStorage.getItem(storageKey);
  const initialTheme = storedTheme === "light" || storedTheme === "dark"
    ? storedTheme
    : "dark";

  document.documentElement.dataset.theme = initialTheme;

  function updateThemeButton(theme) {
    const button = document.querySelector(".theme-toggle");
    if (!button) return;
    const isDark = theme === "dark";
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  }

  document.addEventListener("DOMContentLoaded", function () {
    const button = document.querySelector(".theme-toggle");
    updateThemeButton(initialTheme);
    if (!button) return;

    button.addEventListener("click", function () {
      const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = nextTheme;
      window.localStorage.setItem(storageKey, nextTheme);
      updateThemeButton(nextTheme);
    });
  });
})();
