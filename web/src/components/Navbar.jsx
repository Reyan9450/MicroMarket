import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between">
      <Link to="/" className="text-2xl font-bold text-indigo-600">
        Micro Marketplace
      </Link>

      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <Link to="/products" className="text-gray-700 font-medium">
              Products
            </Link>
            <span className="text-gray-600">{user.email}</span>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-gray-700 font-medium">
              Login
            </Link>
            <Link to="/register" className="text-gray-700 font-medium">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
