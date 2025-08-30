// Smooth scrolling functionality
function scrollToBooking() {
  const bookingSection = document.getElementById('booking');
  if (bookingSection) {
    bookingSection.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// Demo booking functionality
function bookDemo() {
  // Get the button that was clicked
  const allCTAButtons = document.querySelectorAll('.btn-cta');
  const originalTexts = [];
  
  // Store original button texts and show loading state
  allCTAButtons.forEach((button, index) => {
    originalTexts[index] = button.textContent;
    button.disabled = true;
    button.textContent = 'Processing...';
    button.style.opacity = '0.7';
  });

  // Simulate booking process
  setTimeout(() => {
    // Reset buttons to original state
    allCTAButtons.forEach((button, index) => {
      button.disabled = false;
      button.textContent = originalTexts[index];
      button.style.opacity = '1';
    });

    // Show success modal
    showModal();
    
    // Track conversion
    trackConversion();
  }, 1500);
}

// Modal functionality
function showModal() {
  const modal = document.getElementById('successModal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    
    // Focus on the modal for accessibility
    modal.focus();
    
    console.log('Modal shown successfully');
  } else {
    console.error('Modal element not found');
  }
}

function closeModal() {
  const modal = document.getElementById('successModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = ''; // Restore scrolling
    console.log('Modal closed');
  }
}

// Close modal when clicking outside
function handleModalClick(event) {
  const modal = document.getElementById('successModal');
  const modalContent = modal?.querySelector('.modal-content');
  
  if (event.target === modal && !modalContent?.contains(event.target)) {
    closeModal();
  }
}

// Conversion tracking
function trackConversion() {
  console.log('Demo class booking conversion tracked');
  // In real implementation, this would send data to analytics platforms
  
  // Simulate analytics tracking
  if (typeof gtag !== 'undefined') {
    gtag('event', 'conversion', {
      'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL',
      'value': 49,
      'currency': 'INR'
    });
  }
}

// Animated counter for seats left
function animateSeatsCounter() {
  const highlight = document.querySelector('.highlight');
  if (highlight && highlight.textContent.includes('seats left')) {
    let currentSeats = 12;
    const interval = setInterval(() => {
      if (currentSeats > 8) {
        currentSeats--;
        highlight.textContent = `${currentSeats} seats left`;
      } else {
        clearInterval(interval);
        // Change to urgent messaging
        highlight.textContent = 'Few seats remaining';
        highlight.style.background = 'var(--color-bg-4)';
        highlight.style.color = 'var(--color-error)';
      }
    }, 45000); // Decrease every 45 seconds
  }
}

// Scroll animations
function handleScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animateElements = document.querySelectorAll('.benefit-card, .value-point, .testimonial-card');
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Form validation and enhancement
function enhanceFormExperience() {
  const ctaButtons = document.querySelectorAll('.btn-cta');
  ctaButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Add click animation
      this.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });
}

// Add floating action button for mobile
function addMobileFloatingCTA() {
  // Remove existing floating CTA if it exists
  const existingFloatingCTA = document.querySelector('.floating-cta');
  if (existingFloatingCTA) {
    existingFloatingCTA.remove();
  }

  // Only add on mobile devices
  if (window.innerWidth <= 768) {
    const floatingCTA = document.createElement('div');
    floatingCTA.className = 'floating-cta';
    floatingCTA.innerHTML = `
      <button class="btn btn-cta" onclick="bookDemo()">
        Book @ ₹49
      </button>
    `;
    
    // Add CSS for floating CTA
    if (!document.querySelector('#floating-cta-styles')) {
      const style = document.createElement('style');
      style.id = 'floating-cta-styles';
      style.textContent = `
        .floating-cta {
          position: fixed;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 999;
          animation: floatPulse 2s infinite;
        }
        
        .floating-cta .btn-cta {
          box-shadow: 0 4px 20px rgba(249, 115, 22, 0.4);
          font-weight: 600;
        }
        
        @keyframes floatPulse {
          0%, 100% { transform: translateX(-50%) translateY(0px); }
          50% { transform: translateX(-50%) translateY(-5px); }
        }
        
        .floating-cta.hidden-float {
          display: none;
        }
      `;
      document.head.appendChild(style);
    }
    
    document.body.appendChild(floatingCTA);
    
    // Hide floating CTA when final CTA section is visible
    const finalCTA = document.querySelector('.final-cta');
    const floatingObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          floatingCTA.classList.add('hidden-float');
        } else {
          floatingCTA.classList.remove('hidden-float');
        }
      });
    }, { threshold: 0.3 });
    
    if (finalCTA) {
      floatingObserver.observe(finalCTA);
    }
  }
}

// Testimonial carousel for mobile
function initTestimonialCarousel() {
  if (window.innerWidth <= 480) {
    const testimonialsGrid = document.querySelector('.testimonials-grid');
    if (testimonialsGrid) {
      testimonialsGrid.style.display = 'flex';
      testimonialsGrid.style.overflowX = 'auto';
      testimonialsGrid.style.scrollSnapType = 'x mandatory';
      testimonialsGrid.style.gap = '16px';
      testimonialsGrid.style.paddingBottom = '10px';
      
      const testimonialCards = document.querySelectorAll('.testimonial-card');
      testimonialCards.forEach(card => {
        card.style.minWidth = '280px';
        card.style.scrollSnapAlign = 'start';
        card.style.flexShrink = '0';
      });
    }
  }
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing functionality...');
  
  // Initialize core functionality
  handleScrollAnimations();
  enhanceFormExperience();
  addMobileFloatingCTA();
  initTestimonialCarousel();
  
  // Start urgency timer after a short delay
  setTimeout(animateSeatsCounter, 3000);
  
  // Add modal event listeners
  const modal = document.getElementById('successModal');
  if (modal) {
    modal.addEventListener('click', handleModalClick);
    console.log('Modal event listeners added');
  } else {
    console.error('Modal not found during initialization');
  }
  
  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
  
  // Smooth scroll for anchor links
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
  
  console.log('All functionality initialized successfully');
});

// Handle window resize events
window.addEventListener('resize', function() {
  // Debounce resize events
  clearTimeout(window.resizeTimeout);
  window.resizeTimeout = setTimeout(() => {
    addMobileFloatingCTA();
    initTestimonialCarousel();
  }, 250);
});

// Performance optimization: Lazy load animations with staggered delays
function lazyLoadAnimations() {
  const benefitCards = document.querySelectorAll('.benefit-card');
  benefitCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });
  
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  testimonialCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
  });
}

// Initialize animations after DOM is ready
setTimeout(lazyLoadAnimations, 500);

// Error handling for critical functions
window.addEventListener('error', function(event) {
  console.error('JavaScript error:', event.error);
});

// Ensure modal functionality works even if called directly
window.showModal = showModal;
window.closeModal = closeModal;
window.bookDemo = bookDemo;
window.scrollToBooking = scrollToBooking;

console.log('App.js loaded successfully');