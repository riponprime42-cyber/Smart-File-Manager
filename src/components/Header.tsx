import React from 'react';
import { Search, Menu, Smartphone, Cpu } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  onSearchClick: () => void;
  isSearchOpen: boolean;
}

export default function Header({ activeTab, onSearchClick }: HeaderProps) {
  const getTitle = () => {
    switch (activeTab) {
      case 'home': return 'Smart Files';
      case 'browser': return 'File Browser';
      case 'clean': return 'Storage Cleaner';
      case 'settings': return 'Configuration';
      default: return 'Files';
    }
  };

  const getSubtitle = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    return `${today} • Internal Storage`;
  };

  return (
    <header className="px-6 md:px-8 py-4 md:py-6 flex justify-between items-center sticky top-0 bg-surface/90 backdrop-blur z-30">
      <div>
        <h1 className="text-xl md:text-2xl font-semibold text-[#1D1B20] tracking-tight">{getTitle()}</h1>
        <p className="text-[10px] md:text-sm text-[#49454F] font-medium mt-1">{getSubtitle()}</p>
      </div>
      <div className="flex gap-2">
        <div 
          onClick={onSearchClick}
          className="w-10 h-10 rounded-full bg-[#E8DEF8] flex items-center justify-center text-[#6750A4] cursor-pointer hover:bg-primary/20 transition-colors"
        >
          <Search className="w-5 h-5" />
        </div>
        <div className="w-10 h-10 rounded-full bg-[#E8DEF8] flex items-center justify-center text-[#6750A4] cursor-pointer hover:bg-primary/20 transition-colors">
          <Menu className="w-5 h-5" />
        </div>
      </div>
    </header>
  );
}
