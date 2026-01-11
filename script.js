let cart = [];
let total = 0;

function addToCart(item, price) {
  cart.push({ item, price });
  total += price;
  displayCart();
}

function displayCart() {
  const cartList = document.getElementById("cart");
  cartList.innerHTML = "";

  cart.forEach(product => {
    const li = document.createElement("li");
    li.textContent = `${product.item} - KES ${product.price}`;
    cartList.appendChild(li);
  });

  document.getElementById("total").textContent = total;
}

function clearCart() {
  cart = [];
  total = 0;
  displayCart();
}

function showPayment() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  document.getElementById("payment").classList.remove("hidden");
}

function pay() {
  alert("✅ Payment Successful (Demo)");
  clearCart();
  document.getElementById("payment").classList.add("hidden");
}