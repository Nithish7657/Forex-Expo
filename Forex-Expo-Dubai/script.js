
const body = document.body;
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const KEY = "forex-dubai-inspired-theme";

function applyTheme(mode) {
  body.classList.remove("light", "dark");
  body.classList.add(mode);
  if (themeBtn) themeBtn.textContent = mode === "dark" ? "Light Mode" : "Dark Mode";
  localStorage.setItem(KEY, mode);
}

applyTheme(localStorage.getItem(KEY) || "dark");

themeBtn?.addEventListener("click", () => {
  const next = body.classList.contains("dark") ? "light" : "dark";
  applyTheme(next);
});

menuBtn?.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

document.addEventListener("click", (e) => {
  if (!mobileMenu || !menuBtn) return;
  const inside = mobileMenu.contains(e.target) || menuBtn.contains(e.target);
  if (!inside) mobileMenu.classList.remove("open");
});

function animateCount(el) {
  const target = Number(el.dataset.count || 0);
  const duration = 1400;
  let start = null;

  function step(ts) {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(target * eased).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      entry.target.querySelectorAll(".count-up").forEach((el) => {
        if (!el.dataset.done) {
          el.dataset.done = "1";
          animateCount(el);
        }
      });
    }
  });
}, { threshold: 0.18 });

reveals.forEach((el) => io.observe(el));

window.addEventListener("load", () => {
  document.querySelectorAll(".count-up").forEach((el) => {
    const parent = el.closest(".reveal");
    if (!parent || parent.classList.contains("visible")) {
      if (!el.dataset.done) {
        el.dataset.done = "1";
        animateCount(el);
      }
    }
  });
});

/* ==========================
   LIVE COUNTDOWN TIMER
========================== */

function startCountdown() {
  // Event Date: 22 September 2026
  const eventDate = new Date("2026-09-22T09:00:00").getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance <= 0) {
      document.getElementById("days").textContent = "00";
      document.getElementById("hours").textContent = "00";
      document.getElementById("minutes").textContent = "00";
      document.getElementById("seconds").textContent = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) /
      (1000 * 60 * 60)
    );

    const minutes = Math.floor(
      (distance % (1000 * 60 * 60)) /
      (1000 * 60)
    );

    const seconds = Math.floor(
      (distance % (1000 * 60)) /
      1000
    );

    document.getElementById("days").textContent =
      String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
      String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
      String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
      String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

document.addEventListener("DOMContentLoaded", startCountdown);
