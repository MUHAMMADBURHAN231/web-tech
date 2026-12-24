/* Runs in <head> before first paint so the saved theme never flashes. */
(function () {
  var saved = null;
  try { saved = localStorage.getItem('mb-theme'); } catch (e) { /* storage blocked: follow the system */ }
  var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.classList.add('js');
})();
