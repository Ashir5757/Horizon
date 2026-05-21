/**
 * Horizon Educational System & HESOS Academy
 * Main Javascript File
 * Author: Expert Front-End Web Developer
 * Year: 2026
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Header Scroll Effect
    // ==========================================
    const header = document.querySelector('.header');
    const scrollThreshold = 50;

    const handleHeaderScroll = () => {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    // Initial check on load
    handleHeaderScroll();


    // ==========================================
    // 2. Mobile Burger Menu Toggle
    // ==========================================
    const burgerToggle = document.getElementById('burgerToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        const isOpen = navMenu.classList.contains('active');
        burgerToggle.setAttribute('aria-expanded', !isOpen);
        burgerToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scrolling when menu is open on mobile
        document.body.style.overflow = isOpen ? '' : 'hidden';
    };

    const closeMenu = () => {
        burgerToggle.setAttribute('aria-expanded', 'false');
        burgerToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    };

    burgerToggle.addEventListener('click', toggleMenu);

    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when clicking outside on dark overlay
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !burgerToggle.contains(e.target)) {
            closeMenu();
        }
    });


    // ==========================================
    // 3. Dynamic Active Navigation on Scroll
    // ==========================================
    const sections = document.querySelectorAll('section, footer');
    
    const highlightNav = () => {
        let scrollPosition = window.scrollY + 120; // offset header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });


    // ==========================================
    // 4. Scroll Reveal Animations (Intersection Observer)
    // ==========================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px' // animate slightly before element enters screen fully
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        revealElements.forEach(element => {
            element.classList.add('active');
        });
    }


    // ==========================================
    // 5. Contact Form Simulation & Feedback
    // ==========================================
    const inquiryForm = document.getElementById('inquiryForm');
    const formStatus = document.getElementById('formStatus');

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form inputs
            const nameInput = document.getElementById('name').value.trim();
            const phoneInput = document.getElementById('phone').value.trim();
            const interestInput = document.getElementById('interest').value;
            const messageInput = document.getElementById('message').value.trim();

            const submitBtn = inquiryForm.querySelector('button[type="submit"]');
            const originalBtnHTML = submitBtn.innerHTML;

            // Simple client validation checking
            if (!nameInput || !phoneInput || !interestInput) {
                showStatus('Please fill in all required fields.', 'error');
                return;
            }

            // Show loading animation on button
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Sending...</span>`;
            
            // Simulate API request network latency
            setTimeout(() => {
                // Success simulation
                showStatus(`Thank you, ${nameInput}! Your inquiry regarding <strong>"${interestInput}"</strong> has been successfully received. We will contact you soon.`, 'success');
                
                // Reset form fields
                inquiryForm.reset();
                
                // Reset button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;
            }, 1800);
        });
    }

    const showStatus = (msg, type) => {
        formStatus.innerHTML = msg;
        formStatus.className = 'form-status-message'; // clear previous styles
        
        if (type === 'success') {
            formStatus.classList.add('success');
        } else if (type === 'error') {
            formStatus.classList.add('error');
        }

        // Smooth scroll status message into view
        formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Auto fade out status message after 10 seconds
        setTimeout(() => {
            formStatus.style.transition = 'opacity 1s ease';
            formStatus.style.opacity = '0';
            setTimeout(() => {
                formStatus.style.display = 'none';
                formStatus.style.opacity = '1';
                formStatus.className = 'form-status-message';
            }, 1000);
        }, 10000);
    };

});
