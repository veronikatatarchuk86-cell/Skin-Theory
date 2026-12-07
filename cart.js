const CART_KEY = "skinTheoryCart";
const cartItems = document.querySelector("#cart-items");

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function formatPrice(price) {
  return `${price.toLocaleString("uk-UA")} ₴`;
}

function renderCart() {
  const cart = getCart();
  cartItems.innerHTML = "";

  if (!cart.length) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <h2>Кошик порожній</h2>
        <p>Додайте засоби з каталогу, щоб створити доглядову рутину.</p>
        <a class="button button-dark" href="catalog.html">Перейти до каталогу</a>
      </div>`;
  }

  cart.forEach((item) => {
    const row = document.createElement("article");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-image"></div>
      <div class="cart-item-info">
        <h2>${item.name}</h2>
        <p>${formatPrice(item.price)} за шт.</p>
        <div class="quantity-controls">
          <button type="button" data-action="decrease" aria-label="Зменшити кількість">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-action="increase" aria-label="Збільшити кількість">+</button>
        </div>
      </div>
      <div class="cart-item-end">
        <strong>${formatPrice(item.price * item.quantity)}</strong>
        <button type="button" class="cart-remove" data-action="remove">Видалити</button>
      </div>`;

    const image = row.querySelector(".cart-item-image");
    if (item.image) {
      image.innerHTML = `<img src="${item.image}" alt="${item.name}">`;
    } else {
      image.innerHTML = `<div class="catalog-bottle">${item.visual}</div>`;
    }

    row.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => changeQuantity(item.id, button.dataset.action));
    });
    cartItems.appendChild(row);
  });

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach((badge) => badge.textContent = count);
  document.querySelector("#cart-items-count").textContent = `${count} шт.`;
  document.querySelector("#cart-total").textContent = formatPrice(total);
}

function changeQuantity(id, action) {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  if (action === "increase") item.quantity += 1;
  if (action === "decrease") item.quantity -= 1;
  if (action === "remove" || item.quantity <= 0) {
    const index = cart.findIndex((entry) => entry.id === id);
    cart.splice(index, 1);
  }
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

const checkoutButton = document.querySelector(".checkout-button");
const checkoutConfirmation = document.querySelector("#checkout-confirmation");

checkoutButton.addEventListener("click", () => {
  const cart = getCart();
  if (!cart.length) return;
  localStorage.setItem(CART_KEY, JSON.stringify([]));
  renderCart();
  checkoutButton.textContent = "Замовлення оформлено";
  checkoutConfirmation.showModal();
});

renderCart();
