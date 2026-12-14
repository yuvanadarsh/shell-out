import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { getCartId } from "../cartId";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/orders/${getCartId()}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setOrders)
      .catch(() => setError("Could not load your orders."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-primary">{error}</p>;

  if (orders.length === 0) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-4">Your Orders</h1>
        <p className="mb-4">You haven't placed any orders yet.</p>
        <RouterLink to="/" className="underline">
          Start shopping
        </RouterLink>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Your Orders</h1>

      <div className="flex flex-col gap-6">
        {orders.map((order) => (
          <div key={order._id} className="bg-white rounded-xl shadow p-6">
            <div className="flex flex-wrap justify-between gap-2 mb-4">
              <div>
                <p className="font-semibold">Order placed {new Date(order.orderedAt).toLocaleString()}</p>
                <p className="text-sm text-medium-gray">
                  Ship to {order.name}, {order.address} · {order.email}
                </p>
              </div>
              <p className="text-xl font-bold">
                Total: <span className="price">${order.total.toFixed(2)}</span>
              </p>
            </div>

            <ul className="divide-y divide-light-gray">
              {order.items.map((item) => (
                <li key={item.productId} className="py-2 flex justify-between">
                  <span>
                    {item.title} × {item.quantity}
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;
