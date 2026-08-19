export type MemoryCategory = 
  | 'Education' 
  | 'Skills' 
  | 'Goals' 
  | 'Projects' 
  | 'Preferences' 
  | 'Important Information';

export type MemoryImportance = 'high' | 'medium' | 'low';

export interface MemoryEntry {
  id: string;
  userId: string;
  category: MemoryCategory;
  content: string;
  createdAt: number;
  updatedAt: number;
  importance: MemoryImportance;
  pinned?: boolean;
  autoExtracted?: boolean;
}
