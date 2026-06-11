import React from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group bg-[#111827] border border-gray-800 rounded-2xl p-4 flex flex-col transition-all hover:border-orange-500/50 hover:shadow-2xl">
      {/* Container to enforce size and aspect ratio */}
      <div className="relative w-full aspect-square bg-white rounded-xl overflow-hidden mb-4 flex items-center justify-center p-2">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Product Information */}
      <div className="flex-grow">
        <h3 className="text-white font-bold text-sm mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-gray-500 text-xs mb-3 line-clamp-2">{product.description}</p>
        <p className="text-orange-500 font-black text-lg">₹{product.price.toLocaleString()}</p>
      </div>

      {/* Button */}
      <button 
        onClick={() => addToCart(product)}
        className="mt-4 w-full flex items-center justify-center gap-2 bg-gray-800 hover:bg-orange-600 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors"
      >
        <ShoppingCart size={14} /> Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;