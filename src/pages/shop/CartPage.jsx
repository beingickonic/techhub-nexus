import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Trash2, Minus, Plus } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/formatters';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_COST, TAX_RATE } from '@/utils/constants';
import Button from '@/components/common/Button';

export default function CartPage() {
  const { items, cartCount, cartSubtotal, updateQuantity, removeFromCart } = useCart();
  const [promoCode, setPromoCode] = useState('');

  const shipping = cartSubtotal > FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
  const tax = cartSubtotal * TAX_RATE;
  const total = cartSubtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 px-4">
        <div className="w-32 h-32 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
          <ShoppingCart className="w-16 h-16 text-slate-300 dark:text-slate-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Your cart is empty</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8 text-center">Looks like you haven't added anything yet.</p>
        <Link to="/products">
          <Button variant="primary" size="lg">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
          Shopping Cart <span className="text-slate-400 text-xl font-normal">({cartCount} items)</span>
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items List */}
          <div className="lg:w-2/3">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="hidden sm:grid grid-cols-12 gap-4 p-6 border-b border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-500 dark:text-slate-400">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>
              
              <div className="divide-y divide-slate-200 dark:divide-slate-700">
                {items.map((item) => (
                  <div key={item.id} className="p-6 flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center">
                    <div className="col-span-6 flex items-center gap-4 w-full">
                      <div className="w-24 h-24 rounded-xl bg-slate-100 dark:bg-slate-700 overflow-hidden shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <span className="text-xs text-blue-600 font-semibold mb-1 block">{item.category}</span>
                        <Link to={`/products/${item.id}`} className="text-lg font-semibold text-slate-900 dark:text-white hover:text-blue-600 line-clamp-2">
                          {item.name}
                        </Link>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-600 text-sm flex items-center gap-1 mt-2 sm:hidden"
                        >
                          <Trash2 className="w-4 h-4" /> Remove
                        </button>
                      </div>
                    </div>
                    
                    <div className="col-span-2 text-center font-medium text-slate-900 dark:text-white hidden sm:block">
                      {formatPrice(item.price)}
                    </div>
                    
                    <div className="col-span-2 flex justify-center w-full sm:w-auto mt-4 sm:mt-0">
                      <div className="flex items-center border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 h-10 w-32">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="flex-1 flex justify-center text-slate-500 hover:text-blue-600"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-semibold text-slate-900 dark:text-white text-sm">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="flex-1 flex justify-center text-slate-500 hover:text-blue-600 disabled:opacity-50"
                          disabled={item.quantity >= item.stockCount}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="col-span-2 text-right w-full sm:w-auto flex justify-between sm:block mt-4 sm:mt-0">
                      <span className="sm:hidden font-medium text-slate-500">Total:</span>
                      <div className="font-bold text-slate-900 dark:text-white text-lg">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-400 hover:text-red-500 hidden sm:inline-block mt-2"
                      >
                        <Trash2 className="w-5 h-5 ml-auto" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-sm mb-6 pb-6 border-b border-slate-200 dark:border-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Subtotal</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Shipping</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {shipping === 0 ? <span className="text-emerald-500">Free</span> : formatPrice(shipping)}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-slate-400">
                    Add {formatPrice(FREE_SHIPPING_THRESHOLD - cartSubtotal)} more for free shipping
                  </p>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Estimated Tax (8%)</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(tax)}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center mb-8">
                <span className="text-lg font-bold text-slate-900 dark:text-white">Total</span>
                <span className="text-2xl font-bold text-blue-600">{formatPrice(total)}</span>
              </div>
              
              <div className="mb-6">
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Promo code" 
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <Button variant="outline">Apply</Button>
                </div>
              </div>
              
              <Link to="/checkout" className="block w-full">
                <Button variant="primary" size="lg" fullWidth className="mb-4">
                  Proceed to Checkout
                </Button>
              </Link>
              
              <Link to="/products" className="block text-center text-blue-600 hover:text-blue-700 font-medium text-sm">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
