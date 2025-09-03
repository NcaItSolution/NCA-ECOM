import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Gift, Truck, Shield, Clock } from 'lucide-react';
import CartItem from '../components/CartItem';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

const CartPage: React.FC = () => {
  const { items, total, itemCount, clearCart } = useCart();

  // Enhanced recommendations based on cart items
  const getRecommendations = () => {
    if (items.length === 0) return products.slice(0, 6);
    
    const cartCategories = items.map(item => item.product.category);
    const cartProductIds = items.map(item => item.product.id);
    
    // Get products from same categories
    const categoryMatches = products.filter(product => 
      cartCategories.includes(product.category) && 
      !cartProductIds.includes(product.id)
    );
    
    // Get highly rated products from different categories
    const highRatedOthers = products.filter(product =>
      !cartCategories.includes(product.category) &&
      !cartProductIds.includes(product.id) &&
      product.rating >= 4.5
    );
    
    // Combine and shuffle recommendations
    const recommended = [...categoryMatches.slice(0, 4), ...highRatedOthers.slice(0, 2)]
      .sort(() => Math.random() - 0.5);
    
    return recommended.slice(0, 6);
  };

  const recommendedProducts = getRecommendations();
  const shipping = total > 50 ? 0 : 9.99;
  const tax = total * 0.08;
  const finalTotal = total + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center bg-white rounded-2xl shadow-lg p-12">
            <div className="w-32 h-32 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingBag className="h-16 w-16 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Discover our amazing products and start your shopping journey!
            </p>
            <Link
              to="/"
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Start Shopping
            </Link>
          </div>
          
          {/* Show some featured products even when cart is empty */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">You might like these</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.slice(0, 6).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            className="flex items-center text-gray-600 hover:text-blue-600 transition-colors bg-white px-4 py-2 rounded-lg shadow-sm hover:shadow-md"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Continue Shopping
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">
            Shopping Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})
          </h1>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="xl:col-span-2 space-y-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">Cart Items</h2>
              <button
                onClick={clearCart}
                className="text-red-600 hover:text-red-700 text-sm font-medium transition-colors bg-red-50 px-4 py-2 rounded-lg hover:bg-red-100"
              >
                Clear Cart
              </button>
            </div>
            
            {items.map(item => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-white p-8 rounded-xl shadow-lg h-fit border border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span className="font-semibold">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping</span>
                <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : ''}`}>
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Tax</span>
                <span className="font-semibold">${tax.toFixed(2)}</span>
              </div>
              <hr className="border-gray-200" />
              <div className="flex justify-between text-xl font-bold text-gray-900">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {total < 50 && (
              <div className="bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-lg mb-6 border border-blue-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Truck className="h-4 w-4 text-blue-600" />
                  <span className="text-blue-800 font-semibold text-sm">Almost there!</span>
                </div>
                <p className="text-blue-700 text-sm">
                  Add <span className="font-bold">${(50 - total).toFixed(2)}</span> more to get free shipping!
                </p>
                <div className="w-full bg-blue-200 rounded-full h-2 mt-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min((total / 50) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              <div className="text-center p-2">
                <Shield className="h-5 w-5 text-green-600 mx-auto mb-1" />
                <span className="text-xs text-gray-600">Secure</span>
              </div>
              <div className="text-center p-2">
                <Truck className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                <span className="text-xs text-gray-600">Fast Ship</span>
              </div>
              <div className="text-center p-2">
                <Gift className="h-5 w-5 text-purple-600 mx-auto mb-1" />
                <span className="text-xs text-gray-600">Gift Wrap</span>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 mb-4">
              Proceed to Checkout
            </button>
            
            <button className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-400 transition-colors">
              Continue Shopping
            </button>

            {/* Estimated Delivery */}
            <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="h-4 w-4 text-green-600" />
                <span className="text-green-800 font-semibold text-sm">Estimated Delivery</span>
              </div>
              <p className="text-green-700 text-sm">
                {shipping === 0 ? '2-3 business days' : '3-5 business days'}
              </p>
            </div>
          </div>
        </div>

        {/* Recommended Products */}
        {recommendedProducts.length > 0 && (
          <section className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {items.length > 0 ? 'Complete your look' : 'You might also like'}
              </h2>
              <p className="text-gray-600">
                {items.length > 0 
                  ? 'Products that go perfectly with your cart items'
                  : 'Discover more amazing products just for you'
                }
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
              {recommendedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default CartPage;