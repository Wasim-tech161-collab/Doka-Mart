import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import navigation hook
import { useCart } from '../context/CartContext';
import { Minus, Plus, X, ArrowLeft, Shield } from 'lucide-react';

const Cart = ({ navigateToStore }) => {
  const { cart, addToCart, removeFromCart } = useCart();
  const navigate = useNavigate(); // 2. Initialize navigation

  // Calculate global values dynamically
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // 3. Handle navigation to checkout
  const handleProceed = () => {
    navigate('/checkout'); 
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 text-gray-100 min-h-screen">
      
      {/* Back to Store button */}
      <button 
        onClick={navigateToStore}
        className="flex items-center gap-1.5 mb-6 text-xs font-semibold text-gray-400 hover:text-orange-500 transition-colors focus:outline-none"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Store
      </button>

      <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-8">
        Shopping Cart ({totalItems})
      </h1>

      {cart.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Cart Item List */}
          <div className="lg:col-span-7 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4 bg-[#111827] border border-gray-800/60 rounded-xl p-4 shadow-xl">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-lg p-2 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs sm:text-sm font-extrabold text-white truncate">{item.name}</h3>
                  <p className="text-xs font-bold text-orange-500 mt-1">₹{item.price?.toLocaleString()}.00</p>
                </div>
                <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
                  <div className="flex items-center bg-[#0d131f] border border-gray-800 rounded-full px-1 py-0.5">
                    <button onClick={() => removeFromCart(item.id, false)} className="p-1 text-gray-400 hover:text-orange-500 transition-colors"><Minus className="w-3 h-3" /></button>
                    <span className="text-xs font-bold px-2.5 text-gray-200">{item.quantity}</span>
                    <button onClick={() => addToCart(item)} className="p-1 text-gray-400 hover:text-orange-500 transition-colors"><Plus className="w-3 h-3" /></button>
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-white min-w-[75px] text-right tracking-wide">
                    ₹{(item.price * item.quantity).toLocaleString()}.00
                  </div>
                  <button onClick={() => removeFromCart(item.id, true)} className="p-1.5 bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 rounded-lg text-gray-500 hover:text-red-400 transition-all"><X className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5 bg-[#111827] border border-gray-800/80 rounded-xl p-5 sm:p-6 shadow-2xl">
            <h2 className="text-base font-black text-white uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="text-orange-500">₹</span> Order Total
            </h2>
            <div className="space-y-3 text-xs font-semibold text-gray-400 border-b border-gray-800/80 pb-4 mb-4">
              <div className="flex justify-between"><span>Subtotal:</span><span className="text-gray-200">₹{subtotal.toLocaleString()}.00</span></div>
              <div className="flex justify-between items-center"><span>Shipping (Express):</span><span className="text-emerald-500 font-bold">Free</span></div>
            </div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm font-extrabold text-white">Estimated Total:</span>
              <span className="text-lg font-black text-orange-500 tracking-wide">₹{subtotal.toLocaleString()}.00</span>
            </div>
            
            {/* 4. Updated Button */}
            <button 
              onClick={handleProceed}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-orange-600 hover:bg-orange-500 active:scale-[0.99] py-3 text-xs font-bold tracking-widest text-white uppercase transition-all duration-200 shadow-xl shadow-orange-600/10 focus:outline-none"
            >
              <Shield className="w-3.5 h-3.5 fill-white/10 text-white" />
              PROCEED SECURELY
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-[#111827] border border-gray-800/60 rounded-2xl">
          <p className="text-gray-400 font-medium text-sm mb-4">Your shopping basket is completely empty.</p>
          <button onClick={navigateToStore} className="text-xs bg-gray-800 hover:bg-gray-700 text-orange-500 font-bold px-5 py-2.5 rounded-xl border border-gray-700 transition-all">Explore Electronic Items</button>
        </div>
      )}
    </div>
  );
};

export default Cart;