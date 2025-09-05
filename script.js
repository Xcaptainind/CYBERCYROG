document.addEventListener("DOMContentLoaded", function() {

    // --- Intersection Observer for Scroll Animations ---
    // Select all elements that should animate when scrolled into view
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        root: null, // use viewport as root
        rootMargin: '0px',
        threshold: 0.1 // trigger when 10% of the element is visible
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing element once animation has triggered
                observer.unobserve(entry.target);
            }
        });
    };

    const scrollObserver = new IntersectionObserver(observerCallback, observerOptions);

    animatedElements.forEach(element => {
        scrollObserver.observe(element);
    });

    // --- Glitch Effect on Load ---
    // The glitch animation is set to run via CSS, but we can add more control here if needed.
    // For example, trigger it once after page load and then remove animation class.
    const glitchElement = document.querySelector('.glitch');
    if (glitchElement) {
        setTimeout(() => {
            // Example: stop infinite animation after a few seconds if desired
            // glitchElement.style.animationIterationCount = '1';
        }, 3000); // Stop after 3 seconds for example
    }
    
    // --- Add subtle mouse move parallax to hero section ---
    const heroSection = document.querySelector('.hero-section');
    const heroContent = document.querySelector('.hero-content');

    heroSection.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const width = window.innerWidth;
        const height = window.innerHeight;

        // Calculate movement range (-10px to +10px) based on cursor position
        const moveX = (clientX / width - 0.5) * 20; // range from -10 to 10
        const moveY = (clientY / height - 0.5) * 20; // range from -10 to 10

        // Apply transform to hero content for subtle depth effect
        heroContent.style.transform = `translate(${moveX * -0.5}px, ${moveY * -0.5}px)`;
    });
});