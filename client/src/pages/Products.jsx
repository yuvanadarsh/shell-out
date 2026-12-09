import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

async function fetchProducts(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Request failed");
  const data = await res.json();
  return data.products;
}

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs once when the page loads
  useEffect(() => {
    fetchProducts("/api/products")
      .then(setProducts)
      .catch(() => setError("Could not load products."))
      .finally(() => setLoading(false));

    fetch("/api/products/categories")
      .then((res) => res.json())
      .then(setCategories)
      .catch(() => {});
  }, []);

  function showProducts(url) {
    setLoading(true);
    setError("");
    fetchProducts(url)
      .then(setProducts)
      .catch(() => setError("Could not load products."))
      .finally(() => setLoading(false));
  }

  function handleSearch(e) {
    e.preventDefault(); // stop the form from reloading the page
    setCategory("");
    const term = search.trim();
    showProducts(term ? `/api/products/search?q=${encodeURIComponent(term)}` : "/api/products");
  }

  function handleCategory(e) {
    const value = e.target.value;
    setCategory(value);
    setSearch("");
    showProducts(value ? `/api/products/category/${value}` : "/api/products");
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Shop</h1>

      <div className="flex flex-wrap gap-4 mb-6">
        <form onSubmit={handleSearch} className="flex gap-2 flex-1 min-w-64">
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="flex-1 border rounded-lg px-3 py-2 bg-white" />
          <button type="submit" className="bg-[#2f6b3a] text-white px-4 py-2 rounded-lg">
            Search
          </button>
        </form>

        <select value={category} onChange={handleCategory} className="border rounded-lg px-3 py-2 bg-white">
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && !error && products.length === 0 && <p>No products found.</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Products;
