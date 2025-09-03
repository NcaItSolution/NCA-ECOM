import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, Headphones, Zap, Award, Clock } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import SearchResults from '../components/SearchResults';
import QuickView from '../components/QuickView';
import { products, categories } from '../data/products';
import { Product } from '../types';

const HomePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const searchQuery = searchParams.get('search');

  useEffect(() => {
    let filtered = products;

    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    setFilteredProducts(filtered);
  }, [searchQuery, selectedCategory]);

  const featuredProducts = products.slice(0, 4);
  const dealProducts = products.filter(p => p.originalPrice);
  const topRatedProducts = products.filter(p => p.rating >= 4.7).slice(0, 4);

  const handleClearSearch = () => {
    window.history.pushState({}, '', '/');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickView
          product={quickViewProduct}
          isOpen={!!quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}

      {/* Hero Section */}
      {!searchQuery && (
        <section className="relative text-white py-24 overflow-hidden">
  {/* Scrolling e-commerce background */}
  <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
    <div className="absolute w-[200%] h-full animate-scroll-left flex space-x-20">
      <img
        src="https://unsplash.com/photos/white-and-black-polaroid-one-step-2-instant-camera-on-white-board-KsLPTsYaqIQ"
        alt="Shopping bags"
        className="h-full object-cover rounded-xl shadow-lg opacity-70"
      />
      <img
        src="https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=1200&q=80"
        alt="Online shopping"
        className="h-full object-cover rounded-xl shadow-lg opacity-70"
      />
      <img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
        alt="Sale tag"
        className="h-full object-cover rounded-xl shadow-lg opacity-70"
      />
      <img
        src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1200&q=80"
        alt="Cart"
        className="h-full object-cover rounded-xl shadow-lg opacity-70"
      />
      {/* duplicate for infinite loop */}
      <img
        src="https://images.unsplash.com/photo-1515165562835-cf7747d3b6b5?auto=format&fit=crop&w=1200&q=80"
        alt="Shopping bags duplicate"
        className="h-full object-cover rounded-xl shadow-lg opacity-70"
      />
      <img
        src="https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=1200&q=80"
        alt="Online shopping duplicate"
        className="h-full object-cover rounded-xl shadow-lg opacity-70"
      />
    </div>
    {/* dark overlay for text readability */}
    <div className="absolute inset-0 bg-black/50"></div>
  </div>

  {/* Content */}
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
      Welcome to NCA-ECOM
    </h1>
    <p className="text-xl md:text-3xl mb-8 text-gray-200 font-light">
      Discover premium products with unbeatable quality
    </p>

    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
      <Link
        to="/products"
        className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:scale-105"
      >
        Shop Now
        <ArrowRight className="ml-2 h-5 w-5" />
      </Link>
      <Link
        to="/deals"
        className="inline-flex items-center border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-200"
      >
        <Zap className="mr-2 h-5 w-5" />
        Hot Deals
      </Link>
    </div>

    {/* Stats */}
    <div className="flex justify-center space-x-8 text-gray-200">
      <div className="text-center">
        <div className="text-2xl font-bold">10K+</div>
        <div className="text-sm">Happy Customers</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold">500+</div>
        <div className="text-sm">Premium Products</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold">24/7</div>
        <div className="text-sm">Support</div>
      </div>
    </div>
  </div>
</section>

      )}

      {/* Search Results */}
      {searchQuery && (
        <SearchResults
          query={searchQuery}
          results={filteredProducts}
          onClearSearch={handleClearSearch}
        />
      )}

      {/* Features */}
      {!searchQuery && (
        <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose NCA-ECOM?</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We're committed to providing you with the best shopping experience through premium quality, 
                exceptional service, and unbeatable value.
              </p>
            </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Truck className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Free Shipping</h3>
              <p className="text-gray-600">Free shipping on orders over $50 with fast delivery</p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Secure Payment</h3>
              <p className="text-gray-600">100% secure payment processing with encryption</p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Headphones className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">24/7 Support</h3>
              <p className="text-gray-600">Round-the-clock customer support via chat & phone</p>
            </div>
          </div>
        </div>
        </section>
      )}

      {/* Featured Products */}
      {!searchQuery && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Handpicked premium products that our customers love most
              </p>
            </div>
            <div className="flex justify-center mb-8">
              <Link
                to="/products"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium bg-blue-50 px-6 py-3 rounded-full hover:bg-blue-100 transition-colors"
              >
                View All
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Top Rated Products */}
      {!searchQuery && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="flex justify-center mb-4">
                <Award className="h-12 w-12 text-yellow-500" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Top Rated Products</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Products with the highest customer satisfaction ratings
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {topRatedProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Deals Section */}
      {!searchQuery && dealProducts.length > 0 && (
        <section className="py-20 bg-gradient-to-r from-red-50 to-pink-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-r from-red-500 to-pink-500 p-3 rounded-full">
                  <Zap className="h-8 w-8 text-white" />
                </div>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Hot Deals</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Limited time offers you don't want to miss - save up to 50% on selected items
              </p>
              <div className="flex justify-center items-center mt-4 space-x-2 text-red-600">
                <Clock className="h-4 w-4" />
                <span className="text-sm font-medium">Ends in 2 days, 14 hours</span>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {dealProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter */}
      {!searchQuery && (
        <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">Stay in the Loop</h2>
            <p className="text-gray-300 mb-8 text-lg">
              Get exclusive deals, new product alerts, and insider access to sales before anyone else
            </p>
            <form className="max-w-lg mx-auto flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email and get notified"
                className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-lg"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-gray-400 mt-4">
              Join 50,000+ subscribers. Unsubscribe anytime.
            </p>
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;