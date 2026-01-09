import React, { useState } from 'react';
import { Search, Filter, ArrowDown, ArrowUp } from 'lucide-react';
import { Transaction } from '../types';
import { formatCurrency } from '../services/mockData';

export const TransactionsView = ({ transactions }: { transactions: Transaction[] }) => {
  const [search, setSearch] = useState('');
  
  const filtered = transactions.filter(t => 
    t.description.toLowerCase().includes(search.toLowerCase()) ||
    t.category.toLowerCase().includes(search.toLowerCase()) ||
    t.account.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
       <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
             <input 
               type="text" 
               placeholder="Search transactions..." 
               className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 pl-10 pr-4 text-sm text-gray-200 focus:outline-none focus:border-primary transition-colors"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
             />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">
             <Filter className="w-4 h-4" />
             Filter
          </button>
       </div>

       <div className="bg-surface border border-gray-700/50 rounded-xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="border-b border-gray-800 bg-gray-900/50 text-xs text-gray-400 uppercase tracking-wider">
                     <th className="p-4 font-medium">Description</th>
                     <th className="p-4 font-medium hidden sm:table-cell">Category</th>
                     <th className="p-4 font-medium hidden sm:table-cell">Account</th>
                     <th className="p-4 font-medium hidden sm:table-cell">Date</th>
                     <th className="p-4 font-medium text-right">Amount</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-800">
                  {filtered.map((t) => (
                     <tr key={t.id} className="group hover:bg-gray-800/50 transition-colors">
                        <td className="p-4">
                           <div className="flex items-center gap-3">
                              <div className={`p-2 rounded-lg ${t.type === 'income' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                                 {t.type === 'income' ? <ArrowDown className="w-4 h-4" /> : <ArrowUp className="w-4 h-4" />}
                              </div>
                              <div>
                                 <p className="font-medium text-white">{t.description}</p>
                                 <p className="text-xs text-gray-500 sm:hidden">{t.date}</p>
                              </div>
                           </div>
                        </td>
                        <td className="p-4 text-sm text-gray-300 hidden sm:table-cell">
                           <span className="px-2 py-1 rounded-md bg-gray-800 border border-gray-700 text-xs">
                              {t.category}
                           </span>
                        </td>
                        <td className="p-4 text-sm text-gray-400 hidden sm:table-cell">{t.account}</td>
                        <td className="p-4 text-sm text-gray-400 hidden sm:table-cell">{t.date}</td>
                        <td className={`p-4 text-right font-medium ${t.type === 'income' ? 'text-emerald-400' : 'text-white'}`}>
                           {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
              <div className="p-8 text-center text-gray-500">No transactions found matching your search.</div>
          )}
       </div>
    </div>
  );
};