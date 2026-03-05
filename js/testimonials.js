/**
 * Testimonials 3D Carousel Logic
 */
export function initTestimonials() {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const carouselWrapper = document.querySelector('.testimonials-carousel-wrapper');

    if (cards.length === 0) return;

    let currentIndex = 0;
    const totalCards = cards.length;
    let autoPlayInterval;

    const updateCarousel = () => {
        cards.forEach(card => card.classList.remove('active', 'prev', 'next', 'prev-2', 'next-2'));
        dots.forEach(dot => dot.classList.remove('active'));

        const prevIndex = (currentIndex - 1 + totalCards) % totalCards;
        const nextIndex = (currentIndex + 1) % totalCards;
        const prev2Index = (currentIndex - 2 + totalCards) % totalCards;
        const next2Index = (currentIndex + 2) % totalCards;

        cards[currentIndex].classList.add('active');
        cards[prevIndex].classList.add('prev');
        cards[nextIndex].classList.add('next');

        if (totalCards >= 5) {
            cards[prev2Index].classList.add('prev-2');
            cards[next2Index].classList.add('next-2');
        }

        if (dots[currentIndex]) dots[currentIndex].classList.add('active');
    };

    const nextSlide = () => {
        currentIndex = (currentIndex + 1) % totalCards;
        updateCarousel();
    };

    const prevSlide = () => {
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;
        updateCarousel();
    };

    const startAutoPlay = () => {
        if (autoPlayInterval) clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(nextSlide, 5000);
    };

    const stopAutoPlay = () => {
        if (autoPlayInterval) clearInterval(autoPlayInterval);
    };

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoPlay(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoPlay(); });
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => { currentIndex = index; updateCarousel(); startAutoPlay(); });
    });

    if (carouselWrapper) {
        carouselWrapper.addEventListener('mouseenter', stopAutoPlay);
        carouselWrapper.addEventListener('mouseleave', startAutoPlay);
    }

    updateCarousel();
    startAutoPlay();
}
