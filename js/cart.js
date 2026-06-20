(function () {
  const STORAGE_KEY = 'balashoes-cart';

  const cart = {
    items: [],
  };

  function loadCart() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) cart.items = JSON.parse(saved);
    } catch {
      cart.items = [];
    }
  }

  function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart.items));
  }

  function getCount() {
    return cart.items.reduce((total, item) => total + item.quantity, 0);
  }

  function addItem(productId) {
    const existing = cart.items.find((item) => item.id === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.items.push({ id: productId, quantity: 1 });
    }
    saveCart();
    return getCount();
  }

  function updateBadge() {
    const badge = document.getElementById('cart-badge');
    const btn = document.getElementById('cart-btn');
    if (!badge || !btn) return;

    const count = getCount();
    badge.textContent = count;

    if (count > 0) {
      badge.classList.remove('icon-btn__badge--hidden');
      badge.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-label', `Carrito de compras, ${count} artículo${count !== 1 ? 's' : ''}`);
    } else {
      badge.classList.add('icon-btn__badge--hidden');
      badge.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-label', 'Carrito de compras');
    }
  }

  loadCart();
  updateBadge();

  window.Cart = {
    addItem,
    getCount,
    updateBadge,
  };
})();
