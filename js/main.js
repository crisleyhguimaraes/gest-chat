// Main JavaScript file for ChatNex Landing Page

// DOM Content Loaded Event
document.addEventListener("DOMContentLoaded", function () {
    initializeNavigation();
    initializeScrollEffects();
    initializeAnimations();
    initializeFAQ();
    initializeNewsletter();
});

// Navigation functionality
function initializeNavigation() {
    const navMenu = document.getElementById("nav-menu");
    const navToggle = document.getElementById("nav-toggle");
    const navClose = document.getElementById("nav-close");
    const navLinks = document.querySelectorAll(".nav__link");
    const header = document.getElementById("header");

    // Show menu
    if (navToggle) {
        navToggle.addEventListener("click", () => {
            navMenu.classList.add("show-menu");
        });
    }

    // Hide menu
    if (navClose) {
        navClose.addEventListener("click", () => {
            navMenu.classList.remove("show-menu");
        });
    }

    // Remove menu mobile when clicking nav links
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("show-menu");
        });
    });

    // Header scroll effect
    window.addEventListener("scroll", () => {
        if (window.scrollY >= 50) {
            header.style.background = "rgba(255, 255, 255, 0.98)";
            header.style.boxShadow = "0 4px 6px -1px rgba(0, 0, 0, 0.1)";
        } else {
            header.style.background = "rgba(255, 255, 255, 0.95)";
            header.style.boxShadow = "none";
        }
    });
}

// Scroll effects and active section highlighting
function initializeScrollEffects() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll('.nav__link[href^="#"]');

    function scrollActive() {
        const scrollY = window.pageYOffset;

        sections.forEach((current) => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 150;
            const sectionId = current.getAttribute("id");
            const navLink = document.querySelector(
                `.nav__link[href="#${sectionId}"]`
            );

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach((link) =>
                    link.classList.remove("active-link")
                );
                if (navLink) {
                    navLink.classList.add("active-link");
                }
            }
        });
    }

    window.addEventListener("scroll", scrollActive);

    // Smooth scroll for navigation links
    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const headerHeight =
                    document.getElementById("header").offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth",
                });
            }
        });
    });
}

// Intersection Observer for animations
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

                // Add stagger animation for grid items
                if (
                    entry.target.classList.contains("features__grid") ||
                    entry.target.classList.contains("pricing__grid") ||
                    entry.target.classList.contains("testimonials__grid") ||
                    entry.target.classList.contains("usp__grid")
                ) {
                    const items = entry.target.children;
                    Array.from(items).forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = "1";
                            item.style.transform = "translateY(0)";
                        }, index * 150);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll(`
        .hero__data,
        .hero__image,
        .section__header,
        .features__grid,
        .pricing__grid,
        .usp__grid,
        .how-it-works__content,
        .faq__content,
        .final-cta__content
    `);

    animateElements.forEach((element) => {
        // Set initial state
        element.style.opacity = "0";
        element.style.transform = "translateY(50px)";
        element.style.transition = "opacity 0.8s ease, transform 0.8s ease";

        observer.observe(element);
    });

    // Set initial state for grid items
    const gridItems = document.querySelectorAll(`
        .feature-card,
        .pricing-card,
        .testimonial-card,
        .usp-card
    `);

    gridItems.forEach((item) => {
        item.style.opacity = "0";
        item.style.transform = "translateY(30px)";
        item.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });
}

// FAQ functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {
        const question = item.querySelector(".faq-question");

        question.addEventListener("click", () => {
            const isActive = item.classList.contains("active");

            // Close all other FAQ items
            faqItems.forEach((otherItem) => {
                if (otherItem !== item) {
                    otherItem.classList.remove("active");
                }
            });

            // Toggle current item
            if (isActive) {
                item.classList.remove("active");
            } else {
                item.classList.add("active");
            }
        });
    });
}

