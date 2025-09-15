// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if device is mobile
    const isMobile = window.innerWidth < 768;
    
    // Initialize AOS (Animate On Scroll) with mobile-optimized settings
    AOS.init({
        duration: isMobile ? 800 : 1000,
        once: isMobile ? true : false, // On mobile, only animate once to improve performance
        mirror: false,
        easing: 'ease-out-cubic',
        disable: 'phone' // Disable on phones for better performance
    });

    // Theme Switch Functionality
    const themeSwitch = document.querySelector('.theme-switch');
    const body = document.body;
    const icon = themeSwitch.querySelector('i');
    
    // Check for saved theme preference or use default dark theme
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    // Apply the saved theme on page load
    if (currentTheme === 'light') {
        body.classList.add('light-theme');
        icon.classList.remove('fa-circle');
        icon.classList.add('fa-moon');
    } else {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-circle');
    }
    
    // Toggle theme when theme switch is clicked
    themeSwitch.addEventListener('click', function() {
        // Toggle light-theme class on body
        body.classList.toggle('light-theme');
        
        // Update icon
        if (body.classList.contains('light-theme')) {
            icon.classList.remove('fa-circle');
            icon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-circle');
            localStorage.setItem('theme', 'dark');
        }
    });

    // Initialize Typed.js
    const typed = new Typed('.typed-text-output', {
        strings: document.querySelector('.typed-text').textContent.split(', '),
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000,
        loop: true,
        cursorChar: '|'
    });

    // Handle profile image loading
    const profileImg = document.getElementById('profileImg');
    const profilePic = document.getElementById('profilePic');
    
    if (profilePic) {
        profilePic.addEventListener('load', function() {
            profileImg.classList.remove('empty');
        });
        
        // Check if image is already cached and loaded
        if (profilePic.complete) {
            if (profilePic.naturalHeight === 0) {
                // Image failed to load
                createFallbackProfileImage();
            } else {
                profileImg.classList.remove('empty');
            }
        }
        
        // Handle image load error
        profilePic.addEventListener('error', function() {
            createFallbackProfileImage();
        });
    } else {
        createFallbackProfileImage();
    }
    
    // Function to create fallback profile image
    function createFallbackProfileImage() {
        if (profileImg) {
            profileImg.classList.add('empty');
            
            // Create additional neon rings for enhanced effect
            // Limit the number of rings on mobile for better performance
            const numRings = isMobile ? 2 : 3;
            
            for (let i = 1; i <= numRings; i++) {
                const ring = document.createElement('div');
                ring.className = 'neon-ring';
                ring.style.position = 'absolute';
                
                // Adjust ring size based on screen size
                const offset = isMobile ? (i * 4) : (i * 5);
                
                ring.style.top = `-${offset}px`;
                ring.style.left = `-${offset}px`;
                ring.style.right = `-${offset}px`;
                ring.style.bottom = `-${offset}px`;
                ring.style.borderRadius = '50%';
                ring.style.border = '1px solid var(--primary-color)';
                ring.style.opacity = `${1 - (i * 0.2)}`;
                ring.style.animation = `neonCirclePulse ${3 + i}s infinite ${i * 0.5}s`;
                ring.style.zIndex = '-1';
                
                profileImg.appendChild(ring);
            }
        }
    }
    
    // Create enhanced neon circle effect
    const neonCircle = document.querySelector('.neon-circle');
    if (neonCircle) {
        neonCircle.style.position = 'absolute';
        
        // Adjust neon circle size based on screen size
        const offset = isMobile ? '10px' : '15px';
        
        neonCircle.style.top = `-${offset}`;
        neonCircle.style.left = `-${offset}`;
        neonCircle.style.right = `-${offset}`;
        neonCircle.style.bottom = `-${offset}`;
        neonCircle.style.borderRadius = '50%';
        neonCircle.style.border = '2px solid var(--primary-color)';
        neonCircle.style.animation = 'neonCirclePulse 4s infinite';
        neonCircle.style.zIndex = '-1';
    }

    // Navbar shrink function
    const navbarShrink = function() {
        const navbarCollapsible = document.getElementById('mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink');
        } else {
            navbarCollapsible.classList.add('navbar-shrink');
        }
    };

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -25%',
            threshold: [0.4, 0.8],
            offset: 74,
        });
        
        // Fix for active nav links - manually update active state
        const navLinks = document.querySelectorAll('#mainNav .nav-link');
        const sections = document.querySelectorAll('section[id]');
        
        // Initial check for active section
        updateActiveNavLink();
        
        // Make sure home link is active on page load
        if (window.scrollY < 100) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            const homeLink = document.querySelector('#mainNav .nav-link[href="#home"]');
            if (homeLink) {
                homeLink.classList.add('active');
            }
        }
        
        // Update active link on scroll
        window.addEventListener('scroll', updateActiveNavLink);
        
        // Update active link when clicking on nav links
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remove active class from all links
                navLinks.forEach(navLink => {
                    navLink.classList.remove('active');
                });
                
                // Add active class to clicked link
                this.classList.add('active');
                
                // Scroll to the section
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 73,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        function updateActiveNavLink() {
            // Get current scroll position
            let scrollPosition = window.scrollY;
            
            // Special case for home section
            if (scrollPosition < 100) {
                // We're at the top, activate home link
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                const homeLink = document.querySelector('#mainNav .nav-link[href="#home"]');
                if (homeLink) {
                    homeLink.classList.add('active');
                }
                return;
            }
            
            // Find the current section
            let currentSection = null;
            let minDistance = Number.MAX_VALUE;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionBottom = sectionTop + section.offsetHeight;
                
                // Check if we're inside this section
                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    currentSection = section;
                    return; // Found our section, exit forEach
                }
                
                // If we're not in any section, find the closest one
                const distanceFromSection = Math.min(
                    Math.abs(scrollPosition - sectionTop),
                    Math.abs(scrollPosition - sectionBottom)
                );
                
                if (distanceFromSection < minDistance) {
                    minDistance = distanceFromSection;
                    currentSection = section;
                }
            });
            
            if (currentSection) {
                const sectionId = currentSection.getAttribute('id');
                
                // Remove active class from all links
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                // Add active class to corresponding nav link
                const activeLink = document.querySelector(`#mainNav .nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        }
    }

    // Collapse responsive navbar when toggler is clicked
    const navbarToggler = document.querySelector('.navbar-toggler');
    const responsiveNavItems = document.querySelectorAll('#navbarResponsive .nav-link');
    
    if (navbarToggler) {
        responsiveNavItems.forEach(function(responsiveNavItem) {
            responsiveNavItem.addEventListener('click', () => {
                if (window.getComputedStyle(navbarToggler).display !== 'none') {
                    navbarToggler.click();
                }
            });
        });
    }

    // Handle contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Here you would typically send the form data to a server
            // For demonstration purposes, we'll just log it to console
            console.log('Form submitted:', { name, email, subject, message });
            
            // Show success message (in a real application, this would happen after successful AJAX call)
            alert('Thank you for your message! I will get back to you soon.');
            
            // Reset form
            contactForm.reset();
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Project filter functionality (if needed in the future)
    // This is a placeholder for potential filtering functionality
    const projectFilters = document.querySelectorAll('.project-filters button');
    const projectItems = document.querySelectorAll('.project-card');
    
    if (projectFilters.length > 0 && projectItems.length > 0) {
        projectFilters.forEach(filter => {
            filter.addEventListener('click', function() {
                // Remove active class from all filters
                projectFilters.forEach(f => f.classList.remove('active'));
                
                // Add active class to current filter
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                // Show/hide projects based on filter
                projectItems.forEach(item => {
                    if (filterValue === 'all' || item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Initialize navbar as shrunk if page is not at the top
    navbarShrink();

    // Neon flicker effect for section titles
    const sectionTitles = document.querySelectorAll('.section-title h2');
    
    function randomFlicker() {
        // Reduce flicker frequency on mobile for better performance
        const flickerChance = isMobile ? 0.01 : 0.02;
        
        sectionTitles.forEach(title => {
            // Random chance to flicker
            if (Math.random() < flickerChance) {
                title.style.opacity = (Math.random() * 0.5) + 0.5;
                setTimeout(() => {
                    title.style.opacity = 1;
                }, 100);
            }
        });
        
        requestAnimationFrame(randomFlicker);
    }
    
    randomFlicker();

    // Add neon glow effect to buttons on hover/touch
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        // For desktop: use mouseenter/mouseleave
        if (!isMobile) {
            button.addEventListener('mouseenter', function() {
                this.classList.add('neon-glow');
            });
            
            button.addEventListener('mouseleave', function() {
                this.classList.remove('neon-glow');
            });
        } else {
            // For mobile: use touch events
            button.addEventListener('touchstart', function() {
                this.classList.add('neon-glow');
            });
            
            button.addEventListener('touchend', function() {
                // Delay removal slightly for better visual effect on touch
                setTimeout(() => {
                    this.classList.remove('neon-glow');
                }, 300);
            });
        }
    });

    // Create floating particles in the background
    // Reduce particle count on mobile for better performance
    createParticles(isMobile ? 25 : 50);
    
    // Add swipe detection for mobile
    if (isMobile) {
        addSwipeNavigation();
    }
    
    // Add resize handler to adjust UI for orientation changes
    window.addEventListener('resize', handleResize);

    // Animate timeline items on scroll
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineIcons = document.querySelectorAll('.timeline-icon');

    // Function to check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // Function to handle timeline animations
    function handleTimelineAnimations() {
        timelineItems.forEach((item, index) => {
            if (isInViewport(item)) {
                setTimeout(() => {
                    item.classList.add('animate__animated', 'animate__fadeInUp');
                    
                    // Add pulse animation to the corresponding icon
                    if (timelineIcons[index]) {
                        timelineIcons[index].classList.add('animate__animated', 'animate__pulse');
                    }
                }, index * 200); // Stagger the animations
            }
        });
    }

    // Initial check on page load
    handleTimelineAnimations();

    // Check on scroll
    window.addEventListener('scroll', handleTimelineAnimations);

    // Add glow effect to timeline
    const timelineLine = document.querySelector('.vertical-timeline::before');
    if (timelineLine) {
        setInterval(() => {
            const intensity = Math.random() * 10 + 5;
            timelineLine.style.boxShadow = `0 0 ${intensity}px var(--primary-color)`;
        }, 2000);
    }
});

// Function to create floating particles
function createParticles(count = 50) {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    document.body.appendChild(particlesContainer);
    
    // Create particles
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        
        // Random size
        const size = Math.random() * 5 + 1;
        
        // Random color (cyan, magenta, yellow)
        const colors = ['rgba(15, 224, 255, 0.7)', 'rgba(255, 54, 249, 0.7)', 'rgba(245, 255, 0, 0.7)'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Random animation duration
        const duration = Math.random() * 20 + 10;
        
        // Set styles
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = color;
        particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        particlesContainer.appendChild(particle);
    }
}

// Function to handle resize events (especially for orientation changes)
function handleResize() {
    const isMobile = window.innerWidth < 768;
    
    // Adjust profile image size based on screen width
    const profileImg = document.getElementById('profileImg');
    if (profileImg) {
        if (window.innerWidth <= 380) {
            profileImg.style.width = '180px';
            profileImg.style.height = '180px';
        } else if (window.innerWidth <= 575) {
            profileImg.style.width = '200px';
            profileImg.style.height = '200px';
        } else if (window.innerWidth <= 991) {
            profileImg.style.width = '250px';
            profileImg.style.height = '250px';
        } else {
            profileImg.style.width = '300px';
            profileImg.style.height = '300px';
        }
    }
    
    // Adjust neon rings on orientation change
    const neonRings = document.querySelectorAll('.neon-ring');
    if (neonRings.length > 0) {
        neonRings.forEach((ring, index) => {
            const i = index + 1;
            const offset = isMobile ? (i * 4) : (i * 5);
            
            ring.style.top = `-${offset}px`;
            ring.style.left = `-${offset}px`;
            ring.style.right = `-${offset}px`;
            ring.style.bottom = `-${offset}px`;
        });
    }
}

// Function to add swipe navigation for mobile
function addSwipeNavigation() {
    let touchStartX = 0;
    let touchEndX = 0;
    let touchStartY = 0;
    let touchEndY = 0;
    
    // Get all sections for navigation
    const sections = document.querySelectorAll('section');
    const sectionIds = Array.from(sections).map(section => section.id);
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    });
    
    document.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    });
    
    function handleSwipe() {
        // Calculate horizontal and vertical distance
        const horizontalDist = touchEndX - touchStartX;
        const verticalDist = touchEndY - touchStartY;
        
        // Only handle horizontal swipes if they're more significant than vertical movement
        if (Math.abs(horizontalDist) > Math.abs(verticalDist) && Math.abs(horizontalDist) > 100) {
            // Get current section
            const currentSection = getCurrentSection();
            const currentIndex = sectionIds.indexOf(currentSection);
            
            if (horizontalDist > 0) {
                // Swipe right - go to previous section
                if (currentIndex > 0) {
                    navigateToSection(sectionIds[currentIndex - 1]);
                }
            } else {
                // Swipe left - go to next section
                if (currentIndex < sectionIds.length - 1) {
                    navigateToSection(sectionIds[currentIndex + 1]);
                }
            }
        }
    }
    
    function getCurrentSection() {
        // Find which section is currently most visible in the viewport
        let maxVisibleSection = '';
        let maxVisibleArea = 0;
        
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            // Calculate how much of the section is visible
            const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
            const visibleArea = Math.max(0, visibleHeight);
            
            if (visibleArea > maxVisibleArea) {
                maxVisibleArea = visibleArea;
                maxVisibleSection = section.id;
            }
        });
        
        return maxVisibleSection;
    }
    
    function navigateToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }
} 