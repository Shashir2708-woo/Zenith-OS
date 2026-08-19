import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MessageSquare,
  Search,
  Plus,
  Trash2,
  Edit2,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  Check,
  X,
  AlertTriangle,
} from 'lucide-react';
import { ClayCard } from '../components/common/ClayCard';
import { ClayButton } from '../components/common/ClayButton';
import { ClayInput } from '../components/common/ClayInput';
import { ClayBadge } from '../components/common/ClayBadge';
import { ClayModal } from '../components/common/ClayModal';
import { useChat } from '../context/ChatContext';
import { useSystem } from '../context/SystemContext';
import { Conversation } from '../types/chat';

export const ChatHistory: React.FC = () => {
  const navigate = useNavigate();
  const {
    conversations,
    activeConversationId,
    selectConversation,
    createNewConversation,
    renameConversation,
    deleteConversation,
    clearAllConversations,
  } = useChat();

  const { playTactileSound, addToast } = useSystem();

  const [searchQuery, setSearchQuery] = useState('');
  const [editingConvId, setEditingConvId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);

  // Group conversations into Today, Yesterday, Previous 7 Days, Older
  const now = Date.now();
  const ONE_DAY = 24 * 60 * 60 * 1000;

  const filteredConversations = conversations.filter(
    (c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groups = {
    today: filteredConversations.filter((c) => now - c.updatedAt < ONE_DAY),
    yesterday: filteredConversations.filter(
      (c) => now - c.updatedAt >= ONE_DAY && now - c.updatedAt < 2 * ONE_DAY
    ),
    pastWeek: filteredConversations.filter(
      (c) => now - c.updatedAt >= 2 * ONE_DAY && now - c.updatedAt < 7 * ONE_DAY
    ),
    older: filteredConversations.filter((c) => now - c.updatedAt >= 7 * ONE_DAY),
  };

  const handleOpenConversation = (id: string) => {
    selectConversation(id);
    navigate('/ai');
  };

  const handleStartRename = (conv: Conversation, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingConvId(conv.id);
    setEditTitle(conv.title);
  };

  const handleSaveRename = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (editTitle.trim()) {
      renameConversation(id, editTitle.trim());
      addToast({
        type: 'success',
        title: 'Renamed Chat',
        message: 'Conversation title updated in Firestore.',
      });
    }
    setEditingConvId(null);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteConversation(id);
    addToast({
      type: 'info',
      title: 'Chat Deleted',
      message: 'Conversation removed from database.',
    });
  };

  const renderGroup = (title: string, items: Conversation[]) => {
    if (items.length === 0) return null;

    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2 px-1 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <Calendar className="w-3.5 h-3.5" />
          <span>{title}</span>
          <span className="text-[10px] bg-slate-200 px-2 py-0.2 rounded-full font-mono">
            {items.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((conv) => {
            const isEditing = editingConvId === conv.id;
            return (
              <div
                key={conv.id}
                onClick={() => !isEditing && handleOpenConversation(conv.id)}
                className={`p-5 rounded-3xl bg-[#F8FAFD] shadow-clay-md border border-white hover:bg-white transition-all cursor-pointer group flex flex-col justify-between gap-3 ${
                  activeConversationId === conv.id ? 'ring-2 ring-indigo-400' : ''
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    {isEditing ? (
                      <div className="flex items-center gap-2 w-full" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="flex-1 px-3 py-1.5 text-sm font-bold bg-[#EAF0F6] rounded-xl shadow-clay-inset focus:outline-none"
                          autoFocus
                        />
                        <button
                          onClick={(e) => handleSaveRename(conv.id, e)}
                          className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingConvId(null);
                          }}
                          className="p-1.5 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <h4 className="text-base font-bold text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                          {conv.title}
                        </h4>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={(e) => handleStartRename(conv, e)}
                            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                            title="Rename"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={(e) => handleDelete(conv.id, e)}
                            className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-sans">
                    {conv.lastMessage}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(conv.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                    <span>•</span>
                    <span>{conv.messageCount || 0} messages</span>
                  </div>

                  <span className="text-indigo-600 font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Open <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* 1. Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800 font-heading">
            Persistent Chat Database
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            All AI dialogues archived in Firestore with full conversation telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <ClayButton
            variant="danger"
            size="sm"
            onClick={() => setIsClearModalOpen(true)}
            leftIcon={<Trash2 className="w-3.5 h-3.5" />}
          >
            Clear Archive
          </ClayButton>

          <ClayButton
            variant="primary"
            size="sm"
            soundType="zenith"
            onClick={async () => {
              await createNewConversation();
              navigate('/ai');
            }}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            New Chat
          </ClayButton>
        </div>
      </div>

      {/* 2. Search Filter */}
      <ClayCard padding="sm" className="flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400 ml-2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search conversation transcripts, queries, and summaries..."
          className="w-full bg-transparent text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="text-xs text-slate-400 hover:text-slate-600 font-bold px-2"
          >
            CLEAR
          </button>
        )}
      </ClayCard>

      {/* 3. Grouped Conversations */}
      <div className="space-y-7">
        {filteredConversations.length === 0 ? (
          <ClayCard className="text-center py-12 space-y-4">
            <MessageSquare className="w-12 h-12 text-slate-300 mx-auto" />
            <div>
              <h3 className="text-base font-bold text-slate-700">No Conversations Found</h3>
              <p className="text-xs text-slate-400 mt-1">
                Initiate a new dialogue to populate your persistent Firestore intelligence archive.
              </p>
            </div>
            <ClayButton
              variant="primary"
              size="md"
              onClick={async () => {
                await createNewConversation();
                navigate('/ai');
              }}
            >
              Start New Dialogue
            </ClayButton>
          </ClayCard>
        ) : (
          <>
            {renderGroup('Today', groups.today)}
            {renderGroup('Yesterday', groups.yesterday)}
            {renderGroup('Previous 7 Days', groups.pastWeek)}
            {renderGroup('Older Intelligence Transcripts', groups.older)}
          </>
        )}
      </div>

      {/* Confirm Clear Modal */}
      <ClayModal
        isOpen={isClearModalOpen}
        onClose={() => setIsClearModalOpen(false)}
        title="Clear All Chat History?"
        subtitle="This action will permanently delete all conversation transcripts from Firestore."
      >
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 text-rose-600" />
            <p>
              Warning: This cannot be undone. All user queries and Zenith responses will be wiped from cloud storage.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4">
            <ClayButton variant="subtle" onClick={() => setIsClearModalOpen(false)}>
              Cancel
            </ClayButton>
            <ClayButton
              variant="danger"
              onClick={() => {
                clearAllConversations();
                setIsClearModalOpen(false);
                addToast({
                  type: 'info',
                  title: 'Database Purged',
                  message: 'All conversations have been removed.',
                });
              }}
            >
              Confirm Purge
            </ClayButton>
          </div>
        </div>
      </ClayModal>
    </div>
  );
};
