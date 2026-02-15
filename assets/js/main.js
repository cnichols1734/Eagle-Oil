document.addEventListener('DOMContentLoaded', function() {
    
    const loader = document.querySelector('.loader');
    const body = document.body;
    
    setTimeout(() => {
        loader.classList.add('hidden');
        body.classList.add('loaded');
    }, 1200);
    
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    const appointmentForm = document.getElementById('appointmentForm');
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const service = formData.get('service');
            const message = formData.get('message');
            
            const mailtoLink = `mailto:eagleoilandtire@gmail.com?subject=Appointment Request - ${encodeURIComponent(service || 'General')}&body=${encodeURIComponent(
                `Name: ${name}\nPhone: ${phone}\nService: ${service}\n\nMessage:\n${message || 'No additional details'}`
            )}`;
            
            window.location.href = mailtoLink;
            
            alert('Thank you! Your appointment request has been prepared. Please send the email to submit your request, or call us directly at (832) 262-2899.');
            
            this.reset();
        });
    }
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 1px 0 var(--color-gray-200)';
        }
        
        lastScroll = currentScroll;
    }, { passive: true });
});
