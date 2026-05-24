import { useState } from 'react';
import { X, SlidersHorizontal, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import categoriesData from '@/data/categories.json';
import Button from '@/components/common/Button';
import { formatPrice } from '@/utils/formatters';

export default function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  selectedBrands,
  onBrandToggle,
  priceRange,
  onPriceChange,
  priceExtent,
  allBrands,
  hasActiveFilters,
  onClearAll,
  filteredCount,
  totalCount,
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openSections, setOpenSections] = useState({
    category: true,
    price: true,
    brand: true,
  });

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filterContent = (
    <div className="space-y-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-blue-600" />
          <h3 className="font-bold text-slate-900 dark:text-white text-lg">Filters</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearAll}
            className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear All
          </button>
        )}
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
        Showing {filteredCount} of {totalCount} products
      </p>

      {/* Category Filter */}
      <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
        <button
          onClick={() => toggleSection('category')}
          className="flex items-center justify-between w-full mb-3"
        >
          <span className="font-semibold text-slate-900 dark:text-white text-sm">Category</span>
          {openSections.category ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </button>
        {openSections.category && (
          <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
            <button
              onClick={() => onCategoryChange('All')}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedCategory === 'All'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50'
              }`}
            >
              All Categories
            </button>
            {categoriesData.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.name)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === cat.name
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                }`}
              >
                {cat.name}
                <span className="ml-1 opacity-60">({cat.count})</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Price Range Filter */}
      <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
        <button
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between w-full mb-3"
        >
          <span className="font-semibold text-slate-900 dark:text-white text-sm">Price Range</span>
          {openSections.price ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </button>
        {openSections.price && (
          <div className="px-1">
            <div className="flex items-center justify-between text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">
              <span className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 px-2.5 py-1 rounded-lg text-xs">
                {formatPrice(priceRange[0])}
              </span>
              <span className="text-slate-400 dark:text-slate-500 text-xs">to</span>
              <span className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 px-2.5 py-1 rounded-lg text-xs">
                {formatPrice(priceRange[1])}
              </span>
            </div>
            <div className="relative mb-2">
              <input
                type="range"
                min={priceExtent[0]}
                max={priceExtent[1]}
                value={priceRange[0]}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val <= priceRange[1]) onPriceChange([val, priceRange[1]]);
                }}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer accent-blue-600"
              />
              <input
                type="range"
                min={priceExtent[0]}
                max={priceExtent[1]}
                value={priceRange[1]}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val >= priceRange[0]) onPriceChange([priceRange[0], val]);
                }}
                className="w-full h-2 bg-transparent rounded-full appearance-none cursor-pointer accent-blue-600 -mt-2"
              />
            </div>
            {/* Quick price buttons */}
            <div className="grid grid-cols-2 gap-2 mt-3">
              {[
                [0, 100],
                [100, 500],
                [500, 1500],
                [1500, 10000],
              ].map(([min, max]) => (
                <button
                  key={`${min}-${max}`}
                  onClick={() => onPriceChange([min, max])}
                  className={`text-xs py-1.5 px-2 rounded-lg border transition-all ${
                    priceRange[0] === min && priceRange[1] === max
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-blue-300'
                  }`}
                >
                  {max >= 10000 ? `$${min}+` : `$${min} – $${max}`}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Brand Filter */}
      <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
        <button
          onClick={() => toggleSection('brand')}
          className="flex items-center justify-between w-full mb-3"
        >
          <span className="font-semibold text-slate-900 dark:text-white text-sm">Brand</span>
          {openSections.brand ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </button>
        {openSections.brand && (
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {allBrands.map((brand) => (
              <label
                key={brand}
                className="flex items-center gap-3 cursor-pointer group px-1 py-1 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
              >
                <div
                  className={`w-4.5 h-4.5 rounded border-2 flex items-center justify-center transition-all shrink-0 ${
                    selectedBrands.includes(brand)
                      ? 'bg-blue-600 border-blue-600'
                      : 'border-slate-300 dark:border-slate-600 group-hover:border-blue-400'
                  }`}
                  style={{ width: '18px', height: '18px' }}
                >
                  {selectedBrands.includes(brand) && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-slate-700 dark:text-slate-300">{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile FAB */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed bottom-6 left-6 z-40 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg shadow-blue-600/30 flex items-center justify-center transition-all hover:scale-110"
        aria-label="Open filters"
      >
        <SlidersHorizontal className="w-6 h-6" />
        {hasActiveFilters && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
            !
          </span>
        )}
      </button>

      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-80 bg-white dark:bg-slate-800 shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden overflow-y-auto ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Filters</h2>
            <button
              onClick={() => setIsMobileOpen(false)}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          {filterContent}
          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
            <Button
              variant="primary"
              fullWidth
              onClick={() => setIsMobileOpen(false)}
            >
              Show {filteredCount} Results
            </Button>
          </div>
        </div>
      </aside>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 sticky top-24">
          {filterContent}
        </div>
      </aside>
    </>
  );
}
