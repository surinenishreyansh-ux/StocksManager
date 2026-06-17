import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { GlassCard } from '../components/GlassCard';
import { StatCounter } from '../components/StatCounter';
import { 
  Search, 
  ArrowUpRight, 
  ArrowDownRight, 
  Bookmark, 
  BookmarkCheck, 
  Plus, 
  Minus,
  X,
  CreditCard,
  Layers,
  Banknote
} from 'lucide-react';

export const Portfolio = () => {
  const { 
    stocks, 
    cash, 
    holdings, 
    watchlist, 
    toggleWatchlist, 
    buyStock, 
    sellStock,
    getPortfolioValue,
    getTotalCostBasis
  } = usePortfolio();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('ALL'); // 'ALL', 'OWNED', 'WATCHLIST'
  
  // Trade Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);
  const [tradeType, setTradeType] = useState('BUY'); // 'BUY' or 'SELL'
  const [sharesAmount, setSharesAmount] = useState('5');
  const [modalFeedback, setModalFeedback] = useState({ type: '', message: '' });

  const portfolioValue = getPortfolioValue();
  const costBasis = getTotalCostBasis();

  // Handle Search and Filters
  const filteredStocks = stocks.filter(stock => {
    const matchesSearch = stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          stock.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const holding = holdings.find(h => h.symbol === stock.symbol);
    const isOwned = holding && holding.shares > 0;
    const isWatched = watchlist.includes(stock.symbol);

    if (filterType === 'OWNED') return matchesSearch && isOwned;
    if (filterType === 'WATCHLIST') return matchesSearch && isWatched;
    return matchesSearch;
  });

  const openTradeModal = (stock, type = 'BUY') => {
    setSelectedStock(stock);
    setTradeType(type);
    setSharesAmount('5');
    setModalFeedback({ type: '', message: '' });
    setIsModalOpen(true);
  };

  const closeTradeModal = () => {
    setIsModalOpen(false);
    setSelectedStock(null);
  };

  const handleExecuteTrade = (e) => {
    e.preventDefault();
    const count = parseInt(sharesAmount, 10);
    if (isNaN(count) || count <= 0) {
      setModalFeedback({ type: 'error', message: 'Please enter a valid positive number of shares.' });
      return;
    }

    if (tradeType === 'BUY') {
      const result = buyStock(selectedStock.symbol, count, selectedStock.price);
      if (result.success) {
        setModalFeedback({ type: 'success', message: result.message });
        setTimeout(() => closeTradeModal(), 1500);
      } else {
        setModalFeedback({ type: 'error', message: result.message });
      }
    } else {
      const result = sellStock(selectedStock.symbol, count, selectedStock.price);
      if (result.success) {
        setModalFeedback({ type: 'success', message: result.message });
        setTimeout(() => closeTradeModal(), 1500);
      } else {
        setModalFeedback({ type: 'error', message: result.message });
      }
    }
  };

  const ownedSharesOf = (symbol) => {
    const holding = holdings.find(h => h.symbol === symbol);
    return holding ? holding.shares : 0;
  };

  const avgBuyPriceOf = (symbol) => {
    const holding = holdings.find(h => h.symbol === symbol);
    return holding ? holding.avgBuyPrice : 0;
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in select-none">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-slate-200 dark:from-white dark:via-indigo-100 dark:to-slate-300 bg-clip-text text-transparent light:from-slate-900 light:to-slate-700">
            Securities Portfolio
          </h1>
          <p className="text-slate-400 text-xs md:text-sm">Manage, search, and trade assets dynamically.</p>
        </div>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <GlassCard className="flex items-center space-x-4">
          <div className="bg-brand-indigo/10 p-3 rounded-2xl text-brand-indigo border border-brand-indigo/15">
            <Layers size={22} />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Asset Value</span>
            <div className="text-xl font-extrabold text-white dark:text-white light:text-slate-800">
              <StatCounter value={portfolioValue} prefix="$" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center space-x-4">
          <div className="bg-brand-emerald/10 p-3 rounded-2xl text-brand-emerald border border-brand-emerald/15">
            <Banknote size={22} />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Available Capital</span>
            <div className="text-xl font-extrabold text-white dark:text-white light:text-slate-800">
              <StatCounter value={cash} prefix="$" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center space-x-4">
          <div className="bg-brand-violet/10 p-3 rounded-2xl text-brand-violet border border-brand-violet/15">
            <CreditCard size={22} />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Initial Cost Basis</span>
            <div className="text-xl font-extrabold text-white dark:text-white light:text-slate-800">
              <StatCounter value={costBasis} prefix="$" />
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Search and Filters Section */}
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
            placeholder="Search symbol or company..."
          />
        </div>

        {/* Buttons filters */}
        <div className="flex bg-slate-950/20 dark:bg-slate-950/30 p-1.5 rounded-xl border border-glass-border dark:border-glass-border-dark w-full md:w-max justify-around">
          {[
            { label: 'All Stocks', val: 'ALL' },
            { label: 'Owned Assets', val: 'OWNED' },
            { label: 'Watchlist', val: 'WATCHLIST' }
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

      {/* Stocks Table */}
      <GlassCard className="overflow-x-auto no-scrollbar !p-0">
        <table className="glass-table min-w-full">
          <thead>
            <tr>
              <th>Stock</th>
              <th>Market Price</th>
              <th>Today's Change</th>
              <th>Avg Buy Price</th>
              <th>Owned Position</th>
              <th>Securities Value</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStocks.length > 0 ? (
              filteredStocks.map((stock) => {
                const ownedShares = ownedSharesOf(stock.symbol);
                const avgBuy = avgBuyPriceOf(stock.symbol);
                const marketVal = ownedShares * stock.price;
                const gainLossVal = ownedShares > 0 ? (stock.price - avgBuy) * ownedShares : 0;
                const gainLossPct = avgBuy > 0 ? ((stock.price - avgBuy) / avgBuy) * 100 : 0;

                const isWatched = watchlist.includes(stock.symbol);

                return (
                  <tr key={stock.symbol}>
                    
                    {/* Stock Detail */}
                    <td>
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => toggleWatchlist(stock.symbol)}
                          className={`hover:scale-110 transition-transform ${isWatched ? 'text-brand-indigo' : 'text-slate-500'}`}
                          title={isWatched ? 'Remove from Watchlist' : 'Add to Watchlist'}
                        >
                          {isWatched ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                        </button>
                        <div>
                          <div className="text-xs font-bold text-white dark:text-white light:text-slate-800">{stock.symbol}</div>
                          <div className="text-[10px] text-slate-400 font-semibold truncate max-w-[120px]">{stock.name}</div>
                        </div>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="text-xs font-bold text-slate-200 light:text-slate-800">
                      ${stock.price.toFixed(2)}
                    </td>

                    {/* Today change */}
                    <td>
                      <span className={`text-xs font-bold inline-flex items-center ${stock.change >= 0 ? 'text-brand-emerald' : 'text-brand-rose'}`}>
                        {stock.change >= 0 ? <ArrowUpRight size={14} className="mr-0.5" /> : <ArrowDownRight size={14} className="mr-0.5" />}
                        {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                      </span>
                    </td>

                    {/* Avg Buy Price */}
                    <td className="text-xs font-semibold text-slate-400">
                      {ownedShares > 0 ? `$${avgBuy.toFixed(2)}` : '--'}
                    </td>

                    {/* Owned Position */}
                    <td>
                      {ownedShares > 0 ? (
                        <div>
                          <div className="text-xs font-bold text-slate-200 light:text-slate-800">{ownedShares} shares</div>
                          <div className={`text-[9px] font-bold flex items-center ${gainLossVal >= 0 ? 'text-brand-emerald' : 'text-brand-rose'}`}>
                            {gainLossVal >= 0 ? '+' : ''}${gainLossVal.toFixed(2)} ({gainLossVal >= 0 ? '+' : ''}{gainLossPct.toFixed(1)}%)
                          </div>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-500 italic">No holdings</span>
                      )}
                    </td>

                    {/* Securities Value */}
                    <td className="text-xs font-bold text-slate-200 light:text-slate-800">
                      {ownedShares > 0 ? `$${marketVal.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : '--'}
                    </td>

                    {/* Actions */}
                    <td className="text-right whitespace-nowrap">
                      <div className="flex items-center justify-end space-x-1.5">
                        <button
                          onClick={() => openTradeModal(stock, 'BUY')}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald hover:bg-brand-emerald/20 transition-all flex items-center"
                        >
                          <Plus size={12} className="mr-1" />
                          Buy
                        </button>
                        
                        {ownedShares > 0 && (
                          <button
                            onClick={() => openTradeModal(stock, 'SELL')}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-brand-rose/10 border border-brand-rose/20 text-brand-rose hover:bg-brand-rose/20 transition-all flex items-center"
                          >
                            <Minus size={12} className="mr-1" />
                            Sell
                          </button>
                        )}
                      </div>
                    </td>

                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={7} className="text-center py-12 text-xs text-slate-400 italic">
                  No stocks match the selected search and filter criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </GlassCard>

      {/* Trade execution modal */}
      {isModalOpen && selectedStock && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          
          <GlassCard className="w-full max-w-md shadow-2xl relative border border-white/10 dark:border-white/5 animate-fade-in-up">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-glass-border dark:border-glass-border-dark mb-5">
              <div>
                <h3 className="text-base font-extrabold text-white dark:text-white light:text-slate-800">
                  Trade {selectedStock.symbol}
                </h3>
                <p className="text-[10px] text-slate-400 font-semibold">{selectedStock.name}</p>
              </div>
              <button 
                onClick={closeTradeModal}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Error or Success Feedback */}
            {modalFeedback.message && (
              <div className={`p-3 rounded-xl text-center text-xs font-bold mb-4 border ${
                modalFeedback.type === 'success' 
                  ? 'bg-brand-emerald/10 border-brand-emerald/25 text-brand-emerald' 
                  : 'bg-brand-rose/10 border-brand-rose/25 text-brand-rose'
              }`}>
                {modalFeedback.message}
              </div>
            )}

            <form onSubmit={handleExecuteTrade} className="space-y-4">
              
              {/* Tabs for Trade Type */}
              <div className="flex p-1 rounded-xl bg-slate-950/20 border border-glass-border dark:border-glass-border-dark">
                <button
                  type="button"
                  onClick={() => setTradeType('BUY')}
                  className={`flex-1 py-2 rounded-lg text-xs font-extrabold transition-all ${
                    tradeType === 'BUY'
                      ? 'bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20 shadow-md'
                      : 'text-slate-400 border border-transparent'
                  }`}
                >
                  BUY ORDER
                </button>
                <button
                  type="button"
                  disabled={ownedSharesOf(selectedStock.symbol) <= 0}
                  onClick={() => setTradeType('SELL')}
                  className={`flex-1 py-2 rounded-lg text-xs font-extrabold transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                    tradeType === 'SELL'
                      ? 'bg-brand-rose/10 text-brand-rose border border-brand-rose/20 shadow-md'
                      : 'text-slate-400 border border-transparent'
                  }`}
                >
                  SELL ORDER
                </button>
              </div>

              {/* Balances Quick details */}
              <div className="grid grid-cols-2 gap-4 text-xs font-bold border-y border-glass-border/40 dark:border-glass-border-dark/40 py-3 bg-white/2 dark:bg-slate-900/10 rounded-xl px-3">
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase font-semibold">Available Capital</span>
                  <span className="text-slate-200 light:text-slate-800">${cash.toLocaleString()}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 block text-[9px] uppercase font-semibold">Current Holdings</span>
                  <span className="text-slate-200 light:text-slate-800">{ownedSharesOf(selectedStock.symbol)} shares</span>
                </div>
              </div>

              {/* Stats detail */}
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-slate-400">Unit Stock Price:</span>
                <span className="text-slate-200 light:text-slate-800">${selectedStock.price.toFixed(2)}</span>
              </div>

              {/* Shares Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Order Quantity (Shares)</label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={sharesAmount}
                  onChange={(e) => setSharesAmount(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm glass-input"
                  required
                />
              </div>

              {/* Cost Basis calculation */}
              <div className="flex justify-between items-center text-sm font-extrabold border-t border-glass-border/40 dark:border-glass-border-dark/40 pt-4 mt-2">
                <span className="text-slate-400">Total {tradeType === 'BUY' ? 'Cost Basis' : 'Proceeds'}:</span>
                <span className={tradeType === 'BUY' ? 'text-brand-emerald' : 'text-brand-rose'}>
                  ${((parseInt(sharesAmount, 10) || 0) * selectedStock.price).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                className={`w-full py-3.5 rounded-xl font-extrabold text-xs text-white transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-lg ${
                  tradeType === 'BUY'
                    ? 'bg-gradient-to-r from-brand-emerald to-emerald-500 hover:shadow-brand-emerald/30'
                    : 'bg-gradient-to-r from-brand-rose to-rose-500 hover:shadow-brand-rose/30'
                }`}
              >
                EXECUTE ORDER
              </button>

            </form>
          </GlassCard>
        </div>
      )}

    </div>
  );
};

export default Portfolio;
