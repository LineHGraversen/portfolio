const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.getElementById("nav-panel");
const navOverlay = document.querySelector(".nav-overlay");
const navLinks = document.querySelectorAll(".nav-content a");
const year = document.getElementById("year");

function setMenuState(isOpen) {
  body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  navPanel.setAttribute("aria-hidden", String(!isOpen));
  navOverlay.hidden = !isOpen;
}

menuToggle.addEventListener("click", () => {
  const open = !body.classList.contains("menu-open");
  setMenuState(open);
});

navOverlay.addEventListener("click", () => setMenuState(false));
navLinks.forEach((link) => link.addEventListener("click", () => setMenuState(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && body.classList.contains("menu-open")) {
    setMenuState(false);
  }
});

year.textContent = String(new Date().getFullYear());

