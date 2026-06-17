import React, { createContext, useContext, useState, useEffect } from 'react';

const PortfolioContext = createContext(null);

const INITIAL_STOCKS = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 175.20, prevPrice: 175.20, change: 1.45, high: 176.50, low: 173.80 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 395.50, prevPrice: 395.50, change: -0.25, high: 398.00, low: 392.10 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 148.80, prevPrice: 148.80, change: 0.85, high: 149.50, low: 147.20 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 180.10, prevPrice: 180.10, change: -3.20, high: 186.40, low: 178.50 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.40, prevPrice: 875.40, change: 4.80, high: 880.00, low: 850.10 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 174.50, prevPrice: 174.50, change: 0.15, high: 176.20, low: 173.10 },
  { symbol: 'META', name: 'Meta Platforms Inc.', price: 490.20, prevPrice: 490.20, change: 2.10, high: 494.50, low: 485.00 },
  { symbol: 'NFLX', name: 'Netflix Inc.', price: 610.80, prevPrice: 610.80, change: -1.10, high: 620.00, low: 605.50 },
];

const INITIAL_HOLDINGS = [
  { symbol: 'AAPL', shares: 20, avgBuyPrice: 165.50 },
  { symbol: 'MSFT', shares: 10, avgBuyPrice: 380.20 },
  { symbol: 'NVDA', shares: 15, avgBuyPrice: 720.00 },
];

