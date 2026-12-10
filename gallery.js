const links = Array.from(document.querySelectorAll('.artwork'));
const dialog = document.querySelector('dialog');
let index = 0;
function show(i) {
  index = (i + links.length) % links.length;
  const image = dialog.querySelector('img');
  image.src = links[index].href;
  image.alt = links[index].firstElementChild.alt;
}
links.forEach((link, i) => link.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  show(i);
  dialog.classList.toggle("pointer-open", event.detail > 0);
  dialog.showModal();
}));
dialog.querySelector('[data-close]').onclick = () => dialog.close();
dialog.querySelectorAll('[data-step]').forEach(button => {
  button.onclick = () => show(index + Number(button.dataset.step));
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    show(index + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
