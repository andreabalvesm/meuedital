document.addEventListener('DOMContentLoaded', () => {
    // Dropdown toggle (click)
    document.querySelectorAll('.dropdown > a').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const parent = trigger.closest('.dropdown');
            const isOpen = parent.classList.contains('open');
            document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
            if (!isOpen) parent.classList.add('open');
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
        }
    });

    // FAQ Toggle
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close others
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current
            item.classList.toggle('active');
        });
    });

    // Smooth Scroll for Anchor Links (polyfill-like behavior if needed, generally CSS handles it well but this ensures offset for fixed header)
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            if (this.classList.contains('open-signup')) {
                e.preventDefault();
                const signupModal = document.getElementById('signupModal');
                signupModal.classList.add('open');
                signupModal.setAttribute('aria-hidden', 'false');
                return;
            }
            
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Account for fixed navbar height
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    const signupModal = document.getElementById('signupModal');
    const closeSignupButtons = document.querySelectorAll('.close-signup');

    closeSignupButtons.forEach(button => {
        button.addEventListener('click', () => {
            signupModal.classList.remove('open');
            signupModal.setAttribute('aria-hidden', 'true');
        });
    });

    signupModal.addEventListener('click', (e) => {
        if (e.target === signupModal || e.target.classList.contains('signup-backdrop')) {
            signupModal.classList.remove('open');
            signupModal.setAttribute('aria-hidden', 'true');
        }
    });

    document.getElementById('signupForm').addEventListener('submit', (event) => {
        event.preventDefault();
        // Aqui você pode enviar os dados para sua plataforma de pagamentos ou CRM
        window.location.href = 'https://pay.kiwify.com.br/yxijzPb';
    });

    // Intersection Observer for Entrance Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add fade-in class to elements we want to animate
    const animatedElements = document.querySelectorAll('.pain-card, .module-card, .testimonial-card, .solution-content, .offer-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // Handle the class addition for the animation styles defined in JS (or could be in CSS)
    // We'll inject a small style for the 'visible' class
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});
