/**
 * Sticky Header Logic
 */
export function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = 'var(--shadow-md)';
            header.style.height = '70px';
        } else {
            header.style.boxShadow = 'var(--shadow-sm)';
            header.style.height = '80px';
        }

        // Reading Progress Bar Logic
        const progressBar = document.getElementById('scroll-progress');
        if (progressBar) {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + '%';
        }
    });

}
