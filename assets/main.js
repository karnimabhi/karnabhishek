document.getElementById("year").textContent = new Date().getFullYear();
const links = window.PROFILE_LINKS || {};
document.querySelectorAll("[data-link]").forEach((el) => {
  const key = el.getAttribute("data-link");
  const value = links[key];
  if (value && value !== "#" && !value.includes("YOUR_")) {
    el.href = key === "email" ? (value.startsWith("mailto:") ? value : "mailto:" + value) : value;
  } else {
    el.style.display = "none";
  }
});
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
