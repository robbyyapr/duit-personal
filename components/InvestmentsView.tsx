
import React, { useState } from 'react';
import { Investment } from '../types';
import { formatCurrency } from '../services/mockData';
import { 
  TrendingUp, TrendingDown, PieChart as PieChartIcon, 
  Briefcase, ArrowUpRight, ArrowDownRight, Activity 
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export const InvestmentsView = ({ investments }: { investments: Investment[] }) => {
  // Calculations
  const totalValue = investments.reduce((acc, inv) => acc + (inv.quantity * inv.currentPrice), 0);
  const totalCost = investments.reduce((acc, inv) => acc + (inv.quantity * inv.avgBuyPrice), 0);
  const totalGainLoss = totalValue - totalCost;
  const totalGainLossPercent = (totalGainLoss / totalCost) * 100;
  
  // Simulated day change (random for demo)
  const dayChangeValue = totalValue * 0.012; 
  const dayChangePercent = 1.2;

  // Chart Data: Group by Type for this example, or by Asset
  const chartData = investments.map(inv => ({
    name: inv.symbol,
    value: inv.quantity * inv.currentPrice,
    color: inv.color
  })).sort((a, b) => b.value - a.value);

  const CustomPieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-surface border border-gray-700/80 p-3 rounded-xl shadow-2xl backdrop-blur-md">
           <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full" style={{ backgroundColor: data.color }}></div>
             <span className="text-gray-300 text-xs font-medium">{data.name}</span>
           </div>
           <p className="text-white font-bold text-sm mt-1">{formatCurrency(data.value)}</p>
           <p className="text-xs text-gray-500 mt-0.5">{Math.round((data.value / totalValue) * 100)}% of Portfolio</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Portfolio Value */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700/50 rounded-2xl p-6 relative overflow-hidden shadow-lg group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
               <div>
                  <p className="text-gray-400 text-sm font-medium flex items-center gap-2">
                     <Briefcase size={14} /> Total Portfolio
                  </p>
                  <h3 className="text-2xl font-bold text-white mt-1">{formatCurrency(totalValue)}</h3>
               </div>
               <div className="p-2 bg-gray-800 rounded-lg text-gray-400 group-hover:text-white transition-colors">
                  <PieChartIcon size={20} />
               </div>
            </div>
            <div className="flex items-center gap-2">
               <span className="px-2 py-0.5 rounded text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center">
                  <ArrowUpRight size={12} className="mr-1" /> {dayChangePercent}%
               </span>
               <span className="text-xs text-gray-500">+{formatCurrency(dayChangeValue)} today</span>
            </div>
          </div>
        </div>

        {/* Total Return */}
        <div className="bg-surface border border-gray-700/50 rounded-2xl p-6 relative overflow-hidden shadow-lg">
           <div className="flex justify-between items-start mb-4">
               <div>
                  <p className="text-gray-400 text-sm font-medium">All Time Return</p>
                  <h3 className={`text-2xl font-bold mt-1 ${totalGainLoss >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                     {totalGainLoss >= 0 ? '+' : ''}{formatCurrency(totalGainLoss)}
                  </h3>
               </div>
               <div className={`p-2 rounded-lg ${totalGainLoss >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                  {totalGainLoss >= 0 ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
               </div>
            </div>
            <p className={`text-sm font-medium ${totalGainLossPercent >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
               {totalGainLossPercent.toFixed(2)}% <span className="text-gray-500 font-normal">ROI</span>
            </p>
        </div>

         {/* Best Performer (Mock logic for display) */}
         <div className="bg-surface border border-gray-700/50 rounded-2xl p-6 relative overflow-hidden shadow-lg">
           <div className="flex justify-between items-start mb-4">
               <div>
                  <p className="text-gray-400 text-sm font-medium">Top Performer</p>
                  <h3 className="text-2xl font-bold text-white mt-1">BTC</h3>
               </div>
               <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                  <Activity size={20} />
               </div>
            </div>
            <p className="text-sm text-emerald-400 font-medium">
               +45.2% <span className="text-gray-500 font-normal">this month</span>
            </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Allocation Chart */}
        <div className="bg-surface border border-gray-700/50 rounded-xl p-6 flex flex-col items-center justify-center min-h-[300px]">
           <h3 className="text-white font-semibold self-start mb-4">Asset Allocation</h3>
           <div className="w-full h-56 relative">
              <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie
                       data={chartData}
                       cx="50%"
                       cy="50%"
                       innerRadius={60}
                       outerRadius={80}
                       paddingAngle={5}
                       dataKey="value"
                       cornerRadius={4}
                       stroke="none"
                    >
                       {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                       ))}
                    </Pie>
                    <Tooltip content={<CustomPieTooltip />} />
                 </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-gray-400 text-xs uppercase font-bold">Assets</span>
                  <span className="text-white font-bold text-lg">{investments.length}</span>
              </div>
           </div>
           <div className="w-full mt-4 space-y-2">
               {chartData.slice(0, 3).map((item, i) => (
                   <div key={i} className="flex justify-between items-center text-sm">
                       <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span>
                          <span className="text-gray-300">{item.name}</span>
                       </div>
                       <span className="text-gray-400">{Math.round((item.value / totalValue) * 100)}%</span>
                   </div>
               ))}
           </div>
        </div>

        {/* Holdings List */}
        <div className="lg:col-span-2 bg-surface border border-gray-700/50 rounded-xl overflow-hidden shadow-lg flex flex-col">
            <div className="p-6 border-b border-gray-800/50">
               <h3 className="text-white font-semibold">Holdings</h3>
            </div>
            <div className="overflow-x-auto flex-1">
               <table className="w-full text-left border-collapse">
                  <thead>
                     <tr className="bg-gray-900/30 text-xs text-gray-400 uppercase tracking-wider">
                        <th className="p-4 font-medium">Asset</th>
                        <th className="p-4 font-medium text-right">Price</th>
                        <th className="p-4 font-medium text-right">Balance</th>
                        <th className="p-4 font-medium text-right">Return</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/50">
                     {investments.map((inv) => {
                        const currentValue = inv.quantity * inv.currentPrice;
                        const costBasis = inv.quantity * inv.avgBuyPrice;
                        const gainLoss = currentValue - costBasis;
                        const gainLossPct = (gainLoss / costBasis) * 100;
                        
                        return (
                           <tr key={inv.id} className="hover:bg-gray-800/30 transition-colors group">
                              <td className="p-4">
                                 <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-sm" style={{ backgroundColor: `${inv.color}20`, color: inv.color, border: `1px solid ${inv.color}40` }}>
                                       {inv.symbol.substring(0,2)}
                                    </div>
                                    <div>
                                       <p className="font-semibold text-white">{inv.symbol}</p>
                                       <p className="text-xs text-gray-500">{inv.name}</p>
                                    </div>
                                 </div>
                              </td>
                              <td className="p-4 text-right">
                                 <p className="text-white font-medium">{formatCurrency(inv.currentPrice)}</p>
                                 <p className="text-xs text-gray-500">Avg. {formatCurrency(inv.avgBuyPrice)}</p>
                              </td>
                              <td className="p-4 text-right">
                                 <p className="text-white font-medium">{formatCurrency(currentValue)}</p>
                                 <p className="text-xs text-gray-500">{inv.quantity} {inv.type === 'crypto' ? 'units' : 'shares'}</p>
                              </td>
                              <td className="p-4 text-right">
                                 <div className={`flex flex-col items-end ${gainLoss >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    <span className="font-medium flex items-center gap-1">
                                       {gainLoss >= 0 ? '+' : ''}{formatCurrency(gainLoss)}
                                    </span>
                                    <span className="text-xs px-1.5 py-0.5 rounded bg-gray-800/50">
                                       {gainLossPct.toFixed(2)}%
                                    </span>
                                 </div>
                              </td>
                           </tr>
                        );
                     })}
                  </tbody>
               </table>
            </div>
        </div>
      </div>
    </div>
  );
};
