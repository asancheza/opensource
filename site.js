"use strict";

const themeToggle = document.querySelector("#theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: light)");

function updateThemeButton() {
  const theme = document.documentElement.dataset.theme ||
    (systemTheme.matches ? "light" : "dark");
  themeToggle.textContent = theme === "dark" ? "Tema claro" : "Tema oscuro";
  themeToggle.setAttribute("aria-label", `Activar ${themeToggle.textContent.toLowerCase()}`);
}

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme ||
    (systemTheme.matches ? "light" : "dark");
  document.documentElement.dataset.theme = currentTheme === "dark" ? "light" : "dark";
  updateThemeButton();
});
systemTheme.addEventListener("change", updateThemeButton);
updateThemeButton();
themeToggle.hidden = false;

const filters = document.querySelector("#filters");
const cards = [...document.querySelectorAll(".card")];
const projectCount = document.querySelector("#project-count");

function filterProjects(category) {
  let count = 0;
  for (const card of cards) {
    card.hidden = category !== "all" && card.dataset.category !== category;
    if (!card.hidden) count += 1;
  }
  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  }
  projectCount.textContent = `${count} de ${cards.length} proyectos`;
}

for (const button of filters.querySelectorAll("button")) {
  button.addEventListener("click", () => filterProjects(button.dataset.filter));
}
filterProjects("all");
filters.hidden = false;
projectCount.hidden = false;