// Newsletter functionality
function initializeNewsletter() {
    const newsletterForm = document.querySelector(".newsletter-form");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const emailInput = this.querySelector(".newsletter-input");
            const submitBtn = this.querySelector(".newsletter-btn");
            const originalContent = submitBtn.innerHTML;

            // Validate email
            const email = emailInput.value.trim();
            if (!isValidEmail(email)) {
                showToast("Please enter a valid email address", "error");
                return;
            }

            // Show loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i>';
                emailInput.value = "";
                showToast("Thank you for subscribing!", "success");

                setTimeout(() => {
                    submitBtn.innerHTML = originalContent;
                    submitBtn.disabled = false;
                }, 2000);
            }, 1000);
        });
    }
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Toast notification system
function showToast(message, type = "info") {
    // Remove existing toast
    const existingToast = document.querySelector(".toast");
    if (existingToast) {
        existingToast.remove();
    }

    // Create toast element
    const toast = document.createElement("div");
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `
        <div class="toast__content">
            <i class="fas fa-${
                type === "success"
                    ? "check-circle"
                    : type === "error"
                    ? "exclamation-circle"
                    : "info-circle"
            }"></i>
            <span>${message}</span>
        </div>
    `;

    // Add styles
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${
            type === "success"
                ? "#10b981"
                : type === "error"
                ? "#ef4444"
                : "#3b82f6"
        };
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;

    // Add to DOM
    document.body.appendChild(toast);

    // Show toast
    setTimeout(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateX(0)";
    }, 100);

    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(100%)";
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// Add keyboard navigation support
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        const navMenu = document.getElementById("nav-menu");
        if (navMenu && navMenu.classList.contains("show-menu")) {
            navMenu.classList.remove("show-menu");
        }

        // Close any open FAQ items
        const activeFaqItems = document.querySelectorAll(".faq-item.active");
        activeFaqItems.forEach((item) => {
            item.classList.remove("active");
        });
    }
});

// Add loading animation for buttons
document.addEventListener("click", function (e) {
    if (
        e.target.classList.contains("btn") &&
        !e.target.classList.contains("newsletter-btn")
    ) {
        const button = e.target;

        // Add loading state (only for demo purposes)
        if (
            button.textContent.includes("Get Started") ||
            button.textContent.includes("Contact Sales")
        ) {
            button.style.opacity = "0.8";
            button.style.transform = "scale(0.98)";

            setTimeout(() => {
                button.style.opacity = "1";
                button.style.transform = "scale(1)";
            }, 200);
        }
    }
});

// Utility functions for smooth interactions
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

// Add parallax effect to hero section
window.addEventListener(
    "scroll",
    throttle(() => {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector(".hero__image");

        if (heroImage && scrolled < window.innerHeight) {
            const parallaxSpeed = scrolled * 0.1;
            heroImage.style.transform = `translateY(${parallaxSpeed}px)`;
        }
    }, 10)
);

// Performance optimization
function lazyLoadImages() {
    const images = document.querySelectorAll("img[data-src]");
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove("lazy");
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach((img) => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener("DOMContentLoaded", lazyLoadImages);

// Enhanced interactions
document.addEventListener("DOMContentLoaded", function () {
    // Add hover effects to testimonials
    const testimonials = document.querySelectorAll(".testimonial-card");
    testimonials.forEach((testimonial) => {
        testimonial.addEventListener("mouseenter", function () {
            this.style.transform = "translateY(-12px) scale(1.02)";
        });

        testimonial.addEventListener("mouseleave", function () {
            this.style.transform = "translateY(0) scale(1)";
        });
    });

    // Add hover effects to pricing cards
    const pricingCards = document.querySelectorAll(
        ".pricing-card:not(.pricing-card--featured)"
    );
    pricingCards.forEach((card) => {
        card.addEventListener("mouseenter", function () {
            this.style.transform = "translateY(-8px) scale(1.02)";
        });

        card.addEventListener("mouseleave", function () {
            this.style.transform = "translateY(0) scale(1)";
        });
    });
});
