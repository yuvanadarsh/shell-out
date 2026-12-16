import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCartId } from "../cartId";

function Checkout() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault(); // stop the form from reloading the page
    setError("");
    setSubmitting(true);

    fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cartId: getCartId(), name: name, email: email, address: address }),
    })
      .then((res) =>
        res.json().then((data) => {
          if (!res.ok) throw new Error(data.error || "Could not place order.");
          navigate("/orders");
        }),
      )
      .catch((err) => {
        setError(err.message);
        setSubmitting(false);
      });
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 flex flex-col gap-4">
        <label className="flex flex-col gap-1">
          Name
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="border rounded-lg px-3 py-2" />
        </label>

        <label className="flex flex-col gap-1">
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="border rounded-lg px-3 py-2" />
        </label>

        <label className="flex flex-col gap-1">
          Shipping address
          <textarea value={address} onChange={(e) => setAddress(e.target.value)} required rows="3" className="border rounded-lg px-3 py-2" />
        </label>

        {error && <p className="text-primary">{error}</p>}

        <button type="submit" disabled={submitting} className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-dark-gray disabled:opacity-50">
          {submitting ? "Placing order..." : "Place order"}
        </button>
      </form>
    </div>
  );
}

export default Checkout;
