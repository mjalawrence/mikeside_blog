const list = document.getElementById('post-list');

function sortBy(attr) {
  if (!list) return;

  const items = [...list.children];

  if (attr === 'finishedDate') {
    items.sort((a, b) => Number(a.dataset.finishedDate) - Number(b.dataset.finishedDate));
  } else if (attr === 'publishedDate') {
    items.sort((a, b) => Number(b.dataset.publishedDate) - Number(a.dataset.publishedDate));
  }

  list.replaceChildren(...items);
}

document.getElementById('sort-select').value = 'finishedDate';

document.getElementById('pubSort')?.addEventListener('click', () => sortBy('publishedDate'));

document.getElementById('finishedSort')?.addEventListener('click', () => sortBy('finishedDate'));
