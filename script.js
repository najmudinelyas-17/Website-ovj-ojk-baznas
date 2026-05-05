// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Reveal elements on scroll
const revealElements = document.querySelectorAll('.reveal');
const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealOnScroll.observe(el));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Stats Counter Animation (Simple version)
const stats = document.querySelectorAll('.counter');
const countUp = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const endValue = parseInt(target.innerText);
            let startValue = 0;
            const duration = 2000;
            const stepTime = Math.abs(Math.floor(duration / endValue));
            
            const timer = setInterval(() => {
                startValue += Math.ceil(endValue / 100);
                if (startValue >= endValue) {
                    target.innerText = endValue + (endValue > 1000 ? '+' : '');
                    clearInterval(timer);
                } else {
                    target.innerText = startValue;
                }
            }, 30);
            observer.unobserve(target);
        }
    });
}, { threshold: 0.5 });

stats.forEach(stat => countUp.observe(stat));

// Mobile Menu Toggle (Simplified)
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        // Just a simple alert for now, or toggle a class if needed
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'white';
        navLinks.style.padding = '1rem';
    });
}
