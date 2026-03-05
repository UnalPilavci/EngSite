export function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    const body = document.body;

    if (!mobileMenuToggle || !nav) return;

    const toggleMenu = (forceClose = false) => {
        const icon = mobileMenuToggle.querySelector('i');

        if (forceClose || nav.classList.contains('active')) {
            nav.classList.remove('active');
            body.style.overflow = '';
            if (icon) {
                icon.classList.replace('fa-xmark', 'fa-bars');
            }
            // Close all open dropdowns
            document.querySelectorAll('.nav-item-dropdown').forEach(d => d.classList.remove('active'));
        } else {
            nav.classList.add('active');
            body.style.overflow = 'hidden'; // Prevent scrolling when menu open
            if (icon) {
                icon.classList.replace('fa-bars', 'fa-xmark');
            }
        }
    };

    mobileMenuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    // Dropdown toggle logic
    const dropdowns = document.querySelectorAll('.nav-item-dropdown');
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('.nav-link');
        if (link) {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    e.stopPropagation();
                    dropdown.classList.toggle('active');
                }
            });
        }
    });

    // Close menu when clicking outside or on a link
    document.addEventListener('click', (e) => {
        if (nav.classList.contains('active') && !nav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            toggleMenu(true);
        }
    });

    const navLinks = document.querySelectorAll('.nav-link:not(.nav-item-dropdown > .nav-link)');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                toggleMenu(true);
            }
        });
    });
}
