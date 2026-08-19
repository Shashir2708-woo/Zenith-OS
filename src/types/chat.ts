export type AIMode = 'STUDY' | 'FOCUS' | 'PROJECT' | 'PLANNING' | 'ANALYSIS' | 'CASUAL';

export interface FileAttachment {
  id: string;
  name: string;
  size: number;
  type: 'image' | 'document' | 'code' | 'other';
  url: string;
  previewUrl?: string;
}

export interface MemoryProposal {
  category: string;
  content: string;
  status: 'pending' | 'accepted' | 'declined';
}

export interface MemoryNotification {
  category: string;
  content: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  mode?: AIMode;
  attachments?: FileAttachment[];
  memoryProposal?: MemoryProposal;
  memoryExtracted?: MemoryNotification;
  isThinking?: boolean;
  modelUsed?: string;
}

export interface Conversation {
  id: string;
  userId: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  lastMessage: string;
  messageCount: number;
  pinned?: boolean;
}
