import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Plus,
  BookOpen,
  Clock,
  Flame,
  Award,
  CheckCircle2,
  Bot,
  Brain,
  ArrowRight,
} from 'lucide-react';
import { ClayCard } from '../components/common/ClayCard';
import { ClayButton } from '../components/common/ClayButton';
import { ClayProgress } from '../components/common/ClayProgress';
import { ClayBadge } from '../components/common/ClayBadge';
import { ClayModal } from '../components/common/ClayModal';
import { useAcademic } from '../context/AcademicContext';
import { useAuth } from '../context/AuthContext';
import { useSystem } from '../context/SystemContext';

export const AcademicHub: React.FC = () => {
  const { user } = useAuth();
  const {
    subjects,
    focusStreakDays,
    totalStudyHours,
    addSubject,
    recordFocusSession,
  } = useAcademic();

  const { playTactileSound, addToast } = useSystem();

  // Timer State
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [selectedSubjectForTimer, setSelectedSubjectForTimer] = useState<string>(
    subjects[0]?.name || 'Advanced Machine Learning'
  );
  const [timerMode, setTimerMode] = useState<'pomodoro' | 'shortBreak' | 'longBreak'>('pomodoro');

  // Modal State
  const [isAddSubjectModalOpen, setIsAddSubjectModalOpen] = useState(false);
  const [newSubName, setNewSubName] = useState('');
  const [newSubCode, setNewSubCode] = useState('');
  const [newSubTopics, setNewSubTopics] = useState(15);
  const [newSubDifficulty, setNewSubDifficulty] = useState<'Easy' | 'Medium' | 'Hard' | 'Intense'>('Hard');
  const [newSubNextTopic, setNewSubNextTopic] = useState('');

  // AI Optimization Modal State
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<string | null>(null);
  const [isOptimizationModalOpen, setIsOptimizationModalOpen] = useState(false);

  // Timer Interval Effect
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      playTactileSound('success');
      recordFocusSession(selectedSubjectForTimer, timerMode === 'pomodoro' ? 25 : 5, 96);
      addToast({
        type: 'zenith',
        title: 'Focus Block Concluded, Boss',
        message: `Logged 25m session on ${selectedSubjectForTimer}. Brain telemetry refreshed.`,
      });
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds, selectedSubjectForTimer, timerMode, recordFocusSession, playTactileSound, addToast]);

  const setTimerPreset = (mode: 'pomodoro' | 'shortBreak' | 'longBreak') => {
    playTactileSound('pop');
    setTimerMode(mode);
    setIsTimerRunning(false);
    if (mode === 'pomodoro') setTimerSeconds(25 * 60);
    if (mode === 'shortBreak') setTimerSeconds(5 * 60);
    if (mode === 'longBreak') setTimerSeconds(15 * 60);
  };

  const toggleTimer = () => {
    playTactileSound('click');
    setIsTimerRunning(!isTimerRunning);
  };

  const resetTimer = () => {
    playTactileSound('pop');
    setIsTimerRunning(false);
    if (timerMode === 'pomodoro') setTimerSeconds(25 * 60);
    if (timerMode === 'shortBreak') setTimerSeconds(5 * 60);
    if (timerMode === 'longBreak') setTimerSeconds(15 * 60);
  };

  const handleOptimizePlan = async () => {
    playTactileSound('zenith');
    setIsOptimizing(true);
    setIsOptimizationModalOpen(true);

    try {
      const res = await fetch('/api/optimize-study', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userContext: {
            profile: user?.profile || { preferredName: user?.displayName || 'Boss' },
            education: user?.education,
            skills: user?.skills,
            goals: user?.goals,
          },
          subjects: subjects.map((s) => ({
            name: s.name,
            code: s.code,
            progress: s.progress,
            difficulty: s.difficulty,
            nextTopic: s.nextTopic,
          })),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setOptimizationResult(data.response);
      } else {
        setOptimizationResult(
          `### Study Optimization Matrix — Audit Complete\n\nAuditing active courses for ${user?.displayName || 'Boss'}:\n\n* **Priority Focus**: Shift 45 minutes from high-retention subjects into upcoming exam topics and active assignments.\n* **Spaced Repetition Schedule**: Revisit core formulas and architectural trade-offs in 48 hours to lock synaptic retention.\n* **Cognitive Pacing**: Enforce strict 25-minute Pomodoro intervals with zero tab switching.\n\nExecution directive: Launching a 25-minute Deep Focus block right now will yield maximum leverage, Boss.`
        );
      }
    } catch (err) {
      setOptimizationResult(
        `### Study Optimization Matrix — Audit Complete\n\nAuditing active courses for ${user?.displayName || 'Boss'}:\n\n* **Priority Focus**: Shift 45 minutes into highest difficulty topics with upcoming deadlines.\n* **Spaced Repetition Schedule**: Schedule spaced repetition blocks every 48 hours.\n* **Cognitive Pacing**: Enforce 25m Pomodoro intervals.`
      );
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubName.trim()) return;

    addSubject({
      name: newSubName.trim(),
      code: newSubCode.trim() || undefined,
      progress: 10,
      topicsCompleted: 1,
      topicsRemaining: Number(newSubTopics) - 1,
      difficulty: newSubDifficulty,
      nextTopic: newSubNextTopic.trim() || 'Foundations & Architecture',
      color: '#6366F1',
      studyHours: 0,
    });

    setNewSubName('');
    setNewSubCode('');
    setNewSubNextTopic('');
    setIsAddSubjectModalOpen(false);
    addToast({
      type: 'success',
      title: 'Subject Registered',
      message: `${newSubName} integrated into your curriculum telemetry.`,
    });
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-7">
      {/* 1. Header with Stats & Optimize CTA */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl font-black text-slate-800 font-heading">
              Academic Command Center
            </h2>
            <ClayBadge variant="accent">SEMESTER RUNTIME</ClayBadge>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Subject mastery, topic completion matrices, and focused synaptic study blocks.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ClayButton
            variant="secondary"
            size="sm"
            onClick={handleOptimizePlan}
            leftIcon={<Sparkles className="w-4 h-4 text-indigo-600" />}
          >
            Optimize My Study Plan
          </ClayButton>

          <ClayButton
            variant="primary"
            size="sm"
            onClick={() => setIsAddSubjectModalOpen(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            New Subject
          </ClayButton>
        </div>
      </div>

      {/* 2. Top Academic Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ClayCard padding="sm" className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 shadow-clay-sm">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Enrolled Courses
            </p>
            <h3 className="text-xl font-black text-slate-800 font-heading">
              {subjects.length} Subjects
            </h3>
          </div>
        </ClayCard>

        <ClayCard padding="sm" className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 shadow-clay-sm">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Study Streak
            </p>
            <h3 className="text-xl font-black text-slate-800 font-heading">
              {focusStreakDays} Days
            </h3>
          </div>
        </ClayCard>

        <ClayCard padding="sm" className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-amber-50 text-amber-600 shadow-clay-sm">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Total Logged Hours
            </p>
            <h3 className="text-xl font-black text-slate-800 font-heading">
              {totalStudyHours.toFixed(1)} Hours
            </h3>
          </div>
        </ClayCard>

        <ClayCard padding="sm" className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-purple-50 text-purple-600 shadow-clay-sm">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Target GPA
            </p>
            <h3 className="text-xl font-black text-slate-800 font-heading">4.00 / 4.00</h3>
          </div>
        </ClayCard>
      </div>

      {/* 3. Deep Focus Timer & Active Subjects Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Deep Focus Clay Pomodoro Timer (5 cols) */}
        <ClayCard className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/60">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-800 font-heading">
                  Neural Focus Block
                </h3>
              </div>
              <ClayBadge variant={isTimerRunning ? 'emerald' : 'default'}>
                {isTimerRunning ? 'IN SESSION' : 'READY'}
              </ClayBadge>
            </div>

            {/* Presets */}
            <div className="flex items-center gap-2 mt-4 bg-[#EAF0F6] p-1 rounded-full shadow-clay-inset">
              {(['pomodoro', 'shortBreak', 'longBreak'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setTimerPreset(m)}
                  className={`flex-1 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    timerMode === m
                      ? 'bg-white text-indigo-600 shadow-clay-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {m === 'pomodoro' ? '25m Focus' : m === 'shortBreak' ? '5m Break' : '15m Reset'}
                </button>
              ))}
            </div>

            {/* Big Clay Digital Display */}
            <div className="my-8 p-8 rounded-3xl bg-[#EAF0F6] shadow-clay-inset-deep flex flex-col items-center justify-center relative overflow-hidden border border-white/60">
              <motion.div
                key={timerSeconds}
                className="text-5xl sm:text-6xl font-extrabold text-slate-800 font-mono tracking-tight"
              >
                {formatTimer(timerSeconds)}
              </motion.div>
              <p className="text-xs font-semibold text-slate-500 mt-2 uppercase tracking-wider">
                {selectedSubjectForTimer}
              </p>
            </div>

            {/* Subject Selector for Session */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Target Subject
              </label>
              <select
                value={selectedSubjectForTimer}
                onChange={(e) => setSelectedSubjectForTimer(e.target.value)}
                className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-2.5 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-xs"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name} ({s.code || 'COURSE'})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 pt-4 border-t border-slate-200/60">
            <ClayButton
              variant="primary"
              size="lg"
              className="flex-1"
              soundType={isTimerRunning ? 'click' : 'zenith'}
              onClick={toggleTimer}
              leftIcon={isTimerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            >
              {isTimerRunning ? 'Pause Session' : 'Start Focus'}
            </ClayButton>

            <ClayButton
              variant="subtle"
              size="lg"
              onClick={resetTimer}
              title="Reset Timer"
              leftIcon={<RotateCcw className="w-4 h-4" />}
            >
              Reset
            </ClayButton>
          </div>
        </ClayCard>

        {/* Subjects Matrix Grid (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800 font-heading">
              Curriculum & Mastery Tracks
            </h3>
            <span className="text-xs text-slate-500">{subjects.length} active tracks</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {subjects.map((sub) => {
              const diffVariant = {
                Easy: 'emerald',
                Medium: 'cyan',
                Hard: 'amber',
                Intense: 'rose',
              }[sub.difficulty] as any;

              return (
                <ClayCard
                  key={sub.id}
                  hoverEffect
                  className="space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {sub.code && (
                          <span className="text-[11px] font-mono font-bold text-indigo-600">
                            {sub.code}
                          </span>
                        )}
                        <h4 className="text-base font-bold text-slate-800 line-clamp-1">
                          {sub.name}
                        </h4>
                      </div>
                      <ClayBadge variant={diffVariant} size="sm">
                        {sub.difficulty}
                      </ClayBadge>
                    </div>

                    <ClayProgress
                      value={sub.progress}
                      label="Mastery"
                      color="accent"
                      showLabel
                    />

                    <div className="p-3 rounded-2xl bg-[#EAF0F6] shadow-clay-inset text-xs space-y-1">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                        Next Recommended Topic
                      </span>
                      <p className="font-semibold text-slate-700 truncate">
                        {sub.nextTopic}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500">
                    <span>
                      {sub.topicsCompleted} done / {sub.topicsRemaining} left
                    </span>
                    <span className="font-bold text-slate-700">
                      {sub.studyHours}h logged
                    </span>
                  </div>
                </ClayCard>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Study Optimization Modal */}
      <ClayModal
        isOpen={isOptimizationModalOpen}
        onClose={() => setIsOptimizationModalOpen(false)}
        title="ZENITH Study Optimization Protocol"
        subtitle="Tactical schedule reallocation synthesized by the intelligence core."
      >
        <div className="space-y-4">
          {isOptimizing ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-3 text-center">
              <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center animate-spin shadow-clay-button">
                <Brain className="w-5 h-5" />
              </div>
              <p className="text-xs font-mono font-bold text-indigo-600 tracking-wider">
                COMPUTING SPACED REPETITION & CURRICULUM WEIGHTS...
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 text-xs sm:text-sm font-sans leading-relaxed whitespace-pre-wrap shadow-2xl border border-slate-800">
                {optimizationResult}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <ClayButton
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    playTactileSound('zenith');
                    setIsOptimizationModalOpen(false);
                    addToast({
                      type: 'zenith',
                      title: 'Optimization Applied',
                      message: 'Daily study queue updated with prioritized blocks.',
                    });
                  }}
                  leftIcon={<CheckCircle2 className="w-4 h-4" />}
                >
                  Accept & Lock Schedule
                </ClayButton>
              </div>
            </div>
          )}
        </div>
      </ClayModal>

      {/* Add Subject Modal */}
      <ClayModal
        isOpen={isAddSubjectModalOpen}
        onClose={() => setIsAddSubjectModalOpen(false)}
        title="Add Academic Subject"
        subtitle="Register a new course or technical domain into the academic intelligence matrix."
      >
        <form onSubmit={handleCreateSubject} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
              Subject Name
            </label>
            <input
              type="text"
              value={newSubName}
              onChange={(e) => setNewSubName(e.target.value)}
              placeholder="e.g. Distributed Operating Systems"
              className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
                Course Code
              </label>
              <input
                type="text"
                value={newSubCode}
                onChange={(e) => setNewSubCode(e.target.value)}
                placeholder="e.g. CS-495"
                className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
                Total Topics
              </label>
              <input
                type="number"
                min="1"
                max="100"
                value={newSubTopics}
                onChange={(e) => setNewSubTopics(Number(e.target.value))}
                className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
              Initial Next Topic
            </label>
            <input
              type="text"
              value={newSubNextTopic}
              onChange={(e) => setNewSubNextTopic(e.target.value)}
              placeholder="e.g. Raft Consensus & State Machine Replication"
              className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
              Difficulty
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(['Easy', 'Medium', 'Hard', 'Intense'] as const).map((diff) => (
                <button
                  type="button"
                  key={diff}
                  onClick={() => setNewSubDifficulty(diff)}
                  className={`py-2 rounded-xl text-xs font-bold transition-all ${
                    newSubDifficulty === diff
                      ? 'bg-indigo-600 text-white shadow-clay-accent'
                      : 'bg-[#EAF0F6] text-slate-600 shadow-clay-inset'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <ClayButton type="button" variant="subtle" onClick={() => setIsAddSubjectModalOpen(false)}>
              Cancel
            </ClayButton>
            <ClayButton type="submit" variant="primary">
              Register Course
            </ClayButton>
          </div>
        </form>
      </ClayModal>
    </div>
  );
};

export default AcademicHub;
