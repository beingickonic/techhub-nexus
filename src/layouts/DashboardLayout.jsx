import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, User, Heart, Settings, Menu, X } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';

const sidebarItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'My Orders', icon: ShoppingBag, path: '/dashboard/orders' },
  { label: 'Profile', icon: User, path: '/dashboard/profile' },
  { label: 'Wishlist', icon: Heart, path: '/dashboard/wishlist' },
  { label: 'Settings', icon: Settings, path: '/dashboard/settings' },
];

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Navbar */}
      <Navbar />

      <div className="flex flex-1 relative">
        {/* Mobile sidebar toggle button */}
        <button
          onClick={toggleSidebar}
          className="lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg shadow-blue-500/25 flex items-center justify-center transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
            onClick={closeSidebar}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`
            fixed lg:sticky top-0 lg:top-auto left-0 z-40 h-full lg:h-auto
            w-72 transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            lg:translate-x-0 lg:block
          `}
        >
          <Sidebar items={sidebarItems} onItemClick={closeSidebar} />
        </aside>

        {/* Main content */}
        <main className="flex-1 p-4 md:p-6 min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
