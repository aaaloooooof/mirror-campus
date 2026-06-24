import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, School, Compass, FileText, BookOpen, Menu } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { label: '首页', href: '/', icon: School },
  { label: '校园探究', href: '/explore/map', icon: Compass },
  { label: '学生提案', href: '/proposal/center', icon: FileText },
  { label: '成长档案', href: '/portfolio', icon: BookOpen },
];

export default function TopNavigation() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isHomePage = location.pathname === '/';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#FDFBF9] border-b border-[#D4C5B0] shadow-sm">
      <div className="h-full px-4 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <img src="/images/logo.png" alt="镜像校园平台" className="h-12 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive =
              item.href === '/'
                ? isHomePage
                : location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#5C4A3A] bg-[#F5F0EB]'
                    : 'text-[#9B9B9B] hover:text-[#A08B6D] hover:bg-[#F5F0EB]/50'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center bg-[#F5F0EB] rounded-lg px-3 py-1.5">
            <Search className="w-4 h-4 text-[#9B9B9B]" />
            <input
              type="text"
              placeholder="搜索..."
              className="bg-transparent border-none outline-none text-sm text-[#5C4A3A] ml-2 w-32 placeholder:text-[#9B9B9B]"
            />
          </div>
          <button className="relative p-2 rounded-lg hover:bg-[#F5F0EB] transition-colors">
            <Bell className="w-5 h-5 text-[#5C4A3A]" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <img
            src="/images/avatar-student-1.jpg"
            alt="用户头像"
            className="w-8 h-8 rounded-lg object-cover border-2 border-[#FDFBF9]"
          />
          <button
            className="md:hidden p-2 rounded-lg hover:bg-[#F5F0EB]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-5 h-5 text-[#5C4A3A]" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FDFBF9] border-t border-[#D4C5B0] px-4 py-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="flex items-center gap-2 py-2 text-sm text-[#5C4A3A]"
              onClick={() => setMobileMenuOpen(false)}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
