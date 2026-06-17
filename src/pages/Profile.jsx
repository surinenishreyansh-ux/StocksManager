import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { GlassCard } from '../components/GlassCard';
import { 
  User, 
  Mail, 
  TrendingUp, 
  Bell, 
  Settings, 
  RefreshCw, 
  Sun, 
  Moon, 
  ShieldCheck 
} from 'lucide-react';

export const Profile = () => {
  const { profile, updateProfile, theme, toggleTheme } = usePortfolio();
  
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [strategy, setStrategy] = useState(profile.strategy);
  const [notifyOnPriceAlerts, setNotifyOnPriceAlerts] = useState(profile.notifyOnPriceAlerts);
  const [notifyOnWeeklyDigest, setNotifyOnWeeklyDigest] = useState(profile.notifyOnWeeklyDigest);
  const [feedback, setFeedback] = useState('');

  const handleUpdate = (e) => {
    e.preventDefault();
    updateProfile({
      name,
      email,
      strategy,
      notifyOnPriceAlerts,
      notifyOnWeeklyDigest
    });
    setFeedback('Profile settings updated successfully!');
    setTimeout(() => setFeedback(''), 3000);
  };

  const handleResetData = () => {
    if (window.confirm("Are you sure you want to reset all portfolio data? This will restore initial cash, mock holdings, and transaction history.")) {
      localStorage.removeItem('stp_stocks');
      localStorage.removeItem('stp_cash');
      localStorage.removeItem('stp_holdings');
      localStorage.removeItem('stp_transactions');
      localStorage.removeItem('stp_watchlist');
      localStorage.removeItem('stp_profile');
      localStorage.removeItem('stp_is_logged_in');
      window.location.reload();
    }
  };

  const avatars = [
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=150',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150'
  ];

  const handleAvatarChange = (avatarUrl) => {
    updateProfile({ avatar: avatarUrl });
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in select-none">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-slate-200 dark:from-white dark:via-indigo-100 dark:to-slate-300 bg-clip-text text-transparent light:from-slate-900 light:to-slate-700">
          Account Settings
        </h1>
        <p className="text-slate-400 text-xs md:text-sm">Personalize investment strategies, profile information, and theme preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Profile Card & Avatar selector */}
        <div className="space-y-6 lg:col-span-1">
          <GlassCard className="flex flex-col items-center text-center">
            <img 
              src={profile.avatar} 
              alt="Avatar Profile" 
              className="w-24 h-24 rounded-full border-2 border-brand-indigo/35 shadow-xl object-cover mb-4"
            />
            <h2 className="text-lg font-bold text-white dark:text-white light:text-slate-800">{profile.name}</h2>
            <p className="text-xs text-slate-400 font-semibold">{profile.email}</p>
            
            <span className="text-[10px] text-brand-indigo font-bold px-2.5 py-0.5 rounded-full bg-brand-indigo/10 border border-brand-indigo/20 mt-3">
              {profile.strategy}
            </span>

            {/* Avatar Selectors */}
            <div className="mt-6 w-full pt-5 border-t border-glass-border dark:border-glass-border-dark">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-3">Change Avatar Icon</span>
              <div className="flex justify-center space-x-2">
                {avatars.map((av, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAvatarChange(av)}
                    className={`w-10 h-10 rounded-full overflow-hidden border transition-all ${
                      profile.avatar === av 
                        ? 'border-brand-indigo scale-110 shadow-md shadow-brand-indigo/30' 
                        : 'border-glass-border hover:border-slate-400'
                    }`}
                  >
                    <img src={av} alt="Avatar Selection" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Preferences Settings (theme / reset) */}
          <GlassCard className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-slate-400 uppercase flex items-center mb-2">
              <Settings size={16} className="mr-2 text-brand-violet" />
              General Preferences
            </h3>

            {/* Theme Toggle */}
            <div className="flex items-center justify-between p-3.5 rounded-xl border border-glass-border dark:border-glass-border-dark bg-white/2 dark:bg-slate-900/10">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-slate-200 light:text-slate-800">Visual Interface</span>
                <p className="text-[9px] text-slate-400 font-medium">Switch dark/light layout theme</p>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2.5 rounded-xl bg-slate-950/20 dark:bg-slate-900/40 text-slate-400 hover:text-white border border-glass-border hover:border-slate-400 transition-all"
              >
                {theme === 'dark' ? <Sun size={16} className="text-brand-indigo" /> : <Moon size={16} className="text-brand-violet" />}
              </button>
            </div>

            {/* Reset Button */}
            <div className="flex flex-col space-y-2 pt-2">
              <button
                type="button"
                onClick={handleResetData}
                className="w-full py-3 rounded-xl font-bold text-xs bg-brand-rose/10 border border-brand-rose/25 text-brand-rose hover:bg-brand-rose/20 transition-all flex items-center justify-center space-x-2"
              >
                <RefreshCw size={14} className="animate-spin-slow" />
                <span>Reset Simulation Data</span>
              </button>
              <p className="text-[9px] text-slate-500 font-medium text-center">
                This clears your storage and reloads mock portfolios to default settings.
              </p>
            </div>
          </GlassCard>
        </div>

        {/* Right Columns: Edit Settings Form */}
        <div className="lg:col-span-2">
          <GlassCard>
            <h3 className="text-sm font-semibold tracking-wider text-slate-400 uppercase flex items-center mb-5">
              <ShieldCheck size={18} className="mr-2 text-brand-indigo" />
              Update Account Details
            </h3>

            {feedback && (
              <div className="p-3 bg-brand-emerald/10 border border-brand-emerald/25 text-brand-emerald text-xs rounded-xl text-center font-bold mb-5">
                {feedback}
              </div>
            )}

            <form onSubmit={handleUpdate} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Full name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400">Full Name</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                      <User size={16} />
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl text-sm glass-input"
                      placeholder="Your name"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400">Email Address</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                      <Mail size={16} />
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl text-sm glass-input"
                      placeholder="Your email"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Investment Strategy Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Investment Strategy</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                    <TrendingUp size={16} />
                  </span>
                  <select
                    value={strategy}
                    onChange={(e) => setStrategy(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-sm glass-input appearance-none bg-slate-900/60"
                  >
                    <option value="Conservative" className="bg-slate-900 text-white">Conservative (Cash & Large-Cap)</option>
                    <option value="Moderate" className="bg-slate-900 text-white">Moderate Allocation (Diverse Blend)</option>
                    <option value="Aggressive Growth" className="bg-slate-900 text-white">Aggressive Growth (High Volatility Tech)</option>
                  </select>
                </div>
              </div>

              {/* Notifications panel */}
              <div className="space-y-3 pt-4 border-t border-glass-border dark:border-glass-border-dark">
                <h4 className="text-xs font-bold text-slate-200 light:text-slate-700 flex items-center">
                  <Bell size={14} className="mr-1.5 text-brand-amber" />
                  Alerts & Digest Settings
                </h4>

                <div className="space-y-2">
                  <label className="flex items-center space-x-3 cursor-pointer p-3 rounded-xl hover:bg-white/2 dark:hover:bg-slate-950/10 transition-colors">
                    <input
                      type="checkbox"
                      checked={notifyOnPriceAlerts}
                      onChange={(e) => setNotifyOnPriceAlerts(e.target.checked)}
                      className="w-4 h-4 rounded text-brand-indigo focus:ring-brand-indigo/35 border-glass-border dark:border-glass-border-dark bg-slate-900/50"
                    />
                    <div>
                      <span className="text-xs font-bold text-slate-200 light:text-slate-800 block">Price Movement Alerts</span>
                      <span className="text-[10px] text-slate-400 font-medium block">Get alert triggers for watchlist asset swings &gt; 3%</span>
                    </div>
                  </label>

                  <label className="flex items-center space-x-3 cursor-pointer p-3 rounded-xl hover:bg-white/2 dark:hover:bg-slate-950/10 transition-colors">
                    <input
                      type="checkbox"
                      checked={notifyOnWeeklyDigest}
                      onChange={(e) => setNotifyOnWeeklyDigest(e.target.checked)}
                      className="w-4 h-4 rounded text-brand-indigo focus:ring-brand-indigo/35 border-glass-border dark:border-glass-border-dark bg-slate-900/50"
                    />
                    <div>
                      <span className="text-xs font-bold text-slate-200 light:text-slate-800 block">Weekly Portfolio Performance Digest</span>
                      <span className="text-[10px] text-slate-400 font-medium block">Receive summarized statistics of portfolio metrics on Sunday</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Submit btn */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-brand-indigo to-brand-violet hover:from-brand-indigo hover:to-brand-violet text-white transition-all transform hover:scale-[1.01] hover:shadow-[0_4px_15px_rgba(99,102,241,0.3)] active:scale-[0.99]"
                >
                  SAVE CHANGES
                </button>
              </div>

            </form>
          </GlassCard>
        </div>

      </div>
    </div>
  );
};

export default Profile;
