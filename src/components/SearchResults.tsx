import React from 'react';
import { Search, X } from 'lucide-react';
import ProductCard from './ProductCard';
import { Product } from '../types';

interface SearchResultsProps {
  query: string;
  results: Product[];
  onClearSearch: () => void;
}

const SearchResults: React.FC<SearchResultsProps> = ({ query, results, onClearSearch }) => {
  return (
    <div className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Search className="h-6 w-6 text-blue-600" />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Search Results for "{query}"
              </h2>
              <p className="text-gray-600">
                {results.length} {results.length === 1 ? 'product' : 'products'} found
              </p>
            </div>
          </div>
          <button
            onClick={onClearSearch}
            className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
          >
            <X className="h-5 w-5" />
            <span>Clear Search</span>
          </button>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600 mb-6">
              We couldn't find any products matching "{query}". Try different keywords or browse our categories.
            </p>
            <button
              onClick={onClearSearch}
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
            >
              Browse All Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;