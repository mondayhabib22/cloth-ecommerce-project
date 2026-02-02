import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-blue-500 text-white py-4">
      <div className="max-w-6xl mx-auto px-4">
        <nav className="flex justify-between items-center">
          <Link to="/" className="text-xl font-bold">
            Outdoor Gear
          </Link>
          <ul className="flex gap-8 list-none">
            <li>
              <Link
                to="/"
                className="text-white hover:text-yellow-400 transition"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className="text-white hover:text-yellow-400 transition"
              >
                Cart ({totalItems})
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
