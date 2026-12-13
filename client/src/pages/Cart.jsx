import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { getCartId } from "../cartId";

function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const cartId = getCartId();

  // Load the cart once when the page opens
  useEffect(() => {
    fetch(`/api/cart/${cartId}`)
      .then((res) => res.json())
      .then((cart) => setItems(cart.items))
      .finally(() => setLoading(false));
  }, [cartId]);

  function updateQuantity(productId, quantity) {
    fetch(`/api/cart/${cartId}/items/${productId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity: quantity }),
    })
      .then((res) => res.json())
      .then((cart) => setItems(cart.items));
  }

  function removeItem(productId) {
    fetch(`/api/cart/${cartId}/items/${productId}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((cart) => setItems(cart.items));
  }

  function clearCart() {
    fetch(`/api/cart/${cartId}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((cart) => setItems(cart.items));
  }

  let total = 0;
  items.forEach((item) => {
    total += item.price * item.quantity;
  });

  if (loading) return <p>Loading...</p>;

  if (items.length === 0) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-4">Your Cart</h1>
        <p className="mb-4">Your cart is empty.</p>
        <RouterLink to="/" className="underline">
          Continue shopping
        </RouterLink>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      <div className="flex flex-col gap-4">
        {items.map((item) => (
          <div key={item.productId} className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
            <div role="img" aria-label={item.title} className="w-20 h-20 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url(${item.thumbnail})` }} />
            <div className="flex-1">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="price">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="px-3 py-1 bg-light-gray rounded">
                −
              </button>
              <span className="w-8 text-center">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="px-3 py-1 bg-light-gray rounded">
                +
              </button>
            </div>
            <button onClick={() => removeItem(item.productId)} className="text-primary underline ml-4">
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-white rounded-xl shadow p-4 flex items-center justify-between">
        <p className="text-xl font-bold">
          Total: <span className="price">${total.toFixed(2)}</span>
        </p>
        <div className="flex gap-4">
          <button onClick={clearCart} className="underline">
            Clear cart
          </button>
          <RouterLink to="/checkout" className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-dark-gray">
            Checkout
          </RouterLink>
        </div>
      </div>
    </div>
  );
}

export default Cart;
