import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Search, 
  X, 
  File, 
  Folder, 
  ChevronRight,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';
import { FileItem } from '../types';

interface SearchOverlayProps {
  files: FileItem[];
  onClose: () => void;
  onFileClick: (file: FileItem) => void;
}

export default function SearchOverlay({ files, onClose, onFileClick }: SearchOverlayProps) {
  const [query, setQuery] = useState('');

  const results = query.trim() === '' 
    ? [] 
    : files.filter(f => f.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-surface z-50 flex flex-col"
    >
      <div className="h-16 flex items-center gap-2 px-2 border-b border-surface-variant">
        <button onClick={onClose} className="p-2">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex-1 h-12 bg-surface-variant/30 rounded-full flex items-center px-4 gap-2">
          <Search className="w-5 h-5 opacity-50" />
          <input 
            autoFocus
            type="text"
            placeholder="Search all files..."
            className="bg-transparent border-none outline-none flex-1 text-sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button onClick={() => setQuery('')}>
              <X className="w-5 h-5 opacity-50" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {query === '' ? (
          <div className="text-center py-20">
            <Clock className="w-12 h-12 mx-auto opacity-10 mb-4" />
            <p className="text-on-surface-variant">Search by file name or type</p>
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-20">
            <File className="w-12 h-12 mx-auto opacity-10 mb-4" />
            <p className="text-on-surface-variant">No files found matching "{query}"</p>
          </div>
        ) : (
          <div className="space-y-2">
            {results.map(file => (
              <button 
                key={file.id}
                onClick={() => onFileClick(file)}
                className="w-full flex items-center gap-3 p-3 hover:bg-surface-variant/20 rounded-2xl transition-colors"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  {file.type === 'folder' ? <Folder className="w-5 h-5 text-primary" /> : <File className="w-5 h-5 text-primary" />}
                </div>
                <div className="text-left flex-1 overflow-hidden">
                  <p className="font-medium truncate">{file.name}</p>
                  <p className="text-xs text-on-surface-variant truncate">
                    {file.type === 'folder' ? 'Folder' : `${(file.size / 1024 / 1024).toFixed(2)} MB`}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 opacity-30" />
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
