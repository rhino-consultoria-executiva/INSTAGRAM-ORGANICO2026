// script.js
document.addEventListener('DOMContentLoaded', function () {
  // Accordion functionality for FAQ
  const items = document.querySelectorAll('.accordion-item');
  items.forEach(item => {
    const button = item.querySelector('.question');
    button.addEventListener('click', () => {
      item.classList.toggle('active');
      // close others if desired
      items.forEach(i => {
        if (i !== item) i.classList.remove('active');
      });
    });
  });
});
