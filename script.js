// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDVhQCCcHy4X07q9pE4C0kN23q9q9q9q9q",
    authDomain: "zestra-host.firebaseapp.com",
    projectId: "zestra-host",
    storageBucket: "zestra-host.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef1234567890abcdef"
};

// Initialize Firebase (commented out for now since we don't have real credentials)
// firebase.initializeApp(firebaseConfig);
// const db = firebase.firestore();

// Loading Animation
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading animation when page is loaded
    window.addEventListener('load', function() {
        const loading = document.getElementById('loading');
        if (loading) {
            setTimeout(() => {
                loading.style.opacity = '0';
                setTimeout(() => {
                    loading.style.display = 'none';
                    // Trigger page load animations after loading screen is hidden
                    triggerPageLoadAnimations();
                }, 500);
            }, 1000);
        }
    });

    // Theme Switcher
    const themeSwitcher = document.createElement('div');
    themeSwitcher.className = 'theme-switcher';
    themeSwitcher.innerHTML = `
        <div class="theme-btn theme-dark active" data-theme="dark"></div>
        <div class="theme-btn theme-light" data-theme="light"></div>
        <div class="theme-btn theme-blue" data-theme="blue"></div>
    `;
    document.body.appendChild(themeSwitcher);

    // Set initial theme from localStorage or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Update active button
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-theme') === savedTheme) {
            btn.classList.add('active');
        }
    });

    // Theme switching functionality
    document.querySelectorAll('.theme-btn').forEach(button => {
        button.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            
            // Update theme
            document.documentElement.setAttribute('data-theme', theme);
            
            // Save to localStorage
            localStorage.setItem('theme', theme);
            
            // Update active button
            document.querySelectorAll('.theme-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
        });
    });

    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }));
    }

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Modal Functionality
    const mcPlansBtn = document.getElementById('mc-plans-btn');
    const webPlansBtn = document.getElementById('web-plans-btn');
    const mcModal = document.getElementById('mc-plans-modal');
    const webModal = document.getElementById('web-plans-modal');
    const closeButtons = document.querySelectorAll('.close');

    // Open Minecraft Plans Modal
    if (mcPlansBtn && mcModal) {
        mcPlansBtn.addEventListener('click', function() {
            mcModal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    }

    // Open Web Plans Modal
    if (webPlansBtn && webModal) {
        webPlansBtn.addEventListener('click', function() {
            webModal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    }

    // Close Modals
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto'; // Enable scrolling
            }
        });
    });

    // Close Modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal') || event.target.classList.contains('order-modal')) {
            event.target.style.display = 'none';
            document.body.style.overflow = 'auto'; // Enable scrolling
        }
    });

    // Add animation classes on scroll (AOS-like effect)
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.plan-card, .testimonial-card, .section-title, .feature-card, .cta-section');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Set initial state for animated elements
    document.querySelectorAll('.plan-card, .testimonial-card, .section-title, .feature-card, .cta-section').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Trigger animations on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Trigger once on load
    animateOnScroll();

    // Button Hover Effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 10px 25px rgba(106, 17, 203, 0.6)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });

    // Form Animation (for login/signup pages)
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.parentElement.classList.remove('focused');
            }
        });
    });

    // Password toggle function for auth pages
    const passwordToggles = document.querySelectorAll('.password-toggle');
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const icon = this.querySelector('i');
            
            // Toggle active class
            faqItem.classList.toggle('active');
            
            // Toggle icon
            if (faqItem.classList.contains('active')) {
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
            } else {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            }
        });
    });

    // Form submission handling for contact page
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // In a real application, you would send this data to a server
            // For this demo, we'll just show an alert
            alert(`Thank you, ${name}! Your message has been sent. We'll get back to you at ${email} soon.`);
            
            // Reset form
            contactForm.reset();
        });
    }

    // Form submission handling for login page
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const remember = document.getElementById('remember').checked;
            
            // In a real application, you would send this data to a server for authentication
            // For this demo, we'll just show an alert
            alert(`Login attempt for ${email}. Remember me: ${remember}`);
            
            // Reset form
            loginForm.reset();
        });
    }

    // Form submission handling for signup page
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const fullName = document.getElementById('full-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            const terms = document.getElementById('terms').checked;
            
            // Validation
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            if (!terms) {
                alert('You must agree to the Terms of Service and Privacy Policy.');
                return;
            }
            
            // In a real application, you would send this data to a server for registration
            // For this demo, we'll just show an alert
            alert(`Account created for ${fullName} (${email}). Welcome to Zestra Host!`);
            
            // Reset form
            signupForm.reset();
        });
    }

    // Add bounce animation to CTA buttons on hover
    const ctaButtons = document.querySelectorAll('.cta-btn');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.animation = 'bounce 0.5s';
        });
        
        button.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });

    // Order functionality
    setupOrderButtons();
});

