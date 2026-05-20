// 1. GLOBAL INITIALIZATION
gsap.registerPlugin(ScrollTrigger);
lucide.createIcons();

// 2. THREE.JS BACKGROUND SYSTEM
let scene, camera, renderer, particlesMesh;

function initThreeJS() {
    const container = document.getElementById('canvas-container');
    if (!container) return;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1500;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const material = new THREE.PointsMaterial({
        size: 0.005,
        color: '#22c55e',
        transparent: true,
        opacity: 0.8
    });

    particlesMesh = new THREE.Points(particlesGeometry, material);
    scene.add(particlesMesh);
    camera.position.z = 3;

    function animateThree() {
        requestAnimationFrame(animateThree);
        particlesMesh.rotation.y += 0.001;
        particlesMesh.rotation.x += 0.0005;
        renderer.render(scene, camera);
    }
    animateThree();
}

// 3. NAVIGATION & UI LOGIC
function initNavigation() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('close-menu');
    const overlay = document.getElementById('mobile-overlay');
    const navItems = document.querySelectorAll('.mobile-nav-item');
    const header = document.getElementById('main-header');

    if (menuBtn && overlay) {
        menuBtn.addEventListener('click', () => {
            overlay.classList.remove('translate-x-full');
            overlay.classList.add('active');
        });
    }

    if (closeBtn && overlay) {
        const closeMenu = () => {
            overlay.classList.add('translate-x-full');
            overlay.classList.remove('active');
        };
        closeBtn.addEventListener('click', closeMenu);
        navItems.forEach(item => item.addEventListener('click', closeMenu));
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            e.preventDefault();
            const targetEl = document.querySelector(targetId);
            if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// 4. MASTER ENTRANCE ANIMATIONS (Hero Section)
function initEntranceAnimations() {
    const tl = gsap.timeline();
    gsap.set(".hero-text-area > *", { opacity: 0, y: 50 });
    gsap.set("#main-header nav", { y: -100, opacity: 0 });

    tl.to("#main-header nav", {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "expo.out"
    })
        .to(".hero-text-area > *", {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 1.2,
            ease: "power4.out"
        }, "-=0.5")
        .fromTo("#hero-card",
            { scale: 0.5, opacity: 0, rotationY: -30 },
            { scale: 1, opacity: 1, rotationY: -10, duration: 1.5, ease: "elastic.out(1, 0.75)" },
            "-=1"
        );
}

// 5. SECTION-SPECIFIC SCROLL ANIMATIONS
function initScrollAnimations() {
    // 1. Generic Reveal for most items
    gsap.utils.toArray('.reveal, .reveal-up').forEach((el) => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 95%",
                toggleActions: "play none none reverse"
            },
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            overwrite: "auto"
        });
    });

    // 2. Special Zoom Reveal for the "Years Craft" Badge
    gsap.utils.toArray('.reveal-zoom').forEach((el) => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
            },
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.5,
            ease: "elastic.out(1, 0.5)", // Gives it that premium "pop"
        });
    });

    // 3. About: Watermark & Image Zoom
    gsap.to("#about-watermark", {
        scrollTrigger: { trigger: "#about", start: "top bottom", end: "bottom top", scrub: 2 },
        x: -300
    });

    gsap.to("#about-portrait", {
        scrollTrigger: { trigger: "#about", start: "top bottom", end: "bottom top", scrub: true },
        scale: 1,
        ease: "none"
    });

    // 4. About: Counter
    gsap.from("#exp-count", {
        scrollTrigger: { trigger: "#about", start: "top 60%" },
        innerHTML: 0,
        duration: 2,
        snap: { innerHTML: 1 }
    });

    // 5. Services: 3D Card ULTRA-FAST TRIGGER
    gsap.utils.toArray('#services .service-card').forEach((card) => {
        gsap.fromTo(card,
            { scale: 0.85, opacity: 0, rotationX: -15, y: 40 },
            {
                scrollTrigger: {
                    trigger: card,
                    start: "top 100%",
                    toggleActions: "play reverse play reverse",
                },
                scale: 1, opacity: 1, rotationX: 0, y: 0,
                duration: 0.4, ease: "expo.out", overwrite: "auto"
            }
        );
    });

    // 6. Projects & Testimonials
    gsap.utils.toArray('.project-visual').forEach(img => {
        gsap.to(img, {
            scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true },
            scale: 1, ease: "none"
        });
    });

    gsap.to(".reveal-slide-right", { scrollTrigger: { trigger: "#testimonial", start: "top 70%" }, opacity: 1, x: 0, duration: 1.2 });
    gsap.to(".reveal-slide-left", { scrollTrigger: { trigger: "#testimonial", start: "top 70%" }, opacity: 1, x: 0, duration: 1.2, delay: 0.2 });

    // 7. Contact Watermark
    gsap.to("#contact-watermark", {
        scrollTrigger: { trigger: "#contact", start: "top bottom", end: "bottom top", scrub: 1 },
        x: -100
    });
}

