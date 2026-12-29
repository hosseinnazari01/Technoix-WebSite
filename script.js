
// 1. Typing Effect
const title = document.querySelector("#home h1");

const text = "Hello,Technoix";
let index = 0;

title.textContent = "";

function typeEffect() {
    if (index < text.length) {
        title.textContent += text[index];
        index++;
        setTimeout(typeEffect, 100);
    }
}

typeEffect();


// 2. Scroll Animation
const sections = document.querySelectorAll("main section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});


// 3. Back To Top Button
const topButton = document.createElement("button");

topButton.textContent = "↑";
topButton.id = "backToTop";

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {
    topButton.style.display =
        window.scrollY > 300 ? "block" : "none";
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* Dark / Light Mode */

const themeButton = document.createElement("button");

themeButton.id = "themeToggle";
themeButton.textContent = "🌙";
themeButton.setAttribute("aria-label", "Toggle theme");

document.querySelector("header nav").appendChild(themeButton);

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    themeButton.textContent = isDark ? "☀️" : "🌙";

    localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.textContent = "☀️";
}
/* Skills Animation */

const skillBars = document.querySelectorAll(".progress-bar");

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const level = entry.target.dataset.level;

            entry.target.style.width = level + "%";

            skillObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});
