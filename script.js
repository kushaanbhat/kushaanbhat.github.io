document.addEventListener('DOMContentLoaded', () => {
    // 1. Partial Loading Logic
    const includePartials = async () => {
        const elements = document.body.innerHTML.match(/<!-- include:.*?\.html -->/g);
        
        if (elements) {
            for (const placeholder of elements) {
                const filename = placeholder.match(/include:(.*?\.html)/)[1];
                try {
                    const response = await fetch(filename);
                    if (response.ok) {
                        const content = await response.text();
                        document.body.innerHTML = document.body.innerHTML.replace(placeholder, content);
                    }
                } catch (err) {
                    console.error(`Failed to load partial: ${filename}`, err);
                }
            }
            // Re-init events that might be attached to loaded header/footer
            initNavigation();
            // Re-init project filters if they are on the page
            initProjectFilters();
        }
    };

    const initNavigation = () => {
        const header = document.querySelector('.main-header');
        const toggle = document.querySelector('.mobile-toggle');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header?.classList.add('scrolled');
            } else {
                header?.classList.remove('scrolled');
            }
        });

        toggle?.addEventListener('click', () => {
            const navLinks = document.querySelector('.nav-links');
            navLinks?.classList.toggle('active');
            toggle?.classList.toggle('active');
        });
    };

    const initProjectFilters = () => {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const projects = document.querySelectorAll('.project-card');

        if (filterBtns.length === 0) return;

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button state
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                projects.forEach(project => {
                    const categories = project.getAttribute('data-category')?.split(' ') || [];
                    
                    if (filter === 'all' || categories.includes(filter)) {
                        project.style.display = 'flex';
                        // Soft reveal transition
                        project.style.opacity = '0';
                        setTimeout(() => {
                            project.style.opacity = '1';
                        }, 10);
                    } else {
                        project.style.display = 'none';
                    }
                });
            });
        });
    };

    // Initialize Partials and Components
    includePartials();
    initProjectFilters();

    // 2. Simple Scroll Animations (Intersection Observer)
    const observerOptions = { threshold: 0.1 };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.project-card, .hero-content').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        revealObserver.observe(el);
    });

    const style = document.createElement('style');
    style.innerHTML = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
    document.head.appendChild(style);

    // 3. Contact Form Submission simulation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                alert('Engineering Inquiry Received. Kushaan will get back to you shortly.');
                btn.innerText = originalText;
                btn.disabled = false;
                contactForm.reset();
            }, 1500);
        });
    }
});