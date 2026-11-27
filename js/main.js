const WHATSAPP = '917977283595';

// mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav.main');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// fade sections in on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// project filters
document.querySelectorAll('.filters button').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filters button').forEach(b => b.classList.toggle('on', b === btn));
  const f = btn.dataset.filter;
  document.querySelectorAll('[data-cat]').forEach(card => {
    card.hidden = f !== 'all' && !card.dataset.cat.split(' ').includes(f);
  });
}));

// enquiry forms open WhatsApp with the details filled in (no server needed)
document.querySelectorAll('form.enquiry').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const lines = ['New enquiry from Bravik Realty website'];
  for (const [k, v] of d) if (String(v).trim()) lines.push(`${k}: ${v}`);
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  form.reset();
}));

document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
