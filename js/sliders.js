/**
 * Sliders Logic (Services and Projects)
 */
export function initSliders() {
    initProjectsSlider();
    initServicesSlider();
}

function initProjectsSlider() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const projectsGrid = document.getElementById('projects-grid');
    const prevBtnProj = document.getElementById('slider-prev');
    const nextBtnProj = document.getElementById('slider-next');

    if (!projectsGrid || projectCards.length === 0) return;

    let currentTranslate = 0;
    const getVisibleCards = () => Array.from(projectCards).filter(card => !card.classList.contains('hide'));

    const updateSliderPosition = () => {
        const visibleCards = getVisibleCards();
        const cardWidth = projectCards[0].offsetWidth > 0 ? projectCards[0].offsetWidth : projectsGrid.offsetWidth / 3;
        const totalStep = cardWidth + 30;
        const itemsPerView = window.innerWidth > 992 ? 3 : (window.innerWidth > 576 ? 2 : 1);
        const maxScroll = Math.max(0, (visibleCards.length - itemsPerView) * totalStep);

        if (currentTranslate > 0) currentTranslate = 0;
        if (Math.abs(currentTranslate) > maxScroll && maxScroll > 0) currentTranslate = -maxScroll;

        projectsGrid.style.transform = `translateX(${currentTranslate}px)`;
        if (prevBtnProj && nextBtnProj) {
            prevBtnProj.style.display = currentTranslate >= -5 ? 'none' : 'flex';
            nextBtnProj.style.display = (visibleCards.length <= itemsPerView || Math.abs(currentTranslate) >= maxScroll - 5) ? 'none' : 'flex';
        }
    };

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            currentTranslate = 0;
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || filter === category) {
                    card.classList.remove('hide');
                    card.classList.add('show', 'reveal-visible');
                } else {
                    card.classList.remove('show');
                    card.classList.add('hide');
                }
            });
            setTimeout(updateSliderPosition, 50);
        });
    });

    if (nextBtnProj) nextBtnProj.addEventListener('click', () => {
        const cardWidth = projectCards[0].offsetWidth > 0 ? projectCards[0].offsetWidth : projectsGrid.offsetWidth / 3;
        const totalStep = cardWidth + 30;
        const visibleCards = getVisibleCards();
        const itemsPerView = window.innerWidth > 992 ? 3 : (window.innerWidth > 576 ? 2 : 1);
        const maxScroll = (visibleCards.length - itemsPerView) * totalStep;

        if (Math.abs(currentTranslate) < maxScroll - 5) {
            currentTranslate -= totalStep;
            updateSliderPosition();
        }
    });

    if (prevBtnProj) prevBtnProj.addEventListener('click', () => {
        const cardWidth = projectCards[0].offsetWidth > 0 ? projectCards[0].offsetWidth : projectsGrid.offsetWidth / 3;
        const totalStep = cardWidth + 30;
        if (currentTranslate < -5) {
            currentTranslate += totalStep;
            updateSliderPosition();
        }
    });

    // Touch Support for Projects Slider
    let startProjX = 0;
    let currentProjX = 0;
    let isProjDragging = false;
    let startProjTranslateX = 0;

    projectsGrid.addEventListener('touchstart', (e) => {
        startProjX = e.touches[0].clientX;
        isProjDragging = true;
        startProjTranslateX = currentTranslate;
        projectsGrid.style.transition = 'none';
    }, { passive: true });

    projectsGrid.addEventListener('touchmove', (e) => {
        if (!isProjDragging) return;
        currentProjX = e.touches[0].clientX;
        const diff = currentProjX - startProjX;
        projectsGrid.style.transform = `translateX(${startProjTranslateX + diff}px)`;
    }, { passive: true });

    projectsGrid.addEventListener('touchend', (e) => {
        if (!isProjDragging) return;
        isProjDragging = false;
        projectsGrid.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

        const diff = currentProjX - startProjX;
        const cardWidth = projectCards[0].offsetWidth > 0 ? projectCards[0].offsetWidth : projectsGrid.offsetWidth / 3;
        const totalStep = cardWidth + 30;
        const visibleCards = getVisibleCards();
        const itemsPerView = window.innerWidth > 992 ? 3 : (window.innerWidth > 576 ? 2 : 1);
        const maxScroll = (visibleCards.length - itemsPerView) * totalStep;

        if (Math.abs(diff) > 50) {
            if (diff > 0 && currentTranslate < -5) {
                currentTranslate += totalStep;
            } else if (diff < 0 && Math.abs(currentTranslate) < maxScroll - 5) {
                currentTranslate -= totalStep;
            }
        }

        updateSliderPosition();
    });

    // Make whole card clickable on mobile
    projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                const link = card.querySelector('.btn-orange');
                if (link && link.href) {
                    window.location.href = link.href;
                }
            }
        });
    });

    // Project Cards Reveal fix (ensure they are visible when filter applied)
    projectCards.forEach(card => {
        if (!card.classList.contains('hide')) {
            card.classList.add('reveal-visible');
        }
    });

    window.addEventListener('resize', updateSliderPosition);
    setTimeout(updateSliderPosition, 300);
}

