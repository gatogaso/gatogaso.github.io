// Menú móvil
const boton = document.querySelector('.cabecera__menu');
const nav = document.getElementById('navegacion');
boton.addEventListener('click', () => {
  const abierto = nav.classList.toggle('abierta');
  boton.setAttribute('aria-expanded', abierto);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('abierta')));

// Cabecera con fondo al hacer scroll
const cab = document.getElementById('cabecera');
const alScroll = () => { if (!cab.classList.contains('fija')) cab.classList.toggle('con-fondo', window.scrollY > 40); };
window.addEventListener('scroll', alScroll, { passive: true }); alScroll();

// Vídeo de YouTube: solo se carga al pulsar (más rápido y sin cookies)
document.querySelectorAll('.video').forEach(v => {
  v.querySelector('button').addEventListener('click', () => {
    // Solo se aceptan códigos de YouTube válidos (11 caracteres) y el iframe se crea sin innerHTML
    const codigo = v.dataset.youtube || '';
    if (!/^[A-Za-z0-9_-]{11}$/.test(codigo)) return;
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + codigo + '?autoplay=1';
    f.title = 'Bulsara';
    f.allow = 'autoplay; encrypted-media; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    v.replaceChildren(f);
  });
});

// Visor de fotos de la galería
const visor = document.querySelector('.visor');
if (visor) {
  const img = visor.querySelector('img');
  document.querySelectorAll('.galeria__foto').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); if (new URL(a.href, location.href).origin !== location.origin) return;
    img.src = a.href; img.alt = a.querySelector('img')?.alt || ''; visor.hidden = false; origen = a; visor.querySelector('button').focus();
  }));
  let origen = null;
  const cerrar = () => { if (visor.hidden) return; visor.hidden = true; img.src = ''; if (origen) origen.focus(); };
  visor.addEventListener('click', cerrar);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
}

// Si el sistema pide reducir el movimiento, el vídeo de fondo de la portada se queda quieto
const fondo = document.querySelector('.portada__video video');
if (fondo && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { fondo.removeAttribute('autoplay'); fondo.pause(); }

// Vídeo de fondo de "Después de cada show": solo se carga y se mueve cuando está a la vista
const saludo = document.querySelector('.saludo__video video');
if (saludo && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new IntersectionObserver(([e]) => { if (e.isIntersecting) saludo.play().catch(() => {}); else saludo.pause(); }).observe(saludo);
}
