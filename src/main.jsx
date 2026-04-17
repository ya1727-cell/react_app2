import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'; 
import './index.css';


import { Provider } from 'react-redux';
import { store } from './store/store';
import { LanguageProvider } from './context/LanguageContext';
import { TooltipProvider } from '@/components/ui/tooltip';


import MainLayout from './layouts/MainLayout';
import App from './App.jsx';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Register from './pages/Register'; 
import NotFound from './pages/NotFound';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />, 
    children: [
      { 
        index: true, 
        element: <App /> 
      },
      { 
        path: "product/:id", 
        element: <ProductDetails /> 
      },
      { 
        path: "cart", 
        element: <Cart /> 
      },
      { 
        path: "register", 
        element: <Register /> 
      },
    ],
  },
  { 
    path: '*', 
    element: <NotFound /> 
  },
],{basename: '/react_app2/'});

createRoot(document.getElementById('root')).render(
  <StrictMode>
  
    <LanguageProvider> 
      <Provider store={store}>
        <TooltipProvider>
          <RouterProvider router={router} />
        </TooltipProvider>
      </Provider>
    </LanguageProvider>
  </StrictMode>
);