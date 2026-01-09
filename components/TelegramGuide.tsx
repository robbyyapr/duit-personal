import React from 'react';
import { Send, Bot, MessageSquare } from 'lucide-react';

export const TelegramGuide: React.FC = () => {
  return (
    <div className="bg-surface border border-gray-700/50 rounded-xl p-6 h-full">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-blue-500/20 rounded-lg">
          <Bot className="w-5 h-5 text-blue-400" />
        </div>
        <h3 className="text-lg font-semibold text-white">Bot Interaction</h3>
      </div>

      <div className="space-y-6">
        {/* Chat Bubble Simulation */}
        <div className="space-y-3 font-mono text-sm">
          <div className="flex justify-end">
            <div className="bg-primary text-white py-2 px-3 rounded-2xl rounded-tr-sm max-w-[80%]">
              Gojek to office 25k transport
            </div>
          </div>
          <div className="flex justify-start">
            <div className="bg-gray-700 text-gray-200 py-2 px-3 rounded-2xl rounded-tl-sm max-w-[80%]">
              ✅ <b>Expense Recorded</b>
              <br/>
              Amount: Rp 25.000
              <br/>
              Category: Transport
              <br/>
              Account: Auto-detected (GoPay)
            </div>
          </div>
          <div className="flex justify-end">
             <div className="bg-primary text-white py-2 px-3 rounded-2xl rounded-tr-sm max-w-[80%]">
              Saldo BCA 15.450.000
            </div>
          </div>
           <div className="flex justify-start">
            <div className="bg-gray-700 text-gray-200 py-2 px-3 rounded-2xl rounded-tl-sm max-w-[80%]">
              🔄 <b>Balance Updated</b>
              <br/>
              BCA is now Rp 15.450.000.
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-700">
            <p className="text-xs text-gray-400 mb-2">TRY COMMANDS:</p>
            <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 rounded bg-gray-800 border border-gray-700 text-xs text-gray-300">Coffee 50k Food</span>
                <span className="px-2 py-1 rounded bg-gray-800 border border-gray-700 text-xs text-gray-300">Grab 20k</span>
                <span className="px-2 py-1 rounded bg-gray-800 border border-gray-700 text-xs text-gray-300">Salary 10jt</span>
            </div>
        </div>

        <button className="w-full mt-2 py-2 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors text-sm font-medium">
          <Send className="w-4 h-4" />
          Open Telegram Bot
        </button>
      </div>
    </div>
  );
};