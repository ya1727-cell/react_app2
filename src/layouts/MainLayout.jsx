import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useThemeStore } from "../store/useThemeStore"; 

export default function MainLayout() {
  const { theme } = useThemeStore();

  return (
    <div className={theme === 'dark' ? 'bg-slate-900 text-white min-h-screen' : 'bg-white text-black min-h-screen'}>
      <Navbar /> 
      <main className="container mx-auto p-6">
        <Outlet /> 
      </main>
    </div>
  );
}