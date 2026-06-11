import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// ✅ FIXED: Changed CardProvider to CartProvider (with a 't')
import { CartProvider } from './context/CartContext.jsx'; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* ✅ FIXED: Wrapped the application using the correct CartProvider tags */}
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>,
);