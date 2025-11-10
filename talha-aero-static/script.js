// Talha Aero - Main JavaScript

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components
    initHeader();
    initVehicles();
    initMissions();
    initCountdown();
    initCarousel();
    initNewsletter();
    initSmoothScroll();
});

// Sticky Header with Compact State
function initHeader() {
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');

    // Compact header on scroll
    window.addEventListener('scroll', function () {
        if (window.scrollY > 100) {
            header.classList.add('compact');
        } else {
            header.classList.remove('compact');
        }
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');

        // Update aria-expanded attribute
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isExpanded);

        // Focus trap when menu is open
        if (nav.classList.contains('active')) {
            trapFocus(nav);
        }
    });

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

// Focus trap for mobile menu
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
    });

    firstElement.focus();
}

// Vehicles Data and Rendering
function initVehicles() {
    const vehiclesGrid = document.querySelector('.vehicles-grid');

    const vehicles = [
        {
            name: 'Starlifter',
            image: 'assets/star.png',
            description: 'Our workhorse medium-lift vehicle capable of delivering payloads to low Earth orbit with unprecedented cost efficiency and rapid reusability.',
            specs: [
                { label: 'Payload to LEO', value: '22,800 kg' },
                { label: 'Thrust', value: '7,607 kN' },
                { label: 'Height', value: '70 m' }
            ],
            status: 'active'
        },
        {
            name: 'Nova-X',
            image: 'assets/nova.jfif',
            description: 'Next-generation heavy-lift launch system designed for lunar missions, large satellite deployments, and future interplanetary expeditions.',
            specs: [
                { label: 'Payload to LEO', value: '100,000 kg' },
                { label: 'Thrust', value: '28,700 kN' },
                { label: 'Height', value: '122 m' }
            ],
            status: 'development'
        },
        {
            name: 'Pegasus',
            image: 'assets/pa.jfif',
            description: 'Advanced reusable spacecraft for crew transportation, orbital research, and satellite servicing with extended mission duration capabilities.',
            specs: [
                { label: 'Crew Capacity', value: '7 astronauts' },
                { label: 'Mission Duration', value: '210 days' },
                { label: 'Diameter', value: '4.6 m' }
            ],
            status: 'active'
        }
    ];

    // Render vehicle cards
    vehicles.forEach(vehicle => {
        const card = document.createElement('div');
        card.className = 'vehicle-card';
        card.innerHTML = `
            <img src="${vehicle.image}" alt="${vehicle.name}" class="vehicle-image" loading="lazy">
            <div class="vehicle-content">
                <h3 class="vehicle-name">${vehicle.name}</h3>
                <div class="vehicle-specs">
                    ${vehicle.specs.map(spec => `
                        <div class="spec-item">
                            <span class="spec-label">${spec.label}</span>
                            <span class="spec-value">${spec.value}</span>
                        </div>
                    `).join('')}
                </div>
                <span class="status ${vehicle.status}">${vehicle.status === 'active' ? 'Operational' : 'In Development'}</span>
                <button class="btn btn-secondary" style="margin-top: 1rem; width: 100%;">Learn More</button>
            </div>
        `;
        vehiclesGrid.appendChild(card);
    });
}

