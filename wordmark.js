const heading = document.querySelector('.letters');
const toggle = document.querySelector('#letter-motion');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
function updateControl() {
  toggle.hidden = preference.matches;
  toggle.textContent = heading.classList.contains('paused') ? 'Play lettering' : 'Pause lettering';
}
toggle.addEventListener('click', () => {
  heading.classList.toggle('paused');
  updateControl();
});
preference.addEventListener('change', updateControl);
updateControl();

const glyphs = Array.from(heading.querySelectorAll('span'));
function settle() {
  for (const glyph of glyphs) glyph.style.removeProperty('--proximity');
}
function follow(event) {
  if (preference.matches || heading.classList.contains('paused') || event.pointerType === 'touch') return;
  const box = heading.getBoundingClientRect();
  const radius = Math.max(40, heading.clientHeight * .93);
  for (const glyph of glyphs) {
    const center = box.left + glyph.offsetLeft + glyph.offsetWidth / 2;
    const weight = Math.max(0, 1 - Math.abs(event.clientX - center) / radius);
    glyph.style.setProperty('--proximity', weight * weight * (3 - 2 * weight));
  }
}
heading.addEventListener('pointerenter', follow);
heading.addEventListener('pointermove', follow);
heading.addEventListener('pointerleave', settle);
heading.addEventListener('pointercancel', settle);
toggle.addEventListener('click', settle);
preference.addEventListener('change', settle);
