/* --------------------------------------------------------------------------
   NEOSTUDIO — SCRIPT INTERACTIVO Y ANIMACIONES PREMIUM
   -------------------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Preloader VIP de Marca (Desactivación rápida y segura)
  const preloader = document.getElementById('preloader');
  
  const deactivatePreloader = () => {
    if (preloader && !preloader.classList.contains('fade-out')) {
      preloader.classList.add('fade-out');
      document.body.classList.remove('no-scroll');
      
      // Lanzar de inmediato las animaciones de los elementos ya visibles en pantalla
      setTimeout(() => {
        const initialElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
        initialElements.forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight) {
            el.classList.add('active');
          }
        });
      }, 200);
    }
  };

  // Se oculta a los 1000ms por seguridad pase lo que pase
  const safetyTimeout = setTimeout(deactivatePreloader, 1000);

  window.addEventListener('load', () => {
    clearTimeout(safetyTimeout);
    deactivatePreloader();
  });

  // Detectar si el dispositivo es táctil
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  // 2. Cursor Personalizado Doble (Omitir en dispositivos táctiles)
  const cursor = document.getElementById('custom-cursor');
  const cursorDot = document.getElementById('custom-cursor-dot');
  
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  
  if (!isTouchDevice) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      if (cursorDot) {
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
      }
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      
      if (cursor) {
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
      }
      
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover sobre interactivos
    const hoverElements = document.querySelectorAll('a, button, input, textarea, .service-card, .portfolio-card');
    hoverElements.forEach(elem => {
      elem.addEventListener('mouseenter', () => {
        if (cursor) cursor.classList.add('hover');
      });
      elem.addEventListener('mouseleave', () => {
        if (cursor) cursor.classList.remove('hover');
      });
    });
  }

  // 3. Resplandor Radial Interactivo y Parallax del Grid
  const radialGlow = document.getElementById('radial-glow');
  const gridBg = document.getElementById('grid-bg');
  
  document.addEventListener('mousemove', (e) => {
    if (radialGlow) {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      radialGlow.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255, 255, 255, 0.05) 0%, transparent 60%)`;
    }
  });

  // Parallax del Grid y de los Blobs de fondo
  const blob1 = document.querySelector('.blob-1');
  const blob2 = document.querySelector('.blob-2');
  const blob3 = document.querySelector('.blob-3');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Parallax del Grid
    if (gridBg) {
      gridBg.style.transform = `translate3d(0, ${scrollY * 0.12}px, 0)`;
    }
    
    // Parallax de los círculos de brillo de fondo
    if (blob1) {
      blob1.style.transform = `translate3d(0, ${scrollY * 0.22}px, 0)`;
    }
    if (blob2) {
      blob2.style.transform = `translate3d(0, ${-scrollY * 0.15}px, 0)`;
    }
    if (blob3) {
      blob3.style.transform = `translate3d(${-scrollY * 0.08}px, ${scrollY * 0.1}px, 0)`;
    }
  });

  // 4. Efecto de Inclinación 3D en las Tarjetas (Tilt Effect)
  const cards = document.querySelectorAll('.service-card, .portfolio-card');
  
  if (!isTouchDevice) {
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((centerY - y) / centerY) * 8;
        const rotateY = ((x - centerX) / centerX) * 8;
        
        card.style.transform = `perspective(1000px) translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        
        card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
        card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) translateY(0) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        card.style.setProperty('--mouse-x', '50%');
        card.style.setProperty('--mouse-y', '50%');
      });
    });
  }

  // 5. Navbar y Enlaces Activos según Scroll
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section, header');

  window.addEventListener('scroll', () => {
    const windowScroll = window.scrollY;
    
    if (navbar) {
      if (windowScroll > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (windowScroll >= (sectionTop - 180)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // 6. Menú Móvil Overlay (Optimizado)
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksContainer = document.getElementById('nav-links');
  
  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      navLinksContainer.classList.toggle('open');
      
      if (navLinksContainer.classList.contains('open')) {
        document.body.classList.add('no-scroll');
      } else {
        document.body.classList.remove('no-scroll');
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        navLinksContainer.classList.remove('open');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  // 7. Animaciones de Revelación (Scroll Reveal con IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -80px 0px',
      threshold: 0.02
    });

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    const checkRevealFallback = () => {
      const triggerBottom = window.innerHeight * 0.9;
      revealElements.forEach(el => {
        const elTop = el.getBoundingClientRect().top;
        if (elTop < triggerBottom) {
          el.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', checkRevealFallback);
    setTimeout(checkRevealFallback, 1000);
  }

  // 8. Integración del Formulario de Contacto
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nombre = document.getElementById('nombre').value;
      const telefono = document.getElementById('telefono').value;
      const mensaje = document.getElementById('mensaje').value;
      
      const intro = `Hola Neostudio! 👋. Vengo de su sitio web de Instagram y me gustaría solicitar la *prueba gratuita de 3 semanas*.\n\n`;
      const datos = `*Nombre de Emprendimiento:* ${nombre}\n*Celular de contacto:* ${telefono}\n*Servicio solicitado:* ${mensaje}`;
      
      const textoCompleto = encodeURIComponent(intro + datos);
      const numeroAgencia = "51965691363";
      const whatsappUrl = `https://wa.me/${numeroAgencia}?text=${textoCompleto}`;
      
      window.open(whatsappUrl, '_blank');
    });
  }
});
