
export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  description: string;
  account: string;
  type: 'expense' | 'income';
}

export interface Account {
  id: string;
  name: string;
  balance: number;
  type: 'bank' | 'ewallet' | 'crypto' | 'cash';
  color: string;
}

export interface DailyData {
  date: string;
  income: number;
  expense: number;
}

export interface CategoryData {
  name: string;
  value: number;
  color: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'warning' | 'info' | 'success';
  timestamp: string;
  isRead: boolean;
}

export interface Budget {
  category: string;
  limit: number;
  spent: number;
  color: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  color: string;
  icon?: string;
}

export interface Investment {
  id: string;
  name: string;
  symbol: string;
  type: 'stock' | 'crypto' | 'etf' | 'bond';
  quantity: number;
  avgBuyPrice: number;
  currentPrice: number;
  color: string;
}

export interface ScannedReceipt {
  merchant: string;
  date: string;
  amount: number;
  category: string;
  items: string[];
  confidence: number;
}

export interface DashboardData {
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpense: number;
  savingsRate: number;
  accounts: Account[];
  recentTransactions: Transaction[];
  allTransactions: Transaction[];
  dailyTrend: DailyData[];
  categoryBreakdown: CategoryData[];
  incomeVsExpense: DailyData[]; // Monthly aggregated
  budgets: Budget[];
  goals: Goal[];
  investments: Investment[];
}