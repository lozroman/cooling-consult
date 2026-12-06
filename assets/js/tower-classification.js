(() => {
  'use strict';

  const tree = document.querySelector('.tower-tree');
  if (!tree) return;

  const scrollHint = document.querySelector('.tower-tree__scroll-hint');
  const observer = new ResizeObserver(() => {
    scrollHint.hidden = tree.scrollWidth <= tree.clientWidth;
  });
  observer.observe(tree);
  observer.observe(tree.firstElementChild);

  tree.addEventListener('click', (event) => {
    const label = event.target.closest('.tower-tree__branch > summary');
    if (!label) return;

    requestAnimationFrame(() => {
      const viewport = tree.getBoundingClientRect();
      const node = label.getBoundingClientRect();
      if (node.left < viewport.left) {
        tree.scrollLeft -= viewport.left - node.left + 12;
      } else if (node.right > viewport.right) {
        tree.scrollLeft += node.right - viewport.right + 12;
      }
    });
  });
})();
