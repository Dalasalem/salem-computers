// Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Smooth Scrolling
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

// Active Navigation Link
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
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

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .feature, .info-item').forEach(el => {
    observer.observe(el);
});

// Contact Form Handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Send email notification
        const subject = 'New Salem Computers Booking/Contact Request';
        const body = `New contact request from Salem Computers website:\n\n` +
            `Name: ${data.name || 'N/A'}\n` +
            `Email: ${data.email || 'N/A'}\n` +
            `Phone: ${data.phone || 'N/A'}\n` +
            `Service: ${data.service || 'N/A'}\n\n` +
            `Message:\n${data.message || 'N/A'}`;

        sendEmailNotification(subject, body);

        // Show success message
        showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');

        // Reset form
        contactForm.reset();
    });
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => notification.classList.add('show'), 100);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

function sendEmailNotification(subject, body) {
    const mailto = `mailto:dalasalem1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailto);
}

// Add notification styles dynamically
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border-radius: 8px;
        padding: 15px 20px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        border-left: 4px solid #667eea;
    }

    .notification.success {
        border-left-color: #48bb78;
    }

    .notification.error {
        border-left-color: #f56565;
    }

    .notification.show {
        transform: translateX(0);
    }

    .notification i {
        font-size: 1.2rem;
        color: #667eea;
    }

    .notification.success i {
        color: #48bb78;
    }

    .notification.error i {
        color: #f56565;
    }
`;

const style = document.createElement('style');
style.textContent = notificationStyles;
document.head.appendChild(style);

// Typing Animation for Hero Title
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }

    // Start typing animation after a short delay
    setTimeout(typeWriter, 1000);
}

// Parallax Effect for Hero Background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
    }
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in animation to sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        section.style.transitionDelay = `${index * 0.1}s`;

        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 100);
    });

    // Initialize booking system
    initializeBookingSystem();
});

// Booking System Functions
function initializeBookingSystem() {
    // Add event listeners to booking buttons
    const bookingButtons = document.querySelectorAll('.book-service-btn');
    bookingButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const serviceType = e.target.getAttribute('data-service');
            openBookingModal(serviceType);
        });
    });

    // Set minimum date for booking (tomorrow)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateInput = document.getElementById('booking-date');
    if (dateInput) {
        dateInput.min = tomorrow.toISOString().split('T')[0];
    }

    // Handle booking form submission
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmission);
    }
}

function openBookingModal(serviceType) {
    const modal = document.getElementById('booking-modal');
    const selectedService = document.getElementById('selected-service');
    const serviceDescription = document.getElementById('service-description');
    const serviceTypeInput = document.getElementById('booking-service-type');

    // Service details mapping
    const serviceDetails = {
        'computer-repair': {
            name: 'Computer Repair',
            description: 'Professional computer repair services including hardware fixes, software troubleshooting, and system optimization.'
        },
        'laptop-repair': {
            name: 'Laptop Repair',
            description: 'Expert laptop repair services covering screen replacement, keyboard fixes, battery replacement, and performance optimization.'
        },
        'phone-repair': {
            name: 'Phone Repair',
            description: 'Comprehensive phone repair services including screen replacement, battery replacement, charging port fixes, and software issues.'
        },
        'data-recovery': {
            name: 'Data Recovery',
            description: 'Advanced data recovery services for lost files, corrupted drives, and damaged storage devices.'
        },
        'network-setup': {
            name: 'Network Setup',
            description: 'Complete network installation and configuration including WiFi setup, router configuration, and security implementation.'
        },
        'software-installation': {
            name: 'Software Installation',
            description: 'Professional software installation, configuration, and troubleshooting for operating systems and applications.'
        }
    };

    const service = serviceDetails[serviceType] || {
        name: 'Custom Service',
        description: 'Custom computer and technology services tailored to your specific needs.'
    };

    if (selectedService) selectedService.textContent = service.name;
    if (serviceDescription) serviceDescription.textContent = service.description;
    if (serviceTypeInput) serviceTypeInput.value = service.name;

    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeBookingModal() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        // Reset form
        const form = document.getElementById('booking-form');
        if (form) form.reset();
    }
}

