import React from 'react';
import { Budget } from '../types';
import { formatCurrency } from '../services/mockData';
import { 
  AlertTriangle, CheckCircle, TrendingUp, Wallet,
  Utensils, Car, ShoppingBag, Zap, Film, MoreHorizontal, 
  Home, Heart, Plane, Coffee, Smartphone, Gift, Music, Briefcase
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export const BudgetView = ({ budgets }: { budgets: Budget[] }) => {
  const totalBudget = budgets.reduce((acc, b) => acc + b.limit, 0);
  const totalSpent = budgets.reduce((acc, b) => acc + b.spent, 0);
  const remaining = Math.max(0, totalBudget - totalSpent);
  const percentUsed = Math.min((totalSpent / totalBudget) * 100, 100);
  
  // Data for the donut chart
  const chartData = [
    { name: 'Spent', value: totalSpent, color: totalSpent > totalBudget ? '#f43f5e' : '#6366f1' },
    { name: 'Remaining', value: remaining, color: '#1e293b' } 
  ];

  const getCategoryIcon = (category: string, color: string, size: number = 20) => {
    const lower = category.toLowerCase();
    const props = { size, style: { color } };

    if (lower.includes('food') || lower.includes('dining') || lower.includes('eat')) return <Utensils {...props} />;
    if (lower.includes('coffee') || lower.includes('cafe')) return <Coffee {...props} />;
    if (lower.includes('transport') || lower.includes('uber') || lower.includes('grab') || lower.includes('fuel')) return <Car {...props} />;
    if (lower.includes('flight') || lower.includes('travel') || lower.includes('trip')) return <Plane {...props} />;
    if (lower.includes('shopping') || lower.includes('cloth')) return <ShoppingBag {...props} />;
    if (lower.includes('gift') || lower.includes('donation')) return <Gift {...props} />;
    if (lower.includes('util') || lower.includes('bill') || lower.includes('electric')) return <Zap {...props} />;
    if (lower.includes('phone') || lower.includes('internet') || lower.includes('wifi') || lower.includes('tech')) return <Smartphone {...props} />;
    if (lower.includes('entertainment') || lower.includes('movie') || lower.includes('cinema')) return <Film {...props} />;
    if (lower.includes('music') || lower.includes('spotify') || lower.includes('concert')) return <Music {...props} />;
    if (lower.includes('home') || lower.includes('rent') || lower.includes('house')) return <Home {...props} />;
    if (lower.includes('health') || lower.includes('doctor') || lower.includes('gym') || lower.includes('med')) return <Heart {...props} />;
    if (lower.includes('work') || lower.includes('business')) return <Briefcase {...props} />;
    
    return <MoreHorizontal {...props} />;
  };

  // Custom tooltip for Pie Chart
  const CustomPieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      if (data.name === 'Remaining' && data.value === 0) return null;
      return (
        <div className="bg-surface border border-gray-700/80 p-3 rounded-xl shadow-2xl backdrop-blur-md">
           <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full" style={{ backgroundColor: data.color }}></div>
             <span className="text-gray-300 text-xs font-medium">{data.name}</span>
           </div>
           <p className="text-white font-bold text-sm mt-1">{formatCurrency(data.value)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 md:pb-0">
       
       {/* Hero / Summary Section */}
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Status Card */}
          <div className="lg:col-span-2 bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700/50 rounded-2xl p-6 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between shadow-xl">
              {/* Content */}
              <div className="z-10 w-full sm:w-1/2 mb-6 sm:mb-0">
                  <div className="flex items-center gap-2 mb-2">
                     <div className="p-2 bg-primary/20 rounded-lg text-primary">
                        <TrendingUp size={20} />
                     </div>
                     <h2 className="text-xl font-bold text-white">Monthly Overview</h2>
                  </div>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    You've used <span className="text-white font-medium">{Math.round(percentUsed)}%</span> of your total monthly budget.
                  </p>
                  
                  <div className="space-y-4">
                      <div className="p-3 bg-gray-800/50 rounded-xl border border-gray-700/30">
                        <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">Total Budget</p>
                        <p className="text-2xl font-bold text-white">{formatCurrency(totalBudget)}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                         <div>
                            <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">Spent</p>
                            <p className="text-lg font-medium text-rose-400">{formatCurrency(totalSpent)}</p>
                         </div>
                         <div>
                            <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">Remaining</p>
                            <p className="text-lg font-medium text-emerald-400">{formatCurrency(remaining)}</p>
                         </div>
                      </div>
                  </div>
              </div>

              {/* Chart */}
              <div className="w-full sm:w-1/2 h-56 relative z-10 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={65}
                        outerRadius={85}
                        startAngle={90}
                        endAngle={-270}
                        paddingAngle={0}
                        dataKey="value"
                        stroke="none"
                        cornerRadius={4}
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomPieTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center Text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                     <span className={`text-3xl font-bold ${totalSpent > totalBudget ? 'text-rose-500' : 'text-primary'}`}>
                        {Math.round(percentUsed)}%
                     </span>
                     <span className="text-xs text-gray-400 uppercase tracking-wide mt-1">Used</span>
                  </div>
              </div>

              {/* Background Decor */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          </div>

          {/* Quick Stats / Alert Card */}
          <div className="bg-surface border border-gray-700/50 rounded-2xl p-6 flex flex-col justify-between shadow-lg">
             <div>
                <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
                    <Wallet size={16} className="text-gray-400" />
                    Category Health
                </h3>
                <div className="space-y-5">
                    {budgets.slice(0, 3).map((b, i) => {
                    const p = (b.spent / b.limit) * 100;
                    return (
                        <div key={i} className="space-y-1.5">
                            <div className="flex justify-between text-xs font-medium">
                                <div className="flex items-center gap-2">
                                  {getCategoryIcon(b.category, b.color, 14)}
                                  <span className="text-gray-300">{b.category}</span>
                                </div>
                                <span className={p > 100 ? 'text-rose-400' : 'text-emerald-400'}>{Math.round(p)}%</span>
                            </div>
                            <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                                <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${Math.min(p, 100)}%`, backgroundColor: p > 100 ? '#f43f5e' : b.color }}></div>
                            </div>
                        </div>
                    )
                    })}
                </div>
             </div>
             
             {totalSpent > totalBudget ? (
                 <div className="mt-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-start gap-3">
                    <AlertTriangle className="text-rose-400 shrink-0 mt-0.5" size={18} />
                    <div>
                        <p className="text-sm font-semibold text-rose-400 mb-1">Budget Exceeded</p>
                        <p className="text-xs text-rose-200/80 leading-snug">You have exceeded your total monthly budget. Check "Others" or "Shopping" categories.</p>
                    </div>
                 </div>
             ) : (
                <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-3">
                    <CheckCircle className="text-emerald-400 shrink-0 mt-0.5" size={18} />
                     <div>
                        <p className="text-sm font-semibold text-emerald-400 mb-1">On Track</p>
                        <p className="text-xs text-emerald-200/80 leading-snug">Great job! You are keeping your expenses well within the limits.</p>
                    </div>
                 </div>
             )}
          </div>
       </div>

       {/* Detailed Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {budgets.map((budget, idx) => {
             const percent = Math.min((budget.spent / budget.limit) * 100, 100);
             const isOver = budget.spent > budget.limit;
             const remainingCat = budget.limit - budget.spent;

             return (
               <div key={idx} className="bg-surface border border-gray-700/50 rounded-xl p-5 hover:border-gray-500 hover:bg-gray-800/50 transition-all group shadow-md">
                  <div className="flex justify-between items-start mb-4">
                     <div className="flex items-center gap-3">
                        <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 backdrop-blur-sm border"
                          style={{ 
                            backgroundColor: `${budget.color}15`, 
                            borderColor: `${budget.color}30`
                          }}
                        >
                            {getCategoryIcon(budget.category, budget.color, 24)}
                        </div>
                        <div>
                            <h3 className="font-semibold text-white">{budget.category}</h3>
                            <p className={`text-xs ${isOver ? 'text-rose-400 font-medium' : 'text-gray-400'}`}>
                                {isOver ? 'Over Limit' : `${formatCurrency(remainingCat)} left`}
                            </p>
                        </div>
                     </div>
                     <div className={`px-2 py-1 rounded-md text-xs font-bold border ${isOver ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-gray-800 text-gray-300 border-gray-700'}`}>
                        {Math.round((budget.spent / budget.limit) * 100)}%
                     </div>
                  </div>
                  
                  <div className="h-3 w-full bg-gray-900 rounded-full overflow-hidden mb-3 border border-gray-800/50">
                     <div 
                       className={`h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden`} 
                       style={{ width: `${percent}%`, backgroundColor: isOver ? '#f43f5e' : budget.color }}
                     >
                        {/* Shimmer effect for active bars */}
                        <div className="absolute inset-0 bg-white/10 animate-[shimmer_2s_infinite] skew-x-12"></div>
                     </div>
                  </div>

                  <div className="flex justify-between text-xs font-medium border-t border-gray-800 pt-3 mt-3">
                     <div className="flex flex-col">
                        <span className="text-gray-500 mb-0.5">Spent</span>
                        <span className="text-white">{formatCurrency(budget.spent)}</span>
                     </div>
                     <div className="flex flex-col text-right">
                        <span className="text-gray-500 mb-0.5">Limit</span>
                        <span className="text-gray-300">{formatCurrency(budget.limit)}</span>
                     </div>
                  </div>
               </div>
             );
          })}
       </div>
    </div>
  );
};