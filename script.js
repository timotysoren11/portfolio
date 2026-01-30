// --- CONFIGURATION ---
const roles = ["MERN Stack Apps", "React Native Apps", "Scalable APIs", "Modern UI/UX"];
let roleIndex = 0;
let charIndex = 0;
const typingSpeed = 100;
const erasingSpeed = 50;
const nextRoleDelay = 2000;

const typingElement = document.getElementById("typing-text");

// --- TYPEWRITER EFFECT ---
function type() {
    if (charIndex < roles[roleIndex].length) {
        typingElement.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
    } else {
        setTimeout(erase, nextRoleDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        typingElement.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingSpeed);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, typingSpeed);
    }
}

// --- SCROLL REVEAL ANIMATION ---
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
        }
    });
}, observerOptions);

// --- INITIALIZE ---
document.addEventListener("DOMContentLoaded", () => {
    // Start typing
    if (roles.length) setTimeout(type, nextRoleDelay);

    // Setup reveal on scroll
    const sections = document.querySelectorAll('section, .card');
    sections.forEach(el => {
        el.classList.add('reveal-hidden');
        observer.observe(el);
    });
});

// ----- CONTACT FORM HANDLING
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: data,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            contactForm.innerHTML = "<h3>Thanks! I'll get back to you soon.</h3>";
        } else {
            alert("Oops! There was a problem submitting your form.");
        }
    });
}