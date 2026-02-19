import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import Loader from "../components/Loader";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await API.get(`/products/${id}`);
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  if (!product) return <Loader />;

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white rounded-2xl shadow-lg">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-96 object-cover rounded-xl"
      />
      <h1 className="text-3xl font-bold mt-4">{product.title}</h1>
      <p className="text-2xl text-indigo-600 font-semibold mt-2">
        ₹{product.price}
      </p>
      <p className="mt-4 text-gray-700">{product.description}</p>
    </div>
  );
};

export default ProductDetail;
