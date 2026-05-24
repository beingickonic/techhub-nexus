import React from 'react';
import { DollarSign, ShoppingBag, Users, Package, TrendingUp, TrendingDown, Eye } from 'lucide-react';
import { formatPrice, formatDateShort } from '@/utils/formatters';
import Button from '@/components/common/Button';

// Mock data
const recentOrders = [
  { id: 'NTH-X7V9-2M1', customer: 'John Doe', items: 2, total: 1295.99, status: 'Shipped', color: 'indigo', date: '2024-05-18' },
  { id: 'NTH-P4L2-9K8', customer: 'Jane Smith', items: 1, total: 249.99, status: 'Processing', color: 'blue', date: '2024-05-20' },
  { id: 'NTH-W1B5-7R3', customer: 'Alex Johnson', items: 3, total: 549.97, status: 'Pending', color: 'amber', date: '2024-05-21' },
  { id: 'NTH-L9J3-4C2', customer: 'Sarah Connor', items: 1, total: 3499.99, status: 'Delivered', color: 'emerald', date: '2024-05-15' },
  { id: 'NTH-K8M1-2P4', customer: 'Michael T.', items: 4, total: 899.50, status: 'Cancelled', color: 'red', date: '2024-05-19' }
];

const topProducts = [
  { name: 'iPhone 15 Pro Max', sales: 124, revenue: 148798.76, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=100&h=100&fit=crop' },
  { name: 'Sony WH-1000XM5', sales: 98, revenue: 34299.02, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100&h=100&fit=crop' },
  { name: 'AirPods Pro 2nd Gen', sales: 156, revenue: 38998.44, image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=100&h=100&fit=crop' },
  { name: 'Dell XPS 15', sales: 45, revenue: 80999.55, image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=100&h=100&fit=crop' }
];

export default function AdminDashboard() {
  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400">{currentDate}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Export Report</Button>
          <Button variant="primary" size="sm">Add Product</Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
            <div className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-md">
              <TrendingUp className="w-4 h-4 mr-1" /> +12.5%
            </div>
          </div>
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Revenue</h3>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{formatPrice(128430)}</p>
          <p className="text-xs text-slate-400 mt-2">vs last month</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-md">
              <TrendingUp className="w-4 h-4 mr-1" /> +8.2%
            </div>
          </div>
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Orders</h3>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">1,234</p>
          <p className="text-xs text-slate-400 mt-2">vs last month</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-md">
              <TrendingUp className="w-4 h-4 mr-1" /> +15.3%
            </div>
          </div>
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Users</h3>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">5,678</p>
          <p className="text-xs text-slate-400 mt-2">vs last month</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 flex items-center justify-center">
              <Package className="w-6 h-6" />
            </div>
            <div className="flex items-center text-sm font-medium text-red-600 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-md">
              <TrendingDown className="w-4 h-4 mr-1" /> -2.4%
            </div>
          </div>
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Products</h3>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">156</p>
          <p className="text-xs text-slate-400 mt-2">12 low in stock</p>
        </div>
      </div>

      {/* Charts section (Mock) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Revenue Overview</h2>
          <div className="h-64 flex items-end justify-between gap-2 pb-6 border-b border-slate-100 dark:border-slate-700">
            {/* Mock Chart Bars */}
            {[40, 65, 45, 80, 55, 90, 75, 100, 85, 110, 95, 120].map((h, i) => (
              <div key={i} className="w-full flex flex-col justify-end h-full group">
                <div 
                  className="bg-blue-100 dark:bg-blue-900/40 rounded-t-sm w-full group-hover:bg-blue-500 transition-colors relative" 
                  style={{ height: `${h}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    ${h}k
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs text-slate-500 font-medium">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
            <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Sales by Category</h2>
          <div className="flex justify-center items-center h-48 relative">
            {/* Mock Donut Chart */}
            <div className="w-40 h-40 rounded-full border-8 border-slate-100 dark:border-slate-700 relative overflow-hidden">
              <div className="absolute inset-0 rounded-full border-[16px] border-blue-500" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)' }}></div>
              <div className="absolute inset-0 rounded-full border-[16px] border-purple-500" style={{ clipPath: 'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)' }}></div>
              <div className="absolute inset-0 rounded-full border-[16px] border-amber-500" style={{ clipPath: 'polygon(0 50%, 50% 50%, 50% 100%, 0 100%)' }}></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-2xl font-bold text-slate-900 dark:text-white">100%</span>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div><span className="text-slate-600 dark:text-slate-300">Smartphones</span></div>
              <span className="font-semibold text-slate-900 dark:text-white">45%</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-purple-500"></div><span className="text-slate-600 dark:text-slate-300">Laptops</span></div>
              <span className="font-semibold text-slate-900 dark:text-white">30%</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500"></div><span className="text-slate-600 dark:text-slate-300">Audio</span></div>
              <span className="font-semibold text-slate-900 dark:text-white">25%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Orders Table */}
        <div className="xl:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recent Orders</h2>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-sm">
                  <th className="px-6 py-4 font-medium">Order ID</th>
                  <th className="px-6 py-4 font-medium">Customer</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Total</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {recentOrders.map(order => (
                  <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white text-sm">{order.id}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300 text-sm">{order.customer}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300 text-sm">{formatDateShort(order.date)}</td>
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white text-sm">{formatPrice(order.total)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-${order.color}-50 text-${order.color}-700 dark:bg-${order.color}-900/20 dark:text-${order.color}-400 border border-${order.color}-200 dark:border-${order.color}-800`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-slate-400 hover:text-blue-600"><Eye className="w-5 h-5" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-700">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Top Products</h2>
          </div>
          <div className="p-6 space-y-6">
            {topProducts.map((product, i) => (
              <div key={i} className="flex items-center gap-4">
                <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover bg-slate-100" />
                <div className="flex-1 overflow-hidden">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white truncate">{product.name}</h4>
                  <p className="text-xs text-slate-500">{product.sales} units sold</p>
                </div>
                <div className="font-bold text-sm text-slate-900 dark:text-white text-right">
                  {formatPrice(product.revenue)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
