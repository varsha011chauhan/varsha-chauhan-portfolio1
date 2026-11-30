// Varsha Chauhan — Portfolio interactions
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// Scroll progress indicator
const progress = document.getElementById("pageProgress");
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progress) progress.style.width = `${percent}%`;
}, { passive: true });

// Reveal sections as they enter the viewport
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Rotating role text
const roleNode = document.getElementById("typedRole");
const roles = ["web experiences", "useful applications", "clean interfaces", "software projects"];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
  if (!roleNode) return;
  const current = roles[roleIndex];
  roleNode.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeRole, 75);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeRole, 1250);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeRole, 35);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 300);
  }
}
typeRole();

// Contact form: creates an email draft; no backend or data storage.
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  if (!name || !email || !message) return;
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:varshachauhan1780@gmail.com?subject=${subject}&body=${body}`;
  if (formNote) formNote.textContent = "Your email app should open with the message prepared. Your email app should open with the message prepared.";
});

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Subtle pointer glow on devices with a fine pointer
const glow = document.querySelector(".cursor-glow");
if (glow && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}
