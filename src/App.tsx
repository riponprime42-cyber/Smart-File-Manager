import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Folder, 
  Trash2, 
  Settings, 
  Search, 
  MoreVertical, 
  Plus, 
  Image as ImageIcon,
  Video,
  Music,
  FileText,
  Download,
  Box,
  ChevronRight,
  ArrowLeft,
  Grid,
  List,
  Star,
  Shield,
  PieChart,
  HardDrive
} from 'lucide-react';
import { useFileSystem } from './hooks/useFileSystem';
import { formatBytes, cn } from './lib/utils';
import { FileItem, FileType, ViewMode } from './types';

// Components
import BottomNav from './components/BottomNav';
import Dashboard from './components/Dashboard';
import FileBrowser from './components/FileBrowser';
import Header from './components/Header';
import SearchOverlay from './components/SearchOverlay';
import PrivateVault from './components/PrivateVault';
import Cleaner from './components/Cleaner';
import LandingPage from './components/LandingPage';

export default function App() {
  const fs = useFileSystem();
  const [activeTab, setActiveTab] = useState<'home' | 'browser' | 'clean' | 'settings'>('home');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isVaultOpen, setIsVaultOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showLanding, setShowLanding] = useState(true);
  const [permissionGranted, setPermissionGranted] = useState(() => {
    return localStorage.getItem('file_permission') === 'true';
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const grantPermission = () => {
    localStorage.setItem('file_permission', 'true');
    setPermissionGranted(true);
  };

  if (showLanding) {
    return <LandingPage onEnter={() => setShowLanding(false)} />;
  }

  if (!permissionGranted) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-8 text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full material-card space-y-8 py-12"
        >
          <div className="w-24 h-24 bg-primary/10 rounded-[32px] flex items-center justify-center mx-auto mb-4">
             <Shield className="w-12 h-12 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold mb-2">Allow File Access?</h1>
            <p className="text-on-surface-variant text-sm px-4">
              Smart File Manager needs access to your files and media to help you browse, organize, and secure your data.
            </p>
          </div>
          
          <div className="space-y-3 px-4">
             <div className="flex items-center gap-3 text-left p-3 bg-surface-variant/20 rounded-2xl">
                <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                   <ImageIcon className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-xs font-semibold">Organize photos and videos</p>
             </div>
             <div className="flex items-center gap-3 text-left p-3 bg-surface-variant/20 rounded-2xl">
                <div className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                   <Shield className="w-4 h-4 text-purple-500" />
                </div>
                <p className="text-xs font-semibold">Secure files in Private Vault</p>
             </div>
          </div>

          <div className="pt-4 space-y-4 px-4">
            <button 
              onClick={grantPermission}
              className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-lg active:scale-95 transition-transform"
            >
              Allow Access
            </button>
            <button className="text-on-surface-variant text-sm font-semibold opacity-60">
              Deny and exit
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <Dashboard 
            stats={fs.stats} 
            onNavigate={(id) => {
              fs.navigateTo(id);
              setActiveTab('browser');
            }}
            onVaultClick={() => setIsVaultOpen(true)}
          />
        );
      case 'browser':
        return (
          <FileBrowser 
            fs={fs} 
            viewMode={viewMode} 
            setViewMode={setViewMode} 
          />
        );
      case 'clean':
        return <Cleaner stats={fs.stats} />;
      case 'settings':
        return (
          <div className="p-4 space-y-6">
            <h1 className="text-2xl font-bold mb-4">Settings</h1>
            <div className="material-card">
              <h2 className="text-lg font-medium mb-4">Appearance</h2>
              <div className="flex items-center justify-between p-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    {isDarkMode ? <ImageIcon className="w-5 h-5 text-primary" /> : <ImageIcon className="w-5 h-5 text-primary" />}
                  </div>
                  <div>
                    <p className="font-medium">Dark Mode</p>
                    <p className="text-sm text-on-surface-variant font-light">Reduce eye strain at night</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={cn(
                    "w-12 h-6 rounded-full transition-colors relative",
                    isDarkMode ? "bg-primary" : "bg-surface-variant"
                  )}
                >
                  <motion.div 
                   animate={{ x: isDarkMode ? 24 : 4 }}
                   className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                  />
                </button>
              </div>
            </div>
            
            <div className="material-card">
              <h2 className="text-lg font-medium mb-4">Storage Support</h2>
              <p className="text-sm text-on-surface-variant mb-4">
                This app uses the Modern Web File System Access API where supported.
              </p>
              <button className="w-full py-3 bg-primary text-white rounded-xl font-medium">
                Connect External Folder
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header 
        activeTab={activeTab} 
        onSearchClick={() => setIsSearchOpen(true)}
        isSearchOpen={isSearchOpen}
      />
      
      <main className="flex-1 pb-24 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <AnimatePresence>
        {isSearchOpen && (
          <SearchOverlay 
            files={fs.files} 
            onClose={() => setIsSearchOpen(false)} 
            onFileClick={(file) => {
              fs.navigateTo(file.parentId);
              setActiveTab('browser');
              setIsSearchOpen(false);
            }}
          />
        )}
        {isVaultOpen && (
          <PrivateVault 
            onClose={() => setIsVaultOpen(false)} 
            fs={fs}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
