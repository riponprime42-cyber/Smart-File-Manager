import React, { useState } from 'react';
import { 
  Grid, 
  List, 
  MoreVertical, 
  Folder, 
  File, 
  Plus, 
  ArrowLeft,
  Search,
  Check,
  ChevronRight,
  Filter,
  ArrowUpAZ,
  Trash2,
  Edit2,
  Share2,
  Copy,
  FolderPlus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FileItem, FileType, ViewMode, SortBy } from '../types';
import { formatBytes, cn } from '../lib/utils';
import { useFileSystem } from '../hooks/useFileSystem';

interface FileBrowserProps {
  fs: ReturnType<typeof useFileSystem>;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

export default function FileBrowser({ fs, viewMode, setViewMode }: FileBrowserProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isActionsVisible, setIsActionsVisible] = useState(false);
  const [contextFile, setContextFile] = useState<FileItem | null>(null);

  const handleFileClick = (file: FileItem) => {
    if (file.type === 'folder') {
      fs.navigateTo(file.id);
    } else {
      // preview file logic
    }
  };

  const renderBreadcrumbs = () => (
    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2">
      {fs.breadcrumbs.map((segment, index) => (
        <React.Fragment key={index}>
          <button 
            onClick={() => fs.navigateTo(segment.id)}
            className={cn(
              "whitespace-nowrap transition-colors",
              index === fs.breadcrumbs.length - 1 ? "text-primary font-bold" : "text-on-surface-variant hover:text-on-surface"
            )}
          >
            {segment.name}
          </button>
          {index < fs.breadcrumbs.length - 1 && <ChevronRight className="w-4 h-4 opacity-30 flex-shrink-0" />}
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col min-h-full">
      {/* Browser Toolbar */}
      <div className="px-4 sticky top-16 bg-surface/90 backdrop-blur z-20 space-y-2 pb-2">
        <div className="flex items-center justify-between">
          {renderBreadcrumbs()}
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="p-2 hover:bg-surface-variant/50 rounded-full"
            >
              {viewMode === 'grid' ? <List className="w-5 h-5" /> : <Grid className="w-5 h-5" />}
            </button>
            <button className="p-2 hover:bg-surface-variant/50 rounded-full">
              <ArrowUpAZ className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* File List */}
      <div className={cn(
        "flex-1 p-4",
        viewMode === 'grid' ? "grid grid-cols-3 gap-6" : "space-y-1"
      )}>
        {fs.currentFiles.length === 0 ? (
          <div className="col-span-full py-20 text-center animate-pulse">
            <Folder className="w-16 h-16 mx-auto opacity-10 mb-4" />
            <p className="text-on-surface-variant">Empty Folder</p>
          </div>
        ) : (
          fs.currentFiles.map(file => (
            <FileCard 
              key={file.id}
              file={file}
              viewMode={viewMode}
              onClick={() => handleFileClick(file)}
              onMore={() => setContextFile(file)}
            />
          ))
        )}
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed right-8 bottom-28 flex flex-col gap-4">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            const name = prompt('Folder Name:');
            if (name) fs.addFolder(name);
          }}
          className="w-16 h-16 bg-[#6750A4] text-white rounded-[18px] shadow-2xl flex items-center justify-center transition-all"
        >
          <Plus className="w-8 h-8" />
        </motion.button>
      </div>

      {/* Context Menu Bottom Sheet */}
      <AnimatePresence>
        {contextFile && (
          <div className="fixed inset-0 z-50 overflow-hidden">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setContextFile(null)}
               className="absolute inset-0 bg-black/40 backdrop-blur-sm"
             />
             <motion.div 
               initial={{ y: '100%' }}
               animate={{ y: 0 }}
               exit={{ y: '100%' }}
               transition={{ type: 'spring', damping: 20 }}
               className="absolute bottom-0 left-0 right-0 bg-surface rounded-t-[32px] p-6 pb-10"
             >
                <div className="w-12 h-1.5 bg-surface-variant rounded-full mx-auto mb-6" />
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                     {contextFile.type === 'folder' ? <Folder className="w-7 h-7 text-primary" /> : <File className="w-7 h-7 text-primary" />}
                   </div>
                   <div className="flex-1 overflow-hidden">
                      <p className="font-bold text-lg truncate">{contextFile.name}</p>
                      <p className="text-sm text-on-surface-variant">
                        {contextFile.type === 'folder' ? 'Folder' : formatBytes(contextFile.size)} • Modified Today
                      </p>
                   </div>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-4">
                   <ActionItem icon={Trash2} label="Delete" color="text-red-500" onClick={() => { fs.deleteFile(contextFile.id); setContextFile(null); }} />
                   <ActionItem icon={Edit2} label="Rename" onClick={() => {
                     const name = prompt('New Name:', contextFile.name);
                     if (name) fs.renameFile(contextFile.id, name);
                     setContextFile(null);
                   }} />
                   <ActionItem icon={Share2} label="Share" />
                   <ActionItem icon={Copy} label="Copy" />
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FileCard({ file, viewMode, onClick, onMore }: { file: FileItem, viewMode: ViewMode, onClick: () => void, onMore: () => void, key?: string | number }) {
  if (viewMode === 'grid') {
    return (
      <motion.div 
        whileTap={{ scale: 0.95 }}
        className="flex flex-col items-center gap-2 relative group"
      >
        <button 
          onClick={onClick}
          className="w-full aspect-square bg-surface-variant/20 dark:bg-[#1D1B20] rounded-3xl flex items-center justify-center relative overflow-hidden"
        >
          {file.thumbnail ? (
            <img src={file.thumbnail} alt="" className="w-full h-full object-cover" />
          ) : file.type === 'folder' ? (
            <Folder className="w-10 h-10 text-primary" fill="currentColor" fillOpacity={0.1} />
          ) : (
            <File className="w-10 h-10 text-on-surface-variant opacity-60" />
          )}
        </button>
        <div className="w-full px-1 text-center">
          <p className="text-xs font-bold truncate">{file.name}</p>
        </div>
        <button 
          onClick={(e) => { e.stopPropagation(); onMore(); }}
          className="absolute top-1 right-1 p-1.5 opacity-0 group-hover:opacity-100 bg-white/50 backdrop-blur rounded-full transition-opacity"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
      </motion.div>
    );
  }

  return (
    <div className="flex items-center justify-between p-3 hover:bg-surface-variant/20 rounded-2xl transition-colors group" onClick={onClick}>
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="w-12 h-12 bg-surface-variant/20 rounded-xl flex items-center justify-center flex-shrink-0">
          {file.type === 'folder' ? <Folder className="w-6 h-6 text-primary" /> : <File className="w-6 h-6 text-on-surface-variant" />}
        </div>
        <div className="flex-1 min-w-0">
           <p className="text-sm font-bold truncate">{file.name}</p>
           <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold">
             {file.type === 'folder' ? 'Folder' : formatBytes(file.size)}
           </p>
        </div>
      </div>
      <button 
        onClick={(e) => { e.stopPropagation(); onMore(); }}
        className="p-2 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <MoreVertical className="w-5 h-5 text-on-surface-variant" />
      </button>
    </div>
  );
}

function ActionItem({ icon: Icon, label, color, onClick }: any) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-2">
      <div className={cn("w-14 h-14 bg-surface-variant/30 rounded-2xl flex items-center justify-center", color)}>
        <Icon className="w-6 h-6" />
      </div>
      <span className="text-[10px] font-bold uppercase tracking-tight opacity-70">{label}</span>
    </button>
  );
}
