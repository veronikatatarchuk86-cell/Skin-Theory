const CART_KEY = "skinTheoryCart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach((badge) => {
    badge.textContent = count;
  });
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
}

document.querySelectorAll(".product-favorite").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    button.classList.toggle("is-active");
    button.textContent = button.classList.contains("is-active") ? "♥" : "♡";
  });
});

const filterButtons = document.querySelectorAll(".catalog-filter");
const products = document.querySelectorAll(".catalog-grid .product-card");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((entry) => entry.classList.remove("is-active"));
    button.classList.add("is-active");
    const filter = button.dataset.filter;
    let visibleCount = 0;
    products.forEach((product) => {
      const visible = filter === "all" || product.dataset.category === filter;
      product.classList.toggle("is-hidden", !visible);
      if (visible) visibleCount++;
    });
    document.querySelector(".catalog-empty").style.display = visibleCount ? "none" : "block";
  });
});

const productModal = document.querySelector("#product-modal");
const modalImage = productModal.querySelector(".product-modal-image");
const modalName = productModal.querySelector("#product-modal-name");
const modalDescription = productModal.querySelector("#product-modal-description");
const modalPrice = productModal.querySelector("#product-modal-price");
const orderButton = productModal.querySelector(".product-order");
let selectedProduct = null;

products.forEach((card) => {
  card.addEventListener("click", () => {
    const image = card.dataset.image;
    const visual = card.dataset.visual;
    selectedProduct = {
      id: card.dataset.id,
      name: card.dataset.name,
      price: Number(card.dataset.price),
      description: card.dataset.description,
      image: image || "",
      visual: visual || ""
    };

    modalImage.innerHTML = "";
    if (image) {
      const img = document.createElement("img");
      img.src = image;
      img.alt = selectedProduct.name;
      modalImage.appendChild(img);
    } else {
      const bottle = document.createElement("div");
      bottle.className = "catalog-bottle";
      bottle.innerHTML = visual;
      modalImage.appendChild(bottle);
    }

    modalName.textContent = selectedProduct.name;
    modalDescription.textContent = selectedProduct.description;
    modalPrice.textContent = `${selectedProduct.price} ₴`;
    orderButton.textContent = "Замовити";
    productModal.showModal();
  });
});

orderButton.addEventListener("click", () => {
  if (!selectedProduct) return;
  addToCart(selectedProduct);
  orderButton.textContent = "Додано в кошик";
});

productModal.querySelector(".product-modal-close").addEventListener("click", () => productModal.close());
productModal.addEventListener("click", (event) => {
  if (event.target === productModal) productModal.close();
});

updateCartCount();
