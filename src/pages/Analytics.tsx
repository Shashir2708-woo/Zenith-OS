import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Legend,
} from 'recharts';
import {
  BarChart3,
  Flame,
  Clock,
  CheckCircle2,
  TrendingUp,
  Target,
  GraduationCap,
  Calendar,
} from 'lucide-react';
import { ClayCard } from '../components/common/ClayCard';
import { ClayBadge } from '../components/common/ClayBadge';
import { useAcademic } from '../context/AcademicContext';

export const Analytics: React.FC = () => {
  const { dailyStats, subjects, goals, projects, focusStreakDays, totalStudyHours } = useAcademic();

  const weeklyTrendData = [
    { week: 'Week 1', hours: 24, tasks: 12, efficiency: 88 },
    { week: 'Week 2', hours: 28, tasks: 16, efficiency: 91 },
    { week: 'Week 3', hours: 32, tasks: 22, efficiency: 94 },
    { week: 'Week 4 (Current)', hours: 34.6, tasks: 26, efficiency: 96 },
  ];

  const subjectHoursData = subjects.map((s) => ({
    name: s.code || s.name.split(' ')[0],
    hours: s.studyHours,
    mastery: s.progress,
  }));

  const goalRadialData = goals.map((g, idx) => ({
    name: g.name.slice(0, 18) + '...',
    progress: g.progress,
    fill: idx === 0 ? '#6366F1' : idx === 1 ? '#F59E0B' : '#10B981',
  }));

  return (
    <div className="space-y-7">
      {/* 1. Header */}
      <div>
        <div className="flex items-center gap-2.5">
          <h2 className="text-2xl font-black text-slate-800 font-heading">
            Cognitive & Productivity Analytics
          </h2>
          <ClayBadge variant="accent">TELEMETRY SYNCHRONIZED</ClayBadge>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Empirical tracking of study hours, focus session depth, task velocity, and mastery progression.
        </p>
      </div>

      {/* 2. Top Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ClayCard padding="sm" className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Weekly Velocity
            </span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-extrabold text-slate-800 font-heading">34.6 hrs</h3>
            <span className="text-xs font-bold text-emerald-600">+12% vs w3</span>
          </div>
        </ClayCard>

        <ClayCard padding="sm" className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Focus Efficiency
            </span>
            <Flame className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-extrabold text-slate-800 font-heading">94.8%</h3>
            <span className="text-xs font-bold text-indigo-600">Peak tier</span>
          </div>
        </ClayCard>

        <ClayCard padding="sm" className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Tasks Concluded
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-extrabold text-slate-800 font-heading">26 / 31</h3>
            <span className="text-xs font-bold text-slate-500">84% sprint</span>
          </div>
        </ClayCard>

        <ClayCard padding="sm" className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Streak Velocity
            </span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-extrabold text-slate-800 font-heading">
              {focusStreakDays} Days
            </h3>
            <span className="text-xs font-bold text-amber-600">Unbroken</span>
          </div>
        </ClayCard>
      </div>

      {/* 3. Main Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Daily Study Hours & Target (7 cols) */}
        <ClayCard className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-800 font-heading">
                Daily Study Hours vs Target
              </h3>
              <p className="text-xs text-slate-500">Tracked over the past 7 days</p>
            </div>
            <ClayBadge variant="accent">7-DAY SPRINT</ClayBadge>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#F8FAFD',
                    borderRadius: '16px',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                />
                <Bar dataKey="target" fill="#E2E8F0" radius={[6, 6, 0, 0]} name="Target (hrs)" />
                <Bar dataKey="hours" fill="#6366F1" radius={[6, 6, 0, 0]} name="Logged (hrs)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ClayCard>

        {/* Productivity & Focus Efficiency Trend (5 cols) */}
        <ClayCard className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-800 font-heading">
                Productivity Trend
              </h3>
              <p className="text-xs text-slate-500">Weekly trajectory and output</p>
            </div>
            <ClayBadge variant="emerald">UPWARD</ClayBadge>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#F8FAFD',
                    borderRadius: '16px',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="hours"
                  stroke="#6366F1"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorHours)"
                  name="Study Hours"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ClayCard>
      </div>

      {/* 4. Subject Hours Distribution & Goal Completion */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Subject Breakdown */}
        <ClayCard className="space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-800 font-heading">
              Subject Hours Distribution
            </h3>
            <p className="text-xs text-slate-500">Cumulative logged study hours per subject</p>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectHoursData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <XAxis type="number" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis dataKey="name" type="category" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#F8FAFD',
                    borderRadius: '16px',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="hours" fill="#0EA5E9" radius={[0, 8, 8, 0]} name="Logged Hours" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ClayCard>

        {/* Strategic Goal Progress */}
        <ClayCard className="space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-800 font-heading">
              Strategic Goal Progress
            </h3>
            <p className="text-xs text-slate-500">Current completion percentages</p>
          </div>

          <div className="space-y-4 pt-2">
            {goals.map((g) => (
              <div key={g.id} className="p-3 rounded-2xl bg-[#EAF0F6] shadow-clay-inset space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span className="truncate max-w-[240px]">{g.name}</span>
                  <span className="text-indigo-600 font-mono">{g.progress}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${g.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </ClayCard>
      </div>
    </div>
  );
};
