// ===== Small helper JS: theme + mobile menu =====
(function(){
  const root = document.documentElement;
  const themeBtn = document.querySelector('[data-action="theme"]');
  const menuBtn  = document.querySelector('[data-action="menu"]');
  const navLinks = document.querySelector('.nav-links');

  // Load theme
  const saved = localStorage.getItem('theme');
  if(saved === 'dark'){ root.setAttribute('data-theme', 'dark'); }
  else { root.setAttribute('data-theme', 'light'); }

  function updateThemeIcon(){
    if(!themeBtn) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-label', isDark ? 'تحويل إلى لايت' : 'تحويل إلى دارك');
    themeBtn.textContent = isDark ? '☀️' : '🌙';
  }
  updateThemeIcon();

  themeBtn?.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    root.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
    updateThemeIcon();
  });

  // Mobile menu
  menuBtn?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
  });
})();
