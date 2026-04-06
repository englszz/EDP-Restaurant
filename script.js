

// ELEMENTOS
const modal = document.getElementById('pm');
const closeBtn = document.getElementById('pm-close');
const orderBtn = document.getElementById('pm-order-btn');

// ABRIR MODAL
document.querySelectorAll('.menu-card').forEach(card => {
  card.addEventListener('click', () => {

    // Cargar datos del plato
    document.getElementById('pm-img').src = card.dataset.img;
    document.getElementById('pm-cat').textContent = card.dataset.cat;
    document.getElementById('pm-nombre').textContent = card.dataset.nombre;
    document.getElementById('pm-precio').textContent = card.dataset.precio;
    document.getElementById('pm-desc').textContent = card.dataset.desc;
    document.getElementById('pm-ing').textContent = card.dataset.ing;

    // 🔥 BOTÓN ORDENAR DINÁMICO
    const mensaje = `Hola, quiero ordenar: ${card.dataset.nombre} - ${card.dataset.precio}`;
    orderBtn.href = `https://wa.me/18091234567?text=${encodeURIComponent(mensaje)}`;

    // Mostrar modal
    modal.classList.add('activo');
    document.body.style.overflow = 'hidden';
  });
});

// CERRAR MODAL
function cerrarModal() {
  modal.classList.remove('activo');
  document.body.style.overflow = '';
}

closeBtn.addEventListener('click', cerrarModal);

modal.addEventListener('click', e => {
  if (e.target === modal) cerrarModal();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') cerrarModal();
});


// REVEAL SCROLL
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


// FILTRO MENÚ
document.querySelectorAll('.menu-cat').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.menu-cat').forEach(b => b.classList.remove('activo'));
    btn.classList.add('activo');

    const categoria = btn.textContent.trim();

    document.querySelectorAll('.menu-card').forEach(card => {
      const cat = card.dataset.cat;

      if (
        categoria === 'Todo' ||
        (categoria === 'Entradas' && cat === 'Entrada') ||
        (categoria === 'Principales' && cat === 'Principal') ||
        (categoria === 'Postres' && cat === 'Postre')
      ) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});


// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});