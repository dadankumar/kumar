document.addEventListener("DOMContentLoaded", () => {
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
            }
        });
    }, observerOptions);

    // Apply fade-in class to major elements and observe
    const elementsToAnimate = document.querySelectorAll('.card, .polaroid, .timeline-content, .wish-box');
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Create subtle sparkles
    const sparklesContainer = document.getElementById('sparkles-container');
    const colors = ['#fff', '#fbe3e8', '#e6e6fa']; // white, blush, lavender
    
    function createSparkle() {
        if (document.hidden) return; // Save resources when tab is hidden
        
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        
        // Random positioning and styling
        const size = Math.random() * 4 + 2; // 2px to 6px
        sparkle.style.width = `${size}px`;
        sparkle.style.height = `${size}px`;
        sparkle.style.left = `${Math.random() * 100}vw`;
        sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Randomize animation duration to look more organic
        const duration = Math.random() * 4 + 4; // 4s to 8s
        const delay = Math.random() * 2;
        sparkle.style.animationDuration = `${duration}s, ${duration/2}s`;
        sparkle.style.animationDelay = `${delay}s, ${delay}s`;
        
        sparklesContainer.appendChild(sparkle);
        
        // Remove sparkle after animation ends to prevent DOM bloat
        setTimeout(() => {
            sparkle.remove();
        }, (duration + delay) * 1000);
    }
    
    // Create new sparkles periodically
    setInterval(createSparkle, 300);
    
    // Initial batch
    for(let i=0; i<15; i++) {
        setTimeout(createSparkle, Math.random() * 2000);
    }
});
