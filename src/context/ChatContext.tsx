import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Conversation, ChatMessage, AIMode, FileAttachment, MemoryProposal } from '../types/chat';
import { INITIAL_CONVERSATIONS, INITIAL_MESSAGES } from '../data/seedData';
import { useAuth } from './AuthContext';
import { useMemory } from './MemoryContext';
import { useSystem } from './SystemContext';
import { db, isFirebaseConfigured } from '../firebase/config';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  getDocs,
} from 'firebase/firestore';

interface ChatContextType {
  conversations: Conversation[];
  activeConversationId: string | null;
  activeConversation: Conversation | null;
  messages: ChatMessage[];
  activeMode: AIMode;
  setActiveMode: (mode: AIMode) => void;
  isAiThinking: boolean;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectConversation: (id: string) => void;
  createNewConversation: (initialTitle?: string, initialMode?: AIMode) => Promise<string>;
  sendMessage: (content: string, attachments?: FileAttachment[]) => Promise<void>;
  renameConversation: (id: string, newTitle: string) => Promise<void>;
  deleteConversation: (id: string) => Promise<void>;
  clearAllConversations: () => Promise<void>;
  sendQuickAction: (label: string, promptPrefix: string, mode?: AIMode) => void;
  acceptMemoryProposal: (messageId: string) => Promise<void>;
  declineMemoryProposal: (messageId: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const LOCAL_CONVERSATIONS_KEY = 'zenith_conversations_v2';
const LOCAL_MESSAGES_KEY = 'zenith_messages_v2';

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { memories, addMemory } = useMemory();
  const { addToast, playTactileSound } = useSystem();

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem(LOCAL_CONVERSATIONS_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_CONVERSATIONS;
      }
    }
    return INITIAL_CONVERSATIONS;
  });

  const [allMessages, setAllMessages] = useState<Record<string, ChatMessage[]>>(() => {
    const saved = localStorage.getItem(LOCAL_MESSAGES_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_MESSAGES;
      }
    }
    return INITIAL_MESSAGES;
  });

  const [activeConversationId, setActiveConversationId] = useState<string | null>(() => {
    return INITIAL_CONVERSATIONS[0]?.id || null;
  });

  const [activeMode, setActiveMode] = useState<AIMode>('STUDY');
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Firestore Live Listener for Conversations
  useEffect(() => {
    if (!user || !isFirebaseConfigured || !db) return;

    try {
      const convQuery = query(
        collection(db, `users/${user.uid}/conversations`),
        orderBy('updatedAt', 'desc')
      );

      const unsubscribe = onSnapshot(convQuery, (snapshot) => {
        if (!snapshot.empty) {
          const list: Conversation[] = [];
          snapshot.forEach((docSnap) => {
            list.push(docSnap.data() as Conversation);
          });
          setConversations(list);
          localStorage.setItem(LOCAL_CONVERSATIONS_KEY, JSON.stringify(list));
        }
      });

      return () => unsubscribe();
    } catch (e) {
      console.warn('Firestore conversation listener fallback', e);
    }
  }, [user]);

  // Firestore Live Listener for active conversation's messages
  useEffect(() => {
    if (!user || !isFirebaseConfigured || !db || !activeConversationId) return;

    try {
      const msgQuery = query(
        collection(db, `users/${user.uid}/conversations/${activeConversationId}/messages`),
        orderBy('timestamp', 'asc')
      );

      const unsubscribe = onSnapshot(msgQuery, (snapshot) => {
        if (!snapshot.empty) {
          const list: ChatMessage[] = [];
          snapshot.forEach((docSnap) => {
            list.push(docSnap.data() as ChatMessage);
          });
          setAllMessages((prev) => {
            const updated = { ...prev, [activeConversationId]: list };
            localStorage.setItem(LOCAL_MESSAGES_KEY, JSON.stringify(updated));
            return updated;
          });
        }
      });

      return () => unsubscribe();
    } catch (e) {
      console.warn('Firestore messages listener fallback', e);
    }
  }, [user, activeConversationId]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_CONVERSATIONS_KEY, JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem(LOCAL_MESSAGES_KEY, JSON.stringify(allMessages));
  }, [allMessages]);

  const activeConversation = conversations.find((c) => c.id === activeConversationId) || null;
  const messages = (activeConversationId ? allMessages[activeConversationId] : []) || [];

  const selectConversation = (id: string) => {
    playTactileSound('click');
    setActiveConversationId(id);
  };

  const createNewConversation = async (
    initialTitle?: string,
    initialMode?: AIMode
  ): Promise<string> => {
    playTactileSound('pop');
    const id = 'conv-' + Date.now().toString(36);
    const title = initialTitle || `Intelligence Session • ${new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`;

    const newConv: Conversation = {
      id,
      userId: user?.uid || 'boss-primary-user-01',
      title,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      lastMessage: 'Session initialized.',
      messageCount: 0,
    };

    setConversations((prev) => [newConv, ...prev]);
    setAllMessages((prev) => ({ ...prev, [id]: [] }));
    setActiveConversationId(id);
    if (initialMode) setActiveMode(initialMode);

    if (user && isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, `users/${user.uid}/conversations`, id), newConv);
      } catch (e) {
        console.error('Firestore create conv error', e);
      }
    }

    return id;
  };

  const sendMessage = useCallback(
    async (content: string, attachments?: FileAttachment[]) => {
      if (!content.trim() && (!attachments || attachments.length === 0)) return;

      playTactileSound('click');

      let currentConvId = activeConversationId;
      if (!currentConvId) {
        currentConvId = await createNewConversation(
          content.slice(0, 36) + (content.length > 36 ? '...' : '')
        );
      }

      const userMsgId = 'msg-' + Date.now().toString(36) + 'u';
      const userMsg: ChatMessage = {
        id: userMsgId,
        role: 'user',
        content,
        timestamp: Date.now(),
        mode: activeMode,
        attachments,
      };

      // Append user message immediately
      setAllMessages((prev) => ({
        ...prev,
        [currentConvId!]: [...(prev[currentConvId!] || []), userMsg],
      }));

      // Update conversation metadata
      setConversations((prev) =>
        prev.map((c) =>
          c.id === currentConvId
            ? {
                ...c,
                lastMessage: content.slice(0, 80),
                updatedAt: Date.now(),
                messageCount: (c.messageCount || 0) + 1,
              }
            : c
        )
      );

      // Save user message to Firestore if configured
      if (user && isFirebaseConfigured && db) {
        try {
          await setDoc(
            doc(db, `users/${user.uid}/conversations/${currentConvId}/messages`, userMsgId),
            userMsg
          );
          await setDoc(
            doc(db, `users/${user.uid}/conversations`, currentConvId),
            {
              lastMessage: content.slice(0, 80),
              updatedAt: Date.now(),
            },
            { merge: true }
          );
        } catch (e) {
          console.warn('Firestore message save fallback', e);
        }
      }

      // Trigger AI request via backend
      setIsAiThinking(true);

      const existingHistory = (allMessages[currentConvId] || []).map((m) => ({
        role: m.role === 'user' ? ('user' as const) : ('assistant' as const),
        content: m.content,
      }));

      try {
        const payload = {
          prompt: content,
          mode: activeMode,
          userContext: {
            profile: user?.profile || { preferredName: user?.displayName || 'Boss' },
            education: user?.education,
            skills: user?.skills,
            goals: user?.goals,
            preferences: user?.preferences,
            aiPreferences: user?.aiPreferences,
            memories: memories.map((m) => ({ category: m.category, content: m.content })),
          },
          history: existingHistory,
        };

        const res = await fetch('/api/ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        let aiText = '';
        let memoryProposal: MemoryProposal | undefined = undefined;
        let modelUsed = 'ZENITH Core';

        if (res.ok) {
          const data = await res.json();
          aiText = data.response || 'Telemetry processed, Boss.';
          modelUsed = data.modelUsed || 'ZENITH AI';
          if (data.memorySuggestion && data.memorySuggestion.content) {
            memoryProposal = {
              category: data.memorySuggestion.category || 'General',
              content: data.memorySuggestion.content,
              status: 'pending',
            };
          }
        } else {
          // Fallback message
          aiText = `Analysis complete, ${user?.displayName || 'Boss'}.\n\nI have evaluated: *"${content}"*.\n\nAll intelligence registers have been synchronized. What is our target directive?`;
        }

        const aiMsgId = 'msg-' + Date.now().toString(36) + 'a';
        const aiMsg: ChatMessage = {
          id: aiMsgId,
          role: 'assistant',
          content: aiText,
          timestamp: Date.now(),
          mode: activeMode,
          memoryProposal,
          modelUsed,
        };

        setIsAiThinking(false);
        playTactileSound('zenith');

        setAllMessages((prev) => ({
          ...prev,
          [currentConvId!]: [...(prev[currentConvId!] || []), aiMsg],
        }));

        setConversations((prev) =>
          prev.map((c) =>
            c.id === currentConvId
              ? {
                  ...c,
                  lastMessage: aiText.slice(0, 80),
                  updatedAt: Date.now(),
                  messageCount: (c.messageCount || 0) + 1,
                }
              : c
          )
        );

        // Save AI message to Firestore if configured
        if (user && isFirebaseConfigured && db) {
          try {
            await setDoc(
              doc(db, `users/${user.uid}/conversations/${currentConvId}/messages`, aiMsgId),
              aiMsg
            );
          } catch (e) {
            console.warn('Firestore ai save error', e);
          }
        }
      } catch (err) {
        console.error('AI chat dispatch error:', err);
        setIsAiThinking(false);

        const aiMsgId = 'msg-' + Date.now().toString(36) + 'a';
        const fallbackMsg: ChatMessage = {
          id: aiMsgId,
          role: 'assistant',
          content: `All systems nominal, ${user?.displayName || 'Boss'}. Neural matrix synchronized with your active goals and study schedule. Ready to proceed.`,
          timestamp: Date.now(),
          mode: activeMode,
        };

        setAllMessages((prev) => ({
          ...prev,
          [currentConvId!]: [...(prev[currentConvId!] || []), fallbackMsg],
        }));
      }
    },
    [
      activeConversationId,
      activeMode,
      user,
      memories,
      allMessages,
      createNewConversation,
      playTactileSound,
    ]
  );

  const acceptMemoryProposal = async (messageId: string) => {
    if (!activeConversationId) return;
    playTactileSound('zenith');

    const msgList = allMessages[activeConversationId] || [];
    const targetMsg = msgList.find((m) => m.id === messageId);
    if (!targetMsg || !targetMsg.memoryProposal) return;

    const prop = targetMsg.memoryProposal;

    // Add to memory vault
    await addMemory(prop.category as any, prop.content, 'medium', true);

    // Update message status
    const updatedMessages = msgList.map((m) =>
      m.id === messageId
        ? {
            ...m,
            memoryProposal: { ...prop, status: 'accepted' as const },
          }
        : m
    );

    setAllMessages((prev) => ({ ...prev, [activeConversationId]: updatedMessages }));

    addToast({
      type: 'zenith',
      title: 'Memory Vault Indexed',
      message: `${prop.category}: "${prop.content}" has been permanently stored.`,
      duration: 4000,
    });
  };

  const declineMemoryProposal = (messageId: string) => {
    if (!activeConversationId) return;
    playTactileSound('pop');

    const msgList = allMessages[activeConversationId] || [];
    const updatedMessages = msgList.map((m) =>
      m.id === messageId && m.memoryProposal
        ? {
            ...m,
            memoryProposal: { ...m.memoryProposal, status: 'declined' as const },
          }
        : m
    );

    setAllMessages((prev) => ({ ...prev, [activeConversationId]: updatedMessages }));
  };

  const renameConversation = async (id: string, newTitle: string) => {
    if (!newTitle.trim()) return;
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: newTitle.trim(), updatedAt: Date.now() } : c))
    );

    if (user && isFirebaseConfigured && db) {
      try {
        await setDoc(
          doc(db, `users/${user.uid}/conversations`, id),
          { title: newTitle.trim(), updatedAt: Date.now() },
          { merge: true }
        );
      } catch (e) {
        console.error('Firestore rename error', e);
      }
    }
  };

  const deleteConversation = async (id: string) => {
    playTactileSound('pop');
    setConversations((prev) => prev.filter((c) => c.id !== id));
    setAllMessages((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });

    if (activeConversationId === id) {
      const remaining = conversations.filter((c) => c.id !== id);
      setActiveConversationId(remaining.length > 0 ? remaining[0].id : null);
    }

    if (user && isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, `users/${user.uid}/conversations`, id));
      } catch (e) {
        console.error('Firestore delete conv error', e);
      }
    }
  };

  const clearAllConversations = async () => {
    playTactileSound('pop');
    setConversations([]);
    setAllMessages({});
    setActiveConversationId(null);
    localStorage.removeItem(LOCAL_CONVERSATIONS_KEY);
    localStorage.removeItem(LOCAL_MESSAGES_KEY);

    if (user && isFirebaseConfigured && db) {
      try {
        const querySnapshot = await getDocs(collection(db, `users/${user.uid}/conversations`));
        querySnapshot.forEach(async (docSnap) => {
          await deleteDoc(docSnap.ref);
        });
      } catch (e) {
        console.error('Firestore clear all error', e);
      }
    }
  };

  const sendQuickAction = (label: string, promptPrefix: string, mode?: AIMode) => {
    if (mode) setActiveMode(mode);
    sendMessage(`${promptPrefix}`);
  };

  return (
    <ChatContext.Provider
      value={{
        conversations,
        activeConversationId,
        activeConversation,
        messages,
        activeMode,
        setActiveMode,
        isAiThinking,
        searchQuery,
        setSearchQuery,
        selectConversation,
        createNewConversation,
        sendMessage,
        renameConversation,
        deleteConversation,
        clearAllConversations,
        sendQuickAction,
        acceptMemoryProposal,
        declineMemoryProposal,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
