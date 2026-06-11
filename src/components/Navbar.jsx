import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Store, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { cart } = useCart();
  
  // Calculate total items in cart
  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <nav className="bg-[#0b0f19] border-b border-gray-800/40 sticky top-0 z-50 w-full px-4 py-4 md:py-5">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-2 sm:px-4">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition">
          <Store className="w-6 h-6 text-orange-500" />
          <span className="text-xl font-bold tracking-wider text-white uppercase">
            Doko <span className="text-orange-500">Mart</span>
          </span>
        </Link>

        {/* Navigation Links & Cart */}
        <div className="flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-gray-300 hover:text-orange-500 transition">Shop</Link>
          <Link to="/contact" className="text-sm font-medium text-gray-300 hover:text-orange-500 transition">Contact</Link>
          
          <button
            onClick={() => navigate('/cart')}
            className="relative p-2.5 rounded-xl border border-gray-800 bg-[#111827] hover:bg-[#1f2937] text-orange-500 transition-all"
            aria-label="View Cart"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-orange-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#0b0f19]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;