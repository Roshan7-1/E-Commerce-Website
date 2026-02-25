/* ================= LOAD CART ================= */

function loadCart() {

  const container = document.getElementById("cartItems");
  const totalBox = document.getElementById("total");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (!container || !totalBox) return;

  if (cart.length === 0) {
    container.innerHTML = "<h2>Your cart is empty 😢</h2>";
    totalBox.innerHTML = "";
    updateCartCount();
    return;
  }

  let total = 0;

  container.innerHTML = cart.map((item, index) => {

    item.qty = item.qty || 1;
    total += item.price * item.qty;

    return `
      <div class="cart-item">

        <img src="${item.image}"
             onerror="this.src='https://via.placeholder.com/120'">

        <div class="cart-details">
          <h3>${item.title}</h3>
          <p>₹${item.price}</p>

          <div class="qty-box">
            <button onclick="changeQty(${index}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${index}, 1)">+</button>
          </div>

          <button onclick="removeItem(${index})">Remove</button>
        </div>

      </div>
    `;
  }).join("");

  totalBox.innerHTML = `Total: ₹${total}`;
  localStorage.setItem("orderTotal", total);

  updateCartCount();
}

/* ================= CHANGE QTY ================= */

function changeQty(index, delta) {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (!cart[index]) return;

  cart[index].qty = (cart[index].qty || 1) + delta;

  if (cart[index].qty <= 0) cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

/* ================= REMOVE ITEM ================= */

function removeItem(index) {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

/* ================= CART COUNT ================= */

function updateCartCount() {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let count = cart.reduce((sum, item) => sum + (item.qty || 1), 0);

  const cartCount = document.getElementById("cartCount");

  if (cartCount) cartCount.innerText = count;
}

/* ================= CHECKOUT ================= */

function openCheckout() {
  document.getElementById("checkoutModal").style.display = "flex";
}

/* ADDRESS → PAYMENT */

function goToPayment() {

  const name = document.getElementById("name").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const pincode = document.getElementById("pincode").value.trim();
  const city = document.getElementById("city").value.trim();
  const address = document.getElementById("address").value.trim();

  if (!name || !mobile || !pincode || !city || !address) {
    alert("Please fill all address fields 🚚");
    return;
  }

  document.getElementById("stepAddress").style.display = "none";
  document.getElementById("stepPayment").style.display = "block";
}

/* PLACE ORDER */

function placeOrder() {

  let method = document.querySelector('input[name="payment"]:checked');

  if (!method) {
    alert("Select payment method 💳");
    return;
  }

  let total = localStorage.getItem("orderTotal");

  localStorage.removeItem("cart");
  localStorage.removeItem("orderTotal");

  alert(`✅ Order placed successfully!\nPayment: ${method.value}\nAmount: ₹${total}`);

  window.location.href = "index.html";
}

/* CLOSE MODAL ON OUTSIDE CLICK */

window.onclick = function (e) {
  const modal = document.getElementById("checkoutModal");
  if (e.target === modal) modal.style.display = "none";
};

/* ================= INIT ================= */

document.addEventListener("DOMContentLoaded", () => {
  loadCart();
});
