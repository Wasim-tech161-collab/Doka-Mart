import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Store, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext'; // 1. Import the hook

const Navbar = () => {
  const navigate = useNavigate();
  const { cart } = useCart(); // 2. Read the global cart state
  
  // 3. Dynamically calculate the count
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-[#0b0f19] border-b border-gray-800/40 sticky top-0 z-50 w-full px-4 py-4 md:py-5">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-2 sm:px-4">
        
        {/* Brand Logo Section */}
        <Link 
          to="/" 
          className="flex items-center gap-2 group transition-opacity duration-200 hover:opacity-90"
        >
          <Store className="w-6 h-6 text-orange-500 stroke-[2]" />
          
          <span className="text-xl font-bold tracking-wider text-white uppercase">
            Doko <span className="text-orange-500">Mart</span>
          </span>
        </Link>

        {/* Right Side Action: Cart Button */}
        <button
          onClick={() => navigate('/cart')}
          className="relative flex items-center justify-center p-2.5 rounded-xl border border-gray-800/80 bg-[#111827]/60 hover:bg-[#1f2937]/80 text-orange-500 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-orange-500/40"
          aria-label="View Cart"
        >
          <ShoppingCart className="w-5 h-5 transition-transform duration-200 group-hover:scale-105" />
          
          {/* Now this will show your real item count automatically! */}
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-orange-600 text-white font-sans text-[10px] font-extrabold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#0b0f19] shadow-md animate-fade-in">
              {cartCount}
            </span>
          )}
        </button>

      </div>
    </nav>
  );
};

export default Navbar;