const INITIAL_TRANSACTIONS = [
  { id: 't1', type: 'BUY', symbol: 'AAPL', shares: 20, price: 165.50, date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 't2', type: 'BUY', symbol: 'MSFT', shares: 10, price: 380.20, date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 't3', type: 'BUY', symbol: 'NVDA', shares: 15, price: 720.00, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
];

const INITIAL_PROFILE = {
  name: 'Alex Mercer',
  email: 'alex.mercer@apex.com',
  strategy: 'Aggressive Growth',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
  notifyOnPriceAlerts: true,
  notifyOnWeeklyDigest: true,
};

export const PortfolioProvider = ({ children }) => {
  const [stocks, setStocks] = useState(() => {
    const saved = localStorage.getItem('stp_stocks');
    return saved ? JSON.parse(saved) : INITIAL_STOCKS;
  });

  const [cash, setCash] = useState(() => {
    const saved = localStorage.getItem('stp_cash');
    return saved ? parseFloat(saved) : 25000.00; // Let's give them $25,000 cash remaining
  });

  const [holdings, setHoldings] = useState(() => {
    const saved = localStorage.getItem('stp_holdings');
    return saved ? JSON.parse(saved) : INITIAL_HOLDINGS;
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('stp_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('stp_watchlist');
    return saved ? JSON.parse(saved) : ['AAPL', 'TSLA', 'NVDA', 'GOOGL'];
  });

  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('stp_profile');
    return saved ? JSON.parse(saved) : INITIAL_PROFILE;
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('stp_theme');
    return saved ? saved : 'dark';
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem('stp_is_logged_in');
    return saved === 'true';
  });

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('stp_stocks', JSON.stringify(stocks));
  }, [stocks]);

  useEffect(() => {
    localStorage.setItem('stp_cash', cash.toString());
  }, [cash]);

  useEffect(() => {
    localStorage.setItem('stp_holdings', JSON.stringify(holdings));
  }, [holdings]);

  useEffect(() => {
    localStorage.setItem('stp_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('stp_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem('stp_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('stp_theme', theme);
    const root = window.document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('stp_is_logged_in', isLoggedIn.toString());
  }, [isLoggedIn]);

  // Simulate Stock Market Ticks
  useEffect(() => {
    const interval = setInterval(() => {
      setStocks((prevStocks) => {
        return prevStocks.map((stock) => {
          // Change rate between -1.5% and +1.5%
          const pctChange = (Math.random() * 3 - 1.5) / 100;
          const priceDiff = stock.price * pctChange;
          const newPrice = Math.max(1, parseFloat((stock.price + priceDiff).toFixed(2)));
          
          // Re-calculate change percentage and highs/lows
          const originalPrice = INITIAL_STOCKS.find(s => s.symbol === stock.symbol).price;
          const overallChange = parseFloat((((newPrice - originalPrice) / originalPrice) * 100).toFixed(2));
          const newHigh = Math.max(stock.high, newPrice);
          const newLow = Math.min(stock.low, newPrice);

          return {
            ...stock,
            prevPrice: stock.price,
            price: newPrice,
            change: overallChange,
            high: parseFloat(newHigh.toFixed(2)),
            low: parseFloat(newLow.toFixed(2)),
          };
        });
      });
    }, 4000); // Ticks every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const login = () => {
    setIsLoggedIn(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const toggleWatchlist = (symbol) => {
    setWatchlist(prev => 
      prev.includes(symbol)
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    );
  };

  const buyStock = (symbol, sharesCount, executePrice) => {
    const totalCost = sharesCount * executePrice;
    if (totalCost > cash) {
      return { success: false, message: 'Insufficient cash balance.' };
    }

    setCash(prev => parseFloat((prev - totalCost).toFixed(2)));

    setHoldings(prevHoldings => {
      const existing = prevHoldings.find(h => h.symbol === symbol);
      if (existing) {
        const totalShares = existing.shares + sharesCount;
        const totalCostBasis = (existing.shares * existing.avgBuyPrice) + totalCost;
        const avgBuyPrice = parseFloat((totalCostBasis / totalShares).toFixed(2));
        return prevHoldings.map(h => 
          h.symbol === symbol 
            ? { ...h, shares: totalShares, avgBuyPrice }
            : h
        );
      } else {
        return [...prevHoldings, { symbol, shares: sharesCount, avgBuyPrice: executePrice }];
      }
    });

    const newTx = {
      id: 't_' + Math.random().toString(36).substr(2, 9),
      type: 'BUY',
      symbol,
      shares: sharesCount,
      price: executePrice,
      date: new Date().toISOString()
    };
    setTransactions(prev => [newTx, ...prev]);

    return { success: true, message: `Successfully bought ${sharesCount} shares of ${symbol}.` };
  };

  const sellStock = (symbol, sharesCount, executePrice) => {
    const existing = holdings.find(h => h.symbol === symbol);
    if (!existing || existing.shares < sharesCount) {
      return { success: false, message: 'Not enough shares owned to execute sale.' };
    }

    const totalCredit = sharesCount * executePrice;
    setCash(prev => parseFloat((prev + totalCredit).toFixed(2)));

    setHoldings(prevHoldings => {
      return prevHoldings.map(h => {
        if (h.symbol === symbol) {
          const remainingShares = h.shares - sharesCount;
          return { ...h, shares: remainingShares };
        }
        return h;
      }).filter(h => h.shares > 0);
    });

    const newTx = {
      id: 't_' + Math.random().toString(36).substr(2, 9),
      type: 'SELL',
      symbol,
      shares: sharesCount,
      price: executePrice,
      date: new Date().toISOString()
    };
    setTransactions(prev => [newTx, ...prev]);

    return { success: true, message: `Successfully sold ${sharesCount} shares of ${symbol}.` };
  };

  const updateProfile = (updatedProfile) => {
    setProfile(prev => ({ ...prev, ...updatedProfile }));
  };

  // Helper calculations for visual metrics
  const getPortfolioValue = () => {
    const holdingsValue = holdings.reduce((sum, h) => {
      const stock = stocks.find(s => s.symbol === h.symbol);
      const currentPrice = stock ? stock.price : h.avgBuyPrice;
      return sum + (h.shares * currentPrice);
    }, 0);
    return parseFloat(holdingsValue.toFixed(2));
  };

  const getTotalBalance = () => {
    return parseFloat((getPortfolioValue() + cash).toFixed(2));
  };

  const getTotalCostBasis = () => {
    return holdings.reduce((sum, h) => sum + (h.shares * h.avgBuyPrice), 0);
  };

  const getTotalGainLoss = () => {
    const currentVal = getPortfolioValue();
    const costBasis = getTotalCostBasis();
    const gainLoss = currentVal - costBasis;
    const pct = costBasis > 0 ? (gainLoss / costBasis) * 100 : 0;
    return {
      value: parseFloat(gainLoss.toFixed(2)),
      percentage: parseFloat(pct.toFixed(2))
    };
  };

  return (
    <PortfolioContext.Provider value={{
      stocks,
      cash,
      holdings,
      transactions,
      watchlist,
      profile,
      theme,
      isLoggedIn,
      login,
      logout,
      toggleTheme,
      toggleWatchlist,
      buyStock,
      sellStock,
      updateProfile,
      getPortfolioValue,
      getTotalBalance,
      getTotalGainLoss,
      getTotalCostBasis,
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
