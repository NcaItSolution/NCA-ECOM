import React from 'react';
import { Minus, Plus, Trash2, Heart } from 'lucide-react';
import { CartItem as CartItemType } from '../types';
import { useCart } from '../context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-center space-x-4 bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100">
      <img
        src={item.product.image}
        alt={item.product.name}
        className="w-24 h-24 object-cover rounded-lg shadow-sm"
      />
      
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900 mb-1">{item.product.name}</h3>
        <p className="text-sm text-blue-600 bg-blue-50 px-2 py-1 rounded-full inline-block mb-2">
          {item.product.category}
        </p>
        <p className="text-xl font-bold text-gray-900">${item.product.price}</p>
      </div>

      <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-1">
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
          className="p-2 rounded-lg bg-white hover:bg-red-50 hover:text-red-600 transition-colors shadow-sm"
        >
          <Minus className="h-4 w-4" />
        </button>
        
        <span className="w-12 text-center font-bold text-lg bg-white px-3 py-2 rounded-lg">
          {item.quantity}
        </span>
        
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
          className="p-2 rounded-lg bg-white hover:bg-green-50 hover:text-green-600 transition-colors shadow-sm"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-col items-end space-y-3">
        <span className="font-bold text-xl text-gray-900">
          ${(item.product.price * item.quantity).toFixed(2)}
        </span>
        <div className="flex space-x-2">
          <button
            onClick={() => {/* Add to wishlist */}}
            className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50"
            title="Save for later"
          >
            <Heart className="h-4 w-4" />
          </button>
          <button
            onClick={() => removeFromCart(item.product.id)}
            className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50"
            title="Remove from cart"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;