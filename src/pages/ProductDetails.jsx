import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { instance } from "../api/axiosConfig";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        
        const response = await instance.get(`/${id}`);
        setProduct(response.data);
      } catch (err) {
        console.error('Error:', err);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [id]);

  if (isLoading) return <div className="text-center py-20 text-xl">Loading details...</div>;
  if (!product) return <div className="text-center py-20 text-red-500">Product not found!</div>;

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow-sm flex flex-col md:flex-row gap-10">
      <div className="flex-1">
        <img src={product.thumbnail} alt={product.title} className="w-full rounded-xl bg-gray-50" />
      </div>
      
      <div className="flex-1 flex flex-col justify-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>
        <p className="text-gray-500 text-lg mb-6">{product.description}</p>
        <div className="text-3xl font-bold text-blue-600 mb-8">${product.price}</div>
        
        <div className="flex gap-4">
          <Button onClick={() => navigate("/")} variant="outline" className="px-8">Back</Button>
          <Button className="px-8 flex-1" disabled={product.stock === 0}>
            {product.stock > 0 ? "Buy Now" : "Out of Stock"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;