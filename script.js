/* ============================================
   PORTFOLIO - ISHA SANGHAVI
   Vanilla JavaScript
============================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ========== LOADER ========== */
    window.addEventListener('load', () => {
      const loader = document.getElementById('loader');
      setTimeout(() => loader.classList.add('hide'), 700);
    });
  
    /* ========== YEAR ========== */
    document.getElementById('year').textContent = new Date().getFullYear();
  
    /* ========== SCROLL PROGRESS ========== */
    const scrollProgress = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (scrollTop / height) * 100;
      scrollProgress.style.width = scrolled + '%';
    });
  
    /* ========== NAVBAR SCROLL EFFECT ========== */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  
    /* ========== MOBILE MENU ========== */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
  
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
  
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  
    /* ========== ACTIVE NAV LINK ON SCROLL ========== */
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');
  
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === '#' + current) {
          item.classList.add('active');
        }
      });
    });
  
    /* ========== TYPING ANIMATION ========== */
    const typingText = document.getElementById('typingText');
    const roles = [
      'Web Developer',
      'WordPress Developer',
      'AI Trainer',
      'Prompt Engineer',
      'Graphic Designer',
      'Computer Engineer'
    ];
    let roleIdx = 0, charIdx = 0, isDeleting = false;
  
    function typeEffect() {
      const current = roles[roleIdx];
      typingText.textContent = isDeleting
        ? current.substring(0, charIdx--)
        : current.substring(0, charIdx++);
  
      let speed = isDeleting ? 60 : 110;
  
      if (!isDeleting && charIdx === current.length + 1) {
        isDeleting = true;
        speed = 1500;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        speed = 400;
      }
      setTimeout(typeEffect, speed);
    }
    typeEffect();
  
    /* ========== SCROLL REVEAL ========== */
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.12 });
  
    revealElements.forEach(el => revealObserver.observe(el));
  
    /* ========== SKILL BARS ANIMATION ========== */
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const width = entry.target.getAttribute('data-width');
          entry.target.style.width = width + '%';
          skillObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
  
    skillBars.forEach(bar => skillObserver.observe(bar));
  
    /* ========== COUNTER ANIMATION ========== */
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = +el.getAttribute('data-target');
          let count = 0;
          const step = Math.max(1, target / 60);
  
          const update = () => {
            count += step;
            if (count < target) {
              el.textContent = Math.ceil(count);
              requestAnimationFrame(update);
            } else {
              el.textContent = target + '+';
            }
          };
          update();
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
  
    counters.forEach(c => counterObserver.observe(c));
  
    /* ========== BACK TO TOP ========== */
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('show', window.scrollY > 400);
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  
    /* ========== CURSOR GLOW ========== */
    const cursor = document.getElementById('cursorGlow');
    if (window.innerWidth > 768) {
      document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      });
    }
  
    /* ========== RIPPLE EFFECT ========== */
    document.querySelectorAll('.ripple').forEach(btn => {
      btn.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        ripple.classList.add('ripple-effect');
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
      });
    });
  
    /* ========== PARALLAX BLOBS ========== */
    const blobs = document.querySelectorAll('.blob');
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      blobs.forEach((blob, i) => {
        const speed = (i + 1) * 0.15;
        blob.style.transform = `translateY(${scrolled * speed}px)`;
      });
    });
  
    /* ========== CONTACT FORM VALIDATION ========== */
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
  
    form.addEventListener('submit', (e) => {
      e.preventDefault();
  
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const subject = document.getElementById('subject');
      const message = document.getElementById('message');
  
      let valid = true;
  
      // Reset errors
      document.querySelectorAll('.error').forEach(err => err.textContent = '');
  
      if (name.value.trim().length < 2) {
        document.getElementById('nameError').textContent = 'Please enter your name';
        valid = false;
      }
  
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        document.getElementById('emailError').textContent = 'Please enter a valid email';
        valid = false;
      }
  
      if (subject.value.trim().length < 3) {
        document.getElementById('subjectError').textContent = 'Subject too short';
        valid = false;
      }
  
      if (message.value.trim().length < 10) {
        document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
        valid = false;
      }
  
      if (valid) {
        status.textContent = '✅ Message sent successfully! I will get back to you soon.';
        status.style.color = '#10b981';
        form.reset();
        setTimeout(() => { status.textContent = ''; }, 5000);
      } else {
        status.textContent = '❌ Please fix the errors above.';
        status.style.color = '#ef4444';
      }
    });
  
    /* ========== SMOOTH SCROLL FOR ANCHOR LINKS ========== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  
  });