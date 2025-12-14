// ===== Product Data =====
const PRODUCTS = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 1999,
    image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg"
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 2999,
    image: "https://images.pexels.com/photos/277394/pexels-photo-277394.jpeg"
  },
  {
    id: 3,
    title: "Bluetooth Speaker",
    price: 1499,
    image: "https://images.pexels.com/photos/63703/pexels-photo-63703.jpeg"
  },
  {
    id: 4,
    title: "Laptop Bag",
    price: 999,
    image: "https://images.pexels.com/photos/4068314/pexels-photo-4068314.jpeg"
  }
];

// ===== DOM Elements =====
const productList = document.getElementById("productList");
const cartCount = document.getElementById("cartCount");
const searchInput = document.getElementById("search");

// ===== Cart State =====
let cart = getCartFromStorage();

// ===== Init =====
updateCartCount();
renderProducts(PRODUCTS);
handleSearch();

// ===== Functions =====

// Get cart from localStorage
function getCartFromStorage() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Save cart to localStorage
function saveCartToStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Update cart count UI
function updateCartCount() {
  cartCount.innerText = cart.length;
}

// Create single product card HTML
function createProductCard(product) {
  return `
    <div class="card">
      <img src="${product.image}" alt="${product.title}" />
      <h3>${product.title}</h3>
      <p>Price: ₹${product.price}</p>
      <button onclick="addToCart(${product.id})">
        Add to Cart
      </button>
    </div>
  `;
}

// Render product list
function renderProducts(products) {
  productList.innerHTML = products
    .map(createProductCard)
    .join("");
}

// Add product to cart
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  cart.push(product);
  saveCartToStorage();
  updateCartCount();
  showAlert("Item added to cart 🛒");
}

// Search functionality
function handleSearch() {
  searchInput.addEventListener("input", function () {
    const value = this.value.toLowerCase();

    if (!value) {
      renderProducts(PRODUCTS);
      return;
    }

    const filteredProducts = PRODUCTS.filter(product =>
      product.title.toLowerCase().includes(value)
    );

    renderProducts(filteredProducts);
  });
}

// Simple alert function
function showAlert(message) {
  alert(message);
}
const cartItemsDiv = document.getElementById("cartItems");
const totalPriceSpan = document.getElementById("totalPrice");

// INIT
renderCart();

// Render Cart
function renderCart() {
  cartItemsDiv.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Cart is empty</p>";
    totalPriceSpan.innerText = 0;
    return;
  }

  cart.forEach((item, index) => {
    total += item.price;

    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <span>${item.title} - ₹${item.price}</span>
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
  });

  totalPriceSpan.innerText = total;
}

// Remove Item
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCartToStorage();
  updateCartCount();
  renderCart();
}

// Update addToCart function
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  cart.push(product);
  saveCartToStorage();
  updateCartCount();
  renderCart();
}
