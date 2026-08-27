/* ==========================================
   SkyCast Website V2
   JavaScript
   Designed by Tejas Jadhav
========================================== */

// ================= MOBILE MENU =================

const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");

menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    menuIcon.innerHTML = navLinks.classList.contains("show")
        ? '<i class="ri-close-line"></i>'
        : '<i class="ri-menu-3-line"></i>';
});

// ================= STICKY NAVBAR =================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
        navbar.classList.add("navbar-scrolled");
    } else {
        navbar.classList.remove("navbar-scrolled");
    }
});

// ================= SMOOTH SCROLL =================

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();

        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });

            navLinks.classList.remove("show");
        }
    });
});

// ================= FAQ ACCORDION =================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {

        faqItems.forEach(faq => {
            if (faq !== item) faq.classList.remove("active");
        });

        item.classList.toggle("active");

    });

});

// ================= SCROLL REVEAL =================

const revealElements = document.querySelectorAll(`
.feature-card,
.gallery-item,
.install-card,
.download-card,
.weather-card,
.mini-card,
.section-title
`);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("reveal");
            entry.target.classList.add("active");

        }

    });

}, {
    threshold: .2
});

revealElements.forEach(el => observer.observe(el));

// ================= ACTIVE NAVIGATION =================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 150;
        const height = section.clientHeight;

        if (window.scrollY >= top) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// ================= BUTTON RIPPLE EFFECT =================

const buttons = document.querySelectorAll(".primary-btn,.download-nav");

buttons.forEach(btn => {

    btn.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(btn.clientWidth, btn.clientHeight);

        circle.style.width = circle.style.height = diameter + "px";

        circle.style.left = e.offsetX - diameter / 2 + "px";
        circle.style.top = e.offsetY - diameter / 2 + "px";

        circle.classList.add("ripple");

        const ripple = btn.getElementsByClassName("ripple")[0];

        if (ripple) ripple.remove();

        btn.appendChild(circle);

    });

});

// ================= WEATHER CARD FLOATING DATA =================

const weatherIcons = ["☀️","🌤️","☁️","🌧️","⛈️"];

const weatherConditions = [
    "Clear Sky",
    "Partly Cloudy",
    "Cloudy",
    "Light Rain",
    "Thunderstorm"
];

const icon = document.querySelector(".weather-center .icon");
const condition = document.querySelector(".weather-center p");
const temp = document.querySelector(".weather-center h1");

let index = 0;

setInterval(() => {

    index = (index + 1) % weatherIcons.length;

    icon.textContent = weatherIcons[index];
    condition.textContent = weatherConditions[index];

    const temperature = 27 + Math.floor(Math.random() * 6);

    temp.textContent = temperature + "°C";

}, 4000);

// ================= HERO BADGE ANIMATION =================

const badge = document.querySelector(".badge");

setInterval(() => {

    badge.classList.toggle("pulse");

}, 2000);

// ================= COUNTER ANIMATION =================

const counters = document.querySelectorAll(".stat h2");

let counterStarted = false;

window.addEventListener("scroll", () => {

    if (counterStarted) return;

    const stats = document.querySelector(".stats");

    if (window.scrollY > stats.offsetTop - 500) {

        counterStarted = true;

        counters.forEach(counter => {

            if (counter.innerText === "100%") {

                let value = 0;

                const interval = setInterval(() => {

                    value += 5;

                    counter.innerText = value + "%";

                    if (value >= 100) clearInterval(interval);

                }, 40);

            }

        });

    }

});

// ================= PAGE LOADER =================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    console.log("🌤 SkyCast Website Loaded Successfully!");

});

// ================= FOOTER YEAR =================

const copyright = document.querySelector(".copyright");

const year = new Date().getFullYear();

copyright.innerHTML =
    `© ${year} SkyCast`;