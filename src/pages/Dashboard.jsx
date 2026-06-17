import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { GlassCard } from '../components/GlassCard';
import { StatCounter } from '../components/StatCounter';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Wallet, 
  Activity, 
  ArrowUpRight, 
  ArrowDownRight,
  Plus,
  Bookmark,
  BookmarkMinus
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export const Dashboard = () => {
  const { 
    stocks, 
    cash, 
    holdings, 
    transactions, 
    watchlist, 
    toggleWatchlist,
    getPortfolioValue, 
    getTotalBalance, 
    getTotalGainLoss 
  } = usePortfolio();

  const portfolioValue = getPortfolioValue();
  const totalBalance = getTotalBalance();
  const gainLoss = getTotalGainLoss();

  // Create allocation data for Pie Chart
  const allocationData = holdings.map(h => {
    const stock = stocks.find(s => s.symbol === h.symbol);
    const currentPrice = stock ? stock.price : h.avgBuyPrice;
    return {
      name: h.symbol,
      value: parseFloat((h.shares * currentPrice).toFixed(2))
    };
  });

  // Include remaining cash in allocation
  if (cash > 0) {
    allocationData.push({
      name: 'Cash (USD)',
      value: cash
    });
  }

  // Predefined neon palette for pie segments
  const COLORS = ['#6366f1', '#06b6d4', '#10b981', '#8b5cf6', '#f59e0b', '#f43f5e'];

  // Map watchlist symbols to current stock details
  const watchlistStocks = stocks.filter(s => watchlist.includes(s.symbol));

  // Limit recent transactions to 4
  const recentTransactions = transactions.slice(0, 4);

  return (
    <div className="space-y-6 pb-12 animate-fade-in select-none">
      {/* Top Banner (Welcome message) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-slate-200 dark:from-white dark:via-indigo-100 dark:to-slate-300 bg-clip-text text-transparent light:from-slate-900 light:to-slate-700">
            Market Dashboard
          </h1>
          <p className="text-slate-400 text-xs md:text-sm">Real-time valuation of your digital assets and stock holdings.</p>
        </div>
        <div className="flex items-center space-x-2 bg-brand-indigo/10 border border-brand-indigo/25 px-3 py-1.5 rounded-full w-max">
          <span className="w-2 h-2 rounded-full bg-brand-emerald animate-ping" />
          <span className="text-[10px] md:text-xs font-semibold text-indigo-300">Live Simulator Active</span>
        </div>
      </div>

      {/* Metrics Row (3 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Total Portfolio Value */}
        <GlassCard className="relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 text-brand-indigo/25 group-hover:text-brand-indigo/35 transition-colors">
            <Wallet size={64} className="transform translate-x-4 -translate-y-4" />
          </div>
          <div className="space-y-3.5">
            <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Total Net Worth</span>
            <div className="text-3xl font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
              <StatCounter value={totalBalance} prefix="$" />
            </div>
            <div className="flex items-center justify-between text-xs pt-1 border-t border-glass-border/40 dark:border-glass-border-dark/40">
              <span className="text-slate-400 font-medium">Liquid Cash:</span>
              <span className="font-bold text-slate-300"><StatCounter value={cash} prefix="$" /></span>
            </div>
          </div>
        </GlassCard>

        {/* Investment Profits */}
        <GlassCard className="relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 transition-colors">
            {gainLoss.value >= 0 ? (
              <TrendingUp size={64} className="text-brand-emerald/20 group-hover:text-brand-emerald/30 transform translate-x-4 -translate-y-4" />
            ) : (
              <TrendingDown size={64} className="text-brand-rose/20 group-hover:text-brand-rose/30 transform translate-x-4 -translate-y-4" />
            )}
          </div>
          <div className="space-y-3.5">
            <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Net Returns</span>
            <div className={`text-3xl font-extrabold tracking-tight ${gainLoss.value >= 0 ? 'text-brand-emerald' : 'text-brand-rose'}`}>
              <StatCounter value={gainLoss.value} prefix={gainLoss.value >= 0 ? '+$' : '-$'} />
            </div>
            <div className="flex items-center space-x-2 text-xs pt-1">
              <span className={`flex items-center font-bold px-2 py-0.5 rounded-full ${gainLoss.value >= 0 ? 'bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20' : 'bg-brand-rose/10 text-brand-rose border border-brand-rose/20'}`}>
                {gainLoss.value >= 0 ? <ArrowUpRight size={12} className="mr-0.5" /> : <ArrowDownRight size={12} className="mr-0.5" />}
                <StatCounter value={Math.abs(gainLoss.percentage)} suffix="%" />
              </span>
              <span className="text-slate-400 font-medium">Total returns all-time</span>
            </div>
          </div>
        </GlassCard>

        {/* Market Value of Assets */}
        <GlassCard className="relative overflow-hidden group sm:col-span-2 lg:col-span-1">
          <div className="absolute top-0 right-0 p-4 text-brand-cyan/25 group-hover:text-brand-cyan/35 transition-colors">
            <Activity size={64} className="transform translate-x-4 -translate-y-4" />
          </div>
          <div className="space-y-3.5">
            <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Holding Securities</span>
            <div className="text-3xl font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
              <StatCounter value={portfolioValue} prefix="$" />
            </div>
            <div className="flex items-center justify-between text-xs pt-1 border-t border-glass-border/40 dark:border-glass-border-dark/40">
              <span className="text-slate-400 font-medium">Invested Assets:</span>
              <span className="font-bold text-slate-300">{holdings.length} Positions</span>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Main Grid: Watchlist + Charts + Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Allocation Chart & Recent Transactions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Allocation Widget */}
          <GlassCard>
            <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase mb-4">Asset Allocation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6">
              
              {/* Donut Chart visual */}
              <div className="h-48 flex justify-center items-center">
                {allocationData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={allocationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={75}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {allocationData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(15, 23, 42, 0.2)" strokeWidth={1} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          background: 'rgba(15, 23, 42, 0.85)', 
                          backdropFilter: 'blur(8px)',
                          borderColor: 'rgba(255,255,255,0.08)',
                          borderRadius: '12px',
                          color: '#f8fafc',
                          fontSize: '12px'
                        }}
                        formatter={(value) => [`$${value.toLocaleString()}`, 'Value']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="text-xs text-slate-400">No assets allocated yet</div>
                )}
              </div>

              {/* Legend Grid */}
              <div className="space-y-2.5 max-h-48 overflow-y-auto pr-2">
                {allocationData.map((entry, index) => {
                  const percentage = totalBalance > 0 ? ((entry.value / totalBalance) * 100).toFixed(1) : 0;
                  return (
                    <div key={entry.name} className="flex items-center justify-between text-xs font-semibold p-2 rounded-lg bg-slate-800/10 hover:bg-slate-800/20 dark:bg-white/2 dark:hover:bg-white/5 transition-colors border border-transparent hover:border-glass-border">
                      <div className="flex items-center space-x-2">
                        <span className="w-2.5 h-2.5 rounded" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                        <span className="text-slate-300 light:text-slate-700">{entry.name}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-slate-400 font-medium">${entry.value.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-700/30 dark:bg-white/5 font-bold">{percentage}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </GlassCard>

          {/* Quick Transactions */}
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase">Recent Transactions</h2>
              <span className="text-[10px] text-brand-indigo font-bold px-2 py-0.5 rounded-full bg-brand-indigo/10 border border-brand-indigo/20">Trades log</span>
            </div>
            
            <div className="space-y-2">
              {recentTransactions.length > 0 ? (
                recentTransactions.map((tx) => (
                  <div 
                    key={tx.id} 
                    className="flex items-center justify-between p-3.5 rounded-xl bg-slate-800/10 hover:bg-slate-800/25 dark:bg-slate-950/10 dark:hover:bg-slate-950/20 border border-glass-border dark:border-glass-border-dark transition-all"
                  >
                    <div className="flex items-center space-x-3.5">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border ${
                        tx.type === 'BUY' 
                          ? 'bg-brand-emerald/10 text-brand-emerald border-brand-emerald/20' 
                          : 'bg-brand-rose/10 text-brand-rose border-brand-rose/20'
                      }`}>
                        {tx.type}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-white dark:text-white light:text-slate-800">{tx.symbol}</div>
                        <div className="text-[10px] text-slate-400 font-semibold">
                          {tx.shares} shares @ ${tx.price.toFixed(2)}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-extrabold text-slate-300">
                        ${(tx.shares * tx.price).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </div>
                      <div className="text-[9px] text-slate-400 font-semibold">
                        {new Date(tx.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-xs text-slate-400">
                  No transactions executed yet. Head to the Portfolio page to make trades.
                </div>
              )}
            </div>
          </GlassCard>
        </div>

        {/* Right 1 Col: Live Watchlist */}
        <div className="space-y-6">
          <GlassCard className="h-full flex flex-col">
            <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase mb-4 flex items-center space-x-2">
              <span>My Watchlist</span>
            </h2>

            <div className="space-y-3 overflow-y-auto max-h-[440px] pr-1.5 flex-1">
              {watchlistStocks.length > 0 ? (
                watchlistStocks.map((stock) => {
                  const isUp = stock.price >= stock.prevPrice;
                  const hasPriceChanged = stock.price !== stock.prevPrice;
                  
                  return (
                    <div 
                      key={stock.symbol}
                      className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 ${
                        hasPriceChanged
                          ? isUp
                            ? 'bg-brand-emerald/5 border-brand-emerald/20 shadow-[0_0_15px_rgba(16,185,129,0.05)]'
                            : 'bg-brand-rose/5 border-brand-rose/20 shadow-[0_0_15px_rgba(244,63,94,0.05)]'
                          : 'bg-slate-800/10 hover:bg-slate-800/20 dark:bg-slate-950/15 dark:hover:bg-slate-950/25 border-glass-border dark:border-glass-border-dark'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => toggleWatchlist(stock.symbol)}
                          className="text-brand-indigo hover:text-slate-400 transition-colors"
                          title="Remove from Watchlist"
                        >
                          <BookmarkMinus size={16} />
                        </button>
                        <div>
                          <div className="text-xs font-bold text-white dark:text-white light:text-slate-800">{stock.symbol}</div>
                          <div className="text-[10px] text-slate-400 font-semibold truncate max-w-[100px]">{stock.name}</div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className={`text-xs font-extrabold tracking-tight transition-colors duration-500 ${
                          hasPriceChanged ? (isUp ? 'text-brand-emerald' : 'text-brand-rose') : 'text-slate-200 light:text-slate-800'
                        }`}>
                          ${stock.price.toFixed(2)}
                        </div>
                        <span className={`text-[9px] font-bold inline-flex items-center ${stock.change >= 0 ? 'text-brand-emerald' : 'text-brand-rose'}`}>
                          {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 text-xs text-slate-400">
                  Your watchlist is empty. Add stocks using the bookmark icons in the Portfolio page.
                </div>
              )}
            </div>
          </GlassCard>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
