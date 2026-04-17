import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useSelector } from "react-redux";
import { useLanguage } from "@/context/LanguageContext";
import { useThemeStore } from "@/store/useThemeStore";
import { ShoppingCart, Languages, Moon, Sun } from "lucide-react";

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const { lang, toggleLang } = useLanguage();
  const { theme, toggleTheme } = useThemeStore();

  return (
    <div className="flex justify-between items-center p-4">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold">My Store</h1>
        <span className="text-xs text-blue-500 font-medium">
          {lang === 'en' ? 'Welcome' : 'مرحباً'}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <Link to="/register">
          <Button variant="outline">
            {lang === 'en' ? 'Register' : 'تسجيل'}
          </Button>
        </Link>
        
        <Link to="/">
          <Button variant="ghost">
            {lang === 'en' ? 'Home' : 'الرئيسية'}
          </Button>
        </Link>

        <Button variant="outline" size="sm" onClick={toggleLang} className="gap-2">
          <Languages className="w-4 h-4" />
          {lang === 'en' ? 'العربية' : 'English'}
        </Button>

        <Button variant="ghost" size="icon" onClick={toggleTheme}>
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </Button>

        <Link to="/cart">
          <Button className="relative gap-2">
            <ShoppingCart className="w-4 h-4" />
            <span>{lang === 'en' ? 'Cart' : 'السلة'}</span>
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
                {cartItems.length}
              </span>
            )}
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;