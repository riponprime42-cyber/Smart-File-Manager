import { FileItem, FileType } from './types';

export const INITIAL_FILES: FileItem[] = [
  // Root Folders
  { id: 'f-dcim', name: 'DCIM', type: 'folder', size: 0, modifiedAt: Date.now(), parentId: null },
  { id: 'f-android', name: 'Android', type: 'folder', size: 0, modifiedAt: Date.now(), parentId: null },
  { id: 'f-docs', name: 'Documents', type: 'folder', size: 0, modifiedAt: Date.now(), parentId: null },
  { id: 'f-music', name: 'Music', type: 'folder', size: 0, modifiedAt: Date.now(), parentId: null },
  { id: 'f-downloads', name: 'Downloads', type: 'folder', size: 0, modifiedAt: Date.now(), parentId: null },
  { id: 'f-private', name: 'Private Vault', type: 'folder', size: 0, modifiedAt: Date.now(), parentId: null, isPrivate: true },
  
  // Android contents
  { id: 'f-android-data', name: 'data', type: 'folder', size: 0, modifiedAt: Date.now(), parentId: 'f-android' },
  { id: 'f-android-obb', name: 'obb', type: 'folder', size: 0, modifiedAt: Date.now(), parentId: 'f-android' },
  { id: 'f-android-media', name: 'media', type: 'folder', size: 0, modifiedAt: Date.now(), parentId: 'f-android' },
  
  // DCIM contents
  { id: 'img-1', name: 'Vacation.jpg', type: 'image', size: 2400000, modifiedAt: Date.now() - 1000 * 60 * 60 * 24, parentId: 'f-dcim', thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300' },
  { id: 'img-2', name: 'Snapshot_001.png', type: 'image', size: 1200000, modifiedAt: Date.now() - 1000 * 60 * 60 * 2, parentId: 'f-dcim' },
  
  // Documents contents
  { id: 'doc-1', name: 'Project_Proposal.pdf', type: 'document', size: 540000, modifiedAt: Date.now() - 1000 * 60 * 60 * 48, parentId: 'f-docs' },
  { id: 'doc-2', name: 'Notes.txt', type: 'document', size: 1200, modifiedAt: Date.now(), parentId: 'f-docs' },
  
  // Music contents
  { id: 'aud-1', name: 'Favorite_Song.mp3', type: 'audio', size: 8500000, modifiedAt: Date.now() - 1000 * 60 * 60 * 24 * 7, parentId: 'f-music' },
  
  // Downloads contents
  { id: 'app-1', name: 'Game_Installer.apk', type: 'application', size: 45000000, modifiedAt: Date.now() - 1000 * 60 * 15, parentId: 'f-downloads' },
  { id: 'zip-1', name: 'Photos_Backup.zip', type: 'archive', size: 125000000, modifiedAt: Date.now() - 1000 * 60 * 60 * 12, parentId: 'f-downloads' },
];

export const TOTAL_STORAGE = 128 * 1024 * 1024 * 1024; // 128 GB
