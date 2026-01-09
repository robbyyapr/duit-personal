import React, { useEffect, useState } from 'react';
import { Goal } from '../types';
import { formatCurrency } from '../services/mockData';
import { Trophy, Target, Calendar, Plus } from 'lucide-react';
import { AddGoalModal } from './AddGoalModal';

interface GoalsViewProps {
  goals: Goal[];
  onAddGoal: (goal: Omit<Goal, 'id' | 'currentAmount'>) => void;
}

export const GoalsView: React.FC<GoalsViewProps> = ({ goals, onAddGoal }) => {
  const [animated, setAnimated] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Trigger animation shortly after mount
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
       <AddGoalModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={onAddGoal}
      />

       <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Financial Goals</h2>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-primary/20"
          >
             <Plus size={16} />
             Add New Goal
          </button>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.map((goal, index) => {
             const percent = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
             return (
                <div key={goal.id} className="bg-surface border border-gray-700/50 rounded-xl p-6 flex flex-col hover:border-gray-500 transition-colors relative overflow-hidden group shadow-lg">
                   {/* Decorative Icon Background */}
                   <div className="absolute -top-4 -right-4 text-white opacity-[0.03] group-hover:opacity-[0.07] transition-opacity transform group-hover:scale-110 duration-500">
                      <Target size={140} />
                   </div>
                   
                   <div className="flex items-start justify-between mb-6 z-10">
                      <div className="p-3 bg-gray-800/80 rounded-xl border border-gray-700/50 backdrop-blur-sm">
                         <Trophy className="w-6 h-6" style={{ color: goal.color }} />
                      </div>
                      <div className="px-2.5 py-1 rounded-full bg-gray-900/80 border border-gray-800 text-xs text-gray-400 flex items-center gap-1.5 backdrop-blur-sm">
                         <Calendar size={12} /> {goal.deadline}
                      </div>
                   </div>

                   <h3 className="text-lg font-bold text-white mb-1 z-10">{goal.name}</h3>
                   <p className="text-sm text-gray-400 mb-6 z-10">Target: <span className="text-gray-300">{formatCurrency(goal.targetAmount)}</span></p>

                   <div className="mt-auto z-10">
                      <div className="flex justify-between text-sm mb-2">
                         <span className="text-white font-medium">{formatCurrency(goal.currentAmount)}</span>
                         <span className="text-gray-400 font-medium">{Math.round(percent)}%</span>
                      </div>
                      <div className="h-2.5 w-full bg-gray-800 rounded-full overflow-hidden">
                         <div 
                            className="h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden" 
                            style={{ 
                                width: animated ? `${percent}%` : '0%', 
                                backgroundColor: goal.color,
                                transitionDelay: `${index * 150}ms`
                            }}
                         >
                            <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite] skew-x-12"></div>
                         </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2 text-right">
                         {formatCurrency(goal.targetAmount - goal.currentAmount)} left to save
                      </p>
                   </div>
                </div>
             );
          })}
       </div>
    </div>
  );
};