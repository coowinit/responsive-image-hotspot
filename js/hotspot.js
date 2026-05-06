const hotspotItems = document.querySelectorAll('.hotspot-item');
const hotspotDots = document.querySelectorAll('.hotspot-dot');
const hotspotCards = document.querySelectorAll('.hotspot-card');

hotspotDots.forEach((dot) => {
  dot.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();

    const currentItem = dot.closest('.hotspot-item');
    const isActive = currentItem.classList.contains('active');

    hotspotItems.forEach((item) => item.classList.remove('active'));

    if (!isActive) {
      currentItem.classList.add('active');
    }
  });
});

hotspotCards.forEach((card) => {
  card.addEventListener('click', (event) => {
    event.stopPropagation();
  });
});

document.addEventListener('click', () => {
  hotspotItems.forEach((item) => item.classList.remove('active'));
});
