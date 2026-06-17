import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { GlassCard } from '../components/GlassCard';
import { Search, History, ArrowDownLeft, ArrowUpRight } from 'lucide-react';

export const Transactions = () => {
  const { transactions } = usePortfolio();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('ALL'); // 'ALL', 'BUY', 'SELL'

  // Filter transactions based on type and search query
  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'ALL' || tx.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6 pb-12 animate-fade-in select-none">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-slate-200 dark:from-white dark:via-indigo-100 dark:to-slate-300 bg-clip-text text-transparent light:from-slate-900 light:to-slate-700">
          Transaction Ledger
        </h1>
        <p className="text-slate-400 text-xs md:text-sm">Historical record of all equity buy and sell orders executed on your account.</p>
      </div>

      {/* Control panel */}
      <GlassCard className="!p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl text-xs glass-input"
            placeholder="Search by stock symbol..."
          />
        </div>

        {/* Filters */}
        <div className="flex bg-slate-950/20 dark:bg-slate-950/30 p-1.5 rounded-xl border border-glass-border dark:border-glass-border-dark w-full md:w-max justify-around">
          {[
            { label: 'All Orders', val: 'ALL' },
            { label: 'Buys Only', val: 'BUY' },
            { label: 'Sells Only', val: 'SELL' }
          ].map(btn => (
            <button
              key={btn.val}
              onClick={() => setFilterType(btn.val)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterType === btn.val
                  ? 'bg-brand-indigo/15 text-brand-indigo border border-brand-indigo/25'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Ledger Table */}
      <GlassCard className="overflow-x-auto no-scrollbar !p-0">
        <table className="glass-table min-w-full">
          <thead>
            <tr>
              <th>ID</th>
              <th>Transaction</th>
              <th>Asset</th>
              <th>Quantity</th>
              <th>Execution Price</th>
              <th>Net Value</th>
              <th className="text-right">Settlement Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((tx) => {
                const totalCost = tx.shares * tx.price;
                return (
                  <tr key={tx.id}>
                    {/* ID */}
                    <td className="text-[10px] font-mono text-slate-500">
                      {tx.id}
                    </td>

                    {/* Type Badge */}
                    <td>
                      <span className={`inline-flex items-center space-x-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        tx.type === 'BUY' 
                          ? 'bg-brand-emerald/10 text-brand-emerald border-brand-emerald/20' 
                          : 'bg-brand-rose/10 text-brand-rose border-brand-rose/20'
                      }`}>
                        {tx.type === 'BUY' ? <ArrowDownLeft size={10} /> : <ArrowUpRight size={10} />}
                        <span>{tx.type}</span>
                      </span>
                    </td>

                    {/* Asset Symbol */}
                    <td className="text-xs font-bold text-white dark:text-white light:text-slate-800">
                      {tx.symbol}
                    </td>

                    {/* Shares */}
                    <td className="text-xs font-semibold text-slate-300">
                      {tx.shares} shares
                    </td>

                    {/* Unit Price */}
                    <td className="text-xs font-semibold text-slate-400">
                      ${tx.price.toFixed(2)}
                    </td>

                    {/* Net Value */}
                    <td className={`text-xs font-bold ${tx.type === 'BUY' ? 'text-slate-200 light:text-slate-800' : 'text-slate-200 light:text-slate-800'}`}>
                      ${totalCost.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>

                    {/* Date */}
                    <td className="text-xs font-semibold text-slate-400 text-right">
                      {new Date(tx.date).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={7} className="text-center py-12 text-xs text-slate-400 italic">
                  No transaction records found matching details.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </GlassCard>

    </div>
  );
};

export default Transactions;
