import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col">
      <img src={product.thumbnail} alt={product.title} className="h-40 w-full object-contain mb-3" />
      <h3 className="font-semibold mb-1">{product.title}</h3>
      <p className="text-sm text-gray-500 mb-2 capitalize">{product.category}</p>
      <div className="mt-auto flex items-center justify-between">
        <span className="price">${product.price.toFixed(2)}</span>
        <span className="text-sm">⭐ {product.rating}</span>
      </div>
    </Link>
  );
}

export default ProductCard;
