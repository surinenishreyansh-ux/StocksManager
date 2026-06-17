import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { 
  LayoutDashboard, 
  Briefcase, 
  TrendingUp, 
  History, 
  User, 
  Sun, 
  Moon, 
  LogOut,
  LineChart,
  Menu,
  X
} from 'lucide-react';

export const Navbar = () => {
  const { theme, toggleTheme, logout, profile } = usePortfolio();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Portfolio', path: '/portfolio', icon: Briefcase },
    { name: 'Analysis', path: '/analysis', icon: TrendingUp },
    { name: 'Transactions', path: '/transactions', icon: History },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/login');
  };

  const getPageTitle = () => {
    const currentPath = location.pathname;
    const matched = navItems.find(item => item.path === currentPath);
    return matched ? matched.name : 'ApexHoldings';
  };

  return (
    <nav className="md:hidden w-[calc(100%-2rem)] glass-panel rounded-2xl m-4 sticky top-4 left-0 z-40 select-none">
      <div className="px-5 py-4 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center space-x-2.5">
          <div className="bg-gradient-to-tr from-brand-indigo to-brand-violet p-1.5 rounded-lg text-white">
            <LineChart size={18} />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-white dark:text-white light:text-slate-900">
              {getPageTitle()}
            </h1>
          </div>
        </div>

        {/* Menu Toggles */}
        <div className="flex items-center space-x-2">
          <button
            onClick={toggleTheme}
            className="p-2 text-slate-400 hover:text-slate-200 transition-colors"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-slate-400 hover:text-slate-200 transition-colors"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Menu Overlay */}
      {isOpen && (
        <div className="px-4 pb-6 pt-2 border-t border-glass-border dark:border-glass-border-dark space-y-2 animate-fade-in">
          {/* Mobile Profile Summary */}
          <div className="flex items-center space-x-3 p-3 bg-white/5 dark:bg-slate-950/10 rounded-xl mb-4">
            <img 
              src={profile.avatar} 
              alt="Avatar" 
              className="w-9 h-9 rounded-full border border-brand-indigo/30 object-cover" 
            />
            <div>
              <h2 className="text-xs font-semibold text-slate-200 light:text-slate-800">{profile.name}</h2>
              <span className="text-[9px] text-slate-400 font-medium px-1.5 py-0.2 rounded-full bg-brand-indigo/10">
                {profile.strategy}
              </span>
            </div>
          </div>

          <div className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => `
                  flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all
                  ${isActive 
                    ? 'bg-gradient-to-r from-brand-indigo/20 to-brand-violet/10 text-brand-indigo border border-brand-indigo/25' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }
                `}
              >
                <item.icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </div>

          <div className="pt-4 border-t border-glass-border dark:border-glass-border-dark">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-500/10 transition-all"
            >
              <LogOut size={18} />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
