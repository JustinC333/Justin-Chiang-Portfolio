// ============ Theme toggle ============
// Uses the saved choice if there is one, otherwise follows the system setting.
const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

function getSavedTheme() {
  try { return localStorage.getItem("theme"); } catch (e) { return null; }
}

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
}

applyTheme(getSavedTheme() || (systemDark.matches ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(theme);
  try { localStorage.setItem("theme", theme); } catch (e) {}
});

// Follow system changes only while the user has not picked a theme.
systemDark.addEventListener("change", (e) => {
  if (!getSavedTheme()) applyTheme(e.matches ? "dark" : "light");
});

// ============ Highlight the current section in the nav ============
const navLinks = [...document.querySelectorAll(".nav a")];

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${entry.target.id}`) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean)
    .forEach((section) => observer.observe(section));
}

// ============ Footer year ============
document.getElementById("year").textContent = new Date().getFullYear();
