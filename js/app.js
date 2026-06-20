(function () {
  const ITEMS_PER_PAGE = 8;

  const state = {
    categories: new Set(),
    sizes: new Set(),
    colors: new Set(),
    priceMin: PRICE_RANGE.min,
    priceMax: PRICE_RANGE.max,
    searchHeader: '',
    searchCatalog: '',
    sort: 'default',
    currentPage: 1,
  };

  const els = {
    productGrid: document.getElementById('product-grid'),
    productCount: document.getElementById('product-count'),
    pagination: document.getElementById('pagination'),
    searchHeader: document.getElementById('search-header'),
    searchCatalog: document.getElementById('search-catalog'),
    sortSelect: document.getElementById('sort-select'),
    priceMin: document.getElementById('price-min'),
    priceMax: document.getElementById('price-max'),
    priceMinLabel: document.getElementById('price-min-label'),
    priceMaxLabel: document.getElementById('price-max-label'),
    categoryFilters: document.getElementById('category-filters'),
    sizeFilters: document.getElementById('size-filters'),
    colorFilters: document.getElementById('color-filters'),
    clearFilters: document.getElementById('clear-filters'),
  };

  function formatPrice(value) {
    return '$' + value.toLocaleString('es-CO');
  }

  function getSearchTerm() {
    const header = state.searchHeader.trim().toLowerCase();
    const catalog = state.searchCatalog.trim().toLowerCase();
    return catalog || header;
  }

  function productMatchesSearch(product, term) {
    if (!term) return true;
    return product.name.toLowerCase().includes(term);
  }

  function productMatchesCategories(product) {
    if (state.categories.size === 0) return true;
    return state.categories.has(product.category);
  }

  function productMatchesSizes(product) {
    if (state.sizes.size === 0) return true;
    return product.sizes.some((size) => state.sizes.has(size));
  }

  function productMatchesColors(product) {
    if (state.colors.size === 0) return true;
    return product.colors.some((color) => state.colors.has(color));
  }

  function productMatchesPrice(product) {
    return product.price >= state.priceMin && product.price <= state.priceMax;
  }

  function getFilteredProducts() {
    const term = getSearchTerm();
    let results = PRODUCTS.filter(
      (p) =>
        productMatchesSearch(p, term) &&
        productMatchesCategories(p) &&
        productMatchesSizes(p) &&
        productMatchesColors(p) &&
        productMatchesPrice(p)
    );

    switch (state.sort) {
      case 'price-asc':
        results.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        results.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        results.sort((a, b) => a.name.localeCompare(b.name, 'es'));
        break;
      case 'rating-desc':
        results.sort((a, b) => b.rating - a.rating);
        break;
      default:
        results.sort((a, b) => a.id - b.id);
    }

    return results;
  }

  function renderBadge(badge) {
    if (!badge) return '';
    const label = badge === 'nuevo' ? 'Nuevo' : 'Oferta';
    return `<span class="product-badge product-badge--${badge}">${label}</span>`;
  }

  function renderProductCard(product) {
    return `
      <a href="pages/producto?id=${product.id}" class="product-card">
        <div class="product-card__image-wrap">
          <img src="${product.image}" alt="${product.name}" class="product-card__image" loading="lazy">
          ${renderBadge(product.badge)}
        </div>
        <div class="product-card__info">
          <div class="product-card__header">
            <h3 class="product-card__name">${product.name}</h3>
            <span class="product-card__rating">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              ${product.rating}
            </span>
          </div>
          <p class="product-card__price">${formatPrice(product.price)}</p>
        </div>
      </a>
    `;
  }

  function renderEmptyState() {
    return `
      <div class="empty-state">
        <p>No se encontraron productos con los filtros seleccionados.</p>
        <button type="button" class="btn btn--outline" id="empty-clear-filters">Limpiar filtros</button>
      </div>
    `;
  }

  function getTotalPages(total) {
    return Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));
  }

  function renderPagination(totalPages) {
    if (totalPages <= 1) {
      els.pagination.innerHTML = '';
      return;
    }

    const pages = [];
    const current = state.currentPage;

    pages.push(current > 1 ? current - 1 : null);
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= current - 1 && i <= current + 1)) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...');
      }
    }
    pages.push(current < totalPages ? current + 1 : null);

    const uniquePages = [];
    pages.forEach((p) => {
      if (p === null) return;
      if (uniquePages[uniquePages.length - 1] !== p) uniquePages.push(p);
    });

    els.pagination.innerHTML = `
      <button type="button" class="pagination__btn" data-page="prev" ${current === 1 ? 'disabled' : ''} aria-label="Página anterior">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      ${uniquePages
        .map((p) =>
          p === '...'
            ? `<span class="pagination__ellipsis">...</span>`
            : `<button type="button" class="pagination__btn ${p === current ? 'pagination__btn--active' : ''}" data-page="${p}">${p}</button>`
        )
        .join('')}
      <button type="button" class="pagination__btn" data-page="next" ${current === totalPages ? 'disabled' : ''} aria-label="Página siguiente">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    `;
  }

  function render() {
    const filtered = getFilteredProducts();
    const totalPages = getTotalPages(filtered.length);

    if (state.currentPage > totalPages) {
      state.currentPage = totalPages;
    }

    const start = (state.currentPage - 1) * ITEMS_PER_PAGE;
    const pageItems = filtered.slice(start, start + ITEMS_PER_PAGE);

    els.productCount.textContent = `${filtered.length} producto${filtered.length !== 1 ? 's' : ''} encontrado${filtered.length !== 1 ? 's' : ''}`;

    if (pageItems.length === 0) {
      els.productGrid.innerHTML = renderEmptyState();
      document.getElementById('empty-clear-filters')?.addEventListener('click', clearAllFilters);
    } else {
      els.productGrid.innerHTML = pageItems.map(renderProductCard).join('');
    }

    renderPagination(totalPages);
  }

  function clearAllFilters() {
    state.categories.clear();
    state.sizes.clear();
    state.colors.clear();
    state.priceMin = PRICE_RANGE.min;
    state.priceMax = PRICE_RANGE.max;
    state.searchHeader = '';
    state.searchCatalog = '';
    state.sort = 'default';
    state.currentPage = 1;

    els.searchHeader.value = '';
    els.searchCatalog.value = '';
    els.sortSelect.value = 'default';
    els.priceMin.value = PRICE_RANGE.min;
    els.priceMax.value = PRICE_RANGE.max;
    updatePriceLabels();

    document.querySelectorAll('.filter-checkbox').forEach((cb) => (cb.checked = false));
    document.querySelectorAll('.size-btn').forEach((btn) => btn.classList.remove('size-btn--active'));
    document.querySelectorAll('.color-swatch').forEach((sw) => sw.classList.remove('color-swatch--active'));

    render();
  }

  function updatePriceLabels() {
    els.priceMinLabel.textContent = formatPrice(Number(els.priceMin.value));
    els.priceMaxLabel.textContent = formatPrice(Number(els.priceMax.value));
  }

  function buildCategoryFilters() {
    els.categoryFilters.innerHTML = CATEGORY_OPTIONS.map(
      (cat) => `
        <label class="filter-option">
          <input type="checkbox" class="filter-checkbox" data-filter="category" value="${cat.id}">
          <span>${cat.label}</span>
        </label>
      `
    ).join('');
  }

  function buildSizeFilters() {
    const allSizes = [...new Set(PRODUCTS.flatMap((p) => p.sizes))].sort((a, b) => a - b);
    els.sizeFilters.innerHTML = allSizes
      .map(
        (size) => `
          <button type="button" class="size-btn" data-filter="size" data-value="${size}">${size}</button>
        `
      )
      .join('');
  }

  function buildColorFilters() {
    const usedColors = [...new Set(PRODUCTS.flatMap((p) => p.colors))];
    const colors = COLOR_OPTIONS.filter((c) => usedColors.includes(c.id));

    els.colorFilters.innerHTML = colors
      .map(
        (color) => `
          <button
            type="button"
            class="color-swatch"
            data-filter="color"
            data-value="${color.id}"
            style="--swatch-color: ${color.hex}"
            title="${color.label}"
            aria-label="${color.label}"
          ></button>
        `
      )
      .join('');
  }

  function initAccordions() {
    document.querySelectorAll('.filter-group__toggle').forEach((toggle) => {
      toggle.addEventListener('click', () => {
        const group = toggle.closest('.filter-group');
        const isOpen = group.classList.toggle('filter-group--open');
        toggle.setAttribute('aria-expanded', isOpen);
      });
    });
  }

  function initFilters() {
    buildCategoryFilters();
    buildSizeFilters();
    buildColorFilters();

    els.categoryFilters.addEventListener('change', (e) => {
      const cb = e.target.closest('.filter-checkbox');
      if (!cb) return;
      const value = cb.value;
      if (cb.checked) state.categories.add(value);
      else state.categories.delete(value);
      state.currentPage = 1;
      render();
    });

    els.sizeFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.size-btn');
      if (!btn) return;
      const value = Number(btn.dataset.value);
      btn.classList.toggle('size-btn--active');
      if (state.sizes.has(value)) state.sizes.delete(value);
      else state.sizes.add(value);
      state.currentPage = 1;
      render();
    });

    els.colorFilters.addEventListener('click', (e) => {
      const sw = e.target.closest('.color-swatch');
      if (!sw) return;
      const value = sw.dataset.value;
      sw.classList.toggle('color-swatch--active');
      if (state.colors.has(value)) state.colors.delete(value);
      else state.colors.add(value);
      state.currentPage = 1;
      render();
    });

    els.priceMin.addEventListener('input', () => {
      let min = Number(els.priceMin.value);
      let max = Number(els.priceMax.value);
      if (min > max) {
        els.priceMin.value = max;
        min = max;
      }
      state.priceMin = min;
      updatePriceLabels();
      state.currentPage = 1;
      render();
    });

    els.priceMax.addEventListener('input', () => {
      let min = Number(els.priceMin.value);
      let max = Number(els.priceMax.value);
      if (max < min) {
        els.priceMax.value = min;
        max = min;
      }
      state.priceMax = max;
      updatePriceLabels();
      state.currentPage = 1;
      render();
    });

    els.clearFilters?.addEventListener('click', clearAllFilters);
  }

  function initSearch() {
    let headerTimeout;
    let catalogTimeout;

    els.searchHeader.addEventListener('input', (e) => {
      clearTimeout(headerTimeout);
      headerTimeout = setTimeout(() => {
        state.searchHeader = e.target.value;
        state.currentPage = 1;
        render();
      }, 200);
    });

    els.searchCatalog.addEventListener('input', (e) => {
      clearTimeout(catalogTimeout);
      catalogTimeout = setTimeout(() => {
        state.searchCatalog = e.target.value;
        state.currentPage = 1;
        render();
      }, 200);
    });
  }

  function initSort() {
    els.sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      state.currentPage = 1;
      render();
    });
  }

  function initPagination() {
    els.pagination.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-page]');
      if (!btn || btn.disabled) return;

      const filtered = getFilteredProducts();
      const totalPages = getTotalPages(filtered.length);
      const page = btn.dataset.page;

      if (page === 'prev') state.currentPage = Math.max(1, state.currentPage - 1);
      else if (page === 'next') state.currentPage = Math.min(totalPages, state.currentPage + 1);
      else state.currentPage = Number(page);

      render();
      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function initHeroCTA() {
    document.getElementById('btn-ver-coleccion')?.addEventListener('click', () => {
      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('btn-comprar-ahora')?.addEventListener('click', () => {
      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  function init() {
    els.priceMin.min = PRICE_RANGE.min;
    els.priceMin.max = PRICE_RANGE.max;
    els.priceMin.value = PRICE_RANGE.min;
    els.priceMax.min = PRICE_RANGE.min;
    els.priceMax.max = PRICE_RANGE.max;
    els.priceMax.value = PRICE_RANGE.max;
    updatePriceLabels();

    initAccordions();
    initFilters();
    initSearch();
    initSort();
    initPagination();
    initHeroCTA();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
