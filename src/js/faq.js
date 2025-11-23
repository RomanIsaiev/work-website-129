document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.faq-item');

  items.forEach(item => {
    const title = item.querySelector('.faq-question-box');
    const box = item.querySelector('.faq-divider');
    const icon = item.querySelector('.faq-plus');

    title.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Закрываем все открытые, кроме выбранного
      items.forEach(i => {
        if (i !== item) {
          i.classList.remove('open');
          i.querySelector('.faq-divider').style.maxHeight = null;
        }
      });

      // Открыть/закрыть текущий
      if (isOpen) {
        item.classList.remove('open');
        box.style.maxHeight = null;
      } else {
        item.classList.add('open');
        box.style.maxHeight = box.scrollHeight + 'px';
      }
    });
  });
});
