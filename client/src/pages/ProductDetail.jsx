import { useEffect, useState } from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import { getCartId } from "../cartId";

function ProductDetail() {
  const { id } = useParams(); // the :id from /products/:id
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Re-runs whenever the id in the URL changes
  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setProduct)
      .catch(() => setError("Product not found."));
  }, [id]);

  function handleAddToCart() {
    fetch(`/api/cart/${getCartId()}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product.id, quantity: 1 }),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        setMessage("Added to cart! 🐢");
      })
      .catch(() => setMessage("Could not add to cart."));
  }

  if (error) return <p className="text-primary">{error}</p>;
  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <RouterLink to="/" className="text-sm underline">
        ← Back to shop
      </RouterLink>
      <div className="grid md:grid-cols-2 gap-8 mt-4 bg-white rounded-xl shadow p-6">
        <div role="img" aria-label={product.title} className="w-full h-80 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url(${product.images[0]})` }} />
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
          <p className="text-medium-gray capitalize mb-4">
            {product.category} · ⭐ {product.rating}
          </p>
          <p className="mb-4">{product.description}</p>
          <p className="price mb-6">${product.price.toFixed(2)}</p>
          <button onClick={handleAddToCart} className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-dark-gray">
            Add to cart
          </button>
          {message && <p className="mt-3">{message}</p>}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
