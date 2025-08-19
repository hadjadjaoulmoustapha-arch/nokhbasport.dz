document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Header Background on Scroll
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('.main-nav a, .hero-section .btn').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const offsetTop = targetSection.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({
                    top: offsetTop - header.offsetHeight, // Adjust for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

    // Reveal Animation on Scroll using IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // For staggered reveal items within a section
                const revealItems = entry.target.querySelectorAll('.reveal-item');
                revealItems.forEach((item, index) => {
                    item.style.setProperty('--delay', `${index * 0.15}s`);
                    item.classList.add('active');
                });
                observer.unobserve(entry.target); // Unobserve after animating once
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

    // Initial check for elements already in view on page load
    const initialCheckObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                const revealItems = entry.target.querySelectorAll('.reveal-item');
                revealItems.forEach((item, index) => {
                    item.style.setProperty('--delay', `${index * 0.15}s`);
                    item.classList.add('active');
                });
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // Same threshold for initial check
    });

    revealElements.forEach(element => {
        initialCheckObserver.observe(element);
    });

    // Mobile Navigation Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
        });

        // Close menu when a link is clicked (for smooth scrolling)
        document.querySelectorAll('.main-nav a').forEach(link => {
            link.addEventListener('click', () => {
                if (menuToggle.classList.contains('active')) {
                    menuToggle.classList.remove('active');
                    mainNav.classList.remove('active');
                }
            });
        });
    }

    // Collapsible Sections for Forms (Register, Contact)
    const handleFormCollapse = () => {
        document.querySelectorAll('.section-toggle-header').forEach(header => {
            const toggleButton = header.querySelector('.toggle-button');
            // Assuming the structure is: header (div), p.section-description, collapsible-content (div)
            const collapsibleContent = header.nextElementSibling ? header.nextElementSibling.nextElementSibling : null;

            if (toggleButton && collapsibleContent) {
                if (window.innerWidth <= 768) {
                    // On mobile, ensure forms are collapsed by default
                    if (collapsibleContent.classList.contains('active')) {
                        collapsibleContent.classList.remove('active');
                        toggleButton.classList.remove('active'); // Reset arrow direction
                    }
                    toggleButton.setAttribute('aria-expanded', 'false');
                    toggleButton.style.display = 'block'; // Show toggle button on mobile
                } else {
                    // On desktop, forms are always open
                    collapsibleContent.classList.add('active');
                    toggleButton.setAttribute('aria-expanded', 'true');
                    toggleButton.classList.remove('active'); // Reset arrow direction
                    toggleButton.style.display = 'none'; // Hide toggle button on desktop
                }
            }
        });
    };

    // Attach click listeners to form toggles
    document.querySelectorAll('.section-toggle-header').forEach(header => {
        const toggleButton = header.querySelector('.toggle-button');
        const collapsibleContent = header.nextElementSibling ? header.nextElementSibling.nextElementSibling : null;

        if (toggleButton && collapsibleContent) {
            toggleButton.addEventListener('click', () => {
                const isActive = collapsibleContent.classList.toggle('active');
                toggleButton.classList.toggle('active', isActive);
                toggleButton.setAttribute('aria-expanded', isActive);
            });
        }
    });

    // Initial call to set correct state on page load
    handleFormCollapse();

    // Listen for window resize to adjust form states
    window.addEventListener('resize', handleFormCollapse);
});
