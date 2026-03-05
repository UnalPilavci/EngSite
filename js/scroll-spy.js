/**
 * Scroll Spy for Navigation Highlighting
 */
export function initScrollSpy() {
    const navLinks = document.querySelectorAll('.nav-list > li > a.nav-link, .nav-item-dropdown > a.nav-link');
    const sections = ['anasayfa', 'hakkimizda', 'hizmetler', 'projeler', 'referanslar', 'teklif'];

    window.addEventListener('scroll', () => {
        let currentId = '';

        for (const id of sections) {
            const section = document.getElementById(id);
            if (section) {
                const sectionTop = section.offsetTop;
                if (window.scrollY >= sectionTop - 150) {
                    currentId = id;
                }
            }
        }

        if (currentId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}
