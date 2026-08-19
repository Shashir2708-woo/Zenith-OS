import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SunMedium,
  Sparkles,
  Target,
  GraduationCap,
  Kanban,
  Lightbulb,
  Calendar,
  Zap,
  Volume2,
  VolumeX,
  Share2,
  CheckCircle2,
} from 'lucide-react';
import { ClayCard } from '../components/common/ClayCard';
import { ClayButton } from '../components/common/ClayButton';
import { ClayBadge } from '../components/common/ClayBadge';
import { AIOrb } from '../components/ai-orb/AIOrb';
import { useAcademic } from '../context/AcademicContext';
import { useSystem } from '../context/SystemContext';

export const DailyBriefing: React.FC = () => {
  const { subjects, goals, projects, focusStreakDays } = useAcademic();
  const { playTactileSound, addToast } = useSystem();

  const [isGenerating, setIsGenerating] = useState(false);
  const [isReadingAudio, setIsReadingAudio] = useState(false);
  const [lastGeneratedTime, setLastGeneratedTime] = useState<string>(
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );

  const handleGenerateBriefing = () => {
    playTactileSound('zenith');
    setIsGenerating(true);
    addToast({
      type: 'zenith',
      title: 'Synthesizing Daily Intelligence',
      message: 'Collating academic deadlines, Kanban tickets, and cognitive energy curves...',
      duration: 3000,
    });

    setTimeout(() => {
      setIsGenerating(false);
      setLastGeneratedTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      playTactileSound('success');
      addToast({
        type: 'success',
        title: 'Daily Briefing Compiled',
        message: 'Intelligence protocol ready for execution, Boss.',
      });
    }, 1400);
  };

  const handleAudioReadout = () => {
    playTactileSound('zenith');
    if (!('speechSynthesis' in window)) {
      addToast({
        type: 'info',
        title: 'Audio Briefing',
        message: 'Audio synthesizer simulation active.',
      });
      return;
    }

    if (isReadingAudio) {
      window.speechSynthesis.cancel();
      setIsReadingAudio(false);
      return;
    }

    const textToSpeak = `Good evening Boss. Here is your daily intelligence briefing. Primary priority is Machine Learning Attention proofs. Focus streak is currently at ${focusStreakDays} days. Recommended next action: commit to a forty-five minute deep focus interval.`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 1.05;
    utterance.pitch = 0.95;

    utterance.onend = () => setIsReadingAudio(false);
    utterance.onerror = () => setIsReadingAudio(false);

    setIsReadingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-7">
      {/* 1. Header & Generator Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl font-black text-slate-800 font-heading">
              Daily Intelligence Protocol
            </h2>
            <ClayBadge variant="accent">
              COMPILED AT {lastGeneratedTime}
            </ClayBadge>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Automated executive intelligence synthesis formulated for high cognitive velocity.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ClayButton
            variant="subtle"
            size="sm"
            onClick={handleAudioReadout}
            leftIcon={isReadingAudio ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-indigo-600" />}
          >
            {isReadingAudio ? 'Stop Audio' : 'Listen Briefing'}
          </ClayButton>

          <ClayButton
            variant="primary"
            size="md"
            soundType="zenith"
            isLoading={isGenerating}
            onClick={handleGenerateBriefing}
            leftIcon={<Sparkles className="w-4 h-4" />}
          >
            Generate Daily Briefing
          </ClayButton>
        </div>
      </div>

      {/* 2. Top Executive Summary Card */}
      <ClayCard className="bg-gradient-to-br from-[#F8FAFD] to-[#EEF4FB] p-6 sm:p-8 space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-clay-accent">
              <SunMedium className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 font-heading">
                “Your schedule appears ambitious. Your available hours, unfortunately, disagree.”
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Calculated cognitive load: <strong>7.2h required vs 8.0h window</strong>. Execution probability: <strong>94%</strong>.
              </p>
            </div>
          </div>
          <ClayBadge variant="emerald">{focusStreakDays}-DAY STREAK SUSTAINED</ClayBadge>
        </div>
      </ClayCard>

      {/* 3. The 6 Required Briefing Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 1. TODAY'S PRIORITIES */}
        <ClayCard hoverEffect className="space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-rose-50 text-rose-600 shadow-clay-sm">
                <Target className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                Today's Priorities
              </h4>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-700">
              <li className="flex items-start gap-2 p-2 rounded-xl bg-[#EAF0F6] shadow-clay-inset">
                <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <span className="font-semibold">
                  CS-480 Scaled Dot-Product mathematical derivations & KV-cache paging.
                </span>
              </li>
              <li className="flex items-start gap-2 p-2 rounded-xl bg-[#EAF0F6] shadow-clay-inset">
                <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <span className="font-semibold">
                  Aegis SIMD vector kernel AVX-512 distance benchmarks.
                </span>
              </li>
              <li className="flex items-start gap-2 p-2 rounded-xl bg-[#EAF0F6] shadow-clay-inset">
                <span className="w-5 h-5 rounded-full bg-indigo-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <span className="font-semibold">
                  MATH-330 Riemannian Manifolds problem set review.
                </span>
              </li>
            </ul>
          </div>
          <ClayBadge variant="rose" size="sm">HIGH LEVERAGE ONLY</ClayBadge>
        </ClayCard>

        {/* 2. STUDY PLAN */}
        <ClayCard hoverEffect className="space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 shadow-clay-sm">
                <GraduationCap className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                Study Plan
              </h4>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-[#EAF0F6] shadow-clay-inset flex items-center justify-between">
                <span className="font-bold text-slate-800">Block I (09:00 - 11:30)</span>
                <span className="text-indigo-600 font-mono font-bold">2.5h</span>
              </div>
              <p className="text-[11px] text-slate-500 px-1">
                Advanced Machine Learning deep focus on Transformer Attention mechanism.
              </p>

              <div className="p-2.5 rounded-xl bg-[#EAF0F6] shadow-clay-inset flex items-center justify-between mt-2">
                <span className="font-bold text-slate-800">Block II (19:30 - 21:00)</span>
                <span className="text-indigo-600 font-mono font-bold">1.5h</span>
              </div>
              <p className="text-[11px] text-slate-500 px-1">
                Differential Geometry & Topology curvature derivations.
              </p>
            </div>
          </div>
          <ClayBadge variant="accent" size="sm">4.0H TARGET SCHEDULED</ClayBadge>
        </ClayCard>

        {/* 3. PROJECT TASKS */}
        <ClayCard hoverEffect className="space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-sky-50 text-sky-600 shadow-clay-sm">
                <Kanban className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                Project Tasks
              </h4>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2 rounded-xl bg-[#EAF0F6] shadow-clay-inset flex items-center justify-between">
                <span className="font-semibold text-slate-800 truncate">
                  3D Clay AI Orb Mode Dynamics
                </span>
                <span className="text-[10px] text-emerald-600 font-bold">DONE</span>
              </div>
              <div className="p-2 rounded-xl bg-[#EAF0F6] shadow-clay-inset flex items-center justify-between">
                <span className="font-semibold text-slate-800 truncate">
                  Kanban Drag & Drop Tickets
                </span>
                <span className="text-[10px] text-indigo-600 font-bold">IN PROGRESS</span>
              </div>
              <div className="p-2 rounded-xl bg-[#EAF0F6] shadow-clay-inset flex items-center justify-between">
                <span className="font-semibold text-slate-800 truncate">
                  AVX-512 Distance Kernel
                </span>
                <span className="text-[10px] text-amber-600 font-bold">REVIEW</span>
              </div>
            </div>
          </div>
          <ClayBadge variant="cyan" size="sm">3 TICKETS ACTIVE</ClayBadge>
        </ClayCard>

        {/* 4. PERSONAL INSIGHTS */}
        <ClayCard hoverEffect className="space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-purple-50 text-purple-600 shadow-clay-sm">
                <Lightbulb className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                Personal Insights
              </h4>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Cognitive stamina peaks in 90-minute ultradian cycles. Switching contexts between Rust kernel profiling and pure mathematical proofs after 14:00 minimizes mental drag.
            </p>
          </div>
          <ClayBadge variant="purple" size="sm">ULTRADIAN RHYTHM</ClayBadge>
        </ClayCard>

        {/* 5. UPCOMING DEADLINES */}
        <ClayCard hoverEffect className="space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-50 text-amber-600 shadow-clay-sm">
                <Calendar className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                Upcoming Deadlines
              </h4>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-xl bg-[#EAF0F6] shadow-clay-inset">
                <span className="font-bold text-slate-800">CS-480 Final Exam</span>
                <span className="font-mono text-rose-600 font-bold">In 6 Days</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-[#EAF0F6] shadow-clay-inset">
                <span className="font-bold text-slate-800">Distributed Storage Lab</span>
                <span className="font-mono text-amber-600 font-bold">In 12 Days</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-[#EAF0F6] shadow-clay-inset">
                <span className="font-bold text-slate-800">Aegis Index Release</span>
                <span className="font-mono text-indigo-600 font-bold">Sept 20</span>
              </div>
            </div>
          </div>
          <ClayBadge variant="amber" size="sm">COUNTDOWN ACTIVE</ClayBadge>
        </ClayCard>

        {/* 6. AI RECOMMENDATIONS */}
        <ClayCard hoverEffect className="space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 shadow-clay-sm">
                <Zap className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                AI Recommendations
              </h4>
            </div>

            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>Hydrate before 09:00 study block.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>Take a 23m anime recovery break at 11:30 to reset cortisol.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>Lock in 8 hours of sleep tonight for synaptic consolidation.</span>
              </li>
            </ul>
          </div>
          <ClayBadge variant="emerald" size="sm">OPTIMAL PROTOCOL</ClayBadge>
        </ClayCard>
      </div>
    </div>
  );
};
