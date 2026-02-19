import { Link } from "react-router-dom";
import API from "../services/api";

const ProductCard = ({ product }) => {
  const handleFavorite = async () => {
    try {
      await API.post(`/favorites/${product._id}`);
      alert("Added to Favorites ❤️");
    } catch (error) {
      alert("Please login first");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-xl transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-44 w-full object-cover rounded-xl"
      />

      <h2 className="text-lg font-semibold mt-3">{product.title}</h2>
      <p className="text-indigo-600 font-bold text-xl">₹{product.price}</p>

      <div className="flex justify-between mt-4">
        <Link
          to={`/products/${product._id}`}
          className="text-blue-500 font-medium"
        >
          View Details
        </Link>

        <button
          onClick={handleFavorite}
          className="text-red-500 text-2xl hover:scale-110 transition"
        >
          ❤️
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
