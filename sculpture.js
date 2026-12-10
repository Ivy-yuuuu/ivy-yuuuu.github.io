import PhotoSwipeLightbox from './vendor/photoswipe/photoswipe-lightbox.esm.min.js';

const viewer = new PhotoSwipeLightbox({
  gallery: 'main',
  children: 'a.artwork',
  pswpModule: () => import('./vendor/photoswipe/photoswipe.esm.min.js')
});
viewer.on('afterInit', () => viewer.pswp.element.setAttribute('data-lenis-prevent', ''));
viewer.init();
