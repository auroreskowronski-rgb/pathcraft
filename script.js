
// Menu mobile
const burger = document.querySelector('.burger');
if (burger) burger.addEventListener('click', () => document.querySelector('.nav ul').classList.toggle('open'));

// Carrousel
const track = document.querySelector('.track');
if (track) {
  const n = track.children.length, dots = document.querySelectorAll('.dot');
  let i = 0;
  const go = k => {
    i = (k + n) % n;
    track.style.transform = `translateX(-${i * 100}%)`;
    dots.forEach((d, j) => d.classList.toggle('on', j === i));
  };
  document.querySelector('.prev').onclick = () => go(i - 1);
  document.querySelector('.next').onclick = () => go(i + 1);
  dots.forEach((d, j) => d.onclick = () => go(j));
}

// Modale projet
const overlay = document.querySelector('.overlay');
if (overlay) {
  document.querySelectorAll('[data-project]').forEach(btn => btn.addEventListener('click', () => {
    const c = btn.closest('.project');
    const th = overlay.querySelector('.thumb');
    th.textContent = c.querySelector('.thumb').textContent;
    th.classList.toggle('mono', c.querySelector('.thumb').classList.contains('mono'));
    if (c.dataset.img) th.innerHTML = `<img src="${c.dataset.img}" alt="">`;
    overlay.querySelector('h3').textContent = c.querySelector('h3').textContent;
    overlay.querySelector('.tags').innerHTML = c.querySelector('.tags').innerHTML;
    overlay.querySelector('.details').textContent = c.dataset.details;
    const tpl = c.querySelector('template.readme');
    overlay.querySelector('.readme-box').innerHTML = tpl ? tpl.innerHTML : '';
    overlay.querySelector('.modal').scrollTop = 0;
    overlay.querySelector('a.btn').href = c.dataset.url;
    overlay.classList.add('open');
    document.body.classList.add('modal-open');
  }));
  const close = () => { overlay.classList.remove('open'); document.body.classList.remove('modal-open'); };
  overlay.querySelector('.close').onclick = close;
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// Formulaire de contact (confirmation simulée)
const form = document.querySelector('form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  document.querySelector('.confirm').classList.add('show');
  form.reset();
});
