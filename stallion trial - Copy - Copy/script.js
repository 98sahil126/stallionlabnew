

        

    // GSAP Animations
        gsap.registerPlugin(ScrollTrigger);

       // Mobile Menu Toggle
        const menuToggle = document.getElementById('menuToggle');
        const navMenu = document.getElementById('navMenu');
        const navLinks = document.querySelectorAll('.nav-link');

        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
        });

        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target) && navMenu.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        // GSAP Animations
        gsap.registerPlugin(ScrollTrigger);

        // Wait for page to load
        window.addEventListener('load', () => {
            // Slow down video to 0.5x speed
            const video = document.getElementById('heroVideo');
            if (video) {
                video.playbackRate = 0.5;
            }

            // Animate navbar logo
            gsap.to('.logo', {
                opacity: 1,
                duration: 1,
                delay: 0.3,
                ease: 'power3.out'
            });

            // Animate navbar menu items with stagger (desktop only)
            if (window.innerWidth > 968) {
                gsap.to('.nav-menu li', {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    delay: 0.5,
                    ease: 'power3.out'
                });
            }

            // Animate hero badge
            gsap.to('.hero-badge', {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: 0.8,
                ease: 'power3.out'
            });

            // Animate hero title lines
            gsap.to('.hero-title', {
                opacity: 1,
                duration: 0.1
            });

            gsap.fromTo('.hero-title .line span', 
                {
                    y: 100,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    stagger: 0.2,
                    delay: 1,
                    ease: 'power4.out'
                }
            );

            // Animate subtitle
            gsap.to('.hero-subtitle', {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: 1.8,
                ease: 'power3.out'
            });

            // Animate CTA buttons
            gsap.to('.hero-cta', {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: 2.2,
                ease: 'power3.out'
            });

            // Animate scroll indicator
            gsap.to('.scroll-indicator', {
                opacity: 1,
                duration: 1,
                delay: 2.8,
                ease: 'power3.out'
            });
        });

        // Navbar scroll effect
        const navbar = document.getElementById('navbar');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Parallax effect on scroll
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroBackground = document.querySelector('.hero-background');
            if (heroBackground) {
                heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });














        // our edge


        // Intersection Observer for scroll animations
        const cdmoEdgeObserverOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const cdmoEdgeObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('cdmo-edge-card-visible');
                    }, index * 200);
                }
            });
        }, cdmoEdgeObserverOptions);

        // Observe all cards
        document.querySelectorAll('.cdmo-edge-feature-card').forEach(card => {
            cdmoEdgeObserver.observe(card);
        });

        // Smooth scroll for anchor links
        document.querySelectorAll('.cdmo-edge-cta-button').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const target = document.querySelector(targetId);
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Parallax effect on scroll
        window.addEventListener('scroll', () => {
            const cdmoEdgeCards = document.querySelectorAll('.cdmo-edge-feature-card');
            
            cdmoEdgeCards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const scrolled = window.pageYOffset;
                const rate = scrolled * 0.3;
                
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    const img = card.querySelector('.cdmo-edge-image-container img');
                    // if (img) {
                    //     img.style.transform = `translateY(${rate * 0.1}px) scale(1.05)`;
                    // }
                }
            });
        });

        // Add hover effect to decorative elements
        document.querySelectorAll('.cdmo-edge-feature-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                const elements = this.querySelectorAll('.cdmo-edge-decor-circle');
                elements.forEach(el => {
                    el.style.transform = 'scale(1.5)';
                    el.style.transition = 'transform 0.6s ease';
                });
            });

            card.addEventListener('mouseleave', function() {
                const elements = this.querySelectorAll('.cdmo-edge-decor-circle');
                elements.forEach(el => {
                    el.style.transform = 'scale(1)';
                });
            });
        });









        // cta

         // Smooth scroll for CTA button
        document.querySelector('.cdmo-cta-primary-btn').addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });

        // Parallax effect on scroll
        let cdmoCtaTicking = false;
        
        window.addEventListener('scroll', function() {
            if (!cdmoCtaTicking) {
                window.requestAnimationFrame(function() {
                    const scrolled = window.pageYOffset;
                    const bgImage = document.querySelector('.cdmo-cta-bg-image img');
                    if (bgImage) {
                        bgImage.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
                    }
                    cdmoCtaTicking = false;
                });
                cdmoCtaTicking = true;
            }
        });

        // Button ripple effect on click
        document.querySelector('.cdmo-cta-primary-btn').addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.width = ripple.style.height = '100px';
            ripple.style.left = e.offsetX - 50 + 'px';
            ripple.style.top = e.offsetY - 50 + 'px';
            ripple.style.pointerEvents = 'none';
            ripple.style.animation = 'cdmoCtaRipple 0.6s ease-out';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });




        









        // testimonial

         let currentSlide = 0;
        const slides = document.querySelectorAll('.testimonial-slide');
        const dots = document.querySelectorAll('.dot');
        let autoPlayInterval;

        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[index].classList.add('active');
            dots[index].classList.add('active');
            currentSlide = index;
        }

        function nextSlide() {
            const next = (currentSlide + 1) % slides.length;
            showSlide(next);
        }

        function startAutoPlay() {
            autoPlayInterval = setInterval(nextSlide, 5000);
        }

        function stopAutoPlay() {
            clearInterval(autoPlayInterval);
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                stopAutoPlay();
                showSlide(index);
                startAutoPlay();
            });
        });

        startAutoPlay();













