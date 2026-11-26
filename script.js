const field = document.querySelector('.hero-graphic');
const image = document.querySelector('.hero-image-wrap');

if (field && image && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  field.addEventListener('pointermove', (event) => {
    const bounds = field.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    field.style.setProperty('--shift-x', `${x * -22}px`);
    field.style.setProperty('--shift-y', `${y * -22}px`);
    field.style.setProperty('--tilt-x', `${x * 7}deg`);
    field.style.setProperty('--tilt-y', `${y * -5}deg`);
  });

  field.addEventListener('pointerleave', () => {
    field.style.setProperty('--shift-x', '0px');
    field.style.setProperty('--shift-y', '0px');
    field.style.setProperty('--tilt-x', '0deg');
    field.style.setProperty('--tilt-y', '0deg');
  });
}
