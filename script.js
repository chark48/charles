/* =====================================================
   Amina Namono, PORTFOLIO - script.js
   Features: mobile menu, project rendering + filtering,
   contact-form validation, theme saved in localStorage,
   automatic footer year.
   ===================================================== */
"use strict";

/* ---------- 1. Project data (single source of truth) ---------- */
const projects = [
  { title: "School Website", category: "web",
    text: "A 4-page responsive website for a primary school, " +
          "with fees table and photo gallery." },
  { title: "FocusTasks App", category: "app",
    text: "A task manager with add, edit, delete, search and " +
          "localStorage saving. Built in UFIT-ICT-020." },
  { title: "Salon Price Poster", category: "design",
    text: "A print-ready price list poster designed for a " +
          "local salon." },
  { title: "Bakery Website", category: "web",
    text: "One-page site for a bakery with menu, prices and a " +
          "WhatsApp order button." },
  { title: "Quiz App", category: "app",
    text: "A 10-question ICT quiz with instant marking, score " +
          "and a play-again button." },
  { title: "Business Card Design", category: "design",
    text: "Front and back business card, designed and " +
          "print-ready." }
];

const grid = document.getElementById("projectGrid");
const emptyMsg = document.getElementById("projectEmpty");
const label = { web: "Website", app: "Web app", design: "Design" };

function renderProjects(filter) {
  const list = filter === "all"
    ? projects
    : projects.filter(p => p.category === filter);

  grid.innerHTML = list.map(p => `
    <article class="card">
      <span class="project-tag">${label[p.category]}</span>
      <h3>${p.title}</h3>
      <p>${p.text}</p>
    </article>`).join("");

  emptyMsg.hidden = list.length > 0;
}

/* ---------- 2. Filter buttons ---------- */
const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});
renderProjects("all");

/* ---------- 3. Mobile menu ---------- */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.addEventListener("click", e => {
  if (e.target.tagName === "A") navLinks.classList.remove("open");
});

/* ---------- 4. Theme toggle, saved in localStorage ---------- */
const themeBtn = document.getElementById("themeBtn");
const THEME_KEY = "amina-portfolio-theme";

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}
applyTheme(localStorage.getItem(THEME_KEY) || "light");

themeBtn.addEventListener("click", () => {
  const next = document.body.classList.contains("dark")
    ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem(THEME_KEY, next);
});

/* ---------- 5. Contact form validation ---------- */
const form = document.getElementById("contactForm");

function setError(id, message) {
  document.getElementById(id).textContent = message;
}

form.addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("cName").value.trim();
  const phone = document.getElementById("cPhone").value.trim();
  const msg = document.getElementById("cMsg").value.trim();
  let firstBad = null;

  const okName = name.length >= 2;
  setError("errName", okName ? "" : "Please enter your name.");
  if (!okName) firstBad = firstBad || "cName";

  const okPhone = /^0\d{9}$/.test(phone);
  setError("errPhone",
    okPhone ? "" : "Enter a 10-digit number starting with 0.");
  if (!okPhone) firstBad = firstBad || "cPhone";

  const okMsg = msg.length >= 10;
  setError("errMsg",
    okMsg ? "" : "Please write at least 10 characters.");
  if (!okMsg) firstBad = firstBad || "cMsg";

  const success = document.getElementById("formSuccess");
  if (firstBad) {
    success.textContent = "";
    document.getElementById(firstBad).focus();
    return;
  }

  success.textContent =
    "Thank you, " + name + "! Your message is ready. " +
    "I will reply within one working day.";
  form.reset();
});

/* ---------- 6. Automatic footer year ---------- */
document.getElementById("year").textContent =
  new Date().getFullYear();
