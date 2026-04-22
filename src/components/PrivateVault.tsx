import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Smartphone, Fingerprint, ShieldCheck, ArrowLeft, X, MoreVertical } from 'lucide-react';

interface PrivateVaultProps {
  onClose: () => void;
  fs: any;
}

export default function PrivateVault({ onClose, fs }: PrivateVaultProps) {
  const [pin, setPin] = useState('');
  const [isLocked, setIsLocked] = useState(true);

  const handlePin = (val: string) => {
    if (pin.length < 4) {
      const newPin = pin + val;
      setPin(newPin);
      if (newPin === '1234') { // Pre-set PIN for demo
        setTimeout(() => setIsLocked(false), 300);
      } else if (newPin.length === 4) {
        setTimeout(() => setPin(''), 500);
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-surface z-[60] flex flex-col"
    >
      <div className="h-16 flex items-center px-4">
        <button onClick={onClose} className="p-2">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg">Private Vault</h1>
        <div className="w-10" />
      </div>

      <AnimatePresence mode="wait">
        {isLocked ? (
          <motion.div 
            key="lock"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex-1 flex flex-col items-center justify-center p-8"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-8">
              <Lock className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-xl font-bold mb-2">Enter PIN</h2>
            <p className="text-on-surface-variant text-center mb-12">Confirm your 4-digit PIN to access private files</p>

            {/* PIN Dots */}
            <div className="flex gap-4 mb-16">
              {[1, 2, 3, 4].map(i => (
                <div 
                  key={i} 
                  className={cn(
                    "w-4 h-4 rounded-full border-2 border-primary transition-all duration-200",
                    pin.length >= i ? "bg-primary scale-125" : "bg-transparent"
                  )} 
                />
              ))}
            </div>

            {/* Keypad */}
            <div className="grid grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
                <button 
                  key={n}
                  onClick={() => handlePin(n.toString())}
                  className="w-16 h-16 rounded-full bg-surface-variant/20 flex items-center justify-center text-xl font-bold active:bg-primary active:text-white transition-colors"
                >
                  {n}
                </button>
              ))}
              <div />
              <button 
                onClick={() => handlePin('0')}
                className="w-16 h-16 rounded-full bg-surface-variant/20 flex items-center justify-center text-xl font-bold active:bg-primary active:text-white transition-colors"
              >
                0
              </button>
              <button onClick={() => setPin('')} className="w-16 h-16 flex items-center justify-center">
                 <ArrowLeft className="w-6 h-6 opacity-40" />
              </button>
            </div>
            
            <button className="mt-12 flex items-center gap-2 text-primary font-bold">
               <Fingerprint className="w-5 h-5" /> Use Biometrics
            </button>
          </motion.div>
        ) : (
          <motion.div 
            key="unlocked"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 p-6"
          >
             <div className="material-card bg-primary-container border-none flex items-center justify-between mb-8">
                <div>
                   <h2 className="font-bold">Vault Unlocked</h2>
                   <p className="text-xs opacity-70">3 files inside · 12 MB total</p>
                </div>
                <ShieldCheck className="w-10 h-10 text-primary" />
             </div>

             <div className="space-y-4">
                {[1, 2, 3].map(i => (
                   <div key={i} className="flex items-center gap-4 p-4 grayscale border border-surface-variant/30 rounded-2xl">
                      <div className="w-12 h-12 bg-white/50 rounded-xl flex items-center justify-center">
                         <Lock className="w-6 h-6 opacity-30" />
                      </div>
                      <div className="flex-1">
                         <div className="h-4 w-32 bg-surface-variant/50 rounded mb-2" />
                         <div className="h-3 w-16 bg-surface-variant/30 rounded" />
                      </div>
                      <MoreVertical className="w-5 h-5 opacity-30" />
                   </div>
                ))}
             </div>
             
             <button 
               onClick={() => setIsLocked(true)}
               className="w-full mt-12 py-4 bg-primary text-white rounded-2xl font-bold shadow-lg"
             >
                Lock Vault
             </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
