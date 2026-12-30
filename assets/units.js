// Centimeters or inches on the English pages. Starts with the one the reader's country uses. Nothing is stored.
(() => {
  const buttons = [...document.querySelectorAll('[data-units]')];
  const set = (units) => {
    document.documentElement.classList.toggle('inches', units === 'in');
    for (const b of buttons) b.setAttribute('aria-pressed', b.dataset.units === units);
    document.dispatchEvent(new CustomEvent('units', { detail: units }));
  };
  for (const b of buttons) { b.parentElement.hidden = false; b.addEventListener('click', () => set(b.dataset.units)); }
  // After the calculator is there.
  addEventListener('DOMContentLoaded', () => { if (/^en-(US|LR)$/i.test(navigator.language)) set('in'); });
})();
