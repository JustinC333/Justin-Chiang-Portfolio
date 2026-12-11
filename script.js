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
  const next = theme === "dark" ? "light" : "dark";
  themeToggle.setAttribute("aria-label", `Switch to ${next} theme`);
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
 
// ============ Mobile menu ============
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");
 
function setMenu(open) {
  navMenu.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
 
navToggle.addEventListener("click", () => setMenu(!navMenu.classList.contains("open")));
navMenu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navMenu.classList.contains("open")) {
    setMenu(false);
    navToggle.focus();
  }
});
 
// ============ Highlight the current section in the nav ============
const navLinks = [...navMenu.querySelectorAll("a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
 
if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => navObserver.observe(s));
 
  // ============ Fade sections in on scroll ============
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".section .container").forEach((el) => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });
}
 
// ============ Footer year ============
document.getElementById("year").textContent = new Date().getFullYear();
 