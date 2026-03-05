/**
 * XYZ MÜHENDİSLİK - Main JavaScript Hub
 */

import { initMobileMenu } from './js/menu.js';
import { initHeaderScroll } from './js/header.js';
import { initScrollReveal } from './js/animations.js';
import { initScrollSpy } from './js/scroll-spy.js';
import { initTestimonials } from './js/testimonials.js';
import { initSliders } from './js/sliders.js';

const startApp = () => {
    console.log('XYZ Mühendislik Web App Initialized (Modular Mode)');

    // Initialize Global UI Components
    initMobileMenu();
    initHeaderScroll();
    initScrollReveal();
    initScrollSpy();

    // Initialize Specific Sections
    initTestimonials();
    initSliders();
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startApp);
} else {
    // If components were loaded dynamically, we might be here already
    setTimeout(startApp, 1);
}

