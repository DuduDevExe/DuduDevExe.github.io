document.addEventListener('DOMContentLoaded', () => {

  /* ========== 1. MENU MOBILE ========== */
  const menu = document.getElementById('menu');
  const menuToggle = document.getElementById('menuToggle');

  const setMenu = (open) => {
    menu.classList.toggle('show', open);
    menuToggle.setAttribute('aria-expanded', open);
    menuToggle.querySelector('i').className = open ? 'bi bi-x-lg fs-3' : 'bi bi-list fs-3';
  };

  menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('show')));

  // fecha ao clicar em um link
  menu.querySelectorAll('.nav-link').forEach(link =>
    link.addEventListener('click', () => setMenu(false))
  );

  // fecha ao clicar fora
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !menuToggle.contains(e.target)) setMenu(false);
  });

  /* ========== 2. MODO CLARO / ESCURO ========== */
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  const applyTheme = (theme) => {
    html.setAttribute('data-bs-theme', theme);
    themeToggle.querySelector('i').className =
      theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars';
    try { localStorage.setItem('tema', theme); } catch (e) {}
  };

  let saved = null;
  try { saved = localStorage.getItem('tema'); } catch (e) {}
  applyTheme(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

  themeToggle.addEventListener('click', () =>
    applyTheme(html.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark')
  );

  /* ========== 3. VOLTAR AO TOPO ========== */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  backToTop.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );

  /* ========== 4. ANIMAÇÕES DE ENTRADA ========== */
  const items = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(el => observer.observe(el));
  } else {
    items.forEach(el => el.classList.add('visible'));
  }

  /* Ano no rodapé */
  document.getElementById('ano').textContent = new Date().getFullYear();
});
