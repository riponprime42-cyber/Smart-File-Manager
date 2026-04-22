import React from 'react';
import { Home, Folder, ShieldCheck, Settings } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface BottomNavProps {
  activeTab: 'home' | 'browser' | 'clean' | 'settings';
  setActiveTab: (tab: 'home' | 'browser' | 'clean' | 'settings') => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'browser', icon: Folder, label: 'Browse' },
    { id: 'clean', icon: ShieldCheck, label: 'Cleaner' },
    { id: 'settings', icon: Settings, label: 'Me' },
  ] as const;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-[#F7F2FA] border-t border-[#E6E0E9] flex items-center justify-around px-8 z-40">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex flex-col items-center gap-1 group relative flex-1"
          >
            <div className={cn(
              "px-5 py-1 rounded-full transition-all duration-200 mb-1",
              isActive ? "bg-[#E8DEF8]" : "hover:bg-surface-variant/50"
            )}>
              <tab.icon className={cn(
                "w-6 h-6 transition-colors",
                isActive ? "text-[#6750A4] fill-current" : "text-[#49454F] opacity-70 group-hover:opacity-100"
              )} />
            </div>
            <span className={cn(
               "text-xs transition-colors",
               isActive ? "text-[#6750A4] font-bold" : "text-[#49454F] opacity-70"
            )}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
