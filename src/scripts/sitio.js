/* Proyecto Éfeso: menús, agenda, copiar alias y videoclip */
import { Offcanvas, Modal } from 'bootstrap';

const $ = (id) => document.getElementById(id);

/* ----- Menú lateral (compu) y hoja "Más" (celular) ----- */
const lateral = $('menu');
if (lateral) {
  const oc = Offcanvas.getOrCreateInstance(lateral);
  document.querySelectorAll('[data-abrir-menu]').forEach((b) => {
    b.addEventListener('click', () => {
      const celu = window.matchMedia('(max-width: 991.98px)').matches;
      lateral.classList.toggle('offcanvas-bottom', celu);
      lateral.classList.toggle('offcanvas-start', !celu);
      oc.show();
    });
  });
  lateral.querySelectorAll('a[href]').forEach((a) => a.addEventListener('click', () => oc.hide()));
}

/* ----- Marcar en los menús la sección que se está viendo ----- */
const enlaces = [...document.querySelectorAll('[data-seccion]')];
const secciones = [...document.querySelectorAll('section[id], header[id]')];
if (enlaces.length && secciones.length) {
  const marcar = (ids) => enlaces.forEach((a) => {
    const si = ids.includes(a.dataset.seccion);
    a.classList.toggle('activo', si);
    if (si) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => { if (e.isIntersecting) marcar([e.target.id, e.target.dataset.grupo]); });
  }, { rootMargin: '-45% 0px -54% 0px' });
  secciones.forEach((s) => obs.observe(s));
}

/* ----- Agenda: oculta las actividades que ya pasaron ----- */
const lista = $('agenda-lista');
if (lista) {
  const d = new Date();
  const hoy = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const tarjetas = [...lista.querySelectorAll('.flyer')];
  tarjetas.forEach((t) => { t.hidden = t.dataset.fin < hoy; });
  const visibles = tarjetas.filter((t) => !t.hidden);
  lista.hidden = visibles.length === 0;
  $('agenda-vacia').hidden = visibles.length > 0;
  $('agenda-aviso').hidden = !visibles.some((t) => t.dataset.ejemplo);

  const modal = Modal.getOrCreateInstance($('flyer-modal'));
  tarjetas.forEach((t) => t.addEventListener('click', () => {
    const x = t.dataset;
    $('flyer-titulo').textContent = x.titulo;
    $('flyer-cuando').textContent = x.cuando || '';
    $('flyer-lugar').textContent = x.lugar || '';
    $('flyer-desc').textContent = x.descripcion || '';
    const img = $('flyer-img');
    img.hidden = !x.flyer;
    if (x.flyer) { img.src = x.flyer; img.alt = `Flyer: ${x.titulo}`; }
    const l = $('flyer-link');
    l.hidden = !x.link;
    l.href = x.link || '#';
    l.textContent = x.boton || 'Más información';
    modal.show();
  }));
}

/* ----- Copiar alias ----- */
const copiar = $('copiar-alias');
if (copiar) copiar.addEventListener('click', async () => {
  const texto = $('alias').textContent.trim();
  const etiqueta = copiar.querySelector('span');
  try { await navigator.clipboard.writeText(texto); etiqueta.textContent = '¡Copiado!'; }
  catch { etiqueta.textContent = texto; }
  setTimeout(() => { etiqueta.textContent = 'Copiar alias'; }, 2500);
});

/* ----- Videoclip: se reproduce dentro de la página ----- */
const video = $('videoclip');
if (video) video.addEventListener('click', (e) => {
  if (e.ctrlKey || e.metaKey) return;
  e.preventDefault();
  const caja = document.createElement('div');
  caja.className = 'video ratio ratio-16x9';
  const v = document.createElement('iframe');
  v.src = `https://www.youtube-nocookie.com/embed/${video.dataset.video}?autoplay=1`;
  v.title = video.dataset.titulo || 'Videoclip';
  v.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  v.referrerPolicy = 'strict-origin-when-cross-origin';
  caja.appendChild(v);
  video.replaceWith(caja);
  v.focus();
});
