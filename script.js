
// =========================
// CURRENT YEAR
// =========================

const yearElement = document.querySelector(".footer p");

if (yearElement) {
    yearElement.textContent =
        `© ${new Date().getFullYear()} Md Sagur Ali. All rights reserved.`;
}


// =========================
// ACTIVE NAVIGATION
// =========================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

function updateActiveLink() {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${currentSection}`
        ) {
            link.classList.add("active");
        }

    });
}

window.addEventListener("scroll", updateActiveLink);

updateActiveLink();

