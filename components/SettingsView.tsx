import React, { useState } from 'react';
import { User, Mail, Lock, Bell, Shield, Eye, Save } from 'lucide-react';

interface SettingsViewProps {
  showInvestments: boolean;
  setShowInvestments: (show: boolean) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ showInvestments, setShowInvestments }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-2xl font-bold text-white">Account Settings</h2>
           <p className="text-gray-400 text-sm mt-1">Manage your profile and application preferences</p>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-xl transition-colors shadow-lg shadow-primary/20"
        >
           {isLoading ? (
             <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
           ) : (
             <Save size={18} />
           )}
           Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         {/* Sidebar / Navigation (Visual only for mock) */}
         <div className="space-y-2">
            {['General', 'Security', 'Notifications', 'Preferences'].map((item, i) => (
               <button 
                 key={item}
                 className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${i === 0 || i === 3 ? 'bg-gray-800 text-white border border-gray-700' : 'text-gray-400 hover:text-gray-200'}`}
               >
                 {item}
               </button>
            ))}
         </div>

         {/* Main Content */}
         <div className="md:col-span-2 space-y-6">
            
            {/* Profile Section */}
            <div className="bg-surface border border-gray-700/50 rounded-xl p-6">
               <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                  <User size={20} className="text-primary" /> Profile Information
               </h3>
               <div className="grid grid-cols-1 gap-6">
                  <div className="flex items-center gap-6">
                     <div className="w-20 h-20 rounded-full bg-gray-700 border-2 border-gray-600 overflow-hidden shrink-0">
                        <img src="https://picsum.photos/100/100" alt="Avatar" className="w-full h-full object-cover" />
                     </div>
                     <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-sm text-white rounded-lg border border-gray-600 transition-colors">
                        Change Avatar
                     </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-1.5">
                        <label className="text-xs font-medium text-gray-400">Full Name</label>
                        <input type="text" defaultValue="John Doe" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-primary focus:outline-none" />
                     </div>
                     <div className="space-y-1.5">
                        <label className="text-xs font-medium text-gray-400">Username</label>
                        <input type="text" defaultValue="johndoe" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-primary focus:outline-none" />
                     </div>
                     <div className="space-y-1.5 md:col-span-2">
                        <label className="text-xs font-medium text-gray-400">Email Address</label>
                        <div className="relative">
                           <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                           <input type="email" defaultValue="john@example.com" className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:border-primary focus:outline-none" />
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Preferences Section */}
            <div className="bg-surface border border-gray-700/50 rounded-xl p-6">
               <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                  <Shield size={20} className="text-primary" /> Feature Settings
               </h3>
               <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-900/30 rounded-xl border border-gray-800">
                     <div className="flex items-start gap-3">
                        <div className="p-2 bg-gray-800 rounded-lg text-gray-400">
                           <Eye size={20} />
                        </div>
                        <div>
                           <p className="text-sm font-medium text-white">Investment Portfolio</p>
                           <p className="text-xs text-gray-400 mt-0.5">Enable the investments tab to track stocks & crypto.</p>
                        </div>
                     </div>
                     <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                           type="checkbox" 
                           className="sr-only peer" 
                           checked={showInvestments}
                           onChange={(e) => setShowInvestments(e.target.checked)}
                        />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                     </label>
                  </div>
               </div>
            </div>

            {/* Security Placeholder */}
             <div className="bg-surface border border-gray-700/50 rounded-xl p-6 opacity-75">
               <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                  <Lock size={20} className="text-primary" /> Security
               </h3>
               <div className="space-y-4">
                  <button className="text-sm text-primary hover:underline">Change Password</button>
                  <p className="text-xs text-gray-500">Last password change: 3 months ago</p>
               </div>
            </div>

         </div>
      </div>
    </div>
  );
};