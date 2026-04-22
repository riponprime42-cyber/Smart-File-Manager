import { useState, useCallback, useMemo } from 'react';
import { FileItem, FileType, StorageStats } from '../types';
import { INITIAL_FILES, TOTAL_STORAGE } from '../constants';

export function useFileSystem() {
  const [files, setFiles] = useState<FileItem[]>(INITIAL_FILES);
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);

  const currentFiles = useMemo(() => {
    return files.filter(f => f.parentId === currentFolderId);
  }, [files, currentFolderId]);

  const stats = useMemo((): StorageStats => {
    const used = files.reduce((acc, f) => acc + f.size, 0);
    const cat = {
      images: 0,
      videos: 0,
      audio: 0,
      documents: 0,
      apps: 0,
      others: 0
    };

    files.forEach(f => {
      if (f.type === 'image') cat.images += f.size;
      else if (f.type === 'video') cat.videos += f.size;
      else if (f.type === 'audio') cat.audio += f.size;
      else if (f.type === 'document') cat.documents += f.size;
      else if (f.type === 'application') cat.apps += f.size;
      else cat.others += f.size;
    });

    return {
      total: TOTAL_STORAGE,
      used,
      free: TOTAL_STORAGE - used,
      categories: cat
    };
  }, [files]);

  const addFolder = useCallback((name: string) => {
    const newFolder: FileItem = {
      id: `f-${Math.random().toString(36).substr(2, 9)}`,
      name,
      type: 'folder',
      size: 0,
      modifiedAt: Date.now(),
      parentId: currentFolderId
    };
    setFiles(prev => [...prev, newFolder]);
  }, [currentFolderId]);

  const deleteFile = useCallback((id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  }, []);

  const renameFile = useCallback((id: string, newName: string) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, name: newName } : f));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, isFavorite: !f.isFavorite } : f));
  }, []);

  const navigateTo = useCallback((id: string | null) => {
    setCurrentFolderId(id);
  }, []);

  const breadcrumbs = useMemo(() => {
    const path: { id: string | null, name: string }[] = [{ id: null, name: 'Home' }];
    if (!currentFolderId) return path;

    let currId: string | null = currentFolderId;
    const segments: { id: string | null, name: string }[] = [];
    
    while (currId) {
      const folder = files.find(f => f.id === currId);
      if (folder) {
        segments.unshift({ id: folder.id, name: folder.name });
        currId = folder.parentId;
      } else {
        break;
      }
    }
    
    return [...path, ...segments];
  }, [currentFolderId, files]);

  return {
    files,
    currentFiles,
    stats,
    currentFolderId,
    breadcrumbs,
    addFolder,
    deleteFile,
    renameFile,
    toggleFavorite,
    navigateTo
  };
}
