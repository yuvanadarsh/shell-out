import { NavLink } from "react-router-dom";

function Navbar() {
  const linkClass = ({ isActive }) => (isActive ? "font-bold underline" : "hover:underline");

  return (
    <nav className="bg-primary text-white">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <NavLink to="/" className="text-2xl font-bold">
          🐢 Shell Out
        </NavLink>
        <div className="flex gap-6">
          <NavLink to="/" end className={linkClass}>
            Shop
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart
          </NavLink>
          <NavLink to="/orders" className={linkClass}>
            Orders
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
