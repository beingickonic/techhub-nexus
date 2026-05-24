import React, { useState, useMemo } from 'react';
import { AlertTriangle, Package, TrendingDown, Search, Filter, ArrowRight, CheckCircle, XCircle } from 'lucide-react';
import { formatPrice } from '@/utils/formatters';
import Button from '@/components/common/Button';
import productsData from '@/data/products.json';
import categoriesData from '@/data/categories.json';

export default function InventoryMonitoring() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');

  const filteredProducts = useMemo(() => {
    return productsData.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
      const matchesStock =
        stockFilter === 'All' ||
        (stockFilter === 'inStock' && p.stockCount >= 10) ||
        (stockFilter === 'lowStock' && p.stockCount > 0 && p.stockCount < 10) ||
        (stockFilter === 'outOfStock' && p.stockCount === 0);
      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [searchQuery, categoryFilter, stockFilter]);

  // Stats
  const stats = useMemo(() => {
    const total = productsData.length;
    const outOfStock = productsData.filter((p) => p.stockCount === 0).length;
    const lowStock = productsData.filter((p) => p.stockCount > 0 && p.stockCount < 10).length;
    const totalUnits = productsData.reduce((sum, p) => sum + p.stockCount, 0);
    return { total, outOfStock, lowStock, totalUnits };
  }, []);

  // Category stock summary
  const categoryStockSummary = useMemo(() => {
    const summary = {};
    productsData.forEach((p) => {
      if (!summary[p.category]) {
        summary[p.category] = { count: 0, totalStock: 0 };
      }
      summary[p.category].count++;
      summary[p.category].totalStock += p.stockCount;
    });
    return Object.entries(summary).sort((a, b) => a[1].totalStock - b[1].totalStock);
  }, []);

  const getStockStatus = (count) => {
    if (count === 0) return { label: 'Out of Stock', cls: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-800' };
    if (count < 10) return { label: 'Low Stock', cls: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border border-amber-200 dark:border-amber-800' };
    return { label: 'In Stock', cls: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800' };
  };

  const maxStock = Math.max(...productsData.map((p) => p.stockCount));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Inventory Monitoring</h1>
        <Button variant="outline">Generate Report</Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center">
              <Package className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Products</h3>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{stats.total}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 flex items-center justify-center">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Units</h3>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{stats.totalUnits.toLocaleString()}</p>
        </div>
        <div className="bg-amber-50 dark:bg-amber-900/10 rounded-2xl p-6 shadow-sm border border-amber-200 dark:border-amber-800/50">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 flex items-center justify-center">
              <TrendingDown className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-amber-800 dark:text-amber-500 text-sm font-medium">Low Stock Items</h3>
          <p className="text-3xl font-bold text-amber-900 dark:text-amber-400 mt-1">{stats.lowStock}</p>
        </div>
        <div className="bg-red-50 dark:bg-red-900/10 rounded-2xl p-6 shadow-sm border border-red-200 dark:border-red-800/50">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/30 text-red-600 flex items-center justify-center">
              <XCircle className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-red-800 dark:text-red-500 text-sm font-medium">Out of Stock</h3>
          <p className="text-3xl font-bold text-red-900 dark:text-red-400 mt-1">{stats.outOfStock}</p>
        </div>
      </div>

      {/* Category Stock Summary */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Stock by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {categoryStockSummary.map(([category, data]) => (
            <div key={category} className="flex items-center justify-between bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
              <div>
                <p className="font-semibold text-sm text-slate-900 dark:text-white">{category}</p>
                <p className="text-xs text-slate-500">{data.count} products</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900 dark:text-white">{data.totalStock.toLocaleString()}</p>
                <p className="text-xs text-slate-500">units</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-4 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, brand, or SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="w-5 h-5 text-slate-400 shrink-0" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="flex-1 md:w-40 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white text-sm"
          >
            <option value="All">All Categories</option>
            {categoriesData.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="flex-1 md:w-36 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white text-sm"
          >
            <option value="All">All Stock</option>
            <option value="inStock">In Stock</option>
            <option value="lowStock">Low Stock</option>
            <option value="outOfStock">Out of Stock</option>
          </select>
        </div>
      </div>

      {/* Full Inventory Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-sm border-b border-slate-200 dark:border-slate-700">
                <th className="px-6 py-4 font-medium">Product / SKU</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">Stock Level</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredProducts.map((product) => {
                const status = getStockStatus(product.stockCount);
                const barWidth = maxStock > 0 ? (product.stockCount / maxStock) * 100 : 0;
                const barColor = product.stockCount === 0 ? 'bg-red-500' : product.stockCount < 10 ? 'bg-amber-500' : 'bg-emerald-500';
                return (
                  <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover bg-slate-100 shrink-0" />
                        <div className="min-w-0">
                          <p className="font-medium text-slate-900 dark:text-white text-sm truncate">{product.name}</p>
                          <p className="text-xs text-slate-500 font-mono">{product.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300 text-sm">
                      <span className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-xs font-medium">{product.category}</span>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white text-sm">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3 min-w-[140px]">
                        <span className="text-sm font-bold text-slate-900 dark:text-white w-8 text-right">{product.stockCount}</span>
                        <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${barColor} transition-all`}
                            style={{ width: `${barWidth}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${status.cls}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {product.stockCount < 10 && (
                        <Button variant="primary" size="sm" className="whitespace-nowrap">
                          Restock <ArrowRight className="w-4 h-4 ml-1 inline" />
                        </Button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    No products found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-sm text-slate-500">
          <span>Showing {filteredProducts.length} of {productsData.length} products</span>
        </div>
      </div>
    </div>
  );
}
