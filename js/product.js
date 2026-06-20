(function () {
  function getProductIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('id');
    if (fromQuery) return fromQuery;

    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return null;
    if (hash.includes('=')) {
      return new URLSearchParams(hash).get('id');
    }
    return hash;
  }

  const productId = getProductIdFromUrl();
  const product = getProductById(productId);

  if (!product) {
    window.location.replace('../index#catalogo');
    return;
  }

  const state = {
    selectedColor: product.colors[0],
    selectedSize: null,
    quantity: 1,
    activeImage: 0,
  };

  const images = product.images?.length ? product.images : [product.image];
  const unavailableSizes = product.unavailableSizes || [];
  const stock = product.stock ?? 10;
  const reviewCount = product.reviewCount ?? Math.round(product.rating * 10);
  const categoryLabel = getCategoryLabel(product.category);

  const els = {
    breadcrumb: document.getElementById('breadcrumb'),
    mainImage: document.getElementById('product-main-image'),
    thumbs: document.getElementById('product-thumbs'),
    tags: document.getElementById('product-tags'),
    title: document.getElementById('product-title'),
    stars: document.getElementById('product-stars'),
    reviews: document.getElementById('product-reviews'),
    price: document.getElementById('product-price'),
    originalPrice: document.getElementById('product-original-price'),
    description: document.getElementById('product-description'),
    features: document.getElementById('product-features'),
    colorLabel: document.getElementById('product-color-label'),
    colors: document.getElementById('product-colors'),
    sizes: document.getElementById('product-sizes'),
    stock: document.getElementById('product-stock'),
    qtyValue: document.getElementById('qty-value'),
    qtyMinus: document.getElementById('qty-minus'),
    qtyPlus: document.getElementById('qty-plus'),
    btnAddCart: document.getElementById('btn-add-cart'),
    btnBuyNow: document.getElementById('btn-buy-now'),
    btnShare: document.getElementById('btn-share'),
    btnWhatsapp: document.getElementById('btn-whatsapp'),
    recommendationsSection: document.getElementById('recommendations-section'),
    recommendationsSubtitle: document.getElementById('recommendations-subtitle'),
    recommendationsGrid: document.getElementById('recommendations-grid'),
  };

  function formatPrice(value) {
    return '$' + value.toLocaleString('es-CO');
  }

  function isSizeAvailable(size) {
    return !unavailableSizes.includes(size);
  }

  function getFirstAvailableSize() {
    return product.sizes.find(isSizeAvailable) || product.sizes[0];
  }

  function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let html = '';
    for (let i = 0; i < 5; i++) {
      if (i < full) {
        html += '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
      } else if (i === full && half) {
        html += '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" opacity="0.45"/></svg>';
      } else {
        html += '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
      }
    }
    return html;
  }

  function renderBreadcrumb() {
    els.breadcrumb.innerHTML = `
      <a href="../index.html">Inicio</a>
      <span aria-hidden="true">›</span>
      <a href="../index.html#catalogo">${categoryLabel}</a>
      <span aria-hidden="true">›</span>
      <span aria-current="page">${product.name}</span>
    `;
  }

  function renderGallery() {
    els.mainImage.src = images[state.activeImage];
    els.mainImage.alt = product.name;

    els.thumbs.innerHTML = images
      .map(
        (src, index) => `
          <button
            type="button"
            class="product-gallery__thumb ${index === state.activeImage ? 'product-gallery__thumb--active' : ''}"
            data-index="${index}"
            aria-label="Ver imagen ${index + 1}"
          >
            <img src="${src.replace('w=800', 'w=120')}" alt="">
          </button>
        `
      )
      .join('');
  }

  function renderTags() {
    const tags = product.tags || ['Cuero Genuino', 'Hecho a Mano'];
    els.tags.innerHTML = tags.map((tag) => `<span class="product-tag">${tag}</span>`).join('');
  }

  function renderPricing() {
    els.price.textContent = formatPrice(product.price);
    if (product.originalPrice && product.originalPrice > product.price) {
      els.originalPrice.textContent = formatPrice(product.originalPrice);
      els.originalPrice.hidden = false;
    } else {
      els.originalPrice.hidden = true;
    }
  }

  function renderFeatures() {
    const features = product.features || ['Cuero de Exportación', 'Suela Antideslizante'];
    els.features.innerHTML = features.map((f) => `<li>${f}</li>`).join('');
  }

  function updateColorLabel() {
    els.colorLabel.textContent = getColorLabel(state.selectedColor).toUpperCase();
  }

  function renderColors() {
    els.colors.innerHTML = product.colors
      .map((colorId) => {
        const color = COLOR_OPTIONS.find((c) => c.id === colorId);
        if (!color) return '';
        const active = colorId === state.selectedColor;
        return `
          <button
            type="button"
            class="product-color-swatch ${active ? 'product-color-swatch--active' : ''}"
            data-color="${colorId}"
            style="--swatch-color: ${color.hex}"
            title="${color.label}"
            aria-label="${color.label}"
            aria-pressed="${active}"
          ></button>
        `;
      })
      .join('');
    updateColorLabel();
  }

  function renderSizes() {
    els.sizes.innerHTML = product.sizes
      .map((size) => {
        const available = isSizeAvailable(size);
        const active = size === state.selectedSize;
        return `
          <button
            type="button"
            class="product-size-btn ${active ? 'product-size-btn--active' : ''} ${!available ? 'product-size-btn--disabled' : ''}"
            data-size="${size}"
            ${!available ? 'disabled aria-disabled="true"' : ''}
            aria-pressed="${active}"
          >${size}</button>
        `;
      })
      .join('');
  }

  function updateStockLabel() {
    els.stock.textContent = `Disponible (${stock} unidades)`;
  }

  function updateQuantityDisplay() {
    els.qtyValue.textContent = state.quantity;
    els.qtyMinus.disabled = state.quantity <= 1;
    els.qtyPlus.disabled = state.quantity >= stock;
  }

  function renderRecommendationCard(item) {
    return `
      <a href="producto?id=${item.id}" class="rec-card">
        <div class="rec-card__image-wrap">
          <img src="${item.image.replace('w=800', 'w=400')}" alt="${item.name}" class="rec-card__image" loading="lazy">
        </div>
        <h3 class="rec-card__name">${item.name}</h3>
        <p class="rec-card__price">${formatPrice(item.price)}</p>
      </a>
    `;
  }

  function renderRecommendations() {
    const recommendations = getRecommendations(product, 4);

    if (recommendations.length === 0) {
      els.recommendationsSection.hidden = true;
      return;
    }

    els.recommendationsSection.hidden = false;
    els.recommendationsSubtitle.textContent = `Más ${categoryLabel.toLowerCase()} para ti.`;
    els.recommendationsGrid.innerHTML = recommendations.map(renderRecommendationCard).join('');
  }

  function addToCart() {
    if (!state.selectedSize) {
      alert('Por favor selecciona una talla.');
      return;
    }

    for (let i = 0; i < state.quantity; i++) {
      Cart.addItem(product.id);
    }
    Cart.updateBadge();

    const originalText = els.btnAddCart.textContent;
    els.btnAddCart.textContent = '¡Agregado al carrito!';
    els.btnAddCart.disabled = true;

    setTimeout(() => {
      els.btnAddCart.textContent = originalText;
      els.btnAddCart.disabled = false;
    }, 1500);
  }

  function initEvents() {
    els.thumbs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-index]');
      if (!btn) return;
      state.activeImage = Number(btn.dataset.index);
      renderGallery();
    });

    els.colors.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-color]');
      if (!btn) return;
      state.selectedColor = btn.dataset.color;
      renderColors();
    });

    els.sizes.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-size]');
      if (!btn || btn.disabled) return;
      state.selectedSize = Number(btn.dataset.size);
      renderSizes();
    });

    els.qtyMinus.addEventListener('click', () => {
      if (state.quantity > 1) {
        state.quantity -= 1;
        updateQuantityDisplay();
      }
    });

    els.qtyPlus.addEventListener('click', () => {
      if (state.quantity < stock) {
        state.quantity += 1;
        updateQuantityDisplay();
      }
    });

    els.btnAddCart.addEventListener('click', addToCart);

    els.btnBuyNow.addEventListener('click', () => {
      addToCart();
    });

    els.btnShare.addEventListener('click', async () => {
      const shareData = {
        title: product.name,
        text: `Mira ${product.name} en BalaShoes`,
        url: window.location.href,
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
        } catch {
          /* usuario canceló */
        }
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('Enlace copiado al portapapeles.');
      }
    });

    els.btnWhatsapp.href = `https://wa.me/?text=${encodeURIComponent(
      `Hola, me interesa el ${product.name} (${formatPrice(product.price)}). ¿Está disponible?`
    )}`;
  }

  function init() {
    document.title = `${product.name} — BalaShoes`;

    state.selectedSize = getFirstAvailableSize();

    renderBreadcrumb();
    renderGallery();
    renderTags();
    els.title.textContent = product.name;
    els.stars.innerHTML = renderStars(product.rating);
    els.reviews.textContent = `(${reviewCount} reseñas)`;
    renderPricing();
    els.description.textContent =
      product.description ||
      `${product.name} es un producto premium de BalaShoes, elaborado con los mejores materiales y acabados artesanales.`;
    renderFeatures();
    renderColors();
    renderSizes();
    updateStockLabel();
    updateQuantityDisplay();
    renderRecommendations();
    initEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
