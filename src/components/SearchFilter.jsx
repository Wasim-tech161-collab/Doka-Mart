import React from 'react';
import { Search } from 'lucide-react';

const SearchFilter = ({ searchQuery, setSearchQuery }) => {
  return (
    <>
      {/* Outer wrapper matches Navbar grid constraints precisely */}
      <div className="w-full max-w-5xl mx-auto mt-6 mb-2 px-4">
        
        {/* Main Background Card container - tightened padding from p-5 to p-3.5 */}
        <div className="p-3.5 bg-[#0e1322] rounded-2xl shadow-xl border border-gray-800/60">
          
          {/* Inner Search Field Wrap with the focus-within Orange Ring */}
          <div className="flex items-center border border-gray-800 rounded-xl overflow-hidden bg-[#161c2e] transition duration-300 focus-within:ring-[3px] focus-within:ring-orange-600/40 focus-within:border-orange-500/50">
            
            {/* Search Glass Icon with balanced spacing */}
            <Search className="w-4 h-4 text-gray-500 ml-4 flex-shrink-0" />
            
            {/* Controlled Text Input with professional sizing */}
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search high-performance electronics by name or feature..." 
              className="w-full p-3.5 pl-3 bg-transparent text-gray-100 placeholder-gray-500 outline-none font-medium text-sm tracking-wide" 
            />

            {/* Clear Input Action Trigger */}
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white px-3 py-1.5 rounded-lg transition-colors mr-4 font-semibold flex-shrink-0"
              >
                Clear
              </button>
            )}

          </div>
        </div>

      </div>
    </>
  );
};

export default SearchFilter;