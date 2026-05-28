// ==========================
// GURUKUL PATHSHALA +2
// SCRIPT.JS
// ==========================

// ===== Hero Slider =====
const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index) {
    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

function nextSlide() {
    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);
}

// Auto Slide every 5 sec
setInterval(nextSlide, 5000);

// ===== Mobile Menu =====
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// ===== Close Mobile Menu After Click =====
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});

// ===== Sticky Header Shadow Effect =====
window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    }
});

// ===== Scroll Reveal Animation =====
const revealElements = document.querySelectorAll(
    ".about, .courses, .why-us, .gallery, .contact"
);

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }
    });
}

// Initial hidden style
revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(50px)";
    element.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", revealOnScroll);

// Run once on page load
revealOnScroll();

// ===== Contact Form Submit Alert =====
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    alert(
        "Thank you for contacting GURUKUL PATHSHALA +2! We will contact you soon."
    );

    form.reset();
});

// ===== Smooth Scroll for Navigation =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});

console.log("GURUKUL PATHSHALA +2 Website Loaded Successfully!");