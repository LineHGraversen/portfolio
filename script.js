const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.getElementById("nav-panel");
const navOverlay = document.querySelector(".nav-overlay");
const navLinks = document.querySelectorAll("#nav-panel a");
const year = document.getElementById("year");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

function setMenuState(isOpen) {
  if (!menuToggle || !navPanel || !navOverlay) return;
  body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  navPanel.setAttribute("aria-hidden", String(!isOpen));
  navOverlay.hidden = !isOpen;
  if (!isOpen) {
    document.querySelectorAll(".nav-dropdown[open]").forEach((el) => {
      el.removeAttribute("open");
    });
  }
}

if (menuToggle && navPanel) {
  menuToggle.addEventListener("click", () => {
    const open = !body.classList.contains("menu-open");
    setMenuState(open);
  });
}

if (navOverlay) {
  navOverlay.addEventListener("click", () => setMenuState(false));
}

navLinks.forEach((link) => link.addEventListener("click", () => setMenuState(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && body.classList.contains("menu-open")) {
    setMenuState(false);
  }
});

function setMediaPlayState(button, isPlaying) {
  if (!button) return;
  button.classList.toggle("is-playing", isPlaying);
  button.setAttribute(
    "aria-label",
    isPlaying ? "Pause interview med Aidan" : "Afspil interview med Aidan"
  );
}

document.querySelectorAll(".photo-slot--media").forEach((slot) => {
  const audio = slot.querySelector(".media-audio");
  const button = slot.querySelector(".media-play-btn");
  if (!audio || !button) return;

  button.addEventListener("click", () => {
    if (audio.paused) {
      document.querySelectorAll(".media-audio").forEach((otherAudio) => {
        if (otherAudio === audio || otherAudio.paused) return;
        otherAudio.pause();
        const otherButton = otherAudio
          .closest(".photo-slot--media")
          ?.querySelector(".media-play-btn");
        setMediaPlayState(otherButton, false);
      });
      audio.play();
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", () => setMediaPlayState(button, true));
  audio.addEventListener("pause", () => setMediaPlayState(button, false));
  audio.addEventListener("ended", () => setMediaPlayState(button, false));
});

document.querySelectorAll(".media-project-intro-clip").forEach((clip) => {
  const btn = clip.querySelector(".media-project-read-more");
  const body = clip.querySelector(".media-project-intro-body");
  if (!btn || !body) return;

  btn.addEventListener("click", () => {
    const expanded = clip.classList.toggle("is-expanded");
    btn.setAttribute("aria-expanded", String(expanded));
    btn.textContent = expanded ? "Vis mindre" : "Se mere";
  });
});