function closeConfirmationModal() {
    const modal = document.getElementById('booking-confirmation-modal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
    // Also close the booking modal
    closeBookingModal();
}

function handleBookingSubmission(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    // Validate form
    if (!validateBookingForm(formData)) {
        return;
    }

    // Create booking object
    const booking = {
        id: generateBookingId(),
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        serviceType: formData.get('serviceType'),
        date: formData.get('date'),
        time: formData.get('time'),
        description: formData.get('description') || '',
        urgency: formData.get('urgency') || 'normal',
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    // Save booking to localStorage
    saveBooking(booking);

    // Send notification email
    sendBookingNotification(booking);

    // Show confirmation
    showBookingConfirmation(booking);

    // Show success notification
    showNotification('Your booking has been submitted successfully! We\'ll contact you soon.', 'success');
}

function validateBookingForm(formData) {
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'serviceType', 'date', 'time'];
    let isValid = true;

    requiredFields.forEach(field => {
        if (!formData.get(field) || formData.get(field).trim() === '') {
            showNotification(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()} field.`, 'error');
            isValid = false;
        }
    });

    // Validate email format
    const email = formData.get('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
        showNotification('Please enter a valid email address.', 'error');
        isValid = false;
    }

    // Validate phone number (basic validation)
    const phone = formData.get('phone');
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (phone && !phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))) {
        showNotification('Please enter a valid phone number.', 'error');
        isValid = false;
    }

    return isValid;
}

function generateBookingId() {
    return 'BK' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
}

function saveBooking(booking) {
    const bookings = JSON.parse(localStorage.getItem('salemBookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('salemBookings', JSON.stringify(bookings));
}

function sendBookingNotification(booking) {
    const subject = `New Service Booking - ${booking.serviceType}`;
    const body = `New booking received from Salem Computers website:\n\n` +
        `Booking ID: ${booking.id}\n` +
        `Customer: ${booking.firstName} ${booking.lastName}\n` +
        `Email: ${booking.email}\n` +
        `Phone: ${booking.phone}\n` +
        `Service: ${booking.serviceType}\n` +
        `Date: ${booking.date}\n` +
        `Time: ${booking.time}\n` +
        `Urgency: ${booking.urgency}\n\n` +
        `Description:\n${booking.description || 'No additional details provided'}\n\n` +
        `Status: ${booking.status}\n` +
        `Created: ${new Date(booking.createdAt).toLocaleString()}`;

    sendEmailNotification(subject, body);
}

function showBookingConfirmation(booking) {
    const modal = document.getElementById('booking-confirmation-modal');
    const details = document.getElementById('booking-details');

    if (details) {
        details.innerHTML = `
            <p><strong>Booking ID:</strong> ${booking.id}</p>
            <p><strong>Service:</strong> ${booking.serviceType}</p>
            <p><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> ${booking.time}</p>
            <p><strong>Customer:</strong> ${booking.firstName} ${booking.lastName}</p>
            <p><strong>Email:</strong> ${booking.email}</p>
            <p><strong>Phone:</strong> ${booking.phone}</p>
            <p><strong>Status:</strong> <span style="color: #ffa500;">${booking.status.toUpperCase()}</span></p>
        `;
    }

    if (modal) {
        modal.classList.add('show');
    }
}

// Close modals when clicking outside
document.addEventListener('click', (e) => {
    const bookingModal = document.getElementById('booking-modal');
    const confirmationModal = document.getElementById('booking-confirmation-modal');

    if (e.target === bookingModal) {
        closeBookingModal();
    }

    if (e.target === confirmationModal) {
        closeConfirmationModal();
    }
});

// Close modals on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeBookingModal();
        closeConfirmationModal();
    }
});