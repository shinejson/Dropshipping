
  
// Slider functionality
document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 5000; // 5 seconds
    
    // Function to move to a specific slide
    function goToSlide(index) {
        if (index < 0) {
            index = slides.length - 1;
        } else if (index >= slides.length) {
            index = 0;
        }
        
        slider.style.transform = `translateX(-${index * 100}%)`;
        
        // Update active classes
        document.querySelector('.slide.active').classList.remove('active');
        document.querySelector('.dot.active').classList.remove('active');
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        
        currentSlide = index;
    }
    
    // Next slide function
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
    
    // Previous slide function
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }
    
    // Start autoplay
    function startAutoplay() {
        slideInterval = setInterval(nextSlide, slideDuration);
    }
    
    // Stop autoplay
    function stopAutoplay() {
        clearInterval(slideInterval);
    }
    
    // Event listeners for buttons
    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', function() {
            stopAutoplay();
            nextSlide();
            startAutoplay();
        });
        
        prevBtn.addEventListener('click', function() {
            stopAutoplay();
            prevSlide();
            startAutoplay();
        });
    }
    
    // Event listeners for dots
    if (dots.length > 0) {
        dots.forEach(dot => {
            dot.addEventListener('click', function() {
                stopAutoplay();
                const slideIndex = parseInt(this.getAttribute('data-slide'));
                goToSlide(slideIndex);
                startAutoplay();
            });
        });
    }
    
    // Pause autoplay when hovering over slider
    if (slider) {
        slider.addEventListener('mouseenter', stopAutoplay);
        slider.addEventListener('mouseleave', startAutoplay);
        
        // Start autoplay initially
        startAutoplay();
    }
});

        // Form submissions with mailto functionality
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            const emailBody = `
Contact Form Submission from SAMCO956 VENTURES Website

Name: ${name}
Email: ${email}
Phone: ${phone}
Subject: ${subject}

Message:
${message}

---
Sent from SAMCO956 VENTURES contact form
            `.trim();
            
            const mailtoUrl = `mailto:samcoventures956@gmail.com?subject=Contact Form: ${subject}&body=${encodeURIComponent(emailBody)}`;
            window.location.href = mailtoUrl;
            
            alert('Email client opened! Please send the email to complete your inquiry.');
            this.reset();
        });

        document.getElementById('quoteForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const businessName = formData.get('businessName');
            const contactName = formData.get('contactName');
            const contactEmail = formData.get('contactEmail');
            const serviceType = formData.get('serviceType');
            const cargoType = formData.get('cargoType');
            const origin = formData.get('origin');
            const destination = formData.get('destination');
            const cargoDetails = formData.get('cargoDetails');
            const timeline = formData.get('timeline');
            const specialRequirements = formData.get('specialRequirements');
            
            const emailBody = `
Quote Request from SAMCO956 VENTURES Website

Business Information:
- Business Name: ${businessName}
- Contact Name: ${contactName}
- Contact Email: ${contactEmail}
- Service Type: ${serviceType}
- Cargo Type: ${cargoType}

Shipping Details:
- Origin: ${origin}
- Destination: ${destination}
- Cargo Details: ${cargoDetails}
- Timeline: ${timeline}

Special Requirements:
${specialRequirements}

---
Please prepare a custom quote for this shipping inquiry.
            `.trim();
            
            const mailtoUrl = `mailto:samcoventures956@gmail.com?subject=Quote Request from ${businessName}&body=${encodeURIComponent(emailBody)}`;
            window.location.href = mailtoUrl;
            
            alert('Email client opened! Our team will prepare a custom proposal and contact you shortly.');
            this.reset();
        });

        // Page Navigation
        function showPage(pageId) {
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            document.getElementById(pageId).classList.add('active');
            window.scrollTo(0, 0);
            document.getElementById('navLinks').classList.remove('active');
        }

        // Mobile Menu Toggle
        function toggleMobileMenu() {
            const navLinks = document.getElementById('navLinks');
            navLinks.classList.toggle('active');
        }

        // FAQ Toggle
        function toggleFAQ(element) {
            const answer = element.nextElementSibling;
            const plusSign = element.querySelector('span:last-child');
            
            answer.classList.toggle('open');
            plusSign.textContent = answer.classList.contains('open') ? '-' : '+';
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            const navLinks = document.getElementById('navLinks');
            const mobileMenuBtn = document.querySelector('.mobile-menu');
            
            if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target) && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
// Enhanced mobile menu toggle with animation
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    navLinks.classList.toggle('active');
    mobileMenu.classList.toggle('active');
}

// Update the showPage function to add active state to navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
    
    // Close mobile menu when a link is clicked
    const navLinks = document.getElementById('navLinks');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    const navLinks = document.getElementById('navLinks');
    const mobileMenu = document.querySelector('.mobile-menu');
    const isClickInsideNav = navLinks.contains(e.target);
    const isClickOnMenu = mobileMenu.contains(e.target);
    
    if (!isClickInsideNav && !isClickOnMenu && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
});