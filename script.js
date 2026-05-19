document.addEventListener('DOMContentLoaded', () => {

  // Navbar scroll
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('con-scroll', window.scrollY > 50);
    });
  }

  // Menú móvil
  const btnHamburguesa = document.getElementById('mobile-menu-btn');
  const menuMovil      = document.getElementById('mobile-menu');

  if (btnHamburguesa && menuMovil) {
    let abierto = false;
    btnHamburguesa.addEventListener('click', () => {
      if (!abierto) {
        // Al abrir: subimos arriba del todo
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        abierto = true;
        btnHamburguesa.classList.add('open');
        menuMovil.classList.add('open');
        
        // Retrasamos el bloqueo de scroll del body para dejar que la animación de subida actúe
        setTimeout(() => {
          if (abierto) {
            document.body.classList.add('menu-abierto');
          }
        }, 400);
      } else {
        abierto = false;
        btnHamburguesa.classList.remove('open');
        menuMovil.classList.remove('open');
        document.body.classList.remove('menu-abierto');
      }
    });
  }

  // Barra de progreso
  const barraProgreso = document.getElementById('scroll-progress');
  if (barraProgreso) {
    window.addEventListener('scroll', () => {
      const desplazado = document.documentElement.scrollTop;
      const altura     = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (altura <= 0) return;
      barraProgreso.style.transform = `scaleX(${desplazado / altura})`;
    });
  }

  // Volver arriba
  document.querySelectorAll('.volver-arriba, .boton-flotante').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Animaciones de entrada
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (!entry.target.hasAttribute('data-repeat')) {
          observer.unobserve(entry.target);
        }
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.aparece, .aparece-izq, .aparece-escala').forEach(el => {
    const retraso = el.getAttribute('data-delay');
    if (retraso) el.style.transitionDelay = `${retraso}s`;
    observer.observe(el);
  });

  // Paralaje
  const imagenesParalaje = document.querySelectorAll('.img-paralaje');
  if (imagenesParalaje.length > 0) {
    window.addEventListener('scroll', () => {
      requestAnimationFrame(() => {
        imagenesParalaje.forEach(img => {
          const velocidad = parseFloat(img.getAttribute('data-speed') || '0.1');
          img.style.transform = `translateY(${window.scrollY * velocidad}px)`;
        });
      });
    });
  }

  // Scroll a hash en la URL
  if (window.location.hash) {
    const destino = document.getElementById(window.location.hash.replace('#', ''));
    if (destino) {
      setTimeout(() => destino.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  }

});