// Function to trigger page load animations
function triggerPageLoadAnimations() {
    // Add animation classes to all page elements
    const elements = document.querySelectorAll('section, .navbar, .hero, .footer, .feature-card, .plan-card, .testimonial-card');
    
    elements.forEach((el, index) => {
        // Add animation class with delay based on index
        el.classList.add('page-load-animation');
        
        // Add delay class based on element position
        if (index < 2) {
            el.classList.add('delay-1');
        } else if (index < 4) {
            el.classList.add('delay-2');
        } else if (index < 6) {
            el.classList.add('delay-3');
        } else if (index < 8) {
            el.classList.add('delay-4');
        } else if (index < 10) {
            el.classList.add('delay-5');
        } else if (index < 12) {
            el.classList.add('delay-6');
        } else if (index < 14) {
            el.classList.add('delay-7');
        } else {
            el.classList.add('delay-8');
        }
        
        // Trigger animation after a short delay
        setTimeout(() => {
            el.classList.add('animate');
        }, 100);
    });
    
    // Special animation for hero content
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroContent) {
        heroContent.style.animation = 'popIn 0.8s ease-out forwards';
    }
    
    if (heroImage) {
        heroImage.style.animation = 'slideUp 0.8s ease-out 0.3s forwards';
        heroImage.style.opacity = '0';
    }
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        } else {
            navbar.style.padding = '15px 0';
            navbar.style.background = 'rgba(10, 10, 10, 0.9)';
        }
        
        // Update navbar background based on theme
        const theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'light') {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.9)';
            }
        } else if (theme === 'blue') {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(0, 25, 51, 0.95)';
            } else {
                navbar.style.background = 'rgba(0, 25, 51, 0.9)';
            }
        }
    }
});

// Setup order buttons
function setupOrderButtons() {
    // Add event listeners to all "Order Now" buttons
    const orderButtons = document.querySelectorAll('.plan-card .btn');
    orderButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get plan details
            const planCard = this.closest('.plan-card');
            const planName = planCard.querySelector('h3').textContent;
            const planPrice = planCard.querySelector('.price').textContent;
            
            // Determine if it's MC hosting or web hosting
            const isMcHosting = window.location.pathname.includes('mc-hosting');
            
            // Show order form
            showOrderForm(planName, planPrice, isMcHosting);
        });
    });
}

// Show order form modal
function showOrderForm(planName, planPrice, isMcHosting) {
    // Create order modal if it doesn't exist
    let orderModal = document.getElementById('order-modal');
    if (!orderModal) {
        orderModal = document.createElement('div');
        orderModal.id = 'order-modal';
        orderModal.className = 'order-modal';
        document.body.appendChild(orderModal);
    }
    
    // Create modal content
    orderModal.innerHTML = `
        <div class="order-modal-content">
            <span class="close">&times;</span>
            <h2>Order Confirmation</h2>
            <div class="order-details">
                <h3>Plan Details</h3>
                <p><span>Plan:</span> <span>${planName}</span></p>
                <p><span>Price:</span> <span>${planPrice}</span></p>
            </div>
            
            <form id="order-form">
                <div class="form-group">
                    <label for="billing-cycle">Billing Cycle</label>
                    <select id="billing-cycle" required>
                        <option value="1">1 Month</option>
                        <option value="3">3 Months</option>
                        <option value="6">6 Months</option>
                        <option value="12">12 Months</option>
                    </select>
                </div>
                
                ${isMcHosting ? `
                <div class="form-group">
                    <label for="server-software">Server Software</label>
                    <select id="server-software" required>
                        <option value="paper">Paper</option>
                        <option value="vanilla">Vanilla</option>
                        <option value="forge">Forge</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <div class="checkbox-group">
                        <input type="checkbox" id="dedicated" name="dedicated">
                        <label for="dedicated">Dedicated Server</label>
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="ip-name">IP Name</label>
                    <input type="text" id="ip-name" placeholder="Enter IP name">
                </div>
                ` : ''}
                
                <div class="form-group">
                    <label for="server-name">Server Name</label>
                    <input type="text" id="server-name" placeholder="Enter server name" required>
                </div>
                
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" placeholder="Enter your email" required>
                </div>
                
                <button type="submit" class="order-btn">Confirm Order</button>
            </form>
        </div>
    `;
    
    // Show modal
    orderModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add event listener to close button
    const closeBtn = orderModal.querySelector('.close');
    closeBtn.addEventListener('click', function() {
        orderModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Add event listener to form submission
    const orderForm = document.getElementById('order-form');
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        submitOrder(planName, planPrice, isMcHosting);
    });
}

// Submit order function
function submitOrder(planName, planPrice, isMcHosting) {
    // Get form values
    const billingCycle = document.getElementById('billing-cycle').value;
    const serverName = document.getElementById('server-name').value;
    const email = document.getElementById('email').value;
    
    // Get MC-specific values if applicable
    let serverSoftware = null;
    let dedicated = false;
    let ipName = null;
    
    if (isMcHosting) {
        serverSoftware = document.getElementById('server-software').value;
        dedicated = document.getElementById('dedicated').checked;
        ipName = document.getElementById('ip-name').value;
    }
    
    // In a real application, you would send this data to Firebase
    // For this demo, we'll just show an alert
    alert(`Order placed successfully!

Plan: ${planName}
Price: ${planPrice}
Billing Cycle: ${billingCycle} month(s)
Server Name: ${serverName}
Email: ${email}${isMcHosting ? `
Server Software: ${serverSoftware}
Dedicated: ${dedicated ? 'Yes' : 'No'}
IP Name: ${ipName || 'N/A'}` : ''}`);
    
    // Close modal
    const orderModal = document.getElementById('order-modal');
    orderModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('order-form').reset();
}