<<<<<<< HEAD
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');

  // Add subtle shadow on scroll for depth
  const handleScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 24) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // Smooth scrolling for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Testimonials Carousel
  const initTestimonialsCarousel = () => {
    const carousel = document.querySelector('.testimonials-carousel');
    const prevBtn = document.querySelector('.carousel-btn-prev');
    const nextBtn = document.querySelector('.carousel-btn-next');
    const cards = document.querySelectorAll('.testimonial-card');

    if (!carousel || !prevBtn || !nextBtn) return;

    let currentIndex = 2; // Start with the active card (Rosy)

    const updateCarousel = () => {
      cards.forEach((card, index) => {
        card.classList.remove('active');
        if (index === currentIndex) {
          card.classList.add('active');
        }
      });

      // Scroll to active card
      const cardWidth = cards[0].offsetWidth + 24; // card width + gap
      carousel.scrollTo({
        left: (currentIndex - 1) * cardWidth,
        behavior: 'smooth'
      });
    };

    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + cards.length) % cards.length;
      updateCarousel();
    });

    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % cards.length;
      updateCarousel();
    });

    // Auto-scroll every 5 seconds
    setInterval(() => {
      currentIndex = (currentIndex + 1) % cards.length;
      updateCarousel();
    }, 5000);

    // Handle scroll to update active card
    carousel.addEventListener('scroll', () => {
      const scrollLeft = carousel.scrollLeft;
      const cardWidth = cards[0].offsetWidth + 24;
      const newIndex = Math.round(scrollLeft / cardWidth) + 1;
      if (newIndex >= 0 && newIndex < cards.length && newIndex !== currentIndex) {
        currentIndex = newIndex;
        cards.forEach((card, index) => {
          card.classList.toggle('active', index === currentIndex);
        });
      }
    });

    // Initialize
    updateCarousel();
  };

  initTestimonialsCarousel();

  // Mobile Menu Toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  let overlay = document.querySelector('.mobile-menu-overlay');

  // Create overlay if it doesn't exist
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'mobile-menu-overlay';
    document.body.appendChild(overlay);
  }

  const toggleMenu = () => {
    const isActive = navLinks.classList.contains('active');
    mobileMenuToggle.classList.toggle('active', !isActive);
    navLinks.classList.toggle('active', !isActive);
    overlay.classList.toggle('active', !isActive);
    document.body.style.overflow = !isActive ? 'hidden' : '';
  };

  if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // Close menu when clicking on overlay
    overlay.addEventListener('click', () => {
      toggleMenu();
    });

    // Close menu when clicking on a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggleMenu();
      });
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        toggleMenu();
      }
    });
  }
=======
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');

  // Add subtle shadow on scroll for depth
  const handleScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 24) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // Smooth scrolling for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Testimonials Carousel
  const initTestimonialsCarousel = () => {
    const carousel = document.querySelector('.testimonials-carousel');
    const prevBtn = document.querySelector('.carousel-btn-prev');
    const nextBtn = document.querySelector('.carousel-btn-next');
    const cards = document.querySelectorAll('.testimonial-card');

    if (!carousel || !prevBtn || !nextBtn) return;

    let currentIndex = 2; // Start with the active card (Rosy)

    const updateCarousel = () => {
      cards.forEach((card, index) => {
        card.classList.remove('active');
        if (index === currentIndex) {
          card.classList.add('active');
        }
      });

      // Scroll to active card
      const cardWidth = cards[0].offsetWidth + 24; // card width + gap
      carousel.scrollTo({
        left: (currentIndex - 1) * cardWidth,
        behavior: 'smooth'
      });
    };

    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + cards.length) % cards.length;
      updateCarousel();
    });

    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % cards.length;
      updateCarousel();
    });

    // Auto-scroll every 5 seconds
    setInterval(() => {
      currentIndex = (currentIndex + 1) % cards.length;
      updateCarousel();
    }, 5000);

    // Handle scroll to update active card
    carousel.addEventListener('scroll', () => {
      const scrollLeft = carousel.scrollLeft;
      const cardWidth = cards[0].offsetWidth + 24;
      const newIndex = Math.round(scrollLeft / cardWidth) + 1;
      if (newIndex >= 0 && newIndex < cards.length && newIndex !== currentIndex) {
        currentIndex = newIndex;
        cards.forEach((card, index) => {
          card.classList.toggle('active', index === currentIndex);
        });
      }
    });

    // Initialize
    updateCarousel();
  };

  initTestimonialsCarousel();

  // Mobile Menu Toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  let overlay = document.querySelector('.mobile-menu-overlay');

  // Create overlay if it doesn't exist
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'mobile-menu-overlay';
    document.body.appendChild(overlay);
  }

  const toggleMenu = () => {
    const isActive = navLinks.classList.contains('active');
    mobileMenuToggle.classList.toggle('active', !isActive);
    navLinks.classList.toggle('active', !isActive);
    overlay.classList.toggle('active', !isActive);
    document.body.style.overflow = !isActive ? 'hidden' : '';
  };

  if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // Close menu when clicking on overlay
    overlay.addEventListener('click', () => {
      toggleMenu();
    });

    // Close menu when clicking on a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggleMenu();
      });
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        toggleMenu();
      }
    });
  }
>>>>>>> 5738b7b (updated)
});