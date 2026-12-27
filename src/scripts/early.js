// Runs in <head> before first paint, so the page never flashes the wrong theme.
// Base.astro puts this file in the page and lists its fingerprint in the security policy.
(() => {
  const root = document.documentElement;
  let theme; try { theme = localStorage.getItem('theme'); } catch {}
  root.dataset.theme = theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.querySelector('meta[name=theme-color]').content = root.dataset.theme === 'dark' ? '#000000' : '#ffffff';
  root.classList.add('js');
  // If the scripts never arrive, show the page without them.
  setTimeout(() => { if (!window.neumosoft) root.classList.remove('js'); }, 7000);
})();
