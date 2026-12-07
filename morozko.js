if (typeof Vibe !== 'undefined') Vibe.mount(document.querySelector('.v-page'));

const dialog = document.querySelector('#photo-dialog');
const largePhoto = dialog.querySelector('img');
if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('[data-zoom]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      largePhoto.src = link.href;
      largePhoto.alt = link.querySelector('img').alt;
      dialog.showModal();
    });
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    largePhoto.removeAttribute('src');
    largePhoto.alt = '';
  });
}
