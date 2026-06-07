import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { BookOpen, Clock, BarChart3, FileText, Plus, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/', icon: Home, label: '首页' },
  { path: '/books', icon: BookOpen, label: '书架' },
  { path: '/records', icon: Clock, label: '记录' },
  { path: '/stats', icon: BarChart3, label: '统计' },
];

export default function Layout() {
  const location = useLocation();
  const isReportPage = location.pathname.startsWith('/report');

  if (isReportPage) {
    return (
      <div className="min-h-screen bg-cream-100">
        <Outlet />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-100 pb-20">
      <header className="sticky top-0 z-40 bg-cream-100/90 backdrop-blur-sm border-b border-cream-200">
        <div className="container max-w-2xl py-4">
          <h1 className="font-serif text-2xl font-bold text-brown-700 flex items-center gap-2">
            <span className="text-orange-400">📖</span>
            通勤读书
          </h1>
          <p className="text-sm text-brown-500 mt-1">记录旅途上的阅读时光</p>
        </div>
      </header>

      <main className="container max-w-2xl py-6 animate-fade-in">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-cream-200 shadow-soft-lg">
        <div className="container max-w-2xl">
          <div className="flex justify-around items-center h-16">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  cn(
                    'flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-xl transition-all duration-300',
                    isActive
                      ? 'text-brown-600 bg-cream-100 scale-105'
                      : 'text-brown-400 hover:text-brown-600 hover:bg-cream-50'
                  )
                }
              >
                <item.icon className="w-5 h-5" strokeWidth={2} />
                <span className="text-xs font-medium">{item.label}</span>
              </NavLink>
            ))}
            <div className="relative group">
              <div className="flex flex-col items-center justify-center gap-1 px-4 py-2 text-brown-400">
                <FileText className="w-5 h-5" strokeWidth={2} />
                <span className="text-xs font-medium">报告</span>
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-white rounded-xl shadow-soft-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap border border-cream-200">
                <NavLink
                  to="/report/monthly"
                  className={({ isActive }) =>
                    cn(
                      'block px-3 py-2 rounded-lg text-sm transition-colors',
                      isActive ? 'bg-cream-100 text-brown-700' : 'text-brown-600 hover:bg-cream-50'
                    )
                  }
                >
                  📅 月度报告
                </NavLink>
                <NavLink
                  to="/report/yearly"
                  className={({ isActive }) =>
                    cn(
                      'block px-3 py-2 rounded-lg text-sm transition-colors',
                      isActive ? 'bg-cream-100 text-brown-700' : 'text-brown-600 hover:bg-cream-50'
                    )
                  }
                >
                  📆 年度报告
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <NavLink
        to="/records"
        className="fixed bottom-20 right-4 z-40 w-14 h-14 bg-orange-400 hover:bg-orange-500 text-white rounded-full shadow-soft-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
      >
        <Plus className="w-7 h-7" strokeWidth={2.5} />
      </NavLink>
    </div>
  );
}
