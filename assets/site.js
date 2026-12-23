"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const languages = document.querySelector(".languages");
const themeToggle = document.querySelector(".theme-toggle");
const choices = document.querySelectorAll(".choices button");
const screens = document.querySelectorAll(".screens img");
const hints = document.querySelectorAll(".hint");

/** Select a localized example and keep its screenshot, text and pressed state together. */
function selectExample(event) {
  const selected = Number(event.currentTarget.dataset.screen);
  for (let index = 0; index < choices.length; index++) {
    choices[index].setAttribute("aria-pressed", String(index === selected));
    screens[index].hidden = index !== selected;
    hints[index].hidden = index !== selected;
  }
}

/** Toggle the narrow-screen navigation without leaving the language list over it. */
function toggleNavigation() {
  languages.open = false;
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
}

/** Dismiss the language list when a pointer activates something outside it. */
function closeLanguages(event) {
  if (!languages.contains(event.target)) languages.open = false;
}

/** Return keyboard focus to the control that opened the dismissed menu. */
function dismissMenu(event) {
  if (event.key !== "Escape" || event.defaultPrevented) return;
  if (languages.open) {
    languages.open = false;
    languages.querySelector("summary").focus();
  } else if (menuToggle.getAttribute("aria-expanded") === "true" && menuToggle.offsetWidth) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
  }
}

/** Apply the current mode and match the button's pressed state to it. */
function showTheme() {
  applyTheme();
  themeToggle.setAttribute("aria-pressed", String(document.documentElement.dataset.bsTheme === "dark"));
}

/** Switch modes and remember the choice when browser storage is available. */
function toggleTheme() {
  const theme = document.documentElement.dataset.bsTheme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("pianoles.site.theme", theme);
  } catch {
    // Without storage the choice lasts until the visitor leaves this page.
  }
  document.documentElement.dataset.bsTheme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
}

menuToggle.hidden = false;
themeToggle.hidden = false;
showTheme();
themeToggle.addEventListener("click", toggleTheme);
systemDark.addEventListener("change", showTheme);
window.addEventListener("storage", showTheme);
menuToggle.addEventListener("click", toggleNavigation);
document.addEventListener("click", closeLanguages);
document.addEventListener("keydown", dismissMenu);
for (const control of document.querySelectorAll("[data-screen]")) {
  control.addEventListener("click", selectExample);
}
