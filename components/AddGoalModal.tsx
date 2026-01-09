import React, { useState, useEffect } from 'react';
import { X, Target, Calendar, DollarSign } from 'lucide-react';
import { Goal } from '../types';
import { formatCurrency } from '../services/mockData';

interface AddGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (goal: Omit<Goal, 'id' | 'currentAmount'>) => void;
}

const COLORS = [
  { name: 'Emerald', value: '#10b981' },
  { name: 'Indigo', value: '#6366f1' },
  { name: 'Amber', value: '#f59e0b' },
  { name: 'Rose', value: '#f43f5e' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Purple', value: '#8b5cf6' },
];

export const AddGoalModal: React.FC<AddGoalModalProps> = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [deadline, setDeadline] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0].value);
  const [isValid, setIsValid] = useState(false);

  // Validate form
  useEffect(() => {
    setIsValid(name.trim().length > 0 && Number(targetAmount) > 0 && deadline.length > 0);
  }, [name, targetAmount, deadline]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    onSave({
      name,
      targetAmount: Number(targetAmount),
      deadline: new Date(deadline).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }),
      color: selectedColor
    });
    
    // Reset form
    setName('');
    setTargetAmount('');
    setDeadline('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-surface border border-gray-700 rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden">
        
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors z-10"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-8 relative z-10">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center text-primary border border-primary/20 shadow-lg shadow-primary/10">
            <Target size={24} />
          </div>
          <div>
             <h2 className="text-xl font-bold text-white">New Financial Goal</h2>
             <p className="text-xs text-gray-400">Set a target and track your progress</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Goal Name</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. New Car, Wedding Fund"
              className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-gray-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Target Amount (IDR)</label>
            <div className="relative group">
               <DollarSign size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" />
               <input 
                type="number" 
                required
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                placeholder="0"
                className="w-full bg-gray-900/50 border border-gray-700 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-gray-600"
              />
            </div>
            {/* Live currency preview helper */}
            {targetAmount && Number(targetAmount) > 0 && (
                <p className="text-xs text-emerald-400 text-right font-medium animate-in fade-in slide-in-from-top-1">
                    {formatCurrency(Number(targetAmount))}
                </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Target Date</label>
            <div className="relative group">
                <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors pointer-events-none" />
                <input 
                  type="date" 
                  required
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all [color-scheme:dark] placeholder:text-gray-600"
                />
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Color Theme</label>
            <div className="flex flex-wrap gap-3">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setSelectedColor(c.value)}
                  className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all ${selectedColor === c.value ? 'border-white scale-110 shadow-lg shadow-white/10' : 'border-transparent hover:scale-105 hover:border-gray-600'}`}
                  style={{ backgroundColor: c.value }}
                  title={c.name}
                >
                    {selectedColor === c.value && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                </button>
              ))}
            </div>
          </div>

          <button 
            type="submit"
            disabled={!isValid}
            className={`w-full font-medium py-3 rounded-xl transition-all shadow-lg mt-4 flex items-center justify-center gap-2 ${
                isValid 
                ? 'bg-primary hover:bg-primary/90 text-white shadow-primary/20 hover:shadow-primary/30 translate-y-0' 
                : 'bg-gray-800 text-gray-500 cursor-not-allowed shadow-none'
            }`}
          >
            Create Goal
          </button>
        </form>
      </div>
    </div>
  );
};