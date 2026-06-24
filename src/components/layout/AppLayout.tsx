import { Outlet, useLocation } from 'react-router-dom';
import TopNavigation from './TopNavigation';
import Sidebar from './Sidebar';
import { useState } from 'react';

export default function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className="min-h-screen bg-[#F5F0EB]">
      <TopNavigation />
      {!isHomePage && (
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      )}
      <main
        className={`transition-all duration-300 ${
          isHomePage ? 'pt-16' : sidebarCollapsed ? 'ml-16 pt-16' : 'ml-60 pt-16'
        }`}
      >
        <div className={isHomePage ? '' : 'p-6 min-h-[calc(100vh-64px)]'}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
