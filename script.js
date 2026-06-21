/**
  Adeleke Odunayo - Premium Portfolio Website JavaScript
  Handles all micro-interactions, animations, theme toggles, and scroll reveals
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. PRELOADER DISMISSAL
  // ==========================================
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      // Trigger animations for elements in viewport on load
      triggerInitialReveal();
    }, 600); // Small delay to let initial styles compute
  });

  // Fallback in case load event takes too long
  setTimeout(() => {
    if (!preloader.classList.contains('fade-out')) {
      preloader.classList.add('fade-out');
      triggerInitialReveal();
    }
  }, 3000);


  // ==========================================
  // 2. CUSTOM CURSOR & HOVER INTERACTION
  // ==========================================
  const cursorOutline = document.getElementById('cursor-outline');
  const cursorFollower = document.getElementById('cursor-follower');

  let mouseX = 0, mouseY = 0; // Current mouse position
  let outlineX = 0, outlineY = 0; // Outline position
  let followerX = 0, followerY = 0; // Follower position

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Set custom grid glow coordinates
    document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
  });

  // Smooth custom cursor positioning loop
  function animateCursor() {
    // Lerp (Linear Interpolation) to make follower smooth
    outlineX += (mouseX - outlineX) * 0.4;
    outlineY += (mouseY - outlineY) * 0.4;
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;

    if (cursorOutline && cursorFollower) {
      cursorOutline.style.left = `${outlineX}px`;
      cursorOutline.style.top = `${outlineY}px`;
      cursorFollower.style.left = `${followerX}px`;
      cursorFollower.style.top = `${followerY}px`;
    }

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover states for interactive elements
  const interactiveElements = document.querySelectorAll('a, button, input, textarea, .glass-card, .project-card, label');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover');
    });
  });


  // ==========================================
  // 3. DARK / LIGHT MODE SWITCHER (LocalStorage)
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  // Set default state to dark if not saved
  const savedTheme = localStorage.getItem('theme') || 'dark';
  
  if (savedTheme === 'light') {
    document.documentElement.classList.add('light-mode');
    themeIcon.className = 'fa-solid fa-sun text-lg';
  } else {
    document.documentElement.classList.remove('light-mode');
    themeIcon.className = 'fa-solid fa-moon text-lg';
  }

  themeToggle.addEventListener('click', () => {
    const isLight = document.documentElement.classList.toggle('light-mode');
    
    if (isLight) {
      themeIcon.className = 'fa-solid fa-sun text-lg';
      localStorage.setItem('theme', 'light');
    } else {
      themeIcon.className = 'fa-solid fa-moon text-lg';
      localStorage.setItem('theme', 'dark');
    }
  });


  // ==========================================
  // 4. ANIMATED TYPING EFFECT
  // ==========================================
  const typingTextSpan = document.getElementById('typing-text');
  const slogans = [
    "Building Modern Websites",
    "Creating Beautiful Interfaces",
    "Developing Full Stack Applications",
    "Solving Real Problems with Code"
  ];
  
  const typingSpeed = 100;
  const erasingSpeed = 60;
  const newSloganDelay = 2000; // Delay between slogans
  let sloganIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < slogans[sloganIndex].length) {
      if (typingTextSpan) {
        typingTextSpan.textContent += slogans[sloganIndex].charAt(charIndex);
      }
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, newSloganDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      if (typingTextSpan) {
        typingTextSpan.textContent = slogans[sloganIndex].substring(0, charIndex - 1);
      }
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      sloganIndex++;
      if (sloganIndex >= slogans.length) sloganIndex = 0;
      setTimeout(type, 500);
    }
  }

  // Init typing effect
  if (slogans.length) {
    setTimeout(type, 1500);
  }


  // ==========================================
  // 5. MOUSE FOLLOW GLOW FOR CARDS
  // ==========================================
  const cards = document.querySelectorAll('.glass-card, .project-card, .skill-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--card-mouse-x', `${x}px`);
      card.style.setProperty('--card-mouse-y', `${y}px`);
    });
  });


  // ==========================================
  // 6. SCROLL REVEAL & STATS COUNTER ANIMATIONS
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal-element');
  
  const observerOptions = {
    root: null,
    threshold: 0.15,
    rootMargin: '0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // If this element contains statistics, trigger counter animation
        if (entry.target.id === 'stats') {
          animateCounters();
        }
        
        // If this is the skills section, animate the progress bars
        if (entry.target.id === 'skills') {
          animateProgressBars();
        }

        observer.unobserve(entry.target); // Stop observing once revealed
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // Fallback / Initial reveal in case elements are already visible
  function triggerInitialReveal() {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('active');
        if (el.id === 'stats') animateCounters();
        if (el.id === 'skills') animateProgressBars();
      }
    });
  }

  // Statistics counters animation
  let countersAnimated = false;
  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    const statElements = [
      { id: 'stat-projects', target: 3, prefix: '' },
      { id: 'stat-tech', target: 10, prefix: '' },
      { id: 'stat-contrib', target: 500, prefix: '' },
      { id: 'stat-clients', target: 15, prefix: '' }
    ];

    statElements.forEach(stat => {
      const el = document.getElementById(stat.id);
      if (!el) return;

      let current = 0;
      const duration = 1500; // Total count duration (1.5 seconds)
      const increment = stat.target / (duration / 16); // ~60fps
      
      function updateCount() {
        current += increment;
        if (current < stat.target) {
          el.textContent = Math.floor(current) + '+';
          requestAnimationFrame(updateCount);
        } else {
          el.textContent = stat.target + '+';
        }
      }
      
      updateCount();
    });
  }

  // Skills progress bar width animation
  let progressBarsAnimated = false;
  function animateProgressBars() {
    if (progressBarsAnimated) return;
    progressBarsAnimated = true;

    const fills = document.querySelectorAll('.skill-progress-fill');
    fills.forEach(fill => {
      const targetVal = fill.getAttribute('data-progress');
      fill.style.width = targetVal;
    });
  }


  // ==========================================
  // 7. MOBILE HAMBURGER MENU & DRAWER
  // ==========================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerTop = document.getElementById('hamburger-top');
  const hamburgerMid = document.getElementById('hamburger-mid');
  const hamburgerBot = document.getElementById('hamburger-bot');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileMenu() {
    const isOpen = mobileMenu.classList.toggle('opacity-0');
    mobileMenu.classList.toggle('pointer-events-none');
    
    if (!isOpen) {
      // Menu is open
      hamburgerTop.style.transform = 'translateY(8px) rotate(45deg)';
      hamburgerMid.style.opacity = '0';
      hamburgerBot.style.transform = 'translateY(-8px) rotate(-45deg)';
      document.body.style.overflow = 'hidden'; // Lock scrolling
    } else {
      // Menu is closed
      hamburgerTop.style.transform = 'none';
      hamburgerMid.style.opacity = '1';
      hamburgerBot.style.transform = 'none';
      document.body.style.overflow = 'auto'; // Unlock scrolling
    }
  }

  mobileMenuBtn.addEventListener('click', toggleMobileMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Close menu when a link is clicked
      toggleMobileMenu();
    });
  });


  // ==========================================
  // 8. CONTACT FORM SIMULATION & VALIDATION
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const formSubmitBtn = document.getElementById('form-submit-btn');
  const submitBtnText = document.getElementById('submit-btn-text');
  const submitBtnIcon = document.getElementById('submit-btn-icon');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Basic client side inputs check
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !subject || !message) return;

      // Loading state styling
      formSubmitBtn.disabled = true;
      formSubmitBtn.classList.add('opacity-80');
      submitBtnText.textContent = "Sending Message...";
      submitBtnIcon.className = "fa-solid fa-spinner animate-spin text-sm";
      formFeedback.classList.add('hidden');

      // Simulate network request duration (1.5 seconds)
      setTimeout(() => {
        // Reset states
        formSubmitBtn.disabled = false;
        formSubmitBtn.classList.remove('opacity-80');
        submitBtnText.textContent = "Send Message";
        submitBtnIcon.className = "fa-solid fa-paper-plane text-sm";
        
        // Reset input fields
        contactForm.reset();

        // Show feedback message
        formFeedback.classList.remove('hidden');
        
        // Auto hide feedback after 5 seconds
        setTimeout(() => {
          formFeedback.classList.add('hidden');
        }, 5000);

      }, 1500);

    });
  }


  // ==========================================
  // 9. FLOATING BACK TO TOP BUTTON & HEADER SHADOW
  // ==========================================
  const backToTopBtn = document.getElementById('back-to-top');
  const header = document.querySelector('header');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Show/hide Back-to-top button
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }

    // Add border/shadow to header on scroll
    if (window.scrollY > 50) {
      header.classList.add('shadow-xl', 'py-3');
      header.classList.remove('py-4');
    } else {
      header.classList.remove('shadow-xl', 'py-3');
      header.classList.add('py-4');
    }

    // Dynamic Navigation link highlight on scroll
    highlightNavLinks();
  });

  // Highlight active section link in navigation header
  function highlightNavLinks() {
    const sections = document.querySelectorAll('section');
    let currentSection = 'home';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active', 'text-white');
      link.classList.add('text-gray-400');
      
      const href = link.getAttribute('href').substring(1);
      if (href === currentSection) {
        link.classList.add('active', 'text-white');
        link.classList.remove('text-gray-400');
      }
    });
  }

});
