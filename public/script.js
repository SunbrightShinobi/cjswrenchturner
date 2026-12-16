const EMAIL = "cjswrenchturner@gmail.com";

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// Service request form: builds an email to the shop
const form = document.getElementById("quote-form");
const error = document.getElementById("form-error");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.name.trim() || !data.details.trim()) {
    error.hidden = false;
    return;
  }
  error.hidden = true;
  const subject = `Service request: ${data.equipment || "equipment"} - ${data.name}`;
  const body = [
    `Name: ${data.name}`,
    `Phone: ${data.phone || "-"}`,
    `Equipment: ${data.equipment || "-"}`,
    `Location: ${data.location || "-"}`,
    "",
    "Details:",
    data.details,
  ].join("\n");
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.getElementById("year").textContent = new Date().getFullYear();
