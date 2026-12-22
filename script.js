// ---- Your details: fill these in ----
const CONFIG = {
  email: "",    // e.g. "you@example.com"
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-name"
};

document.getElementById("year").textContent = new Date().getFullYear();

// Contact links
const emailLink = document.querySelector("[data-email-link]");
const linkedinLink = document.querySelector("[data-linkedin-link]");
if (CONFIG.email) emailLink.href = `mailto:${CONFIG.email}`;
if (CONFIG.linkedin) linkedinLink.href = CONFIG.linkedin;

// Contact form: opens the visitor's email app with the message filled in (no server needed).
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  let firstInvalid = null;
  for (const field of form.querySelectorAll("input, textarea")) {
    const ok = field.checkValidity() && field.value.trim() !== "";
    field.setAttribute("aria-invalid", ok ? "false" : "true");
    if (!ok && !firstInvalid) firstInvalid = field;
  }
  if (firstInvalid) {
    status.textContent = "Please fill in every field with a valid email.";
    firstInvalid.focus();
    return;
  }
  if (!CONFIG.email) {
    status.textContent = "Email isn't set up yet. Please reach out on GitHub for now.";
    return;
  }
  const data = new FormData(form);
  const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
  const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`);
  window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
  status.textContent = "Opening your email app…";
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Fade sections in as they scroll into view.
const panels = document.querySelectorAll(".panel");
if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  panels.forEach((panel, i) => {
    if (i > 0) { panel.classList.add("reveal"); observer.observe(panel); }
  });
}

// 3D tilt on project cards (mouse only).
if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
  for (const card of document.querySelectorAll(".tilt")) {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(10px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  }
}

// Highlight the nav link for the section on screen.
const navLinks = document.querySelectorAll(".nav nav a");
const sections = [...navLinks].map((a) => document.querySelector(a.getAttribute("href")));
if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
      }
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => s && navObserver.observe(s));
}
