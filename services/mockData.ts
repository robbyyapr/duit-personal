
import { DashboardData, Account, Transaction, DailyData, CategoryData, Notification, Budget, Goal, Investment } from '../types';

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
};

export const generateNotifications = (data: DashboardData): Notification[] => {
  const notifications: Notification[] = [];

  // Low balance check (< 200k)
  data.accounts.forEach(acc => {
    if (acc.balance < 200000) {
      notifications.push({
        id: `low-bal-${acc.id}`,
        title: 'Low Balance Alert',
        message: `Your ${acc.name} balance is running low (${formatCurrency(acc.balance)}).`,
        type: 'warning',
        timestamp: 'Just now',
        isRead: false
      });
    }
  });

  // High spending check (Top category > 30% of total expense)
  const topCategory = data.categoryBreakdown[0];
  if (topCategory && data.monthlyExpense > 0 && (topCategory.value / data.monthlyExpense) > 0.3) {
    notifications.push({
      id: 'high-spend',
      title: 'Unusual Spending',
      message: `You've spent ${formatCurrency(topCategory.value)} on ${topCategory.name}, which is ${Math.round((topCategory.value / data.monthlyExpense) * 100)}% of your monthly expenses.`,
      type: 'warning',
      timestamp: '2 hours ago',
      isRead: false
    });
  }

  // System/AI Insights
  notifications.push({
    id: 'weekly-summary',
    title: 'Smart Insight',
    message: 'Your savings rate increased by 5.2% compared to last month. Great job keeping expenses down!',
    type: 'success',
    timestamp: '5 hours ago',
    isRead: false
  });
  
  notifications.push({
    id: 'bill-reminder',
    title: 'Upcoming Prediction',
    message: 'Based on your history, an internet bill (~Rp 350.000) is likely due in 3 days.',
    type: 'info',
    timestamp: '1 day ago',
    isRead: true
  });

  return notifications;
};

