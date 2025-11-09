// Año dinámico en el footer
document.getElementById('year').textContent = new Date().getFullYear();

// Menú móvil básico
const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('nav-menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.style.display = expanded ? 'none' : 'block';
  });
}

// Manejo simple del form (evitar recarga y mostrar datos en consola)
const form = document.querySelector('.form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    console.log('Formulario enviado:', data);
    alert('¡Gracias! Recibimos tu mensaje.');
    form.reset();
  });
}
