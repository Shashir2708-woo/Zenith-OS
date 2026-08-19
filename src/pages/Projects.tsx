import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Kanban,
  Plus,
  Sparkles,
  Calendar,
  Code2,
  CheckCircle2,
  Clock,
  ArrowRight,
  MoreVertical,
  Trash2,
  Layers,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { ClayCard } from '../components/common/ClayCard';
import { ClayButton } from '../components/common/ClayButton';
import { ClayProgress } from '../components/common/ClayProgress';
import { ClayBadge } from '../components/common/ClayBadge';
import { ClayModal } from '../components/common/ClayModal';
import { useAcademic } from '../context/AcademicContext';
import { useSystem } from '../context/SystemContext';
import { KanbanStatus, KanbanTask, Project } from '../types/academic';

const COLUMNS: { status: KanbanStatus; title: string; color: string }[] = [
  { status: 'BACKLOG', title: 'Backlog', color: 'slate' },
  { status: 'IN PROGRESS', title: 'In Progress', color: 'indigo' },
  { status: 'REVIEW', title: 'Review & QA', color: 'amber' },
  { status: 'COMPLETED', title: 'Completed', color: 'emerald' },
];

export const Projects: React.FC = () => {
  const {
    projects,
    addProject,
    updateKanbanTaskStatus,
    addKanbanTask,
    deleteKanbanTask,
  } = useAcademic();

  const { playTactileSound, addToast } = useSystem();

  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || '');
  const [isAddProjectModalOpen, setIsAddProjectModalOpen] = useState(false);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);

  // New Project Form
  const [projTitle, setProjTitle] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projTech, setProjTech] = useState('');
  const [projDeadline, setProjDeadline] = useState('');

  // New Task Form
  const [taskTitle, setTaskTitle] = useState('');
  const [taskPriority, setTaskPriority] = useState<'low' | 'medium' | 'high'>('high');
  const [taskTags, setTaskTags] = useState('');

  const activeProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim()) return;

    const techArray = projTech
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    addProject({
      title: projTitle.trim(),
      description: projDesc.trim(),
      status: 'active',
      progress: 15,
      technologies: techArray.length > 0 ? techArray : ['TypeScript', 'Architecture'],
      deadline: projDeadline || '2026-09-15',
      recentActivity: 'Project created.',
      tasks: [
        {
          id: 't-init-' + Date.now(),
          projectId: 'pending',
          title: 'Initial Architecture Breakdown',
          status: 'IN PROGRESS',
          priority: 'high',
          tags: ['Core'],
        },
      ],
      aiSuggestions: ['Isolate state transitions with deterministic state machines.'],
    });

    setProjTitle('');
    setProjDesc('');
    setProjTech('');
    setIsAddProjectModalOpen(false);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim() || !activeProject) return;

    const tagsArray = taskTags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    addKanbanTask(
      activeProject.id,
      taskTitle.trim(),
      taskPriority,
      tagsArray.length > 0 ? tagsArray : ['Feature']
    );

    setTaskTitle('');
    setTaskTags('');
    setIsAddTaskModalOpen(false);
  };

  const moveTask = (taskId: string, currentStatus: KanbanStatus, direction: 'next' | 'prev') => {
    if (!activeProject) return;
    const statusOrder: KanbanStatus[] = ['BACKLOG', 'IN PROGRESS', 'REVIEW', 'COMPLETED'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    const targetIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;

    if (targetIndex >= 0 && targetIndex < statusOrder.length) {
      updateKanbanTaskStatus(activeProject.id, taskId, statusOrder[targetIndex]);
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl font-black text-slate-800 font-heading">
              Project Command Center
            </h2>
            <ClayBadge variant="cyan">ENGINEERING SPRINT</ClayBadge>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Tactile Kanban workflow, architecture pipelines, and AI milestone verification.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ClayButton
            variant="secondary"
            size="sm"
            onClick={() => setIsAddTaskModalOpen(true)}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            Add Task
          </ClayButton>

          <ClayButton
            variant="primary"
            size="sm"
            soundType="zenith"
            onClick={() => setIsAddProjectModalOpen(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            New Project
          </ClayButton>
        </div>
      </div>

      {/* 2. Project Tabs */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
        {projects.map((proj) => {
          const isSelected = proj.id === activeProject?.id;
          return (
            <button
              key={proj.id}
              onClick={() => {
                playTactileSound('click');
                setSelectedProjectId(proj.id);
              }}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                isSelected
                  ? 'bg-white text-indigo-600 shadow-clay-sm border border-indigo-100'
                  : 'bg-[#EAF0F6] text-slate-600 shadow-clay-inset hover:bg-[#E2EAF2]'
              }`}
            >
              <span>{proj.title}</span>
              <span className="text-[10px] px-2 py-0.2 rounded-full bg-slate-200 text-slate-700 font-mono">
                {proj.progress}%
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. Active Project Summary Card */}
      {activeProject && (
        <ClayCard padding="md" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-800 font-heading">
                {activeProject.title}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 max-w-2xl font-sans">
                {activeProject.description}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {activeProject.technologies.map((tech) => (
                <ClayBadge key={tech} variant="subtle" size="sm">
                  {tech}
                </ClayBadge>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-2">
            <div className="sm:col-span-8">
              <ClayProgress
                value={activeProject.progress}
                color="cyan"
                label="Kanban Completion"
                showLabel
              />
            </div>
            <div className="sm:col-span-4 text-right text-xs text-slate-500 font-medium">
              Deadline: <span className="font-bold text-slate-800">{activeProject.deadline}</span>
            </div>
          </div>
        </ClayCard>
      )}

      {/* 4. Interactive Clay Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
        {COLUMNS.map((col) => {
          const tasksInCol = activeProject
            ? activeProject.tasks.filter((t) => t.status === col.status)
            : [];

          return (
            <div key={col.status} className="space-y-3">
              {/* Column Header */}
              <div className="flex items-center justify-between px-3 py-2 bg-[#EAF0F6] rounded-2xl shadow-clay-inset">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black tracking-wider uppercase text-slate-700">
                    {col.title}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold px-2 py-0.5 bg-white rounded-full text-slate-700 shadow-clay-sm">
                  {tasksInCol.length}
                </span>
              </div>

              {/* Tasks List */}
              <div className="space-y-3 min-h-[300px]">
                <AnimatePresence>
                  {tasksInCol.map((task) => {
                    const priorityVariant = {
                      high: 'rose',
                      medium: 'amber',
                      low: 'default',
                    }[task.priority] as any;

                    return (
                      <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="p-4 rounded-3xl bg-[#F8FAFD] shadow-clay-md border border-white space-y-3 hover:shadow-clay-lg transition-all"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h5 className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
                            {task.title}
                          </h5>
                          <ClayBadge variant={priorityVariant} size="sm">
                            {task.priority}
                          </ClayBadge>
                        </div>

                        {/* Tags */}
                        {task.tags && task.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {task.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] px-2 py-0.5 bg-[#EAF0F6] text-slate-600 rounded-md font-semibold"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Navigation Arrows for moving columns */}
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                          <button
                            disabled={col.status === 'BACKLOG'}
                            onClick={() => moveTask(task.id, task.status, 'prev')}
                            className="p-1 rounded-lg text-slate-400 hover:text-indigo-600 disabled:opacity-20 disabled:hover:text-slate-400 cursor-pointer"
                            title="Move left"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => deleteKanbanTask(activeProject.id, task.id)}
                            className="p-1 rounded-lg text-slate-300 hover:text-rose-500 cursor-pointer"
                            title="Delete task"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          <button
                            disabled={col.status === 'COMPLETED'}
                            onClick={() => moveTask(task.id, task.status, 'next')}
                            className="p-1 rounded-lg text-slate-400 hover:text-indigo-600 disabled:opacity-20 disabled:hover:text-slate-400 cursor-pointer"
                            title="Move right"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {tasksInCol.length === 0 && (
                  <div className="p-6 rounded-2xl border-2 border-dashed border-slate-300/60 text-center text-xs font-semibold text-slate-400">
                    No tasks in {col.title.toLowerCase()}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Task Modal */}
      <ClayModal
        isOpen={isAddTaskModalOpen}
        onClose={() => setIsAddTaskModalOpen(false)}
        title="Add Kanban Task"
        subtitle={`Registering new actionable ticket for ${activeProject?.title}.`}
      >
        <form onSubmit={handleCreateTask} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
              Task Title
            </label>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="e.g. Implement AVX-512 distance kernel"
              className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={taskTags}
              onChange={(e) => setTaskTags(e.target.value)}
              placeholder="e.g. Rust, SIMD, Kernel"
              className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
              Priority
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['low', 'medium', 'high'] as const).map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setTaskPriority(p)}
                  className={`py-2 rounded-xl text-xs font-bold uppercase transition-all ${
                    taskPriority === p
                      ? 'bg-indigo-600 text-white shadow-clay-accent'
                      : 'bg-[#EAF0F6] text-slate-600 shadow-clay-inset'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <ClayButton type="button" variant="subtle" onClick={() => setIsAddTaskModalOpen(false)}>
              Cancel
            </ClayButton>
            <ClayButton type="submit" variant="primary">
              Add Ticket
            </ClayButton>
          </div>
        </form>
      </ClayModal>

      {/* Add Project Modal */}
      <ClayModal
        isOpen={isAddProjectModalOpen}
        onClose={() => setIsAddProjectModalOpen(false)}
        title="Initialize New Project"
        subtitle="Establish an engineering or personal codebase pipeline."
      >
        <form onSubmit={handleCreateProject} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
              Project Title
            </label>
            <input
              type="text"
              value={projTitle}
              onChange={(e) => setProjTitle(e.target.value)}
              placeholder="e.g. Aegis — High-Throughput Vector Index"
              className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
              Description & Architecture
            </label>
            <textarea
              rows={3}
              value={projDesc}
              onChange={(e) => setProjDesc(e.target.value)}
              placeholder="What are the technical deliverables and milestones?"
              className="w-full bg-[#EAF0F6] text-slate-800 font-medium p-4 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
                Tech Stack (comma separated)
              </label>
              <input
                type="text"
                value={projTech}
                onChange={(e) => setProjTech(e.target.value)}
                placeholder="e.g. React, TypeScript, Rust"
                className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
                Target Deadline
              </label>
              <input
                type="date"
                value={projDeadline}
                onChange={(e) => setProjDeadline(e.target.value)}
                className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <ClayButton type="button" variant="subtle" onClick={() => setIsAddProjectModalOpen(false)}>
              Cancel
            </ClayButton>
            <ClayButton type="submit" variant="primary" soundType="zenith">
              Initialize Project
            </ClayButton>
          </div>
        </form>
      </ClayModal>
    </div>
  );
};
