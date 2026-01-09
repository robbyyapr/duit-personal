import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { DailyData, CategoryData } from '../types';

// Shared Custom Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface border border-gray-700/80 p-3 rounded-xl shadow-2xl backdrop-blur-md">
        {label && <p className="text-gray-400 text-xs mb-2 font-medium uppercase tracking-wider">{label}</p>}
        <div className="space-y-1">
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-4 min-w-[120px]">
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color || entry.fill }}></div>
                 <span className="text-gray-300 text-xs font-medium">{entry.name}</span>
               </div>
               <span className="text-white font-bold text-sm">
                 {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(entry.value)}
               </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

interface DailyTrendChartProps {
  data: DailyData[];
}

export const DailyTrendChart: React.FC<DailyTrendChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.5} />
        <XAxis 
          dataKey="date" 
          stroke="#94a3b8" 
          fontSize={10} 
          tickLine={false} 
          axisLine={false}
          minTickGap={30}
          dy={10}
        />
        <YAxis 
          stroke="#94a3b8" 
          fontSize={10} 
          tickLine={false} 
          axisLine={false}
          tickFormatter={(value) => `${value / 1000}k`}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#475569', strokeWidth: 1, strokeDasharray: '4 4' }} />
        <Area 
          type="monotone" 
          dataKey="income" 
          name="Income"
          stroke="#10b981" 
          fillOpacity={1} 
          fill="url(#colorIncome)" 
          strokeWidth={2} 
        />
        <Area 
          type="monotone" 
          dataKey="expense" 
          name="Expense"
          stroke="#f43f5e" 
          fillOpacity={1} 
          fill="url(#colorExpense)" 
          strokeWidth={2} 
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

interface CategoryPieChartProps {
  data: CategoryData[];
}

export const CategoryPieChart: React.FC<CategoryPieChartProps> = ({ data }) => {
  return (
    <div className="h-[300px] w-full flex items-center justify-center relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={5}
            dataKey="value"
            cornerRadius={6}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      {/* Center Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-gray-400 text-xs uppercase tracking-wider font-medium">Top Cat.</span>
        <span className="text-white font-bold text-lg mt-1">{data[0]?.name.split(' ')[0]}</span>
      </div>
    </div>
  );
};

interface IncomeExpenseBarProps {
  income: number;
  expense: number;
}

export const IncomeExpenseBar: React.FC<IncomeExpenseBarProps> = ({ income, expense }) => {
  const data = [
    { name: 'Income', value: income, color: '#10b981' },
    { name: 'Expense', value: expense, color: '#f43f5e' },
  ];

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart layout="vertical" data={data} margin={{ top: 0, right: 30, left: 0, bottom: 0 }} barSize={32}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" opacity={0.5} />
        <XAxis type="number" hide />
        <YAxis 
          dataKey="name" 
          type="category" 
          stroke="#94a3b8" 
          fontSize={12} 
          fontWeight={500}
          tickLine={false} 
          axisLine={false}
          width={70}
        />
        <Tooltip content={<CustomTooltip />} cursor={{fill: '#334155', opacity: 0.2}} />
        <Bar dataKey="value" radius={[0, 6, 6, 0]}>
           {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};