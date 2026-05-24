import {
  Smartphone,
  Laptop,
  Tablet,
  Headphones,
  Watch,
  Gamepad2,
  Home,
  Cable,
  LayoutGrid,
} from 'lucide-react';
import categories from '@/data/categories.json';

const iconMap = {
  Smartphone,
  Laptop,
  Tablet,
  Headphones,
  Watch,
  Gamepad2,
  Home,
  Cable,
};

export default function CategoryFilter({ selectedCategory, onCategoryChange }) {
  const allCategories = [
    { id: 'all', name: 'All', icon: 'LayoutGrid' },
    ...categories,
  ];

  return (
    <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide -mx-1 px-1">
      {allCategories.map((category) => {
        const isActive =
          category.id === 'all'
            ? !selectedCategory || selectedCategory === 'all'
            : selectedCategory === category.name;

        const IconComponent =
          category.id === 'all' ? LayoutGrid : iconMap[category.icon];

        return (
          <button
            key={category.id}
            onClick={() =>
              onCategoryChange(category.id === 'all' ? 'all' : category.name)
            }
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 ${
              isActive
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            {IconComponent && (
              <IconComponent
                className={`w-4 h-4 ${
                  isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'
                }`}
              />
            )}
            {category.name}
          </button>
        );
      })}
    </div>
  );
}
