export function getCartId() {
  let cartId = localStorage.getItem("cartId");

  if (!cartId) {
    cartId = "cart-" + Date.now() + "-" + Math.floor(Math.random() * 100000);
    localStorage.setItem("cartId", cartId);
  }

  return cartId;
}
