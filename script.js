document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    // Simple state
    let isMenuOpen = false;

    menuToggle.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.add('active');
            // Optional: Animate hamburger to X
        } else {
            mobileMenu.classList.remove('active');
        }
    });

    // Close mobile menu when a link is clicked
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            isMenuOpen = false;
            mobileMenu.classList.remove('active');
        });
    });

    // Add sticky nav box-shadow on scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => observer.observe(el));

    // VIP Modal Logic
    const modal = document.getElementById('vip-modal');
    const closeBtn = document.querySelector('.close-btn');

    // Find all links/buttons that might open the modal
    const openModalBtns = document.querySelectorAll('a[href="#visit"]:not(.cta-nav)');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (btn.textContent.includes('Consultation') || btn.classList.contains('btn-primary')) {
                // If it's a primary button or says consultation, let's open the modal instead of scrolling
                // Just for the specifically targeted buttons
                if (btn.closest('.experience') || btn.closest('.hero-ctas')) {
                    // Let the hero "Get directions" scroll, but let others open modal if we want.
                    // Actually, let's just make the VIP consultation button open it.
                }
            }
        });
    });

    // Specific VIP Button
    const vipBtn = document.querySelector('.experience .btn-primary');
    if (vipBtn) {
        vipBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
        });
    }

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Dynamic "Open Now" Status Logic
    const statusText = document.getElementById('store-status');
    const statusDot = document.querySelector('.status-indicator .dot');

    function updateStoreStatus() {
        if (!statusText || !statusDot) return;

        const now = new Date();
        const hour = now.getHours();
        const day = now.getDay(); // 0 = Sunday, 1 = Monday...

        // Let's say store hours are Mon-Sat: 10AM - 8PM, Sun: Closed
        let isOpen = false;

        if (day !== 0 && hour >= 10 && hour < 20) {
            isOpen = true;
        }

        if (isOpen) {
            statusText.textContent = 'Open Now - Closes at 8 PM';
            statusDot.style.backgroundColor = '#34C759'; // Green
            statusDot.classList.add('pulse');
        } else {
            statusText.textContent = 'Currently Closed - Opens at 10 AM';
            statusDot.style.backgroundColor = '#FF3B30'; // Red
            statusDot.classList.remove('pulse');
        }
    }

    updateStoreStatus();
    // Update every minute just in case
    setInterval(updateStoreStatus, 60000);

    // Dynamic Injection of Home Collections
    const homeCollectionGrid = document.getElementById('home-collection-grid');
    if (homeCollectionGrid && typeof jewelleryData !== 'undefined') {
        const featuredItems = jewelleryData.slice(0, 3); // Take first 3 for home page
        homeCollectionGrid.innerHTML = '';
        featuredItems.forEach(item => {
            const card = document.createElement('a');
            card.href = 'jewels.html';
            card.className = 'jewel-card';

            card.innerHTML = `
                <div class="jewel-img-wrapper">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                </div>
                <div class="jewel-info">
                    <h3 class="jewel-name">${item.name}</h3>
                    <span class="jewel-price">${item.price}</span>
                </div>
            `;
            homeCollectionGrid.appendChild(card);
        });
    }
});
