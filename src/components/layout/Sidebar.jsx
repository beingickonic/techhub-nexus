import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X, Cpu } from 'lucide-react';

export default function Sidebar({ items = [], title = 'Dashboard', isOpen = true, onToggle }) {
  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) return;
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  const sidebarContent = (
    <>
      {/* Header */}
      <div
        className={`flex items-center border-b border-slate-200 dark:border-slate-800 p-4 ${
          isOpen ? 'justify-between' : 'justify-center'
        }`}
      >
        {isOpen && (
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shrink-0">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {title}
            </span>
          </div>
        )}

        {/* Desktop toggle button */}
        <button
          onClick={onToggle}
          className="hidden lg:flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {isOpen ? (
            <ChevronLeft className="w-5 h-5" />
          ) : (
            <ChevronRight className="w-5 h-5" />
          )}
        </button>

        {/* Mobile close button */}
        <button
          onClick={onToggle}
          className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {items.map((item) => {
          const IconComponent = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                } ${!isOpen ? 'justify-center' : ''}`
              }
            >
              {IconComponent && (
                <IconComponent className="w-5 h-5 shrink-0" />
              )}

              {isOpen && (
                <span className="truncate">{item.label}</span>
              )}

              {/* Badge */}
              {item.badge != null && (
                <span
                  className={`shrink-0 text-xs font-semibold rounded-full flex items-center justify-center ${
                    isOpen
                      ? 'ml-auto px-2 py-0.5 min-w-[1.25rem]'
                      : 'absolute -top-1 -right-1 w-5 h-5'
                  } bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400`}
                >
                  {item.badge}
                </span>
              )}

              {/* Tooltip when collapsed */}
              {!isOpen && (
                <span className="absolute left-full ml-3 px-2 py-1 bg-slate-900 dark:bg-slate-700 text-white text-xs font-medium rounded-lg whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none z-50 shadow-lg">
                  {item.label}
                  {item.badge != null && (
                    <span className="ml-1.5 px-1.5 py-0.5 bg-blue-600 rounded-full text-white text-[10px]">
                      {item.badge}
                    </span>
                  )}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      {isOpen && (
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-400 text-center">
            &copy; {new Date().getFullYear()} Nexus TechHub
          </p>
        </div>
      )}
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col fixed top-16 left-0 bottom-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 z-40 ${
          isOpen ? 'w-64' : 'w-20'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Overlay Sidebar */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onToggle}
          />
          {/* Panel */}
          <aside className="absolute top-0 left-0 h-full w-72 max-w-[calc(100vw-3rem)] bg-white dark:bg-slate-900 shadow-2xl flex flex-col">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
