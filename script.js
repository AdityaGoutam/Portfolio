
// Typing animation for job titles
const jobTitles = [
  "Full Stack Developer",
  "Data Analyst",
  "ML Engineer",
  "Software Developer"
];
const typedText = document.getElementById("typed-text");
const cursor = document.getElementById("cursor");
let titleIndex = 0;
let charIndex = 0;
let typing = true;

function typeJobTitle() {
  const currentTitle = jobTitles[titleIndex];
  if (typing) {
    if (charIndex < currentTitle.length) {
      typedText.textContent += currentTitle.charAt(charIndex);
      charIndex++;
      setTimeout(typeJobTitle, 80);
    } else {
      typing = false;
      setTimeout(typeJobTitle, 1200); // Pause before deleting
    }
  } else {
    if (charIndex > 0) {
      typedText.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      setTimeout(typeJobTitle, 40);
    } else {
      typing = true;
      titleIndex = (titleIndex + 1) % jobTitles.length;
      setTimeout(typeJobTitle, 400); // Pause before typing next
    }
  }
}

window.addEventListener("DOMContentLoaded", () => {
  typedText.textContent = "";
  typeJobTitle();

  // Responsive nav menu
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    // Close menu when a link is clicked (mobile UX)
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // Section fade-in on scroll
  const sections = document.querySelectorAll('.section');
  const revealSection = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  };
  const sectionObserver = new window.IntersectionObserver(revealSection, {
    threshold: 0.15
  });
  sections.forEach(section => {
    sectionObserver.observe(section);
  });
});
