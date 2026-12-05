const viewer = document.querySelector('.viewer');
const photos = Array.from(document.querySelectorAll('.photos a'));
const image = viewer.querySelector('img');
const caption = viewer.querySelector('#photo-caption');
const count = viewer.querySelector('.viewer-count');
const close = viewer.querySelector('[data-close]');
let current = 0;
let trigger;

function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  const link = photos[current];
  const description = link.querySelector('img').alt;
  image.src = link.href;
  image.alt = description;
  caption.textContent = description;
  count.textContent = `${current + 1} / ${photos.length}`;
}

for (const [index, link] of photos.entries()) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    trigger = link;
    showPhoto(index);
    viewer.showModal();
    close.focus();
  });
}

viewer.querySelector('[data-previous]').addEventListener('click', () => showPhoto(current - 1));
viewer.querySelector('[data-next]').addEventListener('click', () => showPhoto(current + 1));
close.addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => trigger?.focus());
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(current + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
