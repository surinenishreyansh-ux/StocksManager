import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { GlassCard } from '../components/GlassCard';
import { LineChart, Lock, Mail, ArrowRight } from 'lucide-react';

export const Login = () => {
  const { login, stocks } = usePortfolio();
  const [email, setEmail] = useState('demo@apex.com');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    // Simplistic mock check
    login();
    navigate('/');
  };

  // Duplicate stock array to ensure scroll repeats seamlessly
  const scrollStocks = [...stocks, ...stocks, ...stocks];

  return (
    <div className="min-height-screen relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden py-12 px-4 select-none">
      
      {/* Background Animated Blobs */}
      <div className="bg-glow-orb w-[500px] h-[500px] bg-brand-indigo top-[-10%] left-[-10%] animate-float-slow" />
      <div className="bg-glow-orb w-[400px] h-[400px] bg-brand-violet bottom-[-10%] right-[-10%] animate-float-medium" />
      <div className="bg-glow-orb w-[300px] h-[300px] bg-brand-cyan top-[30%] right-[15%] opacity-10" />

      {/* Ticker Tape Background */}
      <div className="absolute top-10 left-0 w-full overflow-hidden border-y border-glass-border dark:border-glass-border-dark py-3.5 bg-slate-950/20 dark:bg-slate-950/40 backdrop-blur-xs rotate-[-2deg] scale-[1.05] z-0">
        <div className="flex whitespace-nowrap animate-ticker-scroll space-x-12 select-none">
          {scrollStocks.map((stock, idx) => (
            <div key={idx} className="flex items-center space-x-2.5 text-sm font-semibold">
              <span className="text-white dark:text-white light:text-slate-900">{stock.symbol}</span>
              <span className="text-slate-300">${stock.price.toFixed(2)}</span>
              <span className={`text-xs ${stock.change >= 0 ? 'text-brand-emerald' : 'text-brand-rose'}`}>
                {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-10 left-0 w-full overflow-hidden border-y border-glass-border dark:border-glass-border-dark py-3.5 bg-slate-950/20 dark:bg-slate-950/40 backdrop-blur-xs rotate-[1.5deg] scale-[1.05] z-0">
        <div className="flex whitespace-nowrap animate-ticker-scroll [animation-direction:reverse] space-x-12 select-none">
          {scrollStocks.map((stock, idx) => (
            <div key={idx} className="flex items-center space-x-2.5 text-sm font-semibold">
              <span className="text-white dark:text-white light:text-slate-900">{stock.symbol}</span>
              <span className="text-slate-300">${stock.price.toFixed(2)}</span>
              <span className={`text-xs ${stock.change >= 0 ? 'text-brand-emerald' : 'text-brand-rose'}`}>
                {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Login Card */}
      <div className="w-full max-w-md z-10 mt-12 animate-fade-in-up">
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-gradient-to-tr from-brand-indigo to-brand-violet p-3.5 rounded-2xl text-white shadow-xl shadow-brand-indigo/30 mb-3">
            <LineChart size={32} />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white dark:text-white light:text-slate-800">
            Welcome to ApexHoldings
          </h2>
          <p className="text-slate-400 text-xs mt-1 text-center">
            Log in to monitor and optimize your modern stock portfolio
          </p>
        </div>

        <GlassCard className="shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="p-3 bg-brand-rose/10 border border-brand-rose/25 text-brand-rose text-xs rounded-xl text-center">
                {error}
              </div>
            )}

            {/* Email Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 px-1">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <Mail size={16} />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm glass-input"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-semibold text-slate-400">Password</label>
                <a href="#forgot" className="text-xs font-medium text-brand-indigo hover:underline">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <Lock size={16} />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm glass-input"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            {/* Remember Me Toggle */}
            <div className="flex items-center justify-between px-1">
              <label className="flex items-center space-x-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-brand-indigo focus:ring-brand-indigo/30 border-glass-border dark:border-glass-border-dark bg-slate-900/60"
                />
                <span className="text-xs font-semibold text-slate-400">Remember session</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-brand-indigo to-brand-violet hover:from-brand-indigo hover:to-brand-violet text-white transition-all transform hover:scale-[1.01] hover:shadow-[0_8px_25px_rgba(99,102,241,0.4)] active:scale-[0.99]"
            >
              <div className="flex items-center justify-center space-x-2">
                <span>Access Dashboard</span>
                <ArrowRight size={16} />
              </div>
            </button>
          </form>

          {/* Footer inside Card */}
          <div className="text-center mt-6 pt-5 border-t border-glass-border dark:border-glass-border-dark">
            <p className="text-xs text-slate-400 font-medium">
              Don't have an account?{' '}
              <a href="#signup" className="text-brand-indigo font-bold hover:underline">
                Create Apex Account
              </a>
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Login;
