import React, { createContext, useContext, useState, useEffect } from 'react';
import { MemoryEntry, MemoryCategory, MemoryImportance } from '../types/memory';
import { INITIAL_MEMORIES } from '../data/seedData';
import { useAuth } from './AuthContext';
import { db, isFirebaseConfigured } from '../firebase/config';
import { collection, doc, setDoc, deleteDoc, onSnapshot, query, orderBy } from 'firebase/firestore';

interface MemoryContextType {
  memories: MemoryEntry[];
  loading: boolean;
  selectedCategory: MemoryCategory | 'All';
  setSelectedCategory: (cat: MemoryCategory | 'All') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addMemory: (category: MemoryCategory, content: string, importance?: MemoryImportance, autoExtracted?: boolean) => Promise<string>;
  updateMemory: (id: string, updates: Partial<MemoryEntry>) => Promise<void>;
  deleteMemory: (id: string) => Promise<void>;
  togglePinMemory: (id: string) => Promise<void>;
  filteredMemories: MemoryEntry[];
}

const MemoryContext = createContext<MemoryContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'zenith_memory_vault';

export const MemoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [memories, setMemories] = useState<MemoryEntry[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_MEMORIES;
      }
    }
    return INITIAL_MEMORIES;
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<MemoryCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Firestore sync when live
  useEffect(() => {
    if (!user || !isFirebaseConfigured || !db) return;

    try {
      const q = query(
        collection(db, `users/${user.uid}/memories`),
        orderBy('createdAt', 'desc')
      );
      const unsubscribe = onSnapshot(q, (snapshot) => {
        if (!snapshot.empty) {
          const items: MemoryEntry[] = [];
          snapshot.forEach((docSnap) => {
            items.push(docSnap.data() as MemoryEntry);
          });
          setMemories(items);
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
        }
      });
      return () => unsubscribe();
    } catch (e) {
      console.warn('Firestore memories fallback to local storage', e);
    }
  }, [user]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(memories));
  }, [memories]);

  const addMemory = async (
    category: MemoryCategory,
    content: string,
    importance: MemoryImportance = 'medium',
    autoExtracted: boolean = false
  ): Promise<string> => {
    const id = 'mem-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
    const newEntry: MemoryEntry = {
      id,
      userId: user?.uid || 'boss-primary-user-01',
      category,
      content,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      importance,
      pinned: false,
      autoExtracted,
    };

    setMemories((prev) => [newEntry, ...prev]);

    if (user && isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, `users/${user.uid}/memories`, id), newEntry);
      } catch (e) {
        console.error('Failed to sync memory to Firestore', e);
      }
    }

    return id;
  };

  const updateMemory = async (id: string, updates: Partial<MemoryEntry>) => {
    const updated = memories.map((m) =>
      m.id === id ? { ...m, ...updates, updatedAt: Date.now() } : m
    );
    setMemories(updated);

    if (user && isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, `users/${user.uid}/memories`, id), updates, { merge: true });
      } catch (e) {
        console.error('Failed to update memory in Firestore', e);
      }
    }
  };

  const deleteMemory = async (id: string) => {
    setMemories((prev) => prev.filter((m) => m.id !== id));

    if (user && isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, `users/${user.uid}/memories`, id));
      } catch (e) {
        console.error('Failed to delete memory in Firestore', e);
      }
    }
  };

  const togglePinMemory = async (id: string) => {
    const target = memories.find((m) => m.id === id);
    if (!target) return;
    await updateMemory(id, { pinned: !target.pinned });
  };

  const filteredMemories = memories.filter((m) => {
    const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      m.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <MemoryContext.Provider
      value={{
        memories,
        loading,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        addMemory,
        updateMemory,
        deleteMemory,
        togglePinMemory,
        filteredMemories,
      }}
    >
      {children}
    </MemoryContext.Provider>
  );
};

export const useMemory = () => {
  const context = useContext(MemoryContext);
  if (!context) {
    throw new Error('useMemory must be used within a MemoryProvider');
  }
  return context;
};
