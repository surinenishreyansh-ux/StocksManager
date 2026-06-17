import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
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
  LineChart
} from 'lucide-react';

export const Sidebar = () => {
  const { theme, toggleTheme, logout, profile } = usePortfolio();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Portfolio', path: '/portfolio', icon: Briefcase },
    { name: 'Analysis', path: '/analysis', icon: TrendingUp },
    { name: 'Transactions', path: '/transactions', icon: History },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="hidden md:flex flex-col w-64 h-[calc(100vh-2rem)] glass-panel rounded-3xl m-4 sticky top-4 left-0 select-none z-30 justify-between overflow-hidden">
      {/* Top Brand Logo */}
      <div className="p-6 flex items-center space-x-3 border-b border-glass-border dark:border-glass-border-dark">
        <div className="bg-gradient-to-tr from-brand-indigo to-brand-violet p-2 rounded-xl text-white shadow-lg shadow-brand-indigo/35">
          <LineChart size={24} />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-indigo-200 to-indigo-100 dark:from-white dark:via-indigo-200 dark:to-indigo-50 bg-clip-text text-transparent light:from-slate-900 light:to-slate-700">
            ApexHoldings
          </h1>
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">PORTFOLIO HUB</span>
        </div>
      </div>

      {/* Profile Info Summary */}
      <div className="px-6 py-4 flex items-center space-x-3 border-b border-glass-border dark:border-glass-border-dark bg-white/2 dark:bg-slate-950/10">
        <img 
          src={profile.avatar} 
          alt="Avatar" 
          className="w-10 h-10 rounded-full border border-brand-indigo/30 object-cover" 
        />
        <div className="overflow-hidden">
          <h2 className="text-sm font-semibold truncate text-slate-200 light:text-slate-800">{profile.name}</h2>
          <span className="text-[10px] text-slate-400 font-medium px-1.5 py-0.5 rounded-full bg-brand-indigo/10 border border-brand-indigo/15 block w-max mt-0.5">
            {profile.strategy}
          </span>
        </div>
      </div>

      {/* Nav Menu Items */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center space-x-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 group
              ${isActive 
                ? 'bg-gradient-to-r from-brand-indigo/20 to-brand-violet/10 text-brand-indigo border border-brand-indigo/20 shadow-[0_4px_15px_-3px_rgba(99,102,241,0.2)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/10 dark:hover:bg-white/5 border border-transparent'
              }
            `}
          >
            {({ isActive }) => (
              <>
                <item.icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-105 ${isActive ? 'text-brand-indigo' : 'text-slate-400 group-hover:text-slate-300'}`} />
                <span>{item.name}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-indigo animate-pulse-glow" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Actions: Theme Toggle & Logout */}
      <div className="p-4 border-t border-glass-border dark:border-glass-border-dark space-y-2">
        <button
          onClick={toggleTheme}
          className="flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/10 dark:hover:bg-white/5 transition-all duration-200"
        >
          <div className="flex items-center space-x-3.5">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </div>
          <div className={`w-10 h-6 bg-slate-800/60 dark:bg-white/10 rounded-full p-0.5 transition-colors relative duration-300 ${theme === 'light' ? 'bg-indigo-600/30' : ''}`}>
            <div className={`w-5 h-5 bg-gradient-to-tr from-brand-indigo to-brand-violet rounded-full transition-transform duration-300 transform ${theme === 'light' ? 'translate-x-4' : 'translate-x-0'}`} />
          </div>
        </button>

        <button
          onClick={handleLogout}
          className="flex items-center space-x-3.5 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-rose-500/80 hover:text-rose-500 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all duration-200"
        >
          <LogOut size={18} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
