const preference = matchMedia('(prefers-reduced-motion: reduce)');
let pageScroll;
function configureScrolling() {
  pageScroll?.destroy();
  pageScroll = preference.matches ? null : new Lenis({autoRaf:true,lerp:0.085,anchors:true});
}
configureScrolling();
preference.addEventListener('change', configureScrolling);