// Missions Timeline
function initMissions() {
    const timeline = document.querySelector('.timeline');

    const missions = [
        {
            date: 'June 2023',
            title: 'Starlifter Demo-2',
            description: 'Successful demonstration flight with payload deployment and first stage recovery.'
        },
        {
            date: 'August 2023',
            title: 'Nova-X Engine Test',
            description: 'Completed full-duration static fire test of the Nova-X first stage engines.'
        },
        {
            date: 'October 2023',
            title: 'Pegasus Orbital Test',
            description: 'First orbital test flight of the Pegasus spacecraft with simulated crew operations.'
        },
        {
            date: 'January 2024',
            title: 'Commercial Satellite Launch',
            description: 'First commercial mission deploying a constellation of communication satellites.'
        }
    ];

    // Render timeline
    const timelineContainer = document.createElement('div');
    timelineContainer.className = 'timeline-container';

    missions.forEach((mission, index) => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-date">${mission.date}</div>
                <h3 class="timeline-title">${mission.title}</h3>
                <p>${mission.description}</p>
            </div>
        `;
        timelineContainer.appendChild(item);
    });

    timeline.appendChild(timelineContainer);
}

// Countdown Timer
function initCountdown() {
    const countdownElement = document.getElementById('countdown');

    // Set target date (3 months from now)
    const targetDate = new Date();
    targetDate.setMonth(targetDate.getMonth() + 3);

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            countdownElement.innerHTML = '<div class="countdown-item"><span class="countdown-value">00</span><span class="countdown-label">Days</span></div><div class="countdown-item"><span class="countdown-value">00</span><span class="countdown-label">Hours</span></div><div class="countdown-item"><span class="countdown-value">00</span><span class="countdown-label">Minutes</span></div><div class="countdown-item"><span class="countdown-value">00</span><span class="countdown-label">Seconds</span></div>';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownElement.innerHTML = `
            <div class="countdown-item">
                <span class="countdown-value">${days.toString().padStart(2, '0')}</span>
                <span class="countdown-label">Days</span>
            </div>
            <div class="countdown-item">
                <span class="countdown-value">${hours.toString().padStart(2, '0')}</span>
                <span class="countdown-label">Hours</span>
            </div>
            <div class="countdown-item">
                <span class="countdown-value">${minutes.toString().padStart(2, '0')}</span>
                <span class="countdown-label">Minutes</span>
            </div>
            <div class="countdown-item">
                <span class="countdown-value">${seconds.toString().padStart(2, '0')}</span>
                <span class="countdown-label">Seconds</span>
            </div>
        `;
    }

    // Update countdown every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Gallery Carousel
function initCarousel() {
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-btn--right');
    const prevButton = document.querySelector('.carousel-btn--left');
    const dotsNav = document.querySelector('.carousel-nav');
    const dots = [];

    const slideWidth = slides[0].getBoundingClientRect().width;

    // Arrange slides next to one another
    slides.forEach((slide, index) => {
        slide.style.left = slideWidth * index + 'px';
    });

    // Create indicators
    slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-indicator';
        if (index === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Slide ${index + 1}`);
        dot.addEventListener('click', () => {
            moveToSlide(index);
            resetAutoPlay();
        });
        dotsNav.appendChild(dot);
        dots.push(dot);
    });

    let currentSlide = 0;
    const slideCount = slides.length;

    // Move to specific slide
    function moveToSlide(slideIndex) {
        track.style.transform = 'translateX(-' + slides[slideIndex].style.left + ')';
        currentSlide = slideIndex;

        // Update active dot
        dots.forEach(dot => dot.classList.remove('active'));
        dots[slideIndex].classList.add('active');
    }

    // Next slide
    function nextSlide() {
        const nextIndex = (currentSlide + 1) % slideCount;
        moveToSlide(nextIndex);
    }

    // Previous slide
    function prevSlide() {
        const prevIndex = (currentSlide - 1 + slideCount) % slideCount;
        moveToSlide(prevIndex);
    }

    // Button events
    nextButton.addEventListener('click', () => {
        nextSlide();
        resetAutoPlay();
    });

    prevButton.addEventListener('click', () => {
        prevSlide();
        resetAutoPlay();
    });

    // Keyboard navigation
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetAutoPlay();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetAutoPlay();
        }
    });

    // Auto-play functionality (respects reduced motion)
    let autoPlayInterval;

    function startAutoPlay() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return; // Don't autoplay if user prefers reduced motion
        }

        autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    // Pause autoplay on hover
    const carousel = document.querySelector('.carousel');
    carousel.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });

    carousel.addEventListener('mouseleave', () => {
        startAutoPlay();
    });

    // Initialize with first slide and start autoplay
    moveToSlide(0);
    startAutoPlay();
}

// Newsletter Form
function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    const message = document.getElementById('form-message');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = document.getElementById('email').value;

        // Simple email validation
        if (!validateEmail(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }

        // In a real application, you would send this to a server
        // For demo purposes, we'll just show a success message
        showMessage('Thank you for subscribing to our newsletter!', 'success');
        form.reset();
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showMessage(text, type) {
        message.textContent = text;
        message.className = `form-message ${type}`;

        // Hide message after 5 seconds
        setTimeout(() => {
            message.textContent = '';
            message.className = 'form-message';
        }, 5000);
    }
}

// Smooth Scroll for In-Page Navigation
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}