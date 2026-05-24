import React, { useState } from 'react';
import { BarChart3, Download, Calendar, DollarSign, ShoppingCart, TrendingUp, Percent } from 'lucide-react';
import { formatPrice } from '@/utils/formatters';
import Button from '@/components/common/Button';
import adminStats from '@/data/adminStats.json';

export default function SalesReports() {
  const [dateRange, setDateRange] = useState('year');

  const { revenue, categoryDistribution, topProducts } = adminStats;
  const maxRevenue = Math.max(...revenue.monthly);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Sales Reports</h1>
        <div className="flex gap-2">
          <div className="flex bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            {[
              { id: '7days', label: '7D' },
              { id: '30days', label: '30D' },
              { id: '90days', label: '90D' },
              { id: 'year', label: '1Y' },
            ].map((range) => (
              <button
                key={range.id}
                onClick={() => setDateRange(range.id)}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  dateRange === range.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
          <Button variant="primary" leftIcon={Download}>Export Report</Button>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">Total Revenue</span>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{formatPrice(revenue.total)}</p>
          <p className="text-sm text-emerald-600 mt-1 font-medium">+{revenue.growth}% vs last year</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">Avg Order Value</span>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{formatPrice(adminStats.avgOrderValue)}</p>
          <p className="text-sm text-emerald-600 mt-1 font-medium">+5.2% vs last year</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">Conversion Rate</span>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{adminStats.conversionRate}%</p>
          <p className="text-sm text-emerald-600 mt-1 font-medium">+0.4% vs last year</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 flex items-center justify-center">
              <Percent className="w-5 h-5" />
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">Return Rate</span>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{adminStats.returnRate}%</p>
          <p className="text-sm text-red-500 mt-1 font-medium">+0.3% vs last year</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Bar Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Monthly Revenue</h2>
          <div className="h-64 flex items-end justify-between gap-2 pb-2">
            {revenue.monthly.map((val, i) => {
              const height = (val / maxRevenue) * 100;
              return (
                <div key={i} className="w-full flex flex-col items-center justify-end h-full group">
                  <div className="relative w-full">
                    <div
                      className="bg-gradient-to-t from-blue-600 to-blue-400 dark:from-blue-500 dark:to-blue-300 rounded-t-md w-full group-hover:from-blue-700 group-hover:to-blue-500 transition-all cursor-pointer"
                      style={{ height: `${height * 2.5}px` }}
                    >
                      <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        {formatPrice(val)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-2 text-xs text-slate-500 font-medium border-t border-slate-100 dark:border-slate-700 pt-3">
            {revenue.labels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Sales by Category</h2>
          <div className="space-y-4">
            {categoryDistribution.map((cat) => (
              <div key={cat.category}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{cat.category}</span>
                  </div>
                  <span className="text-slate-500 dark:text-slate-400 text-xs">{cat.percentage}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Products Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Top Performing Products</h2>
          <Button variant="outline" size="sm">View All</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-sm">
                <th className="px-6 py-4 font-medium">Rank</th>
                <th className="px-6 py-4 font-medium">Product</th>
                <th className="px-6 py-4 font-medium text-right">Units Sold</th>
                <th className="px-6 py-4 font-medium text-right">Revenue</th>
                <th className="px-6 py-4 font-medium text-right">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {topProducts.map((product, index) => {
                const maxSales = Math.max(...topProducts.map(p => p.sales));
                const barWidth = (product.sales / maxSales) * 100;
                return (
                  <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                        index === 0 ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' :
                        index === 1 ? 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300' :
                        index === 2 ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400' :
                        'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}>
                        #{index + 1}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
                        <span className="font-semibold text-slate-900 dark:text-white text-sm">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-medium text-slate-700 dark:text-slate-300 text-sm">
                      {product.sales.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-slate-900 dark:text-white text-sm">
                      {formatPrice(product.revenue)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2 min-w-[120px]">
                        <div className="w-24 bg-slate-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-400"
                            style={{ width: `${barWidth}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Daily Visitors Chart */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Daily Visitors (Last 7 Days)</h2>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            Avg: <span className="font-semibold text-slate-900 dark:text-white">{adminStats.dailyVisitors.avgPerDay.toLocaleString()}</span>/day
          </span>
        </div>
        <div className="h-40 flex items-end gap-4">
          {adminStats.dailyVisitors.last7days.map((visitors, i) => {
            const maxVisitors = Math.max(...adminStats.dailyVisitors.last7days);
            const height = (visitors / maxVisitors) * 100;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                  {visitors.toLocaleString()}
                </span>
                <div
                  className="w-full bg-gradient-to-t from-purple-500/80 to-purple-400/60 dark:from-purple-600/80 dark:to-purple-400/60 rounded-t-lg group-hover:from-purple-600 group-hover:to-purple-500 transition-all cursor-pointer"
                  style={{ height: `${height}%` }}
                ></div>
                <span className="text-xs text-slate-500 font-medium">{adminStats.dailyVisitors.labels[i]}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
