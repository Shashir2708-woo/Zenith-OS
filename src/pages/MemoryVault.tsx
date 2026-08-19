import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BrainCircuit,
  Search,
  Plus,
  Pin,
  Trash2,
  Edit2,
  Sparkles,
  Tag,
  Clock,
  ShieldCheck,
  Filter,
} from 'lucide-react';
import { ClayCard } from '../components/common/ClayCard';
import { ClayButton } from '../components/common/ClayButton';
import { ClayBadge } from '../components/common/ClayBadge';
import { ClayModal } from '../components/common/ClayModal';
import { ClayInput } from '../components/common/ClayInput';
import { useMemory } from '../context/MemoryContext';
import { useSystem } from '../context/SystemContext';
import { MemoryCategory, MemoryImportance, MemoryEntry } from '../types/memory';

const CATEGORIES: (MemoryCategory | 'All')[] = [
  'All',
  'Education',
  'Skills',
  'Goals',
  'Projects',
  'Preferences',
  'Important Information',
];

export const MemoryVault: React.FC = () => {
  const {
    filteredMemories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    addMemory,
    updateMemory,
    deleteMemory,
    togglePinMemory,
  } = useMemory();

  const { playTactileSound, addToast } = useSystem();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingMemory, setEditingMemory] = useState<MemoryEntry | null>(null);

  // Form State
  const [formData, setFormData] = useState<{
    category: MemoryCategory;
    content: string;
    importance: MemoryImportance;
  }>({
    category: 'Education',
    content: '',
    importance: 'medium',
  });

  const handleOpenAdd = () => {
    setFormData({
      category: selectedCategory === 'All' ? 'Education' : selectedCategory,
      content: '',
      importance: 'medium',
    });
    setEditingMemory(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (m: MemoryEntry) => {
    setEditingMemory(m);
    setFormData({
      category: m.category,
      content: m.content,
      importance: m.importance,
    });
    setIsAddModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.content.trim()) return;

    if (editingMemory) {
      await updateMemory(editingMemory.id, {
        category: formData.category,
        content: formData.content.trim(),
        importance: formData.importance,
      });
      addToast({
        type: 'success',
        title: 'Memory Updated',
        message: 'Cognitive item revised in Vault.',
      });
    } else {
      await addMemory(formData.category, formData.content.trim(), formData.importance);
      addToast({
        type: 'zenith',
        title: 'Memory Vault Indexed',
        message: `New ${formData.category} memory stored.`,
      });
    }

    setIsAddModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    playTactileSound('pop');
    await deleteMemory(id);
    addToast({
      type: 'info',
      title: 'Memory Forgotten',
      message: 'Item permanently deleted from neural memory index.',
    });
  };

  return (
    <div className="space-y-6">
      {/* 1. Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl font-black text-slate-800 font-heading">
              Long-Term Memory Vault
            </h2>
            <ClayBadge variant="accent" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
              PROTECTED FIRESTORE
            </ClayBadge>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            ZENITH's persistent cognitive database of your preferences, skills, academic records, and directives.
          </p>
        </div>

        <ClayButton
          variant="primary"
          size="md"
          soundType="zenith"
          onClick={handleOpenAdd}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add Memory
        </ClayButton>
      </div>

      {/* 2. Filter & Search Controls */}
      <ClayCard padding="sm" className="space-y-3">
        {/* Search */}
        <div className="flex items-center gap-3 px-2">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search memory entries, categories, or keywords..."
            className="w-full bg-transparent text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-slate-400 hover:text-slate-600 font-bold"
            >
              CLEAR
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none pt-2 border-t border-slate-100">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playTactileSound('click');
                setSelectedCategory(cat);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-clay-accent'
                  : 'bg-[#EAF0F6] text-slate-600 shadow-clay-inset hover:bg-[#E2EAF2]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </ClayCard>

      {/* 3. Memory Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence>
          {filteredMemories.map((mem) => {
            const importanceVariant = {
              high: 'rose',
              medium: 'amber',
              low: 'default',
            }[mem.importance] as any;

            return (
              <motion.div
                key={mem.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <ClayCard
                  hoverEffect
                  className={`h-full flex flex-col justify-between space-y-4 ${
                    mem.pinned ? 'border-indigo-300 ring-2 ring-indigo-200' : ''
                  }`}
                >
                  <div className="space-y-3">
                    {/* Top Row: Category + Importance + Pin */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <ClayBadge variant="accent" size="sm">
                          {mem.category}
                        </ClayBadge>
                        <ClayBadge variant={importanceVariant} size="sm">
                          {mem.importance}
                        </ClayBadge>
                        {mem.autoExtracted && (
                          <ClayBadge variant="purple" size="sm" icon={<Sparkles className="w-3 h-3" />}>
                            AUTO-SYNCED
                          </ClayBadge>
                        )}
                      </div>

                      <button
                        onClick={() => togglePinMemory(mem.id)}
                        className={`p-1.5 rounded-xl transition-colors cursor-pointer ${
                          mem.pinned
                            ? 'text-indigo-600 bg-indigo-50 shadow-clay-sm'
                            : 'text-slate-400 hover:text-slate-600'
                        }`}
                        title={mem.pinned ? 'Unpin' : 'Pin to top'}
                      >
                        <Pin className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Content */}
                    <p className="text-sm font-medium text-slate-700 leading-relaxed font-sans">
                      {mem.content}
                    </p>
                  </div>

                  {/* Bottom Row: Timestamp + Actions */}
                  <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(mem.createdAt).toLocaleDateString()}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEdit(mem)}
                        className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                        title="Edit Memory"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(mem.id)}
                        className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Forget This"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </ClayCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filteredMemories.length === 0 && (
        <ClayCard className="text-center py-12 space-y-3">
          <BrainCircuit className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">No Memory Entries Found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Add directives or chat with ZENITH to automatically extract skills, goals, and key facts.
          </p>
          <ClayButton variant="primary" size="sm" onClick={handleOpenAdd}>
            Add Memory Manually
          </ClayButton>
        </ClayCard>
      )}

      {/* Add / Edit Memory Modal */}
      <ClayModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={editingMemory ? 'Edit Memory Item' : 'Add to Long-Term Memory'}
        subtitle="Store persistent cognitive data for Zenith to reference across all sessions."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1.5">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as MemoryCategory })}
              className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
            >
              {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1.5">
              Memory Content
            </label>
            <textarea
              rows={4}
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="e.g. Mastered PyTorch Transformer kernels and prefers mathematical proofs."
              className="w-full bg-[#EAF0F6] text-slate-800 font-medium p-4 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1.5">
              Importance Level
            </label>
            <div className="flex items-center gap-3">
              {(['high', 'medium', 'low'] as MemoryImportance[]).map((lvl) => (
                <button
                  type="button"
                  key={lvl}
                  onClick={() => setFormData({ ...formData, importance: lvl })}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    formData.importance === lvl
                      ? 'bg-indigo-600 text-white shadow-clay-accent'
                      : 'bg-[#EAF0F6] text-slate-600 shadow-clay-inset'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <ClayButton type="button" variant="subtle" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </ClayButton>
            <ClayButton type="submit" variant="primary" soundType="zenith">
              {editingMemory ? 'Update Memory' : 'Save to Memory'}
            </ClayButton>
          </div>
        </form>
      </ClayModal>
    </div>
  );
};