export const generateMockData = (): DashboardData => {
  const accounts: Account[] = [
    { id: '1', name: 'Main BCA', balance: 15450000, type: 'bank', color: '#6366f1' },
    { id: '2', name: 'Jenius Saver', balance: 8200000, type: 'bank', color: '#3b82f6' },
    { id: '3', name: 'GoPay', balance: 350000, type: 'ewallet', color: '#10b981' },
    { id: '4', name: 'OVO', balance: 125000, type: 'ewallet', color: '#8b5cf6' },
    { id: '5', name: 'Binance USDT', balance: 4500000, type: 'crypto', color: '#f59e0b' },
  ];

  const totalBalance = accounts.reduce((acc, curr) => acc + curr.balance, 0);

  // Generate last 30 days trend
  const dailyTrend: DailyData[] = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
    
    // Simulate some variance
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    const baseExpense = isWeekend ? 450000 : 150000;
    
    dailyTrend.push({
      date: dateStr,
      expense: Math.floor(Math.random() * baseExpense) + 50000,
      income: i % 14 === 0 ? 12000000 : (Math.random() > 0.9 ? 500000 : 0) // Payday every 2 weeks + random freelance
    });
  }

  const categoryBreakdown: CategoryData[] = [
    { name: 'Food & Dining', value: 3500000, color: '#f43f5e' },
    { name: 'Transport', value: 1200000, color: '#f59e0b' },
    { name: 'Shopping', value: 2100000, color: '#8b5cf6' },
    { name: 'Utilities', value: 1500000, color: '#3b82f6' },
    { name: 'Entertainment', value: 850000, color: '#10b981' },
    { name: 'Others', value: 450000, color: '#64748b' },
  ];

  const monthlyIncome = dailyTrend.reduce((acc, curr) => acc + curr.income, 0);
  const monthlyExpense = dailyTrend.reduce((acc, curr) => acc + curr.expense, 0);
  const savingsRate = ((monthlyIncome - monthlyExpense) / monthlyIncome) * 100;

  const recentTransactions: Transaction[] = [
    { id: 't1', date: 'Today, 10:42 AM', amount: 45000, category: 'Food', description: 'Kopi Kenangan', account: 'GoPay', type: 'expense' },
    { id: 't2', date: 'Today, 08:15 AM', amount: 25000, category: 'Transport', description: 'Gojek to Office', account: 'GoPay', type: 'expense' },
    { id: 't3', date: 'Yesterday', amount: 150000, category: 'Shopping', description: 'Tokopedia Topup', account: 'Main BCA', type: 'expense' },
    { id: 't4', date: 'Yesterday', amount: 5000000, category: 'Income', description: 'Freelance Project A', account: 'Jenius Saver', type: 'income' },
    { id: 't5', date: '2 days ago', amount: 320000, category: 'Utilities', description: 'Internet Bill', account: 'Main BCA', type: 'expense' },
  ];

  // Generate a larger set for All Transactions view
  const allTransactions: Transaction[] = [...recentTransactions];
  const categories = ['Food', 'Transport', 'Shopping', 'Utilities', 'Entertainment', 'Others'];
  const descriptions = ['Indomaret', 'Grab', 'Netflix', 'PLN Token', 'Starbucks', 'Uniqlo', 'Spotify', 'Lunch w/ Team'];
  
  for(let i=0; i<20; i++) {
     const isIncome = Math.random() > 0.9;
     const amount = isIncome ? 500000 + Math.random() * 2000000 : 20000 + Math.random() * 500000;
     allTransactions.push({
         id: `tx-${i}`,
         date: `${Math.floor(i/3) + 3} days ago`,
         amount: Math.floor(amount),
         category: isIncome ? 'Income' : categories[Math.floor(Math.random() * categories.length)],
         description: isIncome ? 'Refund / Bonus' : descriptions[Math.floor(Math.random() * descriptions.length)],
         account: accounts[Math.floor(Math.random() * accounts.length)].name,
         type: isIncome ? 'income' : 'expense'
     });
  }

  // Generate budgets based on categories (some over, some under)
  const budgets: Budget[] = categoryBreakdown.map(cat => ({
    category: cat.name,
    spent: cat.value,
    limit: cat.value * (Math.random() > 0.4 ? 1.2 : 0.85), // Randomize if over or under budget
    color: cat.color
  }));

  const goals: Goal[] = [
    { id: 'g1', name: 'Emergency Fund', currentAmount: 45000000, targetAmount: 60000000, deadline: 'Dec 2024', color: '#10b981' },
    { id: 'g2', name: 'Japan Trip', currentAmount: 12500000, targetAmount: 35000000, deadline: 'Apr 2025', color: '#f59e0b' },
    { id: 'g3', name: 'New MacBook', currentAmount: 5000000, targetAmount: 25000000, deadline: 'Aug 2024', color: '#6366f1' },
  ];

  const investments: Investment[] = [
    { id: 'inv1', name: 'Bank Central Asia', symbol: 'BBCA', type: 'stock', quantity: 500, avgBuyPrice: 8200, currentPrice: 9550, color: '#6366f1' },
    { id: 'inv2', name: 'Telkom Indonesia', symbol: 'TLKM', type: 'stock', quantity: 1200, avgBuyPrice: 4100, currentPrice: 3850, color: '#f43f5e' },
    { id: 'inv3', name: 'Bitcoin', symbol: 'BTC', type: 'crypto', quantity: 0.045, avgBuyPrice: 650000000, currentPrice: 980000000, color: '#f59e0b' },
    { id: 'inv4', name: 'Ethereum', symbol: 'ETH', type: 'crypto', quantity: 1.2, avgBuyPrice: 32000000, currentPrice: 48000000, color: '#8b5cf6' },
    { id: 'inv5', name: 'S&P 500 ETF', symbol: 'VOO', type: 'etf', quantity: 5, avgBuyPrice: 5800000, currentPrice: 6500000, color: '#10b981' },
  ];

  return {
    totalBalance,
    monthlyIncome,
    monthlyExpense,
    savingsRate,
    accounts,
    recentTransactions,
    allTransactions,
    dailyTrend,
    categoryBreakdown,
    incomeVsExpense: dailyTrend,
    budgets,
    goals,
    investments
  };
};
