import React, { useState } from 'react';
import { ShoppingBag, Search, ChevronDown, Package } from 'lucide-react';
import { formatPrice, formatDate } from '@/utils/formatters';
import Button from '@/components/common/Button';

// Mock data
const mockOrders = [
  { 
    id: 'NTH-X7V9-2M1', 
    date: '2024-05-18T10:30:00Z', 
    items: [
      { name: 'iPhone 15 Pro Max', qty: 1, price: 1199.99, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=100&h=100&fit=crop' },
      { name: 'Anker USB-C Hub', qty: 1, price: 49.99, image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=100&h=100&fit=crop' }
    ], 
    total: 1295.99, 
    status: 'Shipped', 
    color: 'indigo',
    tracking: 'TRK-987654321'
  },
  { 
    id: 'NTH-P4L2-9K8', 
    date: '2024-04-22T14:15:00Z', 
    items: [
      { name: 'AirPods Pro 2nd Gen', qty: 1, price: 249.99, image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=100&h=100&fit=crop' }
    ], 
    total: 249.99, 
    status: 'Delivered', 
    color: 'emerald',
    tracking: 'TRK-123456789'
  },
  { 
    id: 'NTH-W1B5-7R3', 
    date: '2024-03-10T09:45:00Z', 
    items: [
      { name: 'Logitech MX Master 3S', qty: 2, price: 99.99, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100&h=100&fit=crop' },
      { name: 'Sony WH-1000XM5', qty: 1, price: 349.99, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100&h=100&fit=crop' }
    ], 
    total: 549.97, 
    status: 'Delivered', 
    color: 'emerald',
    tracking: 'TRK-456789123'
  },
  { 
    id: 'NTH-L9J3-4C2', 
    date: '2024-05-20T08:20:00Z', 
    items: [
      { name: 'MacBook Pro 16" M3 Max', qty: 1, price: 3499.99, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100&h=100&fit=crop' }
    ], 
    total: 3499.99, 
    status: 'Processing', 
    color: 'blue',
    tracking: null
  }
];

export default function UserOrders() {
  const [filter, setFilter] = useState('All');
  const [expandedOrder, setExpandedOrder] = useState(null);
  
  const tabs = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  
  const filteredOrders = filter === 'All' 
    ? mockOrders 
    : mockOrders.filter(order => order.status === filter);

  const toggleOrder = (id) => {
    setExpandedOrder(expandedOrder === id ? null : id);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-blue-600" /> My Orders
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">View and track all your recent orders</p>
        </div>
        
        <div className="relative w-full sm:w-64">
          <input 
            type="text" 
            placeholder="Search orders..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto scrollbar-hide gap-2 mb-6 pb-2 border-b border-slate-200 dark:border-slate-700">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-t-lg font-medium whitespace-nowrap transition-colors ${
              filter === tab 
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50 dark:bg-blue-900/10' 
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length > 0 ? (
          filteredOrders.map(order => (
            <div key={order.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
              {/* Order Header */}
              <div 
                className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                onClick={() => toggleOrder(order.id)}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-bold text-slate-900 dark:text-white">{order.id}</span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-${order.color}-100 text-${order.color}-700 dark:bg-${order.color}-900/30 dark:text-${order.color}-400`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    Placed on {formatDate(order.date)} • {order.items.length} items • Total: <span className="font-semibold text-slate-700 dark:text-slate-300">{formatPrice(order.total)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
                    {expandedOrder === order.id ? 'Hide Details' : 'View Details'}
                  </Button>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${expandedOrder === order.id ? 'rotate-180' : ''}`} />
                </div>
              </div>

              {/* Order Details (Expanded) */}
              {expandedOrder === order.id && (
                <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Items */}
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Items in this order</h4>
                      <div className="space-y-4">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex gap-4">
                            <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-slate-200 dark:bg-slate-700" />
                            <div>
                              <p className="font-medium text-slate-900 dark:text-white">{item.name}</p>
                              <p className="text-sm text-slate-500">Qty: {item.qty}</p>
                              <p className="font-medium text-blue-600">{formatPrice(item.price)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Info */}
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Order Summary</h4>
                        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700 text-sm">
                          <div className="flex justify-between mb-1"><span className="text-slate-500">Subtotal</span><span>{formatPrice(order.total - order.total * 0.08 - 9.99)}</span></div>
                          <div className="flex justify-between mb-1"><span className="text-slate-500">Shipping</span><span>{formatPrice(9.99)}</span></div>
                          <div className="flex justify-between mb-3"><span className="text-slate-500">Tax</span><span>{formatPrice(order.total * 0.08)}</span></div>
                          <div className="flex justify-between font-bold text-base border-t border-slate-100 dark:border-slate-700 pt-2 text-slate-900 dark:text-white"><span>Total</span><span>{formatPrice(order.total)}</span></div>
                        </div>
                      </div>
                      
                      {order.tracking && (
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Tracking</h4>
                          <div className="flex items-center gap-2 text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 p-3 rounded-lg border border-blue-100 dark:border-blue-800/50">
                            <Package className="w-4 h-4" />
                            <span>Tracking Number: <strong>{order.tracking}</strong></span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No orders found</h3>
            <p className="text-slate-500 dark:text-slate-400">You don't have any orders matching the "{filter}" filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
