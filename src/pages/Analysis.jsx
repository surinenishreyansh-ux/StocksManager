import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { GlassCard } from '../components/GlassCard';
import { 
  TrendingUp, 
  ShieldAlert, 
  BarChart3, 
  PieChart as PieIcon, 
  Lightbulb,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

export const Analysis = () => {
  const { stocks, cash, holdings, getTotalBalance } = usePortfolio();
  const totalBalance = getTotalBalance();

  // 1. Generate Simulated 30-Day Performance History
  const performanceHistory = [
    { day: 'Day 1', value: totalBalance * 0.91 },
    { day: 'Day 5', value: totalBalance * 0.93 },
    { day: 'Day 10', value: totalBalance * 0.89 },
    { day: 'Day 15', value: totalBalance * 0.94 },
    { day: 'Day 20', value: totalBalance * 0.96 },
    { day: 'Day 25', value: totalBalance * 0.98 },
    { day: 'Today', value: totalBalance },
  ];

  // 2. Generate Simulated Monthly growth percentages
  const monthlyGrowth = [
    { month: 'Jan', rate: 2.4 },
    { month: 'Feb', rate: -1.1 },
    { month: 'Mar', rate: 4.8 },
    { month: 'Apr', rate: 3.5 },
    { month: 'May', rate: 6.2 },
    { month: 'Jun', rate: 4.1 },
  ];

  // 3. Dynamic Risk Score calculation
  // Assign volatility factors to stocks (0-10 scale)
  const volatilityFactors = {
    AAPL: 3,  // Medium-Low
    MSFT: 3,  // Medium-Low
    GOOGL: 4, // Medium
    AMZN: 4,  // Medium
    META: 5,  // Medium-High
    NFLX: 6,  // High
    TSLA: 8,  // Very High
    NVDA: 7,  // High
  };

  const getRiskDetails = () => {
    if (holdings.length === 0) {
      return { score: 0, rating: 'Conservative', color: '#10b981', desc: 'Your capital is 100% Cash. This is risk-free, but vulnerable to inflation.' };
    }

    let weightedRisk = 0;
    holdings.forEach(h => {
      const stock = stocks.find(s => s.symbol === h.symbol);
      const price = stock ? stock.price : h.avgBuyPrice;
      const weight = (h.shares * price) / totalBalance;
      const vol = volatilityFactors[h.symbol] || 5;
      weightedRisk += weight * vol;
    });

    // Add cash weight (volatility = 0)
    const cashWeight = cash / totalBalance;
    weightedRisk += cashWeight * 0;

    // Norm score between 0 and 100
    const rawScore = weightedRisk * 10; // since max vol is around 8-10
    const score = Math.min(100, Math.max(5, Math.round(rawScore)));

    let rating = 'Moderate';
    let color = '#f59e0b';
    let desc = 'Balanced allocation between cash and stable growth assets.';

    if (score < 30) {
      rating = 'Conservative';
      color = '#10b981';
      desc = 'Low exposure to volatile assets. Heavy cash reserves or high-cap blue-chip equities.';
    } else if (score > 60) {
      rating = 'Aggressive Growth';
      color = '#f43f5e';
      desc = 'High concentration in high-beta tech sectors (e.g. Tesla, Nvidia). Expect significant price swings.';
    }

    return { score, rating, color, desc };
  };

  const risk = getRiskDetails();

  // 4. Generate automated, dynamic portfolio insights
  const getInsights = () => {
    const insightsList = [];
    const techStocks = ['AAPL', 'MSFT', 'NVDA', 'TSLA', 'GOOGL'];
    
    // Check cash level
    const cashPct = (cash / totalBalance) * 100;
    if (cashPct > 35) {
      insightsList.push({
        type: 'warning',
        text: `High cash reserve (${cashPct.toFixed(0)}%). Consider DCA (Dollar Cost Averaging) into moderate risk assets to hedge against inflation.`
      });
    } else if (cashPct < 8) {
      insightsList.push({
        type: 'warning',
        text: `Low liquidity cash reserves (${cashPct.toFixed(0)}%). Keep extra cash for buying market corrections or sudden dip-buying opportunities.`
      });
    } else {
      insightsList.push({
        type: 'success',
        text: `Optimal cash liquidity (${cashPct.toFixed(0)}%). Excellent buffer for sudden portfolio adjustments.`
      });
    }

    // Check tech stock concentration
    let techValue = 0;
    holdings.forEach(h => {
      if (techStocks.includes(h.symbol)) {
        const stock = stocks.find(s => s.symbol === h.symbol);
        const price = stock ? stock.price : h.avgBuyPrice;
        techValue += h.shares * price;
      }
    });

    const techPct = (techValue / totalBalance) * 100;
    if (techPct > 50) {
      insightsList.push({
        type: 'info',
        text: `High Technology Sector concentration (${techPct.toFixed(0)}%). Your portfolio is highly sensitive to technological indices and Nasdaq fluctuations.`
      });
    } else {
      insightsList.push({
        type: 'success',
        text: `Diversified industry allocations (Technology comprises ${techPct.toFixed(0)}%). Reduces sector-wide risk exposures.`
      });
    }

    // Individual Asset checks
    const nvdaHolding = holdings.find(h => h.symbol === 'NVDA');
    if (nvdaHolding && nvdaHolding.shares > 0) {
      const nvdaStock = stocks.find(s => s.symbol === 'NVDA');
      if (nvdaStock && nvdaStock.change > 3) {
        insightsList.push({
          type: 'success',
          text: `NVIDIA (NVDA) shows strong positive upward momentum (+${nvdaStock.change}%). Holding position looks highly favorable.`
        });
      }
    }

    const tslaHolding = holdings.find(h => h.symbol === 'TSLA');
    if (tslaHolding && tslaHolding.shares > 0) {
      const tslaStock = stocks.find(s => s.symbol === 'TSLA');
      if (tslaStock && tslaStock.change < -3) {
        insightsList.push({
          type: 'info',
          text: `Tesla (TSLA) experiencing downward pressure today (${tslaStock.change}%). Review support levels before accumulating more positions.`
        });
      }
    }

    return insightsList;
  };

  const insights = getInsights();

  return (
    <div className="space-y-6 pb-12 animate-fade-in select-none">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-slate-200 dark:from-white dark:via-indigo-100 dark:to-slate-300 bg-clip-text text-transparent light:from-slate-900 light:to-slate-700">
          Portfolio Analytics
        </h1>
        <p className="text-slate-400 text-xs md:text-sm">In-depth statistical evaluation and health assessment of your equity assets.</p>
      </div>

      {/* Main charts layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Growth Trend Area Chart */}
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase flex items-center">
              <TrendingUp size={16} className="mr-2 text-brand-indigo" />
              Growth Curve (30D)
            </h2>
            <span className="text-[10px] text-brand-indigo font-bold px-2 py-0.5 bg-brand-indigo/10 rounded-full">Simulated Trend</span>
          </div>

          <div className="h-64 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} tickFormatter={(val) => `$${(val/1000).toFixed(0)}k`} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(15, 23, 42, 0.85)', 
                    backdropFilter: 'blur(8px)',
                    borderColor: 'rgba(255,255,255,0.08)',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px'
                  }}
                  formatter={(value) => [`$${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`, 'Balance']}
                />
                <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Volatility Risk Assessment Card */}
        <GlassCard className="flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase flex items-center mb-4">
              <ShieldAlert size={16} className="mr-2 text-brand-violet" />
              Risk Index Analysis
            </h2>

            {/* Gauge bar container */}
            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-slate-400">Weighted Risk Index</span>
                <span className="font-bold text-slate-200 light:text-slate-800">{risk.score} / 100</span>
              </div>
              
              {/* Colored Indicator bar */}
              <div className="w-full h-3 bg-slate-950/20 dark:bg-slate-900/40 border border-glass-border dark:border-glass-border-dark rounded-full overflow-hidden relative p-0.5">
                <div 
                  className="h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(99,102,241,0.5)]" 
                  style={{ 
                    width: `${risk.score}%`,
                    backgroundColor: risk.color
                  }}
                />
              </div>

              {/* Strategy Details */}
              <div className="p-3.5 rounded-xl border border-glass-border dark:border-glass-border-dark bg-white/2 dark:bg-slate-900/10 space-y-1.5">
                <div className="flex items-center space-x-2 text-xs font-extrabold">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: risk.color }} />
                  <span className="text-slate-200 light:text-slate-800 uppercase tracking-wider">{risk.rating} Profile</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-normal font-semibold">
                  {risk.desc}
                </p>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-500 font-semibold italic border-t border-glass-border/40 dark:border-glass-border-dark/40 pt-4 mt-6">
            Volatility ratings are computed dynamically matching real-time asset concentrations and sector beta limits.
          </div>
        </GlassCard>

        {/* Monthly growth bar chart */}
        <GlassCard className="lg:col-span-1">
          <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase flex items-center mb-4">
            <BarChart3 size={16} className="mr-2 text-brand-cyan" />
            Monthly Growth Returns
          </h2>

          <div className="h-60 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyGrowth} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} tickFormatter={(val) => `${val}%`} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(15, 23, 42, 0.85)', 
                    backdropFilter: 'blur(8px)',
                    borderColor: 'rgba(255,255,255,0.08)',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px'
                  }}
                  formatter={(value) => [`${value}%`, 'Return']}
                />
                <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
                  {monthlyGrowth.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.rate >= 0 ? '#10b981' : '#f43f5e'} 
                      fillOpacity={0.25}
                      stroke={entry.rate >= 0 ? '#10b981' : '#f43f5e'}
                      strokeWidth={1}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Automated Intelligence Insights list */}
        <GlassCard className="lg:col-span-2">
          <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase flex items-center mb-4">
            <Lightbulb size={16} className="mr-2 text-brand-amber animate-glow-pulse" />
            Automated Insights
          </h2>

          <div className="space-y-3">
            {insights.map((insight, idx) => (
              <div 
                key={idx}
                className="flex items-start space-x-3 p-3.5 rounded-xl border border-glass-border dark:border-glass-border-dark bg-white/2 dark:bg-slate-900/5 hover:bg-slate-900/10 transition-colors"
              >
                {insight.type === 'success' && (
                  <CheckCircle2 size={16} className="text-brand-emerald mt-0.5 shrink-0" />
                )}
                {insight.type === 'warning' && (
                  <AlertCircle size={16} className="text-brand-amber mt-0.5 shrink-0 animate-pulse" />
                )}
                {insight.type === 'info' && (
                  <AlertCircle size={16} className="text-brand-cyan mt-0.5 shrink-0" />
                )}
                <p className="text-xs font-semibold text-slate-300 light:text-slate-700 leading-normal">
                  {insight.text}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>

      </div>
    </div>
  );
};

export default Analysis;
