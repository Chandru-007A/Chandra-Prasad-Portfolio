// Function to open user's resume PDF (now pointing to your actual file)
function openResumePDF() {
    // Using your actual resume file
    const resumePath = 'ChandraPrasad_Resume.pdf';
    
    // Open the PDF in a new tab/window
    window.open(resumePath, '_blank');
}

// Fallback function to create resume if PDF doesn't exist
function createResumePDF() {
    // First try to open the user's actual PDF
    fetch('ChandraPrasad_Resume.pdf')
        .then(response => {
            if(response.ok) {
                // If PDF exists, open it
                window.open('ChandraPrasad_Resume.pdf', '_blank');
            } else {
                // If PDF doesn't exist, create a temporary one with the information we have
                const resumeContent = `
                    <html>
                    <head>
                        <title>CHANDRA PRASAD S - Resume</title>
                        <style>
                            body { font-family: Arial, sans-serif; margin: 40px; background: #000; color: #fff; }
                            .header { text-align: center; margin-bottom: 30px; }
                            .name { font-size: 2em; font-weight: bold; color: #fff; margin-bottom: 5px; }
                            .contact { color: #ccc; margin-bottom: 20px; }
                            .section { margin-bottom: 20px; }
                            .section-title { font-size: 1.2em; font-weight: bold; color: #fff; border-bottom: 1px solid #444; padding-bottom: 5px; margin-bottom: 10px; }
                            .item { margin-bottom: 10px; }
                            .dates { color: #aaa; font-style: italic; }
                        </style>
                    </head>
                    <body>
                        <div class="header">
                            <div class="name">CHANDRA PRASAD S</div>
                            <div class="contact">Email: chandraprasad.27it@licet.ac.in | Phone: +91 9790588408 | Location: Chennai, Nungambakkam 600 034</div>
                        </div>
                        
                        <div class="section">
                            <div class="section-title">SUMMARY</div>
                            <div class="item">
                                Passionate and driven Information Technology student at LICET, currently in my 3rd year, actively volunteering with NSS, MAD Club, and AICUF. Skilled in programming and problem-solving, seeking an internship to contribute to innovative software development projects.
                            </div>
                        </div>
                        
                        <div class="section">
                            <div class="section-title">EDUCATION</div>
                            <div class="item">
                                <strong>Loyola-icam College of Engineering and Technology</strong> | Information Technology 2nd Year | CGPA: 7.35/10 | 2023-2027
                            </div>
                            <div class="item">
                                <strong>T.J.S Matriculation Higher Secondary School</strong> | Biology Student 12th Std | CUTOFF: 171.0/200 | 2010-2022
                            </div>
                        </div>
                        
                        <div class="section">
                            <div class="section-title">TECHNICAL SKILLS</div>
                            <div class="item"><strong>Python:</strong> Expert</div>
                            <div class="item"><strong>Java:</strong> Intermediate</div>
                            <div class="item"><strong>C++:</strong> Intermediate</div>
                            <div class="item"><strong>Other:</strong> Data Structures and Algorithms, Game Development: Java, Swing, Excel, Web Development</div>
                        </div>
                        
                        <div class="section">
                            <div class="section-title">PROJECTS</div>
                            <div class="item">
                                <strong>E-Commerce Website for Visually Challenged People</strong>
                                <div class="dates">Technologies Used: HTML, CSS, JavaScript</div>
                                <div>Collaborated on developing an accessible e-commerce website for visually challenged individuals, featuring screen reader compatibility and an easy-to-navigate interface.</div>
                            </div>
                            <div class="item">
                                <strong>Nitro-Drift</strong>
                                <div class="dates">Technologies Used: JavaFX</div>
                                <div>Developed Nitro Drift, a car racing game with features like obstacle avoidance, nitro boosts, and interactive sound effects. Designed to provide an engaging and immersive gaming experience.</div>
                            </div>
                        </div>
                        
                        <div class="section">
                            <div class="section-title">ACHIEVEMENTS & HACKATHONS</div>
                            <div class="item">
                                <strong>SIH Hackathon 2024:</strong> Developed an accessible e-commerce website for visually challenged individuals, focusing on screen reader.
                            </div>
                            <div class="item">
                                <strong>Thinkup Ideathon:</strong> In the 30-hour ThinkUp Ideathon at VIT, we developed a website to help farmers sell e-waste to companies. Our team secured 15th place out of 100 teams.
                            </div>
                            <div class="item">
                                <strong>Envision 2023:</strong> In my first year, as part of the Envision event, we developed a UV-based cleaner for gyms to automatically kill germs and promote hygiene.
                            </div>
                        </div>
                        
                        <div class="section">
                            <div class="section-title">LANGUAGES</div>
                            <div class="item">English, Tamil, Telugu, Hindi (beginner)</div>
                        </div>
                        
                        <div class="section">
                            <div class="section-title">SOFT SKILLS</div>
                            <div class="item">Teamwork, Time Management, Leadership, Effective Communication, Critical Thinking</div>
                        </div>
                    </body>
                    </html>
                `;
                
                // Create a Blob and open it in a new tab
                const blob = new Blob([resumeContent], { type: 'text/html' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
                URL.revokeObjectURL(url);
            }
        })
        .catch(error => {
            // If fetch fails, create the temporary resume
            const resumeContent = `
                <html>
                <head>
                    <title>CHANDRA PRASAD S - Resume</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 40px; background: #000; color: #fff; }
                        .header { text-align: center; margin-bottom: 30px; }
                        .name { font-size: 2em; font-weight: bold; color: #fff; margin-bottom: 5px; }
                        .contact { color: #ccc; margin-bottom: 20px; }
                        .section { margin-bottom: 20px; }
                        .section-title { font-size: 1.2em; font-weight: bold; color: #fff; border-bottom: 1px solid #444; padding-bottom: 5px; margin-bottom: 10px; }
                        .item { margin-bottom: 10px; }
                        .dates { color: #aaa; font-style: italic; }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <div class="name">CHANDRA PRASAD S</div>
                        <div class="contact">Email: chandraprasad.27it@licet.ac.in | Phone: +91 9790588408 | Location: Chennai, Nungambakkam 600 034</div>
                    </div>
                    
                    <div class="section">
                        <div class="section-title">SUMMARY</div>
                        <div class="item">
                            Passionate and driven Information Technology student at LICET, currently in my 3rd year, actively volunteering with NSS, MAD Club, and AICUF. Skilled in programming and problem-solving, seeking an internship to contribute to innovative software development projects.
                        </div>
                    </div>
                    
                    <div class="section">
                        <div class="section-title">EDUCATION</div>
                        <div class="item">
                            <strong>Loyola-icam College of Engineering and Technology</strong> | Information Technology 2nd Year | CGPA: 7.35/10 | 2023-2027
                        </div>
                        <div class="item">
                            <strong>T.J.S Matriculation Higher Secondary School</strong> | Biology Student 12th Std | CUTOFF: 171.0/200 | 2010-2022
                        </div>
                    </div>
                    
                    <div class="section">
                        <div class="section-title">TECHNICAL SKILLS</div>
                        <div class="item"><strong>Python:</strong> Expert</div>
                        <div class="item"><strong>Java:</strong> Intermediate</div>
                        <div class="item"><strong>C++:</strong> Intermediate</div>
                        <div class="item"><strong>Other:</strong> Data Structures and Algorithms, Game Development: Java, Swing, Excel, Web Development</div>
                    </div>
                    
                    <div class="section">
                        <div class="section-title">PROJECTS</div>
                        <div class="item">
                            <strong>E-Commerce Website for Visually Challenged People</strong>
                            <div class="dates">Technologies Used: HTML, CSS, JavaScript</div>
                            <div>Collaborated on developing an accessible e-commerce website for visually challenged individuals, featuring screen reader compatibility and an easy-to-navigate interface.</div>
                        </div>
                        <div class="item">
                            <strong>Nitro-Drift</strong>
                            <div class="dates">Technologies Used: JavaFX</div>
                            <div>Developed Nitro Drift, a car racing game with features like obstacle avoidance, nitro boosts, and interactive sound effects. Designed to provide an engaging and immersive gaming experience.</div>
                        </div>
                    </div>
                    
                    <div class="section">
                        <div class="section-title">ACHIEVEMENTS & HACKATHONS</div>
                        <div class="item">
                            <strong>SIH Hackathon 2024:</strong> Developed an accessible e-commerce website for visually challenged individuals, focusing on screen reader.
                        </div>
                        <div class="item">
                            <strong>Thinkup Ideathon:</strong> In the 30-hour ThinkUp Ideathon at VIT, we developed a website to help farmers sell e-waste to companies. Our team secured 15th place out of 100 teams.
                        </div>
                        <div class="item">
                            <strong>Envision 2023:</strong> In my first year, as part of the Envision event, we developed a UV-based cleaner for gyms to automatically kill germs and promote hygiene.
                        </div>
                    </div>
                    
                    <div class="section">
                        <div class="section-title">LANGUAGES</div>
                        <div class="item">English, Tamil, Telugu, Hindi (beginner)</div>
                    </div>
                    
                    <div class="section">
                        <div class="section-title">SOFT SKILLS</div>
                        <div class="item">Teamwork, Time Management, Leadership, Effective Communication, Critical Thinking</div>
                    </div>
                </body>
                </html>
            `;
            
            const blob = new Blob([resumeContent], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            window.open(url, '_blank');
            URL.revokeObjectURL(url);
        });
}

// Initialize ScrollReveal
ScrollReveal().reveal('.floating-card', {
    duration: 1000,
    distance: '50px',
    origin: 'bottom',
    interval: 200
});

ScrollReveal().reveal('.hero-title, .hero-subtitle, .hero-description', {
    duration: 1000,
    distance: '30px',
    origin: 'top',
    delay: 200
});

ScrollReveal().reveal('.btn', {
    duration: 800,
    distance: '20px',
    origin: 'bottom',
    delay: 400
});

ScrollReveal().reveal('.stat-card', {
    duration: 800,
    distance: '30px',
    origin: 'left',
    interval: 150
});

ScrollReveal().reveal('.skill-item', {
    duration: 800,
    distance: '30px',
    origin: 'right',
    interval: 100
});

ScrollReveal().reveal('.project-card', {
    duration: 800,
    distance: '40px',
    origin: 'bottom',
    interval: 200
});

ScrollReveal().reveal('.achievement-card', {
    duration: 800,
    distance: '40px',
    origin: 'top',
    interval: 200
});

ScrollReveal().reveal('.timeline-item', {
    duration: 800,
    distance: '30px',
    origin: 'left',
    interval: 300
});

// Skill bar animation
document.addEventListener('DOMContentLoaded', function() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width;
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    skillBars.forEach(bar => {
        observer.observe(bar);
    });
    
    // Navbar hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Handle resume download button click
    const resumeButtons = document.querySelectorAll('.btn-secondary');
    resumeButtons.forEach(button => {
        if (button.textContent.includes('Resume') || button.textContent.includes('resume')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                // Now opens your actual resume PDF
                openResumePDF();
            });
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Here you would typically send the form data to a server
            // For now, we'll just show an alert
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        });
    }
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(0, 0, 0, 0.98)';
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });
    
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-circle, .floating-square');
        
        parallaxElements.forEach((element, index) => {
            const speed = (index + 1) * 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // Add active class to navbar links on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});

// Additional animations for enhanced user experience
document.addEventListener('DOMContentLoaded', function() {
    // Hover effects for project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Hover effects for achievement cards
    const achievementCards = document.querySelectorAll('.achievement-card');
    achievementCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add typing effect to hero subtitle (optional enhancement)
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const text = heroSubtitle.textContent;
        heroSubtitle.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                heroSubtitle.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        setTimeout(typeWriter, 1000);
    }
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized scroll handler
const handleScroll = debounce(() => {
    // Update scroll-based effects here if needed
}, 16); // ~60fps

window.addEventListener('scroll', handleScroll);

// Preload images for better performance
function preloadImages() {
    const images = [
        // Add any image URLs you want to preload
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Run preload on DOM load
document.addEventListener('DOMContentLoaded', preloadImages);

// Add error handling for form submission
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            try {
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                alert('Thank you for your message! I will get back to you soon.');
                contactForm.reset();
                
            } catch (error) {
                alert('There was an error sending your message. Please try again.');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});

// Create custom glitter cursor
document.addEventListener('DOMContentLoaded', function() {
    const cursor = document.createElement('div');
    cursor.style.position = 'fixed';
    cursor.style.width = '20px';
    cursor.style.height = '20px';
    cursor.style.borderRadius = '50%';
    cursor.style.backgroundColor = 'white';
    cursor.style.pointerEvents = 'none';
    cursor.style.zIndex = '9999';
    cursor.style.mixBlendMode = 'difference';
    cursor.style.transition = 'transform 0.1s ease-out';
    cursor.style.transform = 'scale(1)';
    cursor.style.boxShadow = '0 0 10px white, 0 0 20px white';
    cursor.style.animation = 'pulse 1.5s infinite';
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', function(e) {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });

    document.addEventListener('mousedown', function() {
        cursor.style.transform = 'scale(0.8)';
    });

    document.addEventListener('mouseup', function() {
        cursor.style.transform = 'scale(1)';
    });
});