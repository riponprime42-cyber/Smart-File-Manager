import React from 'react';
import { motion } from 'motion/react';
import { 
  Cpu, 
  ShieldCheck, 
  Zap, 
  ArrowRight, 
  Smartphone, 
  Cloud,
  FileSearch,
  Lock
} from 'lucide-react';
import { cn } from '../lib/utils';

interface LandingPageProps {
  onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#FEF7FF] text-[#1D1B20] overflow-x-hidden selection:bg-primary/20">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden pt-20">
        
        {/* Background Accents */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-primary-container/40 blur-[100px] rounded-full" />

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 text-center max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 border border-primary/10 rounded-full mb-8">
            <SparkleIcon className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Reimagining Storage Management</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
            Smart Files.<br />
            <span className="text-primary italic font-medium">Bento</span> Style.
          </h1>

          <p className="text-lg md:text-xl text-[#49454F] max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
            The modern Android file manager with intelligent storage analytics, 
            military-grade encryption, and a beautiful layout that organizes itself.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onEnter}
            className="group flex items-center gap-4 px-10 py-5 bg-primary text-white rounded-[24px] text-lg font-bold shadow-2xl shadow-primary/20 hover:shadow-primary/40 transition-all"
          >
            Enter Experience
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Floating App Preview Mocks */}
        <div className="mt-20 w-full max-w-2xl px-4">
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 0.5, duration: 1 }}
             className="relative pt-[60%] rounded-t-[40px] bg-white border-x border-t border-outline/30 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden"
           >
              {/* Fake UI Content */}
              <div className="absolute inset-0 p-8 space-y-6">
                 <div className="flex justify-between items-center opacity-50">
                    <div className="w-32 h-6 bg-surface-variant rounded-full" />
                    <div className="w-10 h-10 bg-surface-variant rounded-full" />
                 </div>
                 <div className="grid grid-cols-3 gap-6 h-full pb-20">
                    <div className="col-span-2 bg-[#F3EDF7] rounded-3xl" />
                    <div className="bg-[#EADDFF] rounded-3xl" />
                    <div className="col-span-3 h-32 bg-[#FEF7FF] border border-outline/20 rounded-3xl" />
                 </div>
              </div>
           </motion.div>
        </div>
      </section>

      {/* Features Bento Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
         <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-[#1D1B20]">Intelligence at the core.</h2>
            <p className="text-on-surface-variant max-w-xl mx-auto font-medium">Built for the next generation of file management.</p>
         </div>

         <div className="grid grid-cols-12 gap-6 h-[800px]">
             {/* Feature 1: Analytics */}
             <motion.div 
               whileHover={{ y: -5 }}
               className="col-span-12 md:col-span-8 bg-white border border-outline/20 rounded-[40px] p-10 flex flex-col justify-between"
             >
                <div className="max-w-md">
                   <Zap className="w-10 h-10 text-primary mb-6" />
                   <h3 className="text-3xl font-bold mb-4">Deep Analytics</h3>
                   <p className="text-on-surface-variant font-medium leading-relaxed">
                     Visualize your storage like never before. Instant breakdowns by media type, large file detection, and intelligent growth tracking.
                   </p>
                </div>
                <div className="mt-8 flex gap-2 h-32">
                   {[60, 40, 80, 50, 90].map((h, i) => (
                     <div key={i} className="flex-1 bg-primary/10 rounded-2xl flex items-end overflow-hidden">
                        <motion.div 
                          initial={{ height: 0 }}
                          whileInView={{ height: `${h}%` }}
                          className="w-full bg-primary"
                        />
                     </div>
                   ))}
                </div>
             </motion.div>

             {/* Feature 2: Lock */}
             <motion.div 
               whileHover={{ y: -5 }}
               className="col-span-12 md:col-span-4 bg-primary text-white rounded-[40px] p-10 flex flex-col items-center justify-center text-center"
             >
                <Lock className="w-16 h-16 mb-8 text-primary-container" />
                <h3 className="text-2xl font-bold mb-4 italic font-serif">Secure Vault</h3>
                <p className="opacity-80 text-sm font-medium">Military-grade protection for your most sensitive documents.</p>
             </motion.div>

             {/* Feature 3: Finder */}
             <motion.div 
               whileHover={{ y: -5 }}
               className="col-span-12 md:col-span-5 bg-[#E8DEF8] rounded-[40px] p-10"
             >
                <FileSearch className="w-10 h-10 text-primary mb-6" />
                <h3 className="text-2xl font-bold mb-4">Smart Finder</h3>
                <p className="text-[#49454F] font-medium leading-relaxed">Find any file instantly across internal and SD storage with fuzzy search.</p>
             </motion.div>

             {/* Feature 4: Cloud Ready */}
             <motion.div 
               whileHover={{ y: -5 }}
               className="col-span-12 md:col-span-7 bg-white border border-outline/20 rounded-[40px] p-10 flex items-center gap-10"
             >
                <div className="flex-1">
                   <h3 className="text-2xl font-bold mb-4 tracking-tight">System Ready</h3>
                   <p className="text-on-surface-variant font-medium">Standard Android structure support including Data, Obb, and Media paths.</p>
                </div>
                <div className="w-32 h-32 bg-primary/5 rounded-full flex items-center justify-center">
                   <Smartphone className="w-16 h-16 text-primary opacity-50" />
                </div>
             </motion.div>
         </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-primary-container py-32 text-center overflow-hidden relative">
         <div className="max-w-4xl mx-auto px-6 relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-on-primary-container mb-8 leading-tight tracking-tighter">Your files deserve a <br />better home.</h2>
            <button 
              onClick={onEnter}
              className="px-12 py-5 bg-primary text-white rounded-full text-xl font-bold hover:bg-[#4F378B] transition-colors shadow-xl"
            >
              Get Started for Free
            </button>
         </div>
         <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-10 rounded-full blur-[100px]" />
      </section>

      <footer className="py-12 text-center text-sm opacity-50 font-medium">
         © 2026 Smart File Manager • Made with Precision
      </footer>

    </div>
  );
}

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}
