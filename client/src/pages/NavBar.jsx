import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-[#2f6b3a] text-white">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold">
          🐢 Shell Out
        </Link>
        <div className="flex gap-6">
          <Link to="/" className="hover:underline">
            Shop
          </Link>
          <Link to="/cart" className="hover:underline">
            Cart
          </Link>
          <Link to="/orders" className="hover:underline">
            Orders
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
