document.addEventListener('DOMContentLoaded', () => {
  // Only run if we are on the jewels page
  const productGrid = document.getElementById('product-grid');
  if (!productGrid) return;

  // Filter Logic
  const categoryInputs = document.querySelectorAll('input[name="category"]');

  // Initial Render
  renderGrid("All");

  categoryInputs.forEach(input => {
    input.addEventListener('change', (e) => {
      renderGrid(e.target.value);
    });
  });

  function renderGrid(filterCategory) {
    productGrid.innerHTML = '';

    let filteredData = jewelleryData;
    if (filterCategory !== "All") {
      filteredData = jewelleryData.filter(item => item.category === filterCategory);
    }

    if (filteredData.length === 0) {
      productGrid.innerHTML = '<p class="no-results">No pieces found in this category.</p>';
      return;
    }

    filteredData.forEach(item => {
      const card = document.createElement('div');
      card.className = 'jewel-card fade-up visible'; // Add visible initially to override intersection observer

      card.innerHTML = `
                <div class="jewel-img-wrapper">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                </div>
                <div class="jewel-info">
                    <h3 class="jewel-name">${item.name}</h3>
                    <span class="jewel-price">${item.price}</span>
                </div>
            `;
      productGrid.appendChild(card);
    });
  }

  // Mobile Filter Collapse Toggle
  const filterToggle = document.getElementById('filter-toggle');
  const filterContent = document.getElementById('filter-content');

  if (filterToggle && filterContent) {
    filterToggle.addEventListener('click', () => {
      filterContent.classList.toggle('active');
      filterToggle.classList.toggle('open');
      const span = filterToggle.querySelector('span');
      if (filterToggle.classList.contains('open')) {
        span.textContent = '-';
      } else {
        span.textContent = '+';
      }
    });
  }
});
