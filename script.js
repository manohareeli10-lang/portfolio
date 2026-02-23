// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="index.html"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({
                behavior: "smooth"
            });
    });
});


// ===== Typing Effect =====
const text = "Web Developer | Designer | Programmer";
let index = 0;
const speed = 100;

function typeEffect() {
    if (index < text.length) {
        document.querySelector("header p").textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, speed);
    }
}

document.querySelector("header p").textContent = "";
typeEffect();


// ===== Scroll Animation =====
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (sectionTop < screenHeight - 100) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
});

// Initial hidden state
sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 0.6s ease";
});


// ===== Contact Button Alert =====
const contactBtn = document.querySelector(".btn");

if (contactBtn) {
    contactBtn.addEventListener("click", () => {
        alert("Thank you for visiting my portfolio!");
    });
}