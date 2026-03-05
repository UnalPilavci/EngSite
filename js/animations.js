/**
 * Scroll Reveal Animations
 */
export function initScrollReveal() {
    const revealElements = document.querySelectorAll('.service-card, .project-card, .about-content-col, .features-content');

    revealElements.forEach(el => {
        el.classList.add('reveal-hidden');
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
}
