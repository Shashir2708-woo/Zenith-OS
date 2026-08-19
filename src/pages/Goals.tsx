import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Target,
  Plus,
  Sparkles,
  CheckCircle2,
  Circle,
  Calendar,
  Clock,
  ChevronDown,
  ChevronUp,
  Zap,
  Award,
} from 'lucide-react';
import { ClayCard } from '../components/common/ClayCard';
import { ClayButton } from '../components/common/ClayButton';
import { ClayProgress } from '../components/common/ClayProgress';
import { ClayBadge } from '../components/common/ClayBadge';
import { ClayModal } from '../components/common/ClayModal';
import { useAcademic } from '../context/AcademicContext';
import { useSystem } from '../context/SystemContext';
import { Goal, Milestone } from '../types/academic';

export const Goals: React.FC = () => {
  const { goals, addGoal, toggleMilestone, optimizeGoalWithZenith } = useAcademic();
  const { playTactileSound, addToast } = useSystem();

  const [expandedGoalId, setExpandedGoalId] = useState<string | null>(goals[0]?.id || null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'critical'>('high');
  const [category, setCategory] = useState<'Academics' | 'Career' | 'Physical' | 'Coding' | 'Mindset'>('Coding');
  const [deadline, setDeadline] = useState('');
  const [milestonesText, setMilestonesText] = useState('');

  const toggleExpand = (id: string) => {
    playTactileSound('click');
    setExpandedGoalId(expandedGoalId === id ? null : id);
  };

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const parsedMilestones: Milestone[] = milestonesText
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .map((line) => ({
        id: 'm-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 5),
        title: line,
        completed: false,
      }));

    addGoal({
      name: name.trim(),
      description: description.trim(),
      priority,
      category,
      deadline: deadline || '2026-10-01',
      progress: 0,
      milestones: parsedMilestones.length > 0 ? parsedMilestones : [
        { id: 'm1', title: 'Phase 1: Foundations & Setup', completed: false },
        { id: 'm2', title: 'Phase 2: Core Execution & Benchmarks', completed: false },
      ],
      aiActionPlan: [
        'Establish 30m daily execution cadence.',
        'Profile milestones continuously against target deadlines.',
      ],
    });

    setName('');
    setDescription('');
    setMilestonesText('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-7">
      {/* 1. Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl font-black text-slate-800 font-heading">
              Strategic Target Vector
            </h2>
            <ClayBadge variant="amber">AI CALIBRATED</ClayBadge>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            High-leverage engineering, academic, and physical milestones backed by Zenith execution plans.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ClayButton
            variant="primary"
            size="md"
            soundType="zenith"
            onClick={() => setIsAddModalOpen(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            New Goal
          </ClayButton>
        </div>
      </div>

      {/* 2. Goal Cards */}
      <div className="space-y-5">
        {goals.map((goal) => {
          const isExpanded = expandedGoalId === goal.id;
          const priorityVariant = {
            critical: 'rose',
            high: 'amber',
            medium: 'cyan',
            low: 'default',
          }[goal.priority] as any;

          const completedMilestones = goal.milestones.filter((m) => m.completed).length;

          return (
            <ClayCard key={goal.id} className="p-6 sm:p-7 space-y-5 transition-all">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <ClayBadge variant="accent">{goal.category}</ClayBadge>
                    <ClayBadge variant={priorityVariant}>{goal.priority} priority</ClayBadge>
                    <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                      <Calendar className="w-3.5 h-3.5" /> Due: {goal.deadline}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800 font-heading">
                    {goal.name}
                  </h3>
                </div>

                <div className="flex items-center gap-2.5 self-end sm:self-auto">
                  <ClayButton
                    size="sm"
                    variant="subtle"
                    soundType="zenith"
                    onClick={() => optimizeGoalWithZenith(goal.id)}
                    leftIcon={<Sparkles className="w-3.5 h-3.5 text-indigo-600" />}
                  >
                    Ask ZENITH to Optimize
                  </ClayButton>

                  <ClayButton
                    size="icon"
                    variant="subtle"
                    onClick={() => toggleExpand(goal.id)}
                    className="w-9 h-9"
                  >
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-600" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-600" />
                    )}
                  </ClayButton>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                {goal.description}
              </p>

              {/* Progress */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span>Overall Progress</span>
                  <span className="font-bold text-slate-800">
                    {completedMilestones} / {goal.milestones.length} Milestones ({goal.progress}%)
                  </span>
                </div>
                <ClayProgress value={goal.progress} color="amber" height="md" />
              </div>

              {/* Milestones & AI Plan Drawer */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="pt-4 border-t border-slate-200/80 space-y-5 overflow-hidden"
                  >
                    {/* Milestones Checklist */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                        Milestone Breakdown
                      </h4>

                      <div className="space-y-2">
                        {goal.milestones.map((milestone) => (
                          <div
                            key={milestone.id}
                            onClick={() => toggleMilestone(goal.id, milestone.id)}
                            className={`p-3 rounded-2xl flex items-center justify-between gap-3 cursor-pointer transition-all ${
                              milestone.completed
                                ? 'bg-emerald-50/70 text-slate-600 line-through shadow-clay-inset'
                                : 'bg-[#EAF0F6] text-slate-800 shadow-clay-inset hover:bg-[#E2EAF2]'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              {milestone.completed ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                              ) : (
                                <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                              )}
                              <span className="text-xs font-semibold truncate">
                                {milestone.title}
                              </span>
                            </div>

                            {milestone.dueDate && (
                              <span className="text-[10px] font-mono text-slate-400 shrink-0">
                                {milestone.dueDate}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* AI Action Plan */}
                    {goal.aiActionPlan && goal.aiActionPlan.length > 0 && (
                      <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-100/80 space-y-2 shadow-clay-sm">
                        <div className="flex items-center gap-2 text-xs font-bold text-indigo-900 uppercase tracking-wider">
                          <Zap className="w-4 h-4 text-indigo-600" />
                          ZENITH Tactical Action Plan
                        </div>
                        <ul className="space-y-1.5 pl-1">
                          {goal.aiActionPlan.map((action, idx) => (
                            <li
                              key={idx}
                              className="text-xs text-indigo-950 font-medium flex items-start gap-2"
                            >
                              <span className="text-indigo-600 font-bold">•</span>
                              <span>{action}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </ClayCard>
          );
        })}
      </div>

      {/* New Goal Modal */}
      <ClayModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Formulate Strategic Goal"
        subtitle="Define a high-priority objective with milestones and deadlines."
      >
        <form onSubmit={handleCreateGoal} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
              Goal Title
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Master High-Performance CUDA LLM Kernels"
              className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
              Description & Outcome
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is the exact target state and why is it high leverage?"
              className="w-full bg-[#EAF0F6] text-slate-800 font-medium p-4 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
              >
                {['Coding', 'Academics', 'Career', 'Physical', 'Mindset'].map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
                Target Deadline
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
              Initial Milestones (one per line)
            </label>
            <textarea
              rows={3}
              value={milestonesText}
              onChange={(e) => setMilestonesText(e.target.value)}
              placeholder={"Phase 1: Setup test harness\nPhase 2: Benchmark against baseline\nPhase 3: Final verification"}
              className="w-full bg-[#EAF0F6] text-slate-800 font-medium p-4 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
              Priority
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(['low', 'medium', 'high', 'critical'] as const).map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setPriority(p)}
                  className={`py-2 rounded-xl text-xs font-bold uppercase transition-all ${
                    priority === p
                      ? 'bg-amber-500 text-white shadow-clay-accent'
                      : 'bg-[#EAF0F6] text-slate-600 shadow-clay-inset'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <ClayButton type="button" variant="subtle" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </ClayButton>
            <ClayButton type="submit" variant="primary" soundType="zenith">
              Deploy Goal
            </ClayButton>
          </div>
        </form>
      </ClayModal>
    </div>
  );
};
