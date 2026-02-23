// =====================================
// Scroll to Top Button
// =====================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// =====================================
// Product Filter Functionality
// =====================================
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Get filter value
        const filterValue = btn.getAttribute('data-filter');
        
        // Filter products
        productCards.forEach(card => {
            if (filterValue === 'all') {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease';
            } else {
                const category = card.getAttribute('data-category');
                if (category === filterValue) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    });
});

// =====================================
// Add to Cart Functionality
// =====================================
const cartButtons = document.querySelectorAll('.btn-cart');
const cartCount = document.querySelector('.cart-count');
let itemCount = 3; // Starting count

cartButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Increment cart count
        itemCount++;
        cartCount.textContent = itemCount;
        
        // Add animation to cart icon
        const cartIcon = document.querySelector('.fa-shopping-cart');
        cartIcon.parentElement.style.animation = 'pulse 0.3s ease';
        
        setTimeout(() => {
            cartIcon.parentElement.style.animation = '';
        }, 300);
        
        // Change button text temporarily
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Added!';
        btn.style.background = 'var(--success)';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 1500);
    });
});

// =====================================
// Wishlist Functionality
// =====================================
const wishlistBtns = document.querySelectorAll('.product-overlay .btn-icon:first-child');

wishlistBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const icon = btn.querySelector('i');
        
        if (icon.classList.contains('fa-heart')) {
            icon.classList.remove('fa-heart');
            icon.classList.add('fa-heart', 'fas');
            btn.style.background = 'var(--danger)';
            btn.style.color = 'var(--white)';
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            btn.style.background = '';
            btn.style.color = '';
        }
    });
});

// =====================================
// Newsletter Form
// =====================================
const newsletterForm = document.querySelector('.newsletter-form');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const submitBtn = newsletterForm.querySelector('button');
    
    // Simple email validation
    if (emailInput.value && emailInput.validity.valid) {
        // Change button text
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Subscribed! ✓';
        submitBtn.style.background = 'var(--success)';
        
        // Clear input
        emailInput.value = '';
        
        // Reset button after 2 seconds
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
        }, 2000);
    }
});

// =====================================
// Smooth Scrolling for Navigation Links
// =====================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Only prevent default for internal links
        if (href !== '#' && href !== '#search' && href !== '#cart' && href !== '#user') {
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// =====================================
// Mobile Menu Toggle (Hamburger)
// =====================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// =====================================
// Intersection Observer for Animations
// =====================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all product cards and category cards
document.querySelectorAll('.product-card, .category-card, .feature-card').forEach(card => {
    observer.observe(card);
});

// =====================================
// Dynamic Year in Footer
// =====================================
const yearElement = document.querySelector('.footer-bottom p');
if (yearElement) {
    const currentYear = new Date().getFullYear();
    yearElement.innerHTML = `&copy; ${currentYear} StridePro. All rights reserved.`;
}

// =====================================
// Contact Form Submission
// =====================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            // Show success message
            submitBtn.textContent = 'Message Sent! ✓';
            submitBtn.style.background = 'var(--success)';
            
            // Reset form
            contactForm.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        }, 1500);
    });
}

// =====================================
// Console Message
// =====================================
console.log('%cStridePro', 'color: #FF6B35; font-size: 24px; font-weight: bold;');
console.log('%cWelcome to StridePro - Premium Athletic Footwear', 'color: #004E89; font-size: 14px;');
