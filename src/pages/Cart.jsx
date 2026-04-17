import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from '@/store/cartSlice';
import { Button } from "@/components/ui/button";
import { Trash2, ShoppingCart, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const { lang } = useLanguage();


  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  return (
    <div className="max-w-4xl mx-auto p-6 text-black">
   
      <h2 className={`text-3xl font-bold mb-8 flex items-center gap-3 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
        <ShoppingCart className="w-8 h-8 text-blue-600" />
        {lang === 'en' ? 'Your Shopping Cart' : 'سلة المشتريات الخاصة بك'}
      </h2>

      {cartItems.length === 0 ? (
    
        <div className="text-center py-20 border-2 border-dashed rounded-2xl bg-gray-50/50">
          <p className="text-gray-500 text-xl mb-4">
            {lang === 'en' ? 'Your cart is empty.' : 'سلتك فارغة حالياً.'}
          </p>
          <Link to="/">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              {lang === 'en' ? 'Back to Shop' : 'العودة للمتجر'}
            </Button>
          </Link>
        </div>
      ) : (
    
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="md:col-span-2 space-y-4">
            {cartItems.map((item, index) => (
              <div 
                key={`${item.id}-${index}`} 
                className="flex items-center gap-4 p-4 bg-white border rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <img 
                  src={item.thumbnail} 
                  alt={item.title} 
                  className="w-20 h-20 object-contain bg-gray-50 rounded-lg p-1" 
                />
                
                <div className="flex-grow">
                  <h3 className="font-bold text-gray-800 line-clamp-1">{item.title}</h3>
                  <p className="text-blue-600 font-extrabold text-lg">${item.price}</p>
                </div>

                <Button 
                  variant="destructive" 
                  size="icon" 
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>

      
          <div className="md:col-span-1">
            <div className="p-6 bg-white border rounded-2xl shadow-sm sticky top-4">
              <h3 className="text-xl font-bold border-b pb-4 mb-4">
                {lang === 'en' ? 'Order Summary' : 'ملخص الطلب'}
              </h3>
              
              <div className={`flex justify-between mb-2 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="text-gray-600">{lang === 'en' ? 'Total Items:' : 'عدد المنتجات:'}</span>
                <span className="font-bold">{cartItems.length}</span>
              </div>

              <div className={`flex justify-between text-xl font-black text-blue-700 mt-4 pt-4 border-t ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span>{lang === 'en' ? 'Total:' : 'الإجمالي:'}</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>

              <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 h-12 text-lg">
                {lang === 'en' ? 'Checkout' : 'إتمام الشراء'}
              </Button>
            </div>
          </div>
          
        </div>
      )}
    </div>
  );
}