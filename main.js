const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const category = button.dataset.category;

    cards.forEach((card) => {
      const isMatch = category === 'all' || card.dataset.category === category;
      card.style.display = isMatch ? '' : 'none';
    });
  });
});