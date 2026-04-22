export type FileType = 'image' | 'video' | 'audio' | 'document' | 'archive' | 'folder' | 'application';

export interface FileItem {
  id: string;
  name: string;
  type: FileType;
  size: number; // in bytes
  modifiedAt: number;
  parentId: string | null;
  isFavorite?: boolean;
  isPrivate?: boolean;
  content?: string; // For text/docs preview
  thumbnail?: string; // URL for images/videos
}

export interface StorageStats {
  total: number;
  used: number;
  free: number;
  categories: {
    images: number;
    videos: number;
    audio: number;
    documents: number;
    apps: number;
    others: number;
  };
}

export type ViewMode = 'grid' | 'list';
export type SortBy = 'name' | 'size' | 'date';
export type SortOrder = 'asc' | 'desc';
