const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const roleElement = document.getElementById("typed-role");
const roles = [
  "Information Technology Student",
  "Aspiring Software Developer",
  "Backend Development Learner",
  "Problem Solver in Progress"
];
let roleIndex = 0;
let characterIndex = roles[0].length;
let deleting = false;

function typeRole() {
  const current = roles[roleIndex];
  if (!deleting) {
    characterIndex++;
    roleElement.textContent = current.slice(0, characterIndex);
    if (characterIndex >= current.length) {
      deleting = true;
      setTimeout(typeRole, 1400);
      return;
    }
  } else {
    characterIndex--;
    roleElement.textContent = current.slice(0, characterIndex);
    if (characterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 35 : 65);
}
setTimeout(typeRole, 1600);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
