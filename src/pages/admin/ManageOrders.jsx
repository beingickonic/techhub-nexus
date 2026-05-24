import React, { useState } from 'react';
import { Search, Eye, Filter, CheckCircle, Clock, XCircle, MoreVertical } from 'lucide-react';
import { formatPrice, formatDateShort } from '@/utils/formatters';
import Button from '@/components/common/Button';

// Mock data
const mockOrders = [
  { id: 'NTH-X7V9-2M1', customer: 'John Doe', email: 'john@example.com', items: 2, total: 1295.99, status: 'Shipped', date: '2024-05-18T10:30:00Z' },
  { id: 'NTH-P4L2-9K8', customer: 'Jane Smith', email: 'jane@example.com', items: 1, total: 249.99, status: 'Processing', date: '2024-05-20T14:15:00Z' },
  { id: 'NTH-W1B5-7R3', customer: 'Alex Johnson', email: 'alex@example.com', items: 3, total: 549.97, status: 'Pending', date: '2024-05-21T09:45:00Z' },
  { id: 'NTH-L9J3-4C2', customer: 'Sarah Connor', email: 'sarah@example.com', items: 1, total: 3499.99, status: 'Delivered', date: '2024-05-15T08:20:00Z' },
  { id: 'NTH-K8M1-2P4', customer: 'Michael T.', email: 'michael@example.com', items: 4, total: 899.50, status: 'Cancelled', date: '2024-05-19T11:10:00Z' },
  { id: 'NTH-J5N8-9R2', customer: 'Emily Parker', email: 'emily@example.com', items: 2, total: 150.00, status: 'Processing', date: '2024-05-21T16:30:00Z' }
];

export default function ManageOrders() {
  const [orders, setOrders] = useState(mockOrders);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          o.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'emerald';
      case 'Shipped': return 'indigo';
      case 'Processing': return 'blue';
      case 'Pending': return 'amber';
      case 'Cancelled': return 'red';
      default: return 'slate';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered': return <CheckCircle className="w-4 h-4 mr-1" />;
      case 'Shipped': return <CheckCircle className="w-4 h-4 mr-1" />;
      case 'Processing': return <Clock className="w-4 h-4 mr-1" />;
      case 'Pending': return <Clock className="w-4 h-4 mr-1" />;
      case 'Cancelled': return <XCircle className="w-4 h-4 mr-1" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Manage Orders</h1>
        <Button variant="outline">Export CSV</Button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-4 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by Order ID or Customer Name..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="w-5 h-5 text-slate-400" />
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="flex-1 md:w-48 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-sm border-b border-slate-200 dark:border-slate-700">
                <th className="px-6 py-4 font-medium">Order ID</th>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Total</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredOrders.map(order => {
                const color = getStatusColor(order.status);
                return (
                  <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white text-sm">
                      {order.id}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900 dark:text-white text-sm">{order.customer}</p>
                      <p className="text-xs text-slate-500">{order.email}</p>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300 text-sm">
                      {formatDateShort(order.date)}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900 dark:text-white text-sm">{formatPrice(order.total)}</p>
                      <p className="text-xs text-slate-500">{order.items} items</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-${color}-50 text-${color}-700 border border-${color}-200 dark:bg-${color}-900/20 dark:text-${color}-400 dark:border-${color}-800`}>
                        {getStatusIcon(order.status)}
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    No orders found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-sm text-slate-500">
          <span>Showing {filteredOrders.length} orders</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm" disabled>Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
