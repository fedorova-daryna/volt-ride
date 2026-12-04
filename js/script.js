const cards = document.querySelectorAll('.date-card');
const selectedLabel = document.querySelector('.dates__selected-label');
const selectedPrice = document.querySelector('.dates__selected-price');

cards.forEach((card) => {
  card.addEventListener('click', () => {
    cards.forEach((c) => c.classList.remove('date-card--active'));
    card.classList.add('date-card--active');
    selectedLabel.textContent = card.dataset.label;
    selectedPrice.textContent = card.dataset.price;
  });
});