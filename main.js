/**
 * DevilDes — Premium SS2026 Interactive Script
 * Handles: Custom Cursor, Glassmorphism Header, Scroll Reveal, Mobile Menu
 */

document.addEventListener('DOMContentLoaded', () => {



    // ─── Scrolled Header ───
    const nav = document.getElementById('main-nav');
    if (nav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 30) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }

    // ─── Mobile Menu ───
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('close-menu');

    if (hamburger && mobileMenu && closeBtn) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        closeBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ─── Scroll Reveal Logic ───
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial reveal elements
    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // Handle dynamically added reveal elements (if any)
    const observeAddedElements = (nodes) => {
        nodes.forEach(node => {
            if (node.nodeType === 1) {
                if (node.classList.contains('reveal')) {
                    revealObserver.observe(node);
                }
                node.querySelectorAll('.reveal').forEach(el => {
                    revealObserver.observe(el);
                });
            }
        });
    };

    const mutationObserver = new MutationObserver((mutations) => {
        mutations.forEach(mutation => {
            observeAddedElements(mutation.addedNodes);
        });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    // ─── Shop Online Button ───
    const shopBtn = document.getElementById('shop-btn');
    if (shopBtn) {
        shopBtn.addEventListener('click', () => {
            window.location.href = 'collections.html';
        });
    }

});
