/* =====================================================================
   PORTAFOLIO — Laura Valentina Romero Loaiza
   JavaScript separado del HTML (buena práctica profesional).
   ===================================================================== */

// 1. Resalta el link del menú según la sección visible en pantalla.
//    IntersectionObserver detecta cuándo una sección entra en el viewport,
//    sin tener que calcular la posición del scroll a mano.
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--accent)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => observer.observe(section));

// 2. Manejar el envío del formulario de contacto.
//    Ahora sí conectado a un backend real en Spring Boot
//    (ver el proyecto portafolio-api, endpoint POST /api/contacto).

const form = document.getElementById('contactForm');
const status = document.getElementById('form-status');

form.addEventListener('submit', function (event) {
  event.preventDefault(); // evita que la página se recargue

  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensaje = document.getElementById('mensaje').value.trim();

  if (!nombre || !email || !mensaje) {
    status.textContent = '⚠ Completa todos los campos.';
    return;
  }

  // Deshabilitamos el botón mientras se envía, para evitar doble clic
  const boton = form.querySelector('button[type="submit"]');
  boton.disabled = true;
  status.textContent = 'Enviando...';

  // Llamada real a tu API de Spring Boot.
  // fetch() devuelve una Promise: por eso usamos .then() encadenado.
  fetch('http://localhost:8080/api/contacto', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre, email, mensaje })
  })
    .then(response => {
      if (!response.ok) {
        // Si Spring respondió 400 (validación fallida) u otro error
        throw new Error('El servidor respondió con un error');
      }
      return response.json();
    })
    .then(data => {
      status.textContent = `✓ ${data.mensaje}`;
      form.reset();
    })
    .catch(error => {
      // Esto se dispara si el backend no está corriendo, o hay error de red/CORS
      status.textContent = '⚠ No se pudo enviar. ¿Está corriendo el backend?';
      console.error(error);
    })
    .finally(() => {
      boton.disabled = false;
    });
});
