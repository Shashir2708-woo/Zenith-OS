import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Flame,
  Target,
  GraduationCap,
  Kanban,
  Clock,
  ArrowRight,
  TrendingUp,
  Brain,
  MessageSquare,
  Mic,
  Plus,
  Play,
  Zap,
} from 'lucide-react';
import { ClayCard } from '../components/common/ClayCard';
import { ClayButton } from '../components/common/ClayButton';
import { ClayProgress } from '../components/common/ClayProgress';
import { ClayBadge } from '../components/common/ClayBadge';
import { AIOrb } from '../components/ai-orb/AIOrb';
import { useAcademic } from '../context/AcademicContext';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { useSystem } from '../context/SystemContext';
import { ZENITH_OBSERVATIONS } from '../data/zenithPersonality';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { subjects, goals, projects, focusStreakDays, totalStudyHours } = useAcademic();
  const { activeMode, createNewConversation } = useChat();
  const { playTactileSound } = useSystem();

  const [currentObservationIndex, setCurrentObservationIndex] = useState(0);

  // Dynamic greeting based on current local hour
  const currentHour = new Date().getHours();
  const greetingTime = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';
  const preferredName = user?.profile?.preferredName || user?.displayName || 'Boss';

  const nextObservation = () => {
    playTactileSound('pop');
    setCurrentObservationIndex((prev) => (prev + 1) % ZENITH_OBSERVATIONS.length);
  };

  const handleLaunchAI = async (initialQuery?: string) => {
    playTactileSound('zenith');
    await createNewConversation(initialQuery || 'Tactical Directive');
    navigate('/ai');
  };

  // Primary goal & project
  const topGoal = goals[0];
  const topProject = projects[0];

  return (
    <div className="space-y-7">
      {/* 1. Header Greeting Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200/80 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-clay-text tracking-tight font-heading">
            {greetingTime}, <span className="text-indigo-600">{preferredName}</span>.
          </h1>
          <p className="text-sm font-medium text-clay-text-muted mt-0.5">
            “Your intelligence overview is ready.”
          </p>
        </div>

        <div className="flex items-center gap-2">
          <ClayBadge variant="accent" icon={<Sparkles className="w-3.5 h-3.5" />}>
            ZENITH ONLINE
          </ClayBadge>
          <ClayBadge variant="emerald" icon={<Flame className="w-3.5 h-3.5" />}>
            {focusStreakDays}-DAY STREAK
          </ClayBadge>
        </div>
      </div>

      {/* 2. Hero AI Command Center Card */}
      <ClayCard className="bg-gradient-to-br from-[#F8FAFD] via-[#F4F8FC] to-[#EEF4FB] border border-white p-6 sm:p-9 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left: 3D Clay Orb Brain */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-4">
            <AIOrb
              size="hero"
              mode={activeMode}
              onClick={() => handleLaunchAI()}
              className="cursor-pointer"
            />
          </div>

          {/* Right: Intelligence Broadcast & Primary Commands */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <ClayBadge variant="accent" icon={<Zap className="w-3.5 h-3.5" />}>
                NEURAL CORE READY
              </ClayBadge>
              <ClayBadge variant="cyan" icon={<Clock className="w-3.5 h-3.5" />}>
                {totalStudyHours.toFixed(1)}H LOGGED
              </ClayBadge>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight font-heading leading-tight">
                “Intelligence synchronized. Ready to command.”
              </h2>
              {/* Sarcastic / loyal Zenith commentary box */}
              <motion.div
                key={currentObservationIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 rounded-2xl bg-[#EAF0F6] shadow-clay-inset border border-white/50 text-slate-700 text-sm leading-relaxed relative group cursor-pointer"
                onClick={nextObservation}
                title="Click for next Zenith observation"
              >
                <div className="flex items-start gap-2.5">
                  <Brain className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <p className="italic font-medium">
                    "{ZENITH_OBSERVATIONS[currentObservationIndex]}"
                  </p>
                </div>
                <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider block mt-2">
                  ↻ Tap for next system telemetry note
                </span>
              </motion.div>
            </div>

            {/* Quick Action CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <ClayButton
                variant="primary"
                size="lg"
                soundType="zenith"
                onClick={() => handleLaunchAI()}
                leftIcon={<MessageSquare className="w-5 h-5" />}
              >
                Ask ZENITH
              </ClayButton>

              <ClayButton
                variant="secondary"
                size="lg"
                soundType="pop"
                onClick={() => navigate('/daily')}
                leftIcon={<Sparkles className="w-4 h-4 text-indigo-600" />}
              >
                Daily Intelligence
              </ClayButton>

              <ClayButton
                variant="subtle"
                size="lg"
                onClick={() => navigate('/ai?voice=true')}
                leftIcon={<Mic className="w-4 h-4 text-slate-700" />}
              >
                Voice Directive
              </ClayButton>
            </div>
          </div>
        </div>
      </ClayCard>

      {/* 3. Command Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* TODAY'S OBJECTIVE */}
        <ClayCard hoverEffect className="space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-rose-50 text-rose-600 shadow-clay-sm">
                  <Target className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  Today's Objective
                </h3>
              </div>
              <ClayBadge variant="rose">CRITICAL</ClayBadge>
            </div>

            <div>
              <h4 className="text-base font-bold text-slate-800">
                Machine Learning KV-Cache & Attention Proofs
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                CS-480 Final Review • Due in 6 days
              </p>
            </div>

            <ClayProgress value={78} label="Subject Mastery" color="accent" />
          </div>

          <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between">
            <span className="text-xs font-semibold text-indigo-600">
              AI Rec: 45m Focus Block
            </span>
            <ClayButton
              size="sm"
              variant="subtle"
              onClick={() => navigate('/study')}
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Study Hub
            </ClayButton>
          </div>
        </ClayCard>

        {/* FOCUS & POMODORO */}
        <ClayCard hoverEffect className="space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 shadow-clay-sm">
                  <Flame className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  Focus Velocity
                </h3>
              </div>
              <ClayBadge variant="emerald">94% EFFICIENCY</ClayBadge>
            </div>

            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-3xl font-extrabold text-slate-800 font-heading">
                  {focusStreakDays}
                </span>
                <span className="text-xs font-bold text-slate-500 ml-1">Days Consecutive</span>
              </div>
              <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> +14% vs avg
              </span>
            </div>

            <div className="bg-[#EAF0F6] p-3 rounded-2xl shadow-clay-inset flex items-center justify-between text-xs font-mono font-bold">
              <span>ACTIVE INTERVAL</span>
              <span className="text-indigo-600 text-sm">25:00 MIN</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between">
            <span className="text-xs text-slate-500">Target: 4.5h / day</span>
            <ClayButton
              size="sm"
              variant="primary"
              onClick={() => navigate('/study')}
              leftIcon={<Play className="w-3 h-3" />}
            >
              Start Focus
            </ClayButton>
          </div>
        </ClayCard>

        {/* ACTIVE GOALS */}
        <ClayCard hoverEffect className="space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-50 text-amber-600 shadow-clay-sm">
                  <Target className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  Strategic Goals
                </h3>
              </div>
              <ClayBadge variant="amber">{goals.length} ACTIVE</ClayBadge>
            </div>

            {topGoal ? (
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-800 line-clamp-1">
                  {topGoal.name}
                </h4>
                <ClayProgress value={topGoal.progress} color="amber" showLabel />
                <p className="text-[11px] text-slate-500">
                  {topGoal.milestones.filter((m) => m.completed).length} of {topGoal.milestones.length} milestones complete
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-gray-50 text-center space-y-2">
                <p className="text-xs font-bold text-gray-500">NO ACTIVE GOALS</p>
                <p className="text-xs text-gray-400">Even ZENITH cannot optimize goals that don't exist, Boss.</p>
                <ClayButton size="sm" variant="subtle" onClick={() => navigate('/goals')}>
                  + Create Goal
                </ClayButton>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-600">On Track</span>
            <ClayButton
              size="sm"
              variant="subtle"
              onClick={() => navigate('/goals')}
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              View All Goals
            </ClayButton>
          </div>
        </ClayCard>
      </div>

      {/* 4. Deep Hub Breakdown (Learning + Projects) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Learning Hub Overview (7 cols) */}
        <ClayCard className="lg:col-span-7 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 shadow-clay-sm">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800 font-heading">
                  Academic Command Matrix
                </h3>
                <p className="text-xs text-slate-500">Active subjects and progress tracking</p>
              </div>
            </div>
            <ClayButton
              size="sm"
              variant="subtle"
              onClick={() => navigate('/study')}
            >
              Manage Subjects
            </ClayButton>
          </div>

          {subjects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {subjects.map((sub) => (
                <div
                  key={sub.id}
                  onClick={() => navigate('/study')}
                  className="p-4 rounded-2xl bg-[#EAF0F6] shadow-clay-inset border border-white/60 space-y-2.5 hover:bg-[#E4ECF4] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 truncate">
                      {sub.name}
                    </span>
                    <span className="text-xs font-mono font-bold text-indigo-600">
                      {sub.progress}%
                    </span>
                  </div>
                  <ClayProgress value={sub.progress} height="sm" color="accent" />
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>{sub.topicsCompleted}/{sub.topicsCompleted + sub.topicsRemaining} topics</span>
                    <span>{sub.studyHours}h logged</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-gray-50 text-center space-y-2">
              <p className="text-xs font-bold text-gray-500">NO COURSES ENROLLED</p>
              <p className="text-xs text-gray-400">Add subjects to initiate syllabus tracking.</p>
              <ClayButton size="sm" variant="primary" onClick={() => navigate('/study')}>
                + Add Subject
              </ClayButton>
            </div>
          )}
        </ClayCard>

        {/* Active Project & Kanban Preview (5 cols) */}
        <ClayCard className="lg:col-span-5 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-sky-50 text-sky-600 shadow-clay-sm">
                  <Kanban className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800 font-heading">
                    Active Project
                  </h3>
                  <p className="text-xs text-slate-500">Engineering pipeline</p>
                </div>
              </div>
              <ClayBadge variant="cyan">IN PRODUCTION</ClayBadge>
            </div>

            {topProject ? (
              <div className="space-y-3">
                <h4 className="text-base font-bold text-slate-800">
                  {topProject.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {topProject.description}
                </p>
                <ClayProgress value={topProject.progress} color="cyan" showLabel />

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {topProject.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 bg-[#EAF0F6] rounded-full text-[11px] font-semibold text-slate-600 shadow-clay-inset"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-gray-50 text-center space-y-2">
                <p className="text-xs font-bold text-gray-500">NO PROJECTS YET</p>
                <p className="text-xs text-gray-400">Your command center is suspiciously empty, Boss.</p>
                <ClayButton size="sm" variant="primary" onClick={() => navigate('/projects')}>
                  + Create Project
                </ClayButton>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              {topProject?.tasks.length || 0} tasks tracked
            </span>
            <ClayButton
              size="sm"
              variant="primary"
              onClick={() => navigate('/projects')}
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Open Kanban
            </ClayButton>
          </div>
        </ClayCard>
      </div>
    </div>
  );
};

export default Dashboard;
