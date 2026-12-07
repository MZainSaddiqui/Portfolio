// Portfolio — vanilla JS: nav, year, smooth scroll, contact
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Active nav link on scroll
  const links = document.querySelectorAll('.nav-link');
  const sections = ['about','projects','skills','experience','contact']
    .map(id => document.getElementById(id)).filter(Boolean);
  const onScroll = () => {
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Skill bars animate when visible
  const bars = document.querySelectorAll('.skill-bar i');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.level + '%'; io.unobserve(e.target); } });
  }, { threshold: 0.4 });
  bars.forEach(b => { b.style.width = '0'; b.style.transition = 'width .9s ease'; io.observe(b); });
});
