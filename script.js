const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  const isOpen = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// ==============================
// DARK / LIGHT THEME
// ==============================

const themeButton = document.getElementById("theme-toggle");

// Load saved theme, or use dark mode by default
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

document.documentElement.setAttribute("data-theme", savedTheme);

function updateThemeButton(theme) {
    if (themeButton) {
        themeButton.textContent = theme === "dark" ? "☀️" : "🌙";

        themeButton.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );
    }
}

updateThemeButton(savedTheme);

// Toggle theme when button is clicked
if (themeButton) {
    themeButton.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        document.documentElement.setAttribute(
            "data-theme",
            newTheme
        );

        localStorage.setItem("portfolio-theme", newTheme);

        updateThemeButton(newTheme);
    });
}

// ==============================
// SCROLL REVEAL ANIMATIONS
// ==============================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-grid, .skill-card, " +
    ".project-card, .timeline-item, .cert-placeholder, " +
    ".contact-panel, .resume-section"
);

// Add reveal class to elements
revealElements.forEach(element => {
    element.classList.add("reveal");
});

// Observe elements when they enter the screen
const observer = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.15
    }
);

// Start observing
revealElements.forEach(element => {
    observer.observe(element);
});