function initServicesSlider() {
    const servicesGrid = document.getElementById('services-grid');
    const serviceCards = document.querySelectorAll('#services-grid .service-image-card');
    const prevBtnServ = document.getElementById('services-prev');
    const nextBtnServ = document.getElementById('services-next');

    if (!servicesGrid || serviceCards.length === 0) return;

    let currentServTranslate = 0;

    const updateServicesSliderPosition = () => {
        const cardWidth = serviceCards[0].offsetWidth > 0 ? serviceCards[0].offsetWidth : servicesGrid.offsetWidth / 3;
        const totalStep = cardWidth + 30;
        const itemsPerView = window.innerWidth > 992 ? 3 : (window.innerWidth > 576 ? 2 : 1);
        const maxScroll = Math.max(0, (serviceCards.length - itemsPerView) * totalStep);

        if (currentServTranslate > 0) currentServTranslate = 0;
        if (Math.abs(currentServTranslate) > maxScroll && maxScroll > 0) currentServTranslate = -maxScroll;

        servicesGrid.style.transform = `translateX(${currentServTranslate}px)`;

        if (prevBtnServ && nextBtnServ) {
            prevBtnServ.style.opacity = currentServTranslate >= -5 ? '0.3' : '1';
            prevBtnServ.style.pointerEvents = currentServTranslate >= -5 ? 'none' : 'auto';
            nextBtnServ.style.opacity = (serviceCards.length <= itemsPerView || Math.abs(currentServTranslate) >= maxScroll - 5) ? '0.3' : '1';
            nextBtnServ.style.pointerEvents = (serviceCards.length <= itemsPerView || Math.abs(currentServTranslate) >= maxScroll - 5) ? 'none' : 'auto';
        }
    };

    if (nextBtnServ) nextBtnServ.addEventListener('click', () => {
        const cardWidth = serviceCards[0].offsetWidth > 0 ? serviceCards[0].offsetWidth : servicesGrid.offsetWidth / 3;
        const totalStep = cardWidth + 30;
        const itemsPerView = window.innerWidth > 992 ? 3 : (window.innerWidth > 576 ? 2 : 1);
        const maxScroll = (serviceCards.length - itemsPerView) * totalStep;

        if (Math.abs(currentServTranslate) < maxScroll - 5) {
            currentServTranslate -= totalStep;
            updateServicesSliderPosition();
        }
    });

    if (prevBtnServ) prevBtnServ.addEventListener('click', () => {
        const cardWidth = serviceCards[0].offsetWidth > 0 ? serviceCards[0].offsetWidth : servicesGrid.offsetWidth / 3;
        const totalStep = cardWidth + 30;
        if (currentServTranslate < -5) {
            currentServTranslate += totalStep;
            updateServicesSliderPosition();
        }
    });

    // Touch Support for Services Slider
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    let startTranslateX = 0;

    servicesGrid.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        startTranslateX = currentServTranslate;
        servicesGrid.style.transition = 'none'; // Disable transition for instant drag follow
    }, { passive: true });

    servicesGrid.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
        const diff = currentX - startX;
        servicesGrid.style.transform = `translateX(${startTranslateX + diff}px)`;
    }, { passive: true });

    servicesGrid.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        isDragging = false;
        servicesGrid.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

        const diff = currentX - startX;
        const cardWidth = serviceCards[0].offsetWidth > 0 ? serviceCards[0].offsetWidth : servicesGrid.offsetWidth / 3;
        const totalStep = cardWidth + 30;

        if (Math.abs(diff) > 50) { // Threshold for swipe
            if (diff > 0 && currentServTranslate < -5) {
                // Swipe Right (Prev)
                currentServTranslate += totalStep;
            } else if (diff < 0) {
                // Swipe Left (Next)
                const itemsPerView = window.innerWidth > 992 ? 3 : (window.innerWidth > 576 ? 2 : 1);
                const maxScroll = (serviceCards.length - itemsPerView) * totalStep;
                if (Math.abs(currentServTranslate) < maxScroll - 5) {
                    currentServTranslate -= totalStep;
                }
            }
        }

        updateServicesSliderPosition();
    });

    // Make whole card clickable on mobile
    serviceCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                const link = card.querySelector('.service-link');
                if (link && link.href) {
                    window.location.href = link.href;
                }
            }
        });
    });

    window.addEventListener('resize', updateServicesSliderPosition);
    setTimeout(updateServicesSliderPosition, 400);
}
