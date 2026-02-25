const API = "http://localhost:5000/api";

let allProducts = [];
let filteredProducts = [];
const currentUser = "roshan"; // later from login

/* ================= LOAD PRODUCTS ================= */
async function loadProducts() {

  const container = document.getElementById("products");

  try {
    const res = await fetch(`${API}/products`);
    if (!res.ok) throw new Error("API error");

    allProducts = await res.json();
    filteredProducts = [...allProducts];

    displayProducts(filteredProducts);

  } catch {
    if (container) {
      container.innerHTML = "<h2>❌ Failed to load products</h2>";
    }
  }
}

/* ================= DISPLAY PRODUCTS ================= */
function displayProducts(products) {

  const container = document.getElementById("products");
  if (!container) return;

  if (!products.length) {
    container.innerHTML = "<h2>No products found 😢</h2>";
    return;
  }

  container.innerHTML = products.map(p => `
    <div class="product">

      <img src="${p.image}"
           loading="lazy"
           onerror="this.src='https://via.placeholder.com/220?text=No+Image'"/>

      <h3>${p.title}</h3>

      <div id="rating-${p.id}">
        ${getStars(p)}
      </div>

      <p>₹${Number(p.price || 0).toLocaleString()}</p>

      <button onclick="addToCart(${p.id})">Add to Cart</button>

    </div>
  `).join("");
}

/* ================= ⭐ GET STARS ================= */
function getStars(product) {

  const ratings = JSON.parse(localStorage.getItem("ratings")) || {};
  const data = ratings[product.id] || { total: 0, count: 0, users: {} };

  const avg = data.count
    ? data.total / data.count
    : (product.rating || 0);

  const userRated = data.users[currentUser];

  let stars = "";

  for (let i = 1; i <= 5; i++) {
    stars += `
      <span class="star ${i <= Math.round(avg) ? "filled" : ""}"
        onclick="rateProduct(${product.id}, ${i})">★</span>
    `;
  }

  return `
    <div class="rating-box">
      ${stars}
      <small>${avg.toFixed(1)} (${data.count})</small>
      ${userRated ? `<div class="your-rating">Your rating: ${userRated} ⭐</div>` : ""}
    </div>
  `;
}

/* ================= ⭐ RATE PRODUCT ================= */
function rateProduct(id, value) {

  let ratings = JSON.parse(localStorage.getItem("ratings")) || {};

  if (!ratings[id]) {
    ratings[id] = { total: 0, count: 0, users: {} };
  }

  if (ratings[id].users[currentUser]) {
    showToast("You already rated this product ⭐");
    return;
  }

  ratings[id].total += value;
  ratings[id].count++;
  ratings[id].users[currentUser] = value;

  localStorage.setItem("ratings", JSON.stringify(ratings));

  const product = allProducts.find(p => p.id === id);
  document.getElementById(`rating-${id}`).innerHTML = getStars(product);
}

/* ================= ADD TO CART ================= */
function addToCart(id) {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const product = allProducts.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) existing.qty = (existing.qty || 1) + 1;
  else cart.push({ ...product, qty: 1 });

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();
  showToast("Added to Cart ✅");
}

/* ================= CART COUNT ================= */
function updateCartCount() {

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const count = cart.reduce((sum, item) => sum + (item.qty || 1), 0);

  const cartCount = document.getElementById("cartCount");
  if (cartCount) cartCount.innerText = count;
}

/* ================= TOAST ================= */
function showToast(msg) {

  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.innerText = msg;
  toast.style.display = "block";

  toast.classList.remove("show");
  void toast.offsetWidth; // restart animation
  toast.classList.add("show");

  setTimeout(() => toast.style.display = "none", 2000);
}

/* ================= CATEGORY FILTER ================= */
function setupCategories() {

  const items = document.querySelectorAll(".categories span");

  items.forEach(item => {

    item.addEventListener("click", () => {

      items.forEach(el => item.classList.remove("active"));
      item.classList.add("active");

      const category = item.innerText.toLowerCase().trim();

      if (category === "all") {
        filteredProducts = [...allProducts];
      } else {
        filteredProducts = allProducts.filter(p =>
          p.category?.toLowerCase().trim() === category
        );
      }

      displayProducts(filteredProducts);
    });

  });

  if (items.length) items[0].classList.add("active");
}

/* ================= SEARCH ================= */
function searchProduct() {

  const value = document.getElementById("search").value.toLowerCase();

  const searched = filteredProducts.filter(p =>
    p.title.toLowerCase().includes(value)
  );

  displayProducts(searched);
}

/* ================= INIT ================= */
document.addEventListener("DOMContentLoaded", () => {

  setupCategories();
  updateCartCount();
  loadProducts();

});
