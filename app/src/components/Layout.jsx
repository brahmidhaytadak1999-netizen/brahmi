import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, LayoutDashboard, Paintbrush, Info, Mail } from 'lucide-react';

const Layout = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Studio', path: '/studio', icon: Paintbrush },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Contact', path: '/contact', icon: Mail },
  ];

  return (
    <div className="flex flex-col md:flex-row h-screen bg-slate-900 text-slate-50 font-sans overflow-hidden">
      {/* Navigation */}
      <aside className="w-full md:w-64 bg-slate-800/90 backdrop-blur-xl border-t md:border-t-0 md:border-r border-slate-700/50 flex flex-row md:flex-col transition-all duration-300 fixed md:relative bottom-0 left-0 z-50 md:z-20 order-last md:order-first">
        <div className="hidden md:flex h-16 items-center px-6 border-b border-slate-700/50">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mr-3 shadow-lg shadow-blue-500/20">
            <span className="font-bold text-lg leading-none text-white tracking-tighter">Z</span>
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">ZeroCode</h1>
        </div>
        
        <nav className="flex-1 py-2 md:py-6 px-2 md:px-4 flex flex-row md:flex-col justify-around md:justify-start md:space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col md:flex-row items-center justify-center md:justify-start md:space-x-3 p-2 md:px-4 md:py-3 rounded-xl transition-all duration-200 group relative overflow-hidden flex-1 md:flex-none ${
                  isActive 
                    ? 'bg-blue-500/10 text-blue-400' 
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-700/30'
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 md:left-0 md:bottom-0 w-full md:w-1 h-1 md:h-auto bg-blue-500 md:rounded-r-full shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                )}
                <Icon size={20} className={`mb-1 md:mb-0 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                <span className="text-[10px] md:text-base font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden pb-16 md:pb-0">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -z-10 mix-blend-screen" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none -z-10 mix-blend-screen" />
        
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
