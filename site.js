const catalogSwitch = document.querySelector('.catalog-switch');
if (catalogSwitch) {
  catalogSwitch.hidden = false;
  catalogSwitch.addEventListener('click', event => {
    const chosen = event.target.closest('button[data-light]');
    if (!chosen) return;
    const lighting = chosen.dataset.light;
    for (const button of catalogSwitch.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === chosen));
    }
    for (const image of document.querySelectorAll('.card-image img')) {
      image.src = image.dataset[lighting];
      const title = image.closest('.exhibit-card').querySelector('h3').textContent;
      image.alt = title + (lighting === 'cue' ? ' under its lighting cue' : ' in studio light');
    }
  });
}
const motion = document.querySelector('#motion');
if (motion) {
  const toggle = document.querySelector('#toggle');
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    if (motion.paused) motion.play().catch(() => {});
    else motion.pause();
  });
  function updateMotion() {
    motion.classList.toggle('is-playing', !motion.paused);
    toggle.textContent = motion.paused ? 'Play meadow loop' : 'Pause motion';
  }
  motion.addEventListener('play', updateMotion);
  motion.addEventListener('pause', updateMotion);
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) motion.pause();
  }).observe(motion);
}

const model = document.querySelector('#model-image');
if (model) {
  const options = document.querySelector('.view-options');
  const caption = document.querySelector('#view-caption');
  options.addEventListener('click', event => {
    const view = event.target.closest('a[data-view-caption]');
    if (!view || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    options.querySelector('[aria-current]')?.removeAttribute('aria-current');
    view.setAttribute('aria-current', 'true');
    model.src = view.href;
    document.querySelector('#expand-model').href = view.href;
    model.alt = view.dataset.viewCaption;
    caption.textContent = view.dataset.viewCaption;
  });
}

const viewer = document.querySelector('dialog');
if (viewer) {
  for (const link of document.querySelectorAll('.photo')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = viewer.querySelector('img');
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      viewer.showModal();
    });
  }
  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

const mast = document.querySelector('.mast');
if (mast) {
  const controls = mast.querySelector('.gels');
  const metaColor = document.querySelector('meta[name="theme-color"]');
  controls.hidden = false;
  controls.addEventListener('click', event => {
    const button = event.target.closest('button[data-gel]');
    if (!button) return;
    document.body.dataset.gel = button.dataset.gel;
    for (const gel of controls.querySelectorAll('button')) {
      gel.setAttribute('aria-pressed', String(gel === button));
    }
    metaColor.content = getComputedStyle(mast).backgroundColor;
  });

}
