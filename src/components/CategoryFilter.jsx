import React from 'react';
import { initialProducts } from '../data/product'; // Imports cleanly from singular product data file
import { Tag } from 'lucide-react';

// Generates an array of completely unique categories
const availableCategories = ["All", ...new Set(initialProducts.map(p => p.category))];

const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <>
      {/* Structural layout block to keep content aligned cleanly */}
      <div className="w-full max-w-5xl mx-auto mb-6 px-4">
        
        {/* Border-bottom container layout matched with custom flex spacing */}
        <div className="flex items-center gap-3 border-b border-gray-700 pb-4 overflow-x-auto scrollbar-none">
          
          {/* Corrected Tag Icon attributes with accurate syntax parameters */}
          <Tag className="w-5 h-5 text-orange-500 mt-0.5 hidden sm:block flex-shrink-0" />

          {/* Dynamic Category Map Render Loop */}
          <div className="flex items-center gap-2">
            {availableCategories.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs md:text-sm font-medium rounded-xl border transition-all duration-200 whitespace-nowrap focus:outline-none
                    ${isActive 
                      ? "bg-orange-600 border-orange-500 text-white shadow-lg shadow-orange-600/20" 
                      : "bg-gray-900 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
                    }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

        </div>
      </div>
    </>
  );
};

export default CategoryFilter;