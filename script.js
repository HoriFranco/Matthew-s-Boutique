const WHATSAPP_NUMBER = "50212345678"; // <-- reemplaza con tu número real (código de país + número, sin +)

/* ==========================================================================
   CÓMO AÑADIR UN PRODUCTO NUEVO
   --------------------------------------------------------------------------
   Copia un bloque { ... } completo (con la coma al final), pégalo dentro del
   arreglo "products" y solo cambia los valores. Ejemplo:

   { name: "Camisa a cuadros", cat: "ropa", age: "adultos", price: "Q160", img: "" },

   Campos:
   - name  -> nombre del producto (aparece en la tarjeta y en el mensaje de WhatsApp)
   - cat   -> "ropa" | "zapatos" | "accesorios"  (debe ser exactamente una de estas 3 palabras)
   - age   -> "ninos" | "adultos"
   - price -> precio como texto, ej. "Q145"
   - img   -> ruta a la foto del producto, ej. "fotos/camisa-cuadros.jpg"
              si la dejas vacía "" se muestra el cuadro de "Foto próximamente"

   La página muestra 10 productos por página automáticamente, así que si
   agregas más de 10, la paginación (Página 1, 2, 3...) aparece sola.
   ========================================================================== */

const products = [
  { name: "Blusa satinada",           cat: "ropa",        age: "adultos", price: "Q145", img: "" },
  { name: "Chaqueta denim oversize",  cat: "ropa",        age: "adultos", price: "Q220", img: "" },
  { name: "Conjunto deportivo niño",  cat: "ropa",        age: "ninos",   price: "Q120", img: "" },
  { name: "Vestido floral niña",      cat: "ropa",        age: "ninos",   price: "Q135", img: "" },
  { name: "Tenis urbanos",            cat: "zapatos",     age: "adultos", price: "Q285", img: "" },
  { name: "Botines de cuero",         cat: "zapatos",     age: "adultos", price: "Q310", img: "" },
  { name: "Tenis con luces",          cat: "zapatos",     age: "ninos",   price: "Q165", img: "" },
  { name: "Sandalias niño",           cat: "zapatos",     age: "ninos",   price: "Q95",  img: "" },
  { name: "Bolso tote",               cat: "accesorios",  age: "adultos", price: "Q180", img: "" },
  { name: "Gorra bordada",            cat: "accesorios",  age: "adultos", price: "Q95",  img: "" },
  { name: "Lentes de sol",            cat: "accesorios",  age: "adultos", price: "Q110", img: "" },
  { name: "Mochila escolar",          cat: "accesorios",  age: "ninos",   price: "Q150", img: "" },
];

const PRODUCTS_PER_PAGE = 10; // <-- cambia este número si quieres más o menos por página

const catLabels = { ropa: "Ropa", zapatos: "Zapatos", accesorios: "Accesorios" };
const ageLabels = { ninos: "Niños", adultos: "Adultos" };

const waIcon = `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3C9 3 3.4 8.6 3.4 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.2c1.9 1 4.1 1.6 6.1 1.6 7 0 12.6-5.6 12.6-12.6C28.6 8.6 23 3 16 3zm0 22.9c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.3 1.3-4-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7 0-5.8 4.7-10.5 10.5-10.5S26.5 9.7 26.5 15.5 21.8 25.9 16 25.9zm5.8-7.8c-.3-.2-1.9-.9-2.1-1-.3-.1-.5-.2-.7.2s-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2.1 3.2 5 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg>`;

const photoIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="5" width="18" height="14" rx="1.5"/><circle cx="8.5" cy="10" r="1.6"/><path d="M3 16l5-4 4 3 3-2.5L21 16"/></svg>`;

const zoomIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.2 15.2L21 21M8 10.5h5M10.5 8v5"/></svg>`;

function cardHTML(p, index){
  const msg = encodeURIComponent(`Hola, me interesa "${p.name}" (${p.price}) del catálogo de Matthew's Boutique. ¿Está disponible?`);

  const photoInner = p.img
    ? `<img src="${p.img}" alt="${p.name}" loading="lazy"><span class="zoom-hint">${zoomIcon}</span>`
    : `${photoIcon}<span>Foto próximamente</span>`;

  return `
    <div class="card" data-cat="${p.cat}" data-age="${p.age}">
      <div class="card-photo ${p.img ? 'has-photo' : ''}" ${p.img ? `data-lightbox="${index}"` : ''}>
        ${photoInner}
      </div>
      <div class="card-body">
        <span class="card-tag">${catLabels[p.cat]} · ${ageLabels[p.age]}</span>
        <h3>${p.name}</h3>
        <span class="card-price">${p.price}</span>
        <a class="card-order" href="https://wa.me/${WHATSAPP_NUMBER}?text=${msg}" target="_blank" rel="noopener">
          ${waIcon} Pedir por WhatsApp
        </a>
      </div>
    </div>`;
}

const grid = document.getElementById('product-grid');
const paginationEl = document.getElementById('pagination');
const catalogSection = document.getElementById('catalogo');

let activeCat = 'todos';
let activeAge = 'todos';
let currentPage = 1;

function getFilteredProducts(){
  return products.filter(p =>
    (activeCat === 'todos' || p.cat === activeCat) &&
    (activeAge === 'todos' || p.age === activeAge)
  );
}

function render(){
  const filtered = getFilteredProducts();
  const totalPages = Math.max(1, Math.ceil(filtered.length / PRODUCTS_PER_PAGE));
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const pageItems = filtered.slice(start, start + PRODUCTS_PER_PAGE);

  grid.innerHTML = pageItems.map((p) => cardHTML(p, products.indexOf(p))).join('');
  renderPagination(totalPages);
  attachLightboxTriggers();
}

function renderPagination(totalPages){
  if (totalPages <= 1){ paginationEl.innerHTML = ''; return; }

  let html = `<button class="page-btn page-arrow" data-page="prev" ${currentPage === 1 ? 'disabled' : ''} aria-label="Página anterior">‹</button>`;
  for (let i = 1; i <= totalPages; i++){
    html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
  }
  html += `<button class="page-btn page-arrow" data-page="next" ${currentPage === totalPages ? 'disabled' : ''} aria-label="Página siguiente">›</button>`;

  paginationEl.innerHTML = html;

  paginationEl.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.page;
      if (val === 'prev') currentPage = Math.max(1, currentPage - 1);
      else if (val === 'next') currentPage = Math.min(totalPages, currentPage + 1);
      else currentPage = parseInt(val, 10);
      render();
      catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ---------------- filtros ---------------- */

document.querySelectorAll('#filter-category .chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#filter-category .chip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCat = btn.dataset.cat;
    currentPage = 1;
    render();
  });
});

document.querySelectorAll('#filter-age .chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#filter-age .chip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeAge = btn.dataset.age;
    currentPage = 1;
    render();
  });
});

/* ---------------- foto ampliada (lightbox) ---------------- */

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

function openLightbox(product){
  lightboxImg.src = product.img;
  lightboxImg.alt = product.name;
  lightboxCaption.textContent = `${product.name} · ${product.price}`;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(){
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function attachLightboxTriggers(){
  document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.dataset.lightbox, 10);
      openLightbox(products[idx]);
    });
  });
}

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox || e.target.closest('.lightbox-close')) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

/* ---------------- primer render ---------------- */

render();
