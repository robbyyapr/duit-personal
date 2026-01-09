import React, { useState, useRef } from 'react';
import { X, Upload, Camera, ScanLine, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { analyzeReceipt } from '../services/geminiService';
import { ScannedReceipt, Transaction } from '../types';
import { formatCurrency } from '../services/mockData';

interface ReceiptScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (transaction: Partial<Transaction>) => void;
}

export const ReceiptScannerModal: React.FC<ReceiptScannerModalProps> = ({ isOpen, onClose, onSave }) => {
  const [image, setImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<ScannedReceipt | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setError(null);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startScan = async () => {
    if (!image) return;
    
    setIsScanning(true);
    setError(null);

    try {
      const data = await analyzeReceipt(image);
      if (data) {
        setResult(data);
      } else {
        setError("Could not analyze receipt. Please try a clearer image.");
      }
    } catch (err) {
      setError("AI Service unavailable. Check API Key.");
    } finally {
      setIsScanning(false);
    }
  };

  const handleConfirm = () => {
    if (!result) return;
    
    onSave({
      amount: result.amount,
      category: result.category,
      description: result.merchant,
      date: result.date,
      type: 'expense',
      account: 'Cash' // Default
    });
    
    resetAndClose();
  };

  const resetAndClose = () => {
    setImage(null);
    setResult(null);
    setIsScanning(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-md animate-in fade-in duration-300"
        onClick={resetAndClose}
      ></div>

      {/* Modal */}
      <div className="relative bg-surface border border-gray-700 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800 bg-gray-900/50">
          <div className="flex items-center gap-2">
            <ScanLine className="text-primary" size={20} />
            <h2 className="text-lg font-bold text-white">Smart Receipt Scanner</h2>
          </div>
          <button onClick={resetAndClose} className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {!image ? (
            <div 
              className="border-2 border-dashed border-gray-700 hover:border-primary rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer transition-colors bg-gray-900/30 hover:bg-gray-800/50"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4 text-gray-400">
                <Camera size={32} />
              </div>
              <p className="text-white font-medium mb-1">Click to Upload Receipt</p>
              <p className="text-sm text-gray-500">Supports JPG, PNG</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleImageUpload} 
              />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Image Preview */}
              <div className="relative rounded-xl overflow-hidden bg-black aspect-video flex items-center justify-center group">
                 <img src={image} alt="Receipt" className="max-h-64 object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
                 
                 {!result && !isScanning && (
                   <button 
                    onClick={() => setImage(null)}
                    className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-full text-white hover:bg-rose-500 transition-colors"
                   >
                     <X size={14} />
                   </button>
                 )}

                 {/* Scanning Overlay */}
                 {isScanning && (
                   <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center">
                      <div className="relative w-full h-1 bg-primary/30 top-0 animate-[scan_2s_ease-in-out_infinite]"></div>
                      <Loader2 className="w-10 h-10 text-primary animate-spin mb-3" />
                      <p className="text-white font-medium animate-pulse">Analyzing Receipt...</p>
                   </div>
                 )}
              </div>

              {/* Error State */}
              {error && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center gap-3 text-rose-400 text-sm">
                   <AlertTriangle size={18} />
                   {error}
                </div>
              )}

              {/* Results State */}
              {result && (
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-4 space-y-3 animate-in fade-in slide-in-from-bottom-2">
                   <div className="flex items-center gap-2 text-emerald-400 mb-2">
                      <CheckCircle size={16} />
                      <span className="text-xs font-bold uppercase tracking-wider">Analysis Complete</span>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Merchant</p>
                        <p className="text-white font-medium">{result.merchant}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Total Amount</p>
                        <p className="text-white font-medium text-lg">{formatCurrency(result.amount)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Date</p>
                        <p className="text-white font-medium">{result.date}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Category</p>
                        <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-primary/20 text-primary border border-primary/20">
                           {result.category}
                        </span>
                      </div>
                   </div>

                   {result.items.length > 0 && (
                     <div className="pt-2 border-t border-gray-800">
                        <p className="text-xs text-gray-500 mb-1">Detected Items:</p>
                        <p className="text-sm text-gray-300 italic">{result.items.join(', ')}</p>
                     </div>
                   )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-800 bg-gray-900/50 flex justify-end gap-3">
          {image && !result && !isScanning && (
            <button 
              onClick={startScan}
              className="px-6 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-primary/20"
            >
              <ScanLine size={18} />
              Scan Now
            </button>
          )}

          {result && (
            <>
               <button 
                onClick={() => { setResult(null); setImage(null); }}
                className="px-4 py-2 text-gray-400 hover:text-white font-medium transition-colors"
               >
                 Retake
               </button>
               <button 
                onClick={handleConfirm}
                className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
               >
                 <Upload size={18} />
                 Save Transaction
               </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};