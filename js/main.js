document.addEventListener('DOMContentLoaded', () => {

    // Loader
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 800);

    // Mobile Menu
    const burger = document.getElementById('nav-toggle');
    const nav = document.getElementById('nav-menu');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav-list a');

    if (burger) {
        burger.addEventListener('click', () => {
            nav.classList.add('active');
        });
    }

    if (navClose) {
        navClose.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    }

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    });

    // Sticky Header
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Stats Counter Animation
    const statsSection = document.getElementById('stats');
    const counters = document.querySelectorAll('.stat-number');
    let started = false;

    function startCount(el) {
        const target = +el.getAttribute('data-target');
        const count = +el.innerText;
        const inc = target / 200; // speed

        if (count < target) {
            el.innerText = Math.ceil(count + inc);
            setTimeout(() => startCount(el), 20);
        } else {
            el.innerText = target + (target > 50 ? '+' : ''); // Add + for large numbers
        }
    }

    if (statsSection) { // Check if section exists
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !started) {
                counters.forEach(counter => startCount(counter));
                started = true;
            }
        });
        observer.observe(statsSection);
    }

    // Initialize Lucide Icons
    lucide.createIcons();

    // Initialize Swiper for News
    const newsSwiper = new Swiper('.news-slider', {
        slidesPerView: 1,
        spaceBetween: 20,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        },
    });

    // Initialize Swiper for Gallery
    const gallerySwiper = new Swiper('.gallery-slider', {
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        autoplay: {
            delay: 5000,
        },
    });
});
