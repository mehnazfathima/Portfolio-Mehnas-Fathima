document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. Typewriter Effect ---
    const typewriterElement = document.getElementById('typewriter-intro');
    const fullText = "AI | ML | Robotics | IoT Student";
    let currentLength = 0;
    let delay = 100;

    function type() {
        if (!typewriterElement) return;

        if (currentLength < fullText.length) {
            typewriterElement.textContent = fullText.substring(0, currentLength + 1);
            currentLength++;
            setTimeout(type, delay);
        } else {
            // Animation finished
        }
    }
    
    // Clear the initial text before starting the animation
    if (typewriterElement) {
        typewriterElement.textContent = ""; 
        type();
    }


    // --- 2. Mobile Navigation Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    navLinks.classList.remove('active');
                }
            });
        });
    }

    // --- 3. Scroll Reveal Animation ---
    function reveal() {
        // Target standard sections
        const reveals = document.querySelectorAll('.section.reveal');
        
        for (let i = 0; i < reveals.length; i++) {
            let windowHeight = window.innerHeight;
            let elementTop = reveals[i].getBoundingClientRect().top;
            let elementVisible = 150; 

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            } else {
                reveals[i].classList.remove('active');
            }
        }
        
        // Target individual cards for staggered or distinct animation
        const revealCards = document.querySelectorAll('.reveal-card');
        
        for (let i = 0; i < revealCards.length; i++) {
            let windowHeight = window.innerHeight;
            let elementTop = revealCards[i].getBoundingClientRect().top;
            let elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                revealCards[i].classList.add('active');
            } 
        }
    }

    // Add event listeners for the reveal function
    window.addEventListener('scroll', reveal);
    window.addEventListener('load', reveal); 
});