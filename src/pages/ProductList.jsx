import React, { useState } from 'react';
import { useCart } from '../context/CartContext'; 
import ProductCard from '../components/ProductCard';
import SearchFilter from '../components/SearchFilter';
import CategoryFilter from '../components/CategoryFilter';
import { Flame, ChevronLeft, ShoppingCart, Zap } from 'lucide-react';

const ProductList = () => {
  const { products } = useCart(); 
  
  // State configurations
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null); 

  // Multi-tier filtering logic
  const filteredProducts = (products || []).filter(product => {
    const matchesSearch = (product?.name || '')
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
      
    const matchesCategory = selectedCategory === 'All' || product?.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  // --- VIEW 1: COMPACT SINGLE PRODUCT DETAILS SCREEN ---
  if (selectedProduct) {
    return (
      // Reduced layout wrapper boundary container to max-w-4xl for a tighter fit
      <div className="w-full max-w-4xl mx-auto px-4 py-4 text-gray-100 min-h-screen flex flex-col justify-start">
        
        {/* Main Card Container with tighter padding (p-5 sm:p-7) */}
        <div className="w-full bg-[#111827] rounded-xl border border-gray-800/60 p-5 sm:p-7 shadow-2xl">
          
          {/* Back Action Trigger Button row - compressed margin */}
          <button 
            onClick={() => setSelectedProduct(null)}
            className="flex items-center gap-1.5 mb-5 text-[11px] font-semibold text-gray-400 hover:text-orange-500 transition-colors duration-200 focus:outline-none"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Back to All Products
          </button>

          {/* Core Product Information Split Section Grid with optimized gaps */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
            
            {/* Left Column: Resized Compact White Image Canvas (Takes 5 out of 12 columns) */}
            <div className="md:col-span-5 flex items-center justify-center bg-white rounded-lg p-5 aspect-square max-w-[280px] w-full mx-auto shadow-md">
              <img 
                src={selectedProduct.image || "https://via.placeholder.com/400"} 
                alt={selectedProduct.name} 
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {/* Right Column: Content Details Panel (Takes 7 out of 12 columns) */}
            <div className="md:col-span-7 flex flex-col justify-start">
              
              {/* Product Heading Title String - Tighter formatting */}
              <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight mb-1">
                {selectedProduct.name}
              </h1>

              {/* Currency Tag Pricing Metrics Label - Balanced layout scale */}
              <div className="text-xl font-extrabold text-orange-500 mb-4 tracking-wide">
                ₹{selectedProduct.price?.toLocaleString()}.00
              </div>

              {/* Product Overview Heading Row */}
              <div className="flex items-center gap-1.5 text-xs font-bold text-gray-200 border-b border-gray-800 pb-1.5 mb-2.5">
                <Zap className="w-3.5 h-3.5 text-orange-500 fill-orange-500/20" />
                <span>Product Overview</span>
              </div>

              {/* Core Description Text Block - Smaller text font dimension footprint */}
              <p className="text-xs text-gray-400 leading-relaxed font-normal mb-4">
                {selectedProduct.description || "The ultimate smartphone experience with a 108MP camera and all-day battery life."}
              </p>

              {/* Tighter Specs Panel with subtle padding parameters */}
              <div className="w-full bg-[#0d131f]/60 border border-gray-800/60 rounded-lg p-3 mb-5 flex flex-col gap-2.5">
                <div className="flex items-start gap-2 text-[11px] font-semibold text-gray-300">
                  <Zap className="w-3 h-3 text-orange-500 mt-0.5 flex-shrink-0" />
                  <span>High-Quality, Professional Grade Materials</span>
                </div>
                <div className="flex items-start gap-2 text-[11px] font-semibold text-gray-300">
                  <Zap className="w-3 h-3 text-orange-500 mt-0.5 flex-shrink-0" />
                  <span>Comprehensive 1-Year Manufacturer Warranty</span>
                </div>
                <div className="flex items-start gap-2 text-[11px] font-semibold text-gray-300">
                  <Zap className="w-3 h-3 text-orange-500 mt-0.5 flex-shrink-0" />
                  <span>Immediate Shipping for In-Stock Items</span>
                </div>
                <div className="flex items-start gap-2 text-[11px] font-semibold text-gray-300 border-t border-gray-800/60 pt-2">
                  <Zap className="w-3 h-3 text-orange-500 mt-0.5 flex-shrink-0" />
                  <span>Hassle-Free 7-Day Return Policy Included</span>
                </div>
              </div>

              {/* Slimmed Down Orange ADD TO CART Component CTA */}
              <button 
                onClick={() => console.log(`Added ${selectedProduct.name} to cart`)}
                className="w-full flex items-center justify-center gap-2 rounded-full bg-orange-600 hover:bg-orange-500 active:scale-[0.99] py-2.5 text-[11px] font-bold tracking-widest text-white uppercase transition-all duration-200 shadow-lg shadow-orange-600/10 focus:outline-none"
              >
                <ShoppingCart className="w-3.5 h-3.5 fill-white/10" />
                ADD TO CART
              </button>

              {/* KEEP SHOPPING Link Button - Compact text margin */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="w-full text-center mt-3 text-[10px] font-bold tracking-widest text-orange-500/80 hover:text-orange-400 uppercase transition-colors duration-200 focus:outline-none"
              >
                KEEP SHOPPING
              </button>

            </div>

          </div>
        </div>
      </div>
    );
  }

  // --- VIEW 2: STANDARD MAIN MASTER GRID LIST VIEW ---
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6">
      
      {/* 1. Search Bar Widget */}
      <SearchFilter searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* 2. Category Buttons Filter Row */}
      <CategoryFilter selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />

      {/* 3. Featured Gear Section Header Block */}
      <div className="flex items-center justify-between border-b border-gray-800 pb-4 mt-8 px-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-orange-600/10 rounded-lg border border-orange-500/20">
            <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-white uppercase">
              Featured Gear
            </h2>
            <p className="text-xs text-gray-500 hidden sm:block">
              Handpicked high-performance electronics just for you
            </p>
          </div>
        </div>

        {/* Live Dynamic Item Counter */}
        <div className="bg-gray-950 border border-gray-800 px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-inner">
          <span className="w-2 h-2 rounded-full bg-orange-500"></span>
          <span className="text-xs font-bold text-gray-300 tracking-wide">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Item' : 'Items'} Available
          </span>
        </div>
      </div>

      {/* 4. Products Grid Container Row */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6 px-4">
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              onClick={() => setSelectedProduct(product)} 
              className="cursor-pointer"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 mt-8 bg-gray-900/30 rounded-2xl border border-gray-800/80 mx-4 backdrop-blur-sm">
          <p className="text-gray-400 font-medium text-sm">
            No items match your specific search details.
          </p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
            className="mt-3 text-xs bg-gray-800 hover:bg-gray-700 text-orange-500 font-bold px-4 py-2 rounded-xl transition-all border border-gray-700"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;