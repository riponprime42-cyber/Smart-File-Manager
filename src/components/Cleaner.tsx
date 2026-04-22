import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Trash2, 
  Layers, 
  FolderX, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  Zap
} from 'lucide-react';
import { formatBytes } from '../lib/utils';
import { StorageStats } from '../types';
import confetti from 'canvas-confetti';

interface CleanerProps {
  stats: StorageStats;
}

export default function Cleaner({ stats }: CleanerProps) {
  const [isCleaning, setIsCleaning] = useState(false);
  const [cleaned, setCleaned] = useState(false);

  const startClean = () => {
    setIsCleaning(true);
    setTimeout(() => {
      setIsCleaning(false);
      setCleaned(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6750A4', '#D0BCFF', '#EADDFF']
      });
    }, 2500);
  };

  return (
    <div className="p-4 space-y-6">
      <div className="material-card bg-gradient-to-br from-primary to-primary-container text-white border-none overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">Deep Clean</h2>
          <p className="text-white/80 text-sm mb-6">Found 2.4 GB of junk files that can be safely removed</p>
          <button 
            disabled={isCleaning || cleaned}
            onClick={startClean}
            className="px-8 py-3 bg-white text-primary rounded-full font-bold shadow-lg flex items-center gap-2 active:scale-95 transition-transform"
          >
            {isCleaning ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                <Zap className="w-5 h-5" />
              </motion.div>
            ) : <Trash2 className="w-5 h-5" />}
            {isCleaning ? 'Cleaning...' : cleaned ? 'All Cleaned!' : 'Clean Junk'}
          </button>
        </div>
        <Sparkles className="absolute -right-8 -top-8 w-48 h-48 opacity-10" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <CleanerItem 
          icon={Layers} 
          label="Duplicates" 
          desc="42 files found" 
          value="450 MB"
          color="bg-orange-500"
        />
        <CleanerItem 
          icon={FolderX} 
          label="Empty Folders" 
          desc="12 empty dirs" 
          value="0 KB"
          color="bg-red-500"
        />
        <CleanerItem 
          icon={Trash2} 
          label="App Cache" 
          desc="120 apps analyzed" 
          value="1.8 GB"
          color="bg-blue-500"
        />
        <CleanerItem 
          icon={ShieldCheck} 
          label="Large Files" 
          desc="Files > 100MB" 
          value="15 GB"
          color="bg-purple-500"
        />
      </div>

      <div className="material-card">
         <h3 className="font-bold mb-4">Storage Usage</h3>
         <div className="space-y-4">
            <UsageBar label="Internal Storage" percent={78} value="102/128 GB" color="bg-primary" />
            <UsageBar label="System" percent={12} value="15 GB" color="bg-gray-400" />
            <UsageBar label="Media" percent={45} value="58 GB" color="bg-blue-500" />
         </div>
      </div>
    </div>
  );
}

function CleanerItem({ icon: Icon, label, desc, value, color }: any) {
  return (
    <div className="material-card shadow-sm border border-surface-variant/30 flex flex-col gap-3">
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white", color)}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="font-bold text-sm">{label}</p>
        <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider mb-1">{value}</p>
        <p className="text-[10px] opacity-60 font-medium">{desc}</p>
      </div>
    </div>
  );
}

function UsageBar({ label, percent, value, color }: any) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-bold mb-1">
        <span>{label}</span>
        <span className="opacity-60">{value}</span>
      </div>
      <div className="w-full h-2 bg-surface-variant rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          className={cn("h-full", color)}
        />
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