// 6. INTERACTIVE MOUSE EFFECTS
function initMouseInteractions() {
    const heroCard = document.getElementById('hero-card');
    const heroSection = document.querySelector('section');

    // 1. Hero Card Tilt Logic
    if (heroCard && heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            // Stop logic if screen is smaller than 1024px
            if (window.innerWidth < 1024) return;

            let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            let yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            heroCard.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });

        heroSection.addEventListener('mouseleave', () => {
            heroCard.style.transition = 'all 0.5s ease';
            heroCard.style.transform = `rotateY(-10deg) rotateX(5deg)`;
        });
    }

    // 2. Service Card Glow Logic
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            // Stop logic if screen is smaller than 1024px
            if (window.innerWidth < 1024) return;

            const rect = card.getBoundingClientRect();
            card.style.setProperty('--x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--y', `${e.clientY - rect.top}px`);
        });
    });

    // 3. Magnetic Buttons / Contact Cards (The "Scattering" Fix)
    document.querySelectorAll('.group.relative, .contact-card').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            // VERY IMPORTANT: Stop elements from following fingers on mobile
            if (window.innerWidth < 1024) return;

            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
            gsap.to(btn, { x, y, duration: 0.3, ease: "power2.out" });
        });

        btn.addEventListener('mouseleave', () => {
            // Always allow reset, but skip if already at 0
            gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        });
    });
}

// 7. EXTERNAL LIBRARIES (Swiper)
function initSwiper() {
    if (!document.querySelector('.testimonialSwiper')) return;

    new Swiper('.testimonialSwiper', {
        slidesPerView: 1,
        spaceBetween: 20, // Add space between slides
        loop: true,
        speed: 800,
        grabCursor: true,
        watchSlidesProgress: true,
        effect: 'creative',
        creativeEffect: {
            prev: {
                translate: ['-100%', 0, -200], // Changed from -120% to -100%
                opacity: 0
            },
            next: {
                translate: ['100%', 0, 0], // Changed from 120% to 100%
                opacity: 0
            },
        },
        navigation: {
            nextEl: '.swiper-next',
            prevEl: '.swiper-prev',
        },
        // Breakpoints to handle different screen sizes
        breakpoints: {
            320: {
                spaceBetween: 10
            },
            1024: {
                spaceBetween: 0
            }
        }
    });
}

// WINDOW RESIZE HANDLER
window.addEventListener('resize', () => {
    if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
});

// START EVERYTHING ON LOAD
window.addEventListener('load', () => {
    initThreeJS();
    initNavigation();
    initEntranceAnimations();
    initScrollAnimations();
    initMouseInteractions();
    initSwiper();

    window.addEventListener('scroll', () => {
        if (particlesMesh) {
            particlesMesh.position.y = window.pageYOffset * 0.0005;
        }
    });
});