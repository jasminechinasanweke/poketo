const cart = document.getElementById("cart");
const overlay = document.getElementById("overlay");

// Open cart
function openCart() {
  cart.classList.remove("translate-x-full");
  overlay.classList.remove("hidden");
}

// Close cart
function closeCart() {
  cart.classList.add("translate-x-full");
  overlay.classList.add("hidden");
}

// Add item (simple demo)
function addItem(name, price) {
  alert(name + " added to cart - $" + price);
}