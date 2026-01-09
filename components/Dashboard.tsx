import React, { useEffect, useState } from 'react';
import { 
  Wallet, TrendingUp, TrendingDown, PiggyBank, 
  CreditCard, Activity, Search, Bell, Menu, Sparkles, RefreshCw,
  AlertTriangle, CheckCircle, Info, X, LogOut, Settings, User, Sliders, ScanLine
} from 'lucide-react';
import { generateMockData, formatCurrency, generateNotifications } from '../services/mockData';
import { getFinancialInsights } from '../services/geminiService';
import { DashboardData, Notification, Goal, Transaction } from '../types';
import { SummaryCard } from './SummaryCard';
import { DailyTrendChart, CategoryPieChart, IncomeExpenseBar } from './Charts';
import { TelegramGuide } from './TelegramGuide';
import { TransactionsView } from './TransactionsView';
import { BudgetView } from './BudgetView';
import { GoalsView } from './GoalsView';
import { InvestmentsView } from './InvestmentsView';
import { SettingsView } from './SettingsView';
import { ReceiptScannerModal } from './ReceiptScannerModal';

interface DashboardProps {
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [aiInsight, setAiInsight] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiError, setAiError] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Settings State
  const [showInvestments, setShowInvestments] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  
  // Scanner State
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  // Define navigation items dynamically
  const navItems = ['Overview', 'Transactions', 'Budget', 'Goals'];
  if (showInvestments) {
      navItems.push('Investments');
  }

  const loadData = async (refresh = false) => {
    if (refresh) setIsRefreshing(true);

    // Simulate network delay for better UX
    if (refresh) await new Promise(resolve => setTimeout(resolve, 800));

    // In a real app, we would merge existing state modifications with new fetch
    // For this mock, we only generate fresh if data is null, otherwise we keep modifications (like new goals)
    if (!data || refresh) {
        const mock = generateMockData();
        // Preserve goals if we are just refreshing to keep the demo feeling "live"
        if (data && refresh) {
            mock.goals = data.goals; 
        }
        setData(mock);
        const notifs = generateNotifications(mock);
        setNotifications(notifs);

        if (refresh || !data) {
            setAiInsight('');
            setLoadingAi(true);
            setAiError(false);
            getFinancialInsights(mock).then(text => {
                setAiInsight(text);
                if (text.includes("Unavailable") || text.includes("Unable")) {
                    setAiError(true);
                }
                setLoadingAi(false);
            });
        }
    }

    if (refresh) setIsRefreshing(false);
  };

  const refreshAiInsights = async () => {
    if (!data) return;
    setLoadingAi(true);
    setAiError(false);
    // Use current data for insight
    const text = await getFinancialInsights(data);
    setAiInsight(text);
    if (text.includes("Unavailable") || text.includes("Unable")) {
        setAiError(true);
    }
    setLoadingAi(false);
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleAddGoal = (newGoal: Omit<Goal, 'id' | 'currentAmount'>) => {
    if (!data) return;
    const goal: Goal = {
      ...newGoal,
      id: `g-${Date.now()}`,
      currentAmount: 0
    };
    setData({
      ...data,
      goals: [...data.goals, goal]
    });
  };

  const handleAddTransaction = (newTx: Partial<Transaction>) => {
    if (!data) return;
    
    const tx: Transaction = {
        id: `tx-scan-${Date.now()}`,
        date: newTx.date || 'Today',
        amount: newTx.amount || 0,
        category: newTx.category || 'Others',
        description: newTx.description || 'Scanned Receipt',
        account: newTx.account || 'Cash',
        type: newTx.type || 'expense'
    };

    setData({
        ...data,
        recentTransactions: [tx, ...data.recentTransactions],
        allTransactions: [tx, ...data.allTransactions],
        monthlyExpense: data.monthlyExpense + tx.amount,
        totalBalance: data.totalBalance - tx.amount
    });

    // Add notification
    const notif: Notification = {
        id: `notif-${Date.now()}`,
        title: 'Receipt Scanned',
        message: `Successfully added ${formatCurrency(tx.amount)} for ${tx.description}`,
        type: 'success',
        timestamp: 'Just now',
        isRead: false
    };
    setNotifications([notif, ...notifications]);
  };

  const handleToggleInvestments = (show: boolean) => {
      setShowInvestments(show);
      if (!show && activeTab === 'Investments') {
          setActiveTab('Overview');
      }
  };

  useEffect(() => {
    loadData(false);
  }, []);

  if (!data) return <div className="min-h-screen bg-background flex items-center justify-center text-white">Loading Financial Data...</div>;

  return (
    <div className="min-h-screen bg-background text-gray-100 flex flex-col md:flex-row font-sans relative">
      
      {/* Scanner Modal */}
      <ReceiptScannerModal 
        isOpen={isScannerOpen} 
        onClose={() => setIsScannerOpen(false)} 
        onSave={handleAddTransaction} 
      />

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200" 
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
          
          <aside className="relative w-72 bg-surface border-r border-gray-800 h-full flex flex-col animate-in slide-in-from-left duration-300 shadow-2xl">
             <div className="p-6 flex items-center justify-between border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-tr from-primary to-purple-500 rounded-lg flex items-center justify-center">
                    <Wallet className="text-white w-5 h-5" />
                  </div>
                  <span className="text-xl font-bold tracking-tight text-white">duit.</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-gray-400 hover:text-white bg-gray-800 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
             </div>

            <nav className="flex-1 px-4 py-6 space-y-2">
              {navItems.map((item) => (
                <button 
                  key={item} 
                  onClick={() => {
                      setActiveTab(item);
                      setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    activeTab === item 
                      ? 'bg-primary text-white shadow-lg shadow-primary/25' 
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="p-4 border-t border-gray-800">
               <button 
                 onClick={onLogout}
                 className="flex items-center gap-3 w-full p-3 text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors text-sm font-medium"
               >
                 <LogOut className="w-4 h-4" />
                 Sign Out
               </button>
            </div>
          </aside>
        </div>
      )}

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 border-r border-gray-800 bg-surface/50 backdrop-blur fixed h-full z-10">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-tr from-primary to-purple-500 rounded-lg flex items-center justify-center">
            <Wallet className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">duit.</span>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <button 
              key={item} 
              onClick={() => setActiveTab(item)}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800 space-y-3">
            <div className="bg-gray-900 rounded-lg p-3">
                <p className="text-xs text-gray-500 mb-1">Total Net Worth</p>
                <p className="font-bold text-emerald-400">{formatCurrency(data.totalBalance)}</p>
            </div>
            <button 
                 onClick={onLogout}
                 className="flex items-center gap-2 w-full p-2 text-gray-500 hover:text-rose-400 hover:bg-rose-500/5 rounded-lg transition-colors text-xs font-medium"
               >
                 <LogOut className="w-3.5 h-3.5" />
                 Sign Out
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 overflow-y-auto max-h-screen">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8 relative">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 -ml-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Financial {activeTab}</h1>
              <p className="text-gray-400 text-sm mt-1">Last updated via Telegram: Just now</p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4 z-20">
            {/* Scan Receipt Button */}
            <button 
              onClick={() => setIsScannerOpen(true)}
              className="hidden sm:flex items-center gap-2 px-3 py-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg hover:bg-indigo-500/20 transition-all text-sm font-medium"
            >
               <ScanLine size={16} />
               Scan Receipt
            </button>

            <button 
              onClick={() => loadData(true)} 
              disabled={isRefreshing}
              className={`p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-all ${isRefreshing ? 'animate-spin text-primary' : ''}`}
              title="Refresh Data"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            
            {/* Notification System */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`p-2 hover:text-white transition-colors relative ${showNotifications ? 'text-white bg-gray-800 rounded-lg' : 'text-gray-400'}`}
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-2 w-2 h-2 bg-danger rounded-full ring-2 ring-background"></span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-surface border border-gray-700 rounded-xl shadow-2xl overflow-hidden ring-1 ring-black ring-opacity-5 animate-in fade-in zoom-in-95 duration-200 z-50">
                   <div className="p-4 border-b border-gray-700 flex justify-between items-center bg-gray-800/50">
                      <h3 className="font-semibold text-white text-sm">Notifications</h3>
                      {unreadCount > 0 && (
                         <button onClick={markAllRead} className="text-xs text-primary hover:text-primary/80 font-medium">
                           Mark all read
                         </button>
                      )}
                   </div>
                   <div className="max-h-[400px] overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-8 text-center text-gray-500 text-sm">No new notifications</div>
                      ) : (
                        notifications.map(n => (
                          <div key={n.id} className={`p-4 border-b border-gray-700/50 hover:bg-gray-800/50 transition-colors flex gap-3 ${n.isRead ? 'opacity-60' : 'bg-primary/5'}`}>
                             <div className={`mt-0.5 p-1.5 rounded-full shrink-0 h-fit ${
                                n.type === 'warning' ? 'bg-amber-500/20 text-amber-400' :
                                n.type === 'success' ? 'bg-emerald-500/20 text-emerald-400' :
                                'bg-blue-500/20 text-blue-400'
                             }`}>
                                {n.type === 'warning' ? <AlertTriangle size={14} /> :
                                 n.type === 'success' ? <CheckCircle size={14} /> :
                                 <Info size={14} />}
                             </div>
                             <div>
                                <div className="flex justify-between items-start mb-1">
                                   <p className={`text-sm font-medium ${n.isRead ? 'text-gray-300' : 'text-white'}`}>{n.title}</p>
                                   <span className="text-[10px] text-gray-500 whitespace-nowrap ml-2">{n.timestamp}</span>
                                </div>
                                <p className="text-xs text-gray-400 leading-relaxed">{n.message}</p>
                             </div>
                          </div>
                        ))
                      )}
                   </div>
                </div>
              )}
            </div>

            {/* Profile Menu Backdrop */}
            {isProfileMenuOpen && (
                <div className="fixed inset-0 z-40" onClick={() => setIsProfileMenuOpen(false)}></div>
            )}

            {/* User Profile / Settings Dropdown */}
            <div className="relative">
                <button 
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="w-8 h-8 rounded-full bg-gray-700 border border-gray-600 overflow-hidden shrink-0 focus:outline-none focus:ring-2 focus:ring-primary transition-all relative z-50"
                >
                    <img src="https://picsum.photos/100/100" alt="Avatar" />
                </button>
                
                {isProfileMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-64 bg-surface border border-gray-700 rounded-xl shadow-2xl overflow-hidden ring-1 ring-black ring-opacity-5 animate-in fade-in zoom-in-95 duration-200 z-50">
                        <div className="p-4 border-b border-gray-700 bg-gray-800/30">
                             <p className="text-sm font-bold text-white">John Doe</p>
                             <p className="text-xs text-gray-500 mt-0.5">Premium Member</p>
                        </div>
                        <div className="p-2 space-y-1">
                             <div className="px-2 py-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                View Options
                             </div>
                             <label className="flex items-center justify-between p-2 hover:bg-gray-800/50 rounded-lg cursor-pointer transition-colors group select-none">
                                 <div className="flex items-center gap-2">
                                     <Activity size={14} className="text-gray-400 group-hover:text-primary transition-colors" />
                                     <span className="text-sm text-gray-300 group-hover:text-white">Investments</span>
                                 </div>
                                 <div className={`w-9 h-5 rounded-full p-0.5 transition-colors ${showInvestments ? 'bg-primary' : 'bg-gray-600'}`}>
                                     <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${showInvestments ? 'translate-x-4' : 'translate-x-0'}`}></div>
                                 </div>
                                 <input 
                                     type="checkbox" 
                                     checked={showInvestments} 
                                     onChange={(e) => handleToggleInvestments(e.target.checked)} 
                                     className="hidden" 
                                 />
                             </label>

                             {/* Mobile Scan Button */}
                             <button 
                                onClick={() => { setIsScannerOpen(true); setIsProfileMenuOpen(false); }}
                                className="sm:hidden w-full flex items-center justify-between p-2 hover:bg-gray-800/50 rounded-lg transition-colors group text-left"
                             >
                                 <div className="flex items-center gap-2">
                                     <ScanLine size={14} className="text-gray-400 group-hover:text-primary transition-colors" />
                                     <span className="text-sm text-gray-300 group-hover:text-white">Scan Receipt</span>
                                 </div>
                             </button>

                             <div className="my-1 border-t border-gray-700/50"></div>
                             
                             <button 
                                onClick={() => {
                                    setActiveTab('Settings');
                                    setIsProfileMenuOpen(false);
                                }}
                                className="w-full flex items-center justify-between p-2 hover:bg-gray-800/50 rounded-lg transition-colors group text-left"
                             >
                                 <div className="flex items-center gap-2">
                                     <Settings size={14} className="text-gray-400 group-hover:text-primary transition-colors" />
                                     <span className="text-sm text-gray-300 group-hover:text-white">Account Settings</span>
                                 </div>
                             </button>
                        </div>
                        <div className="p-2 border-t border-gray-700 mt-1">
                             <button 
                                 onClick={onLogout}
                                 className="flex items-center gap-2 w-full text-left p-2 text-sm text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                             >
                                 <LogOut size={14} />
                                 Sign Out
                             </button>
                        </div>
                    </div>
                )}
            </div>
          </div>
        </header>

        {activeTab === 'Overview' && (
          <>
            {/* AI Insight Banner */}
            <div className={`mb-8 p-4 rounded-xl border backdrop-blur flex items-start gap-4 transition-colors ${
                aiError 
                ? 'border-amber-500/30 bg-amber-500/10' 
                : 'border-indigo-500/30 bg-indigo-500/10'
            }`}>
               <div className={`p-2 rounded-lg shrink-0 ${
                   aiError ? 'bg-amber-500/20 text-amber-400' : 'bg-indigo-500/20 text-indigo-400'
               }`}>
                 {aiError ? <AlertTriangle className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
               </div>
               <div className="flex-1">
                 <div className="flex justify-between items-start">
                    <h3 className={`font-semibold text-sm mb-1 ${aiError ? 'text-amber-200' : 'text-indigo-200'}`}>
                        {aiError ? 'Insight Unavailable' : 'AI Financial Analyst'}
                    </h3>
                    {!loadingAi && (
                        <button 
                            onClick={refreshAiInsights}
                            className={`p-1 rounded hover:bg-white/10 transition-colors ${aiError ? 'text-amber-200' : 'text-indigo-200'}`}
                            title="Regenerate Insight"
                        >
                            <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                    )}
                 </div>
                 
                 {loadingAi ? (
                   <p className={`text-xs animate-pulse ${aiError ? 'text-amber-300/70' : 'text-indigo-300/70'}`}>
                       Analyzing financial patterns...
                   </p>
                 ) : (
                    <div className={`text-sm whitespace-pre-line leading-relaxed ${aiError ? 'text-amber-100/90' : 'text-indigo-100'}`}>
                       {aiInsight}
                    </div>
                 )}
               </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <SummaryCard 
                title="Total Balance" 
                value={formatCurrency(data.totalBalance)} 
                icon={<Wallet className="w-5 h-5 text-indigo-400" />}
                variant="neutral"
              />
              <SummaryCard 
                title="Income (Mo)" 
                value={formatCurrency(data.monthlyIncome)} 
                trend={12.5}
                icon={<TrendingUp className="w-5 h-5 text-emerald-400" />}
                variant="success"
              />
               <SummaryCard 
                title="Expenses (Mo)" 
                value={formatCurrency(data.monthlyExpense)} 
                trend={-2.4}
                icon={<TrendingDown className="w-5 h-5 text-rose-400" />}
                variant="danger"
              />
               <SummaryCard 
                title="Savings Rate" 
                value={`${data.savingsRate.toFixed(1)}%`} 
                icon={<PiggyBank className="w-5 h-5 text-amber-400" />}
                variant="neutral"
                trend={5.2}
                trendLabel="vs target"
              />
            </div>

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                
                {/* Main Trend Chart - Spans 2 cols */}
                <div className="lg:col-span-2 bg-surface border border-gray-700/50 rounded-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-semibold text-white">Daily Cash Flow</h3>
                        <select className="bg-gray-800 border border-gray-700 text-xs text-gray-300 rounded px-2 py-1 outline-none">
                            <option>Last 30 Days</option>
                            <option>Last 3 Months</option>
                        </select>
                    </div>
                    <DailyTrendChart data={data.dailyTrend} />
                </div>

                {/* Income vs Expense Bar */}
                <div className="bg-surface border border-gray-700/50 rounded-xl p-6 flex flex-col">
                    <h3 className="font-semibold text-white mb-6">In vs Out</h3>
                    <div className="flex-1 flex flex-col justify-center">
                        <IncomeExpenseBar income={data.monthlyIncome} expense={data.monthlyExpense} />
                        <div className="mt-4 text-center">
                            <p className="text-sm text-gray-400">Net Positive</p>
                            <p className="text-xl font-bold text-emerald-400">+{formatCurrency(data.monthlyIncome - data.monthlyExpense)}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Lower Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Accounts List */}
                <div className="bg-surface border border-gray-700/50 rounded-xl p-6">
                    <h3 className="font-semibold text-white mb-4">Accounts</h3>
                    <div className="space-y-4">
                        {data.accounts.map(acc => (
                            <div key={acc.id} className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-800/50 transition-colors cursor-default group">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xs" style={{ backgroundColor: acc.color }}>
                                        {acc.name.substring(0,2).toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white">{acc.name}</p>
                                        <p className="text-xs text-gray-500 uppercase">{acc.type}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-medium text-white">{formatCurrency(acc.balance)}</p>
                                    <p className="text-xs text-gray-500 group-hover:text-primary transition-colors">Edit via Bot</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Spending Breakdown */}
                <div className="bg-surface border border-gray-700/50 rounded-xl p-6">
                     <h3 className="font-semibold text-white mb-2">Spending Categories</h3>
                     <CategoryPieChart data={data.categoryBreakdown} />
                     <div className="mt-4 space-y-2">
                         {data.categoryBreakdown.slice(0, 3).map((cat, i) => (
                             <div key={i} className="flex justify-between items-center text-sm">
                                 <div className="flex items-center gap-2">
                                     <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }}></span>
                                     <span className="text-gray-300">{cat.name}</span>
                                 </div>
                                 <span className="text-white font-medium">{Math.round((cat.value / data.monthlyExpense) * 100)}%</span>
                             </div>
                         ))}
                     </div>
                </div>

                {/* Telegram Interaction Guide (Bot Input) */}
                <div className="flex flex-col gap-4">
                   <TelegramGuide />
                   
                   {/* Recent Transactions Mini List */}
                   <div className="bg-surface border border-gray-700/50 rounded-xl p-6 flex-1">
                       <div className="flex justify-between items-center mb-4">
                           <h3 className="font-semibold text-white">Recent Activity</h3>
                           <button 
                             className="text-xs text-primary hover:text-primary/80"
                             onClick={() => setActiveTab('Transactions')}
                           >
                             View All
                           </button>
                       </div>
                       <div className="space-y-3">
                           {data.recentTransactions.map(tx => (
                               <div key={tx.id} className="flex justify-between text-sm border-b border-gray-800 pb-2 last:border-0 last:pb-0">
                                   <div>
                                       <p className="text-white">{tx.description}</p>
                                       <p className="text-xs text-gray-500">{tx.date} • {tx.account}</p>
                                   </div>
                                   <span className={`font-medium ${tx.type === 'income' ? 'text-success' : 'text-white'}`}>
                                       {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                                   </span>
                               </div>
                           ))}
                       </div>
                   </div>
                </div>

            </div>
          </>
        )}

        {/* Other Tabs Integration */}
        {activeTab === 'Transactions' && <TransactionsView transactions={data.allTransactions} />}
        {activeTab === 'Budget' && <BudgetView budgets={data.budgets} />}
        {activeTab === 'Goals' && <GoalsView goals={data.goals} onAddGoal={handleAddGoal} />}
        {activeTab === 'Investments' && showInvestments && <InvestmentsView investments={data.investments} />}
        {activeTab === 'Settings' && <SettingsView showInvestments={showInvestments} setShowInvestments={handleToggleInvestments} />}

      </main>
    </div>
  );
};