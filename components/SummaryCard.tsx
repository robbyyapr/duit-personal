import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  value: string;
  trend?: number;
  trendLabel?: string;
  icon: React.ReactNode;
  variant?: 'neutral' | 'success' | 'danger';
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ 
  title, 
  value, 
  trend, 
  trendLabel, 
  icon,
  variant = 'neutral' 
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success': return 'text-success';
      case 'danger': return 'text-danger';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="bg-surface border border-gray-700/50 rounded-xl p-6 flex flex-col justify-between hover:border-gray-600 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-gray-400 text-sm font-medium">{title}</p>
          <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
        </div>
        <div className={`p-2 rounded-lg bg-gray-800/50 ${getVariantStyles()}`}>
          {icon}
        </div>
      </div>
      
      {trend !== undefined && (
        <div className="flex items-center text-sm">
          {trend > 0 ? (
            <ArrowUpRight className="w-4 h-4 text-success mr-1" />
          ) : trend < 0 ? (
            <ArrowDownRight className="w-4 h-4 text-danger mr-1" />
          ) : (
            <Minus className="w-4 h-4 text-gray-400 mr-1" />
          )}
          <span className={trend > 0 ? 'text-success' : trend < 0 ? 'text-danger' : 'text-gray-400'}>
            {Math.abs(trend)}%
          </span>
          <span className="text-gray-500 ml-1">{trendLabel || 'vs last month'}</span>
        </div>
      )}
    </div>
  );
};