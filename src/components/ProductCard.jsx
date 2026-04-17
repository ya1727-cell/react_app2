import { Button } from "@/components/ui/button.jsx";
import { Link } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/cartSlice';
import { useLanguage } from "@/context/LanguageContext";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { lang } = useLanguage();
  const isOutOfStock = product.stock === 0;

  const handleAddToCart = (e) => {
    e.preventDefault(); 
    dispatch(addToCart(product));
  };

  return (
    <div className="border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow bg-white flex flex-col justify-between text-black">
      <Link to={`/product/${product.id}`}>
        <div className="relative mb-3 text-center">
          <img src={product.thumbnail} className="w-full h-48 object-contain" alt={product.title} />
          <span className={`absolute top-0 right-0 px-2 py-1 text-xs font-bold rounded ${isOutOfStock ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}`}>
            {isOutOfStock ? (lang === 'en' ? 'Out of stock' : 'نفذت الكمية') : (lang === 'en' ? 'In stock' : 'متوفر')}
          </span>
        </div>
        <h2 className="text-md font-semibold line-clamp-1">{product.title}</h2>
        <p className="text-blue-600 font-bold mt-1">${product.price}</p>
      </Link>

      <div className="mt-3">
        <Button 
          className="w-full" 
          variant={isOutOfStock ? "secondary" : "default"} 
          disabled={isOutOfStock}
          onClick={handleAddToCart}
        >
          {isOutOfStock ? (lang === 'en' ? "Unavailable" : "غير متوفر") : (lang === 'en' ? "Add to Cart" : "أضف للسلة")}
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;