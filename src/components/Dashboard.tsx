import React from 'react';
import { motion } from 'motion/react';
import { 
  ImageIcon, 
  Video, 
  Music, 
  FileText, 
  Download, 
  Box, 
  Shield, 
  ChevronRight,
  HardDrive,
  Clock,
  Sparkles,
  Zap,
  Lock
} from 'lucide-react';
import { StorageStats } from '../types';
import { formatBytes, cn } from '../lib/utils';

interface DashboardProps {
  stats: StorageStats;
  onNavigate: (id: string | null) => void;
  onVaultClick: () => void;
}

export default function Dashboard({ stats, onNavigate, onVaultClick }: DashboardProps) {
  const usedPercent = Math.round((stats.used / stats.total) * 100);

  const categories = [
    { icon: '📂', label: 'Images', color: 'bg-[#D0BCFF]/30', textColor: 'text-[#21005D]', id: 'f-dcim', count: '1,240 items' },
    { icon: '🎬', label: 'Videos', color: 'bg-[#F2B8B5]/30', textColor: 'text-[#601410]', id: 'f-dcim', count: '342 items' },
    { icon: '🎵', label: 'Audio', color: 'bg-[#C2E7FF]/30', textColor: 'text-[#001D35]', id: 'f-music', count: '89 items' },
    { icon: '📝', label: 'Docs', color: 'bg-[#B1F1CC]/30', textColor: 'text-[#002113]', id: 'f-docs', count: '156 items' },
    { icon: '⬇️', label: 'Downloads', color: 'bg-[#FFE088]/30', textColor: 'text-[#211B00]', id: 'f-downloads', count: '45 items' },
    { icon: '📦', label: 'APKs', color: 'bg-[#E6E0E9]', textColor: 'text-[#1D1B20]', id: 'f-downloads', count: '12 items' },
    { icon: '🗜️', label: 'Archives', color: 'bg-[#D0BCFF]/30', textColor: 'text-[#21005D]', id: 'f-downloads', count: '28 items' },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-12 gap-6">
        
        {/* Device Storage Card (Bento col-span-8) */}
        <section className="col-span-12 lg:col-span-8 material-card flex flex-col md:flex-row items-center gap-8 bg-[#F3EDF7]">
          <div className="relative w-32 h-32 flex items-center justify-center flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="64" cy="64" r="56" stroke="rgba(230, 224, 233, 1)" strokeWidth="12" fill="transparent"/>
              <motion.circle 
                initial={{ strokeDashoffset: 351.8 }}
                animate={{ strokeDashoffset: 351.8 * (1 - usedPercent / 100) }}
                cx="64" cy="64" r="56" 
                stroke="#6750A4" strokeWidth="12" 
                fill="transparent" 
                strokeDasharray="351.8" 
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-xl font-bold text-[#1D1B20]">{usedPercent}%</span>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-lg font-medium text-[#1D1B20] mb-1">Device Storage</h3>
            <p className="text-sm text-[#49454F] mb-4">
              <span className="font-bold text-[#6750A4]">{formatBytes(stats.used)}</span> of {formatBytes(stats.total)} used
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#6750A4]"></div>
                <span className="text-xs text-[#49454F]">System</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#D0BCFF]"></div>
                <span className="text-xs text-[#49454F]">Media</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#E7E0EC]"></div>
                <span className="text-xs text-[#49454F]">Other</span>
              </div>
            </div>
          </div>
          <button className="bg-primary text-white px-6 py-3 rounded-full text-sm font-medium hover:opacity-90 active:scale-95 transition-all shadow-sm">
            Free Up Space
          </button>
        </section>

        {/* Permission Guide Card (Bento col-span-4) */}
        <section className="col-span-12 lg:col-span-4 bg-gradient-to-br from-[#6750A4] to-[#4F378B] rounded-[28px] p-6 text-white shadow-lg relative overflow-hidden flex flex-col justify-center">
          <div className="relative z-10">
            <h3 className="text-lg font-medium opacity-90">Permission Guide</h3>
            <p className="text-sm mt-2 opacity-80 leading-relaxed">Grant access to manage all files for full functionality.</p>
            <button className="mt-6 bg-white/20 backdrop-blur-md border border-white/30 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/30 transition-colors">
              Review Now
            </button>
          </div>
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1] 
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-4 -right-4 w-32 h-32 bg-white rounded-full blur-3xl opacity-10" 
          />
        </section>

        {/* Category Categories Grid (Bento full width row) */}
        <section className="col-span-12 overflow-x-auto no-scrollbar pb-2">
          <div className="flex lg:grid lg:grid-cols-7 gap-4 min-w-[800px] lg:min-w-0">
            {categories.map((cat, i) => (
              <motion.button
                key={i}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate(cat.id)}
                className="flex-1 bg-white border border-outline/30 rounded-[24px] p-4 flex flex-col items-center justify-center hover:bg-surface-variant transition-colors min-w-[100px]"
              >
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-2", cat.color, cat.textColor)}>
                  {cat.icon}
                </div>
                <span className="text-sm font-medium text-on-surface">{cat.label}</span>
                <span className="text-[10px] text-on-surface-variant mt-1 font-medium">{cat.count}</span>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Recent Activities (Bento col-span-7/8 equivalent) */}
        <section className="col-span-12 lg:col-span-8 material-card bg-white h-full">
          <h4 className="text-xs font-bold text-on-surface-variant mb-4 uppercase tracking-widest">Recent Activities</h4>
          <div className="space-y-4">
            {[
              { name: 'IMG_20240424_1132.jpg', path: 'Internal Storage / Photos', size: '12.4 MB', time: '2 min ago', type: 'IMG' },
              { name: 'Trip_Itinerary_2024.pdf', path: 'Downloads', size: '1.2 MB', time: '1 hour ago', type: 'PDF' },
              { name: 'Favorite_Song.mp3', path: 'Music', size: '8.5 MB', time: '3 hours ago', type: 'MP3' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 bg-surface-variant rounded-xl flex items-center justify-center text-[10px] font-bold text-on-surface-variant border border-outline/10">
                   {item.type}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate group-hover:text-primary transition-colors">{item.name}</p>
                  <p className="text-[10px] text-on-surface-variant font-medium tracking-tight">
                    {item.path} • {item.size}
                  </p>
                </div>
                <span className="text-[10px] text-on-surface-variant font-semibold whitespace-nowrap">{item.time}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Safe Box (Bento col-span-4/5 equivalent) */}
        <section 
          onClick={onVaultClick}
          className="col-span-12 lg:col-span-4 bg-[#E8DEF8] rounded-[28px] p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-md transition-all group"
        >
          <h4 className="text-xs font-bold text-on-surface-variant mb-6 uppercase tracking-widest self-start">Safe Box</h4>
          <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform">🔐</div>
          <p className="text-base font-bold text-[#1D1B20]">Keep your files secure</p>
          <p className="text-xs text-[#49454F] mt-2 px-6 font-medium leading-relaxed">
            Move sensitive files here with biometric lock.
          </p>
          <button className="mt-6 text-primary font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
            Go to Vault <ChevronRight className="w-4 h-4" />
          </button>
        </section>

      </div>
    </div>
  );
}
