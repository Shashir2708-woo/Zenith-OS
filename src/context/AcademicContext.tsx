import React, { createContext, useContext, useState, useEffect } from 'react';
import { Subject, Goal, Project, KanbanStatus, KanbanTask, Milestone } from '../types/academic';
import { FocusSessionLog, DailyStudyStat } from '../types/analytics';
import { INITIAL_SUBJECTS, INITIAL_GOALS, INITIAL_PROJECTS } from '../data/seedData';
import { useAuth } from './AuthContext';
import { useSystem } from './SystemContext';
import confetti from 'canvas-confetti';

interface AcademicContextType {
  subjects: Subject[];
  goals: Goal[];
  projects: Project[];
  focusStreakDays: number;
  totalStudyHours: number;
  focusLogs: FocusSessionLog[];
  dailyStats: DailyStudyStat[];
  // Actions
  addSubject: (subject: Omit<Subject, 'id'>) => void;
  updateSubject: (id: string, updates: Partial<Subject>) => void;
  addGoal: (goal: Omit<Goal, 'id' | 'createdAt' | 'userId'>) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  toggleMilestone: (goalId: string, milestoneId: string) => void;
  optimizeGoalWithZenith: (goalId: string) => Promise<void>;
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'userId'>) => void;
  updateKanbanTaskStatus: (projectId: string, taskId: string, newStatus: KanbanStatus) => void;
  addKanbanTask: (projectId: string, title: string, priority: 'low' | 'medium' | 'high', tags?: string[]) => void;
  deleteKanbanTask: (projectId: string, taskId: string) => void;
  recordFocusSession: (subject: string, durationMinutes: number, efficiency?: number) => void;
}

const AcademicContext = createContext<AcademicContextType | undefined>(undefined);

const LOCAL_SUBJECTS_KEY = 'zenith_subjects_v1';
const LOCAL_GOALS_KEY = 'zenith_goals_v1';
const LOCAL_PROJECTS_KEY = 'zenith_projects_v1';
const LOCAL_FOCUS_LOGS_KEY = 'zenith_focus_logs_v1';

export const AcademicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { addToast, playTactileSound } = useSystem();

  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem(LOCAL_SUBJECTS_KEY);
    return saved ? JSON.parse(saved) : INITIAL_SUBJECTS;
  });

  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem(LOCAL_GOALS_KEY);
    return saved ? JSON.parse(saved) : INITIAL_GOALS;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem(LOCAL_PROJECTS_KEY);
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [focusStreakDays, setFocusStreakDays] = useState<number>(8);

  const [focusLogs, setFocusLogs] = useState<FocusSessionLog[]>(() => {
    const saved = localStorage.getItem(LOCAL_FOCUS_LOGS_KEY);
    if (saved) return JSON.parse(saved);
    return [
      { id: 'f-1', timestamp: Date.now() - 24 * 3600 * 1000, durationMinutes: 50, subject: 'Advanced Machine Learning', efficiency: 95 },
      { id: 'f-2', timestamp: Date.now() - 48 * 3600 * 1000, durationMinutes: 45, subject: 'Distributed Operating Systems', efficiency: 92 },
      { id: 'f-3', timestamp: Date.now() - 72 * 3600 * 1000, durationMinutes: 60, subject: 'Differential Geometry', efficiency: 88 },
      { id: 'f-4', timestamp: Date.now() - 96 * 3600 * 1000, durationMinutes: 30, subject: 'Compiler Design', efficiency: 97 },
    ];
  });

  const dailyStats: DailyStudyStat[] = [
    { day: 'Mon', hours: 4.8, focusScore: 92, target: 4.0 },
    { day: 'Tue', hours: 5.4, focusScore: 96, target: 4.5 },
    { day: 'Wed', hours: 3.8, focusScore: 84, target: 4.0 },
    { day: 'Thu', hours: 6.2, focusScore: 98, target: 5.0 },
    { day: 'Fri', hours: 4.5, focusScore: 89, target: 4.5 },
    { day: 'Sat', hours: 5.8, focusScore: 94, target: 5.0 },
    { day: 'Sun', hours: 4.1, focusScore: 90, target: 4.0 },
  ];

  // Local storage persistence
  useEffect(() => {
    localStorage.setItem(LOCAL_SUBJECTS_KEY, JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem(LOCAL_GOALS_KEY, JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem(LOCAL_FOCUS_LOGS_KEY, JSON.stringify(focusLogs));
  }, [focusLogs]);

  const totalStudyHours = subjects.reduce((acc, curr) => acc + (curr.studyHours || 0), 0);

  const addSubject = (subjectData: Omit<Subject, 'id'>) => {
    playTactileSound('pop');
    const newSubject: Subject = {
      ...subjectData,
      id: 'sub-' + Date.now().toString(36),
    };
    setSubjects((prev) => [...prev, newSubject]);
    addToast({
      type: 'success',
      title: 'Subject Added',
      message: `${newSubject.name} registered into academic matrix.`,
    });
  };

  const updateSubject = (id: string, updates: Partial<Subject>) => {
    setSubjects((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  const addGoal = (goalData: Omit<Goal, 'id' | 'createdAt' | 'userId'>) => {
    playTactileSound('pop');
    const newGoal: Goal = {
      ...goalData,
      id: 'goal-' + Date.now().toString(36),
      userId: user?.uid || 'boss-primary-user-01',
      createdAt: Date.now(),
      progress: goalData.progress ?? 0,
      milestones: goalData.milestones ?? [],
    };
    setGoals((prev) => [newGoal, ...prev]);
    addToast({
      type: 'zenith',
      title: 'New Goal Calibrated',
      message: `"${newGoal.name}" integrated into intelligence target vector.`,
    });
  };

  const updateGoal = (id: string, updates: Partial<Goal>) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, ...updates } : g)));
  };

  const toggleMilestone = (goalId: string, milestoneId: string) => {
    playTactileSound('click');
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id !== goalId) return g;
        const updatedMilestones = g.milestones.map((m) =>
          m.id === milestoneId ? { ...m, completed: !m.completed } : m
        );
        const completedCount = updatedMilestones.filter((m) => m.completed).length;
        const total = updatedMilestones.length;
        const newProgress = total > 0 ? Math.round((completedCount / total) * 100) : g.progress;

        if (newProgress === 100 && g.progress !== 100) {
          playTactileSound('success');
          try {
            confetti({ particleCount: 60, spread: 55, origin: { y: 0.7 } });
          } catch {
            // confetti fallback
          }
          addToast({
            type: 'zenith',
            title: 'Goal Achieved, Boss',
            message: `"${g.name}" is 100% complete. Outstanding execution.`,
          });
        }

        return {
          ...g,
          milestones: updatedMilestones,
          progress: newProgress,
        };
      })
    );
  };

  const optimizeGoalWithZenith = async (goalId: string) => {
    playTactileSound('zenith');
    addToast({
      type: 'zenith',
      title: 'ZENITH Optimizing Goal',
      message: 'Synthesizing milestones and time-blocking critical path...',
      duration: 3000,
    });

    setTimeout(() => {
      setGoals((prev) =>
        prev.map((g) => {
          if (g.id !== goalId) return g;
          const enhancedMilestones: Milestone[] = [
            ...g.milestones,
            {
              id: 'm-opt-' + Date.now().toString(36),
              title: 'Deconstruct bottleneck constraints & verify error tolerance',
              completed: false,
              dueDate: 'In 3 days',
            },
            {
              id: 'm-opt-2-' + Date.now().toString(36),
              title: 'Simulate high-load benchmark under production telemetry',
              completed: false,
              dueDate: 'In 7 days',
            },
          ];
          const actionPlan = [
            'Prioritize 45m deep focus blocks before mid-day context switching.',
            'Maintain zero-latency feedback loops on all active test suites.',
            'Allocate 15m review interval every evening to lock retention.',
          ];
          return {
            ...g,
            milestones: enhancedMilestones,
            aiActionPlan: actionPlan,
          };
        })
      );
      playTactileSound('success');
      addToast({
        type: 'success',
        title: 'Goal Optimization Complete',
        message: 'Milestones refined with surgical precision, Boss.',
      });
    }, 1200);
  };

  const addProject = (projectData: Omit<Project, 'id' | 'createdAt' | 'userId'>) => {
    playTactileSound('pop');
    const newProj: Project = {
      ...projectData,
      id: 'proj-' + Date.now().toString(36),
      userId: user?.uid || 'boss-primary-user-01',
      createdAt: Date.now(),
      tasks: projectData.tasks ?? [],
    };
    setProjects((prev) => [newProj, ...prev]);
    addToast({
      type: 'zenith',
      title: 'Project Initiated',
      message: `"${newProj.title}" added to project command center.`,
    });
  };

  const updateKanbanTaskStatus = (
    projectId: string,
    taskId: string,
    newStatus: KanbanStatus
  ) => {
    playTactileSound('click');
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== projectId) return p;
        const updatedTasks = p.tasks.map((t) =>
          t.id === taskId ? { ...t, status: newStatus } : t
        );
        const completed = updatedTasks.filter((t) => t.status === 'COMPLETED').length;
        const total = updatedTasks.length;
        const newProgress = total > 0 ? Math.round((completed / total) * 100) : p.progress;

        return {
          ...p,
          tasks: updatedTasks,
          progress: newProgress,
          recentActivity: `Task moved to ${newStatus}`,
        };
      })
    );
  };

  const addKanbanTask = (
    projectId: string,
    title: string,
    priority: 'low' | 'medium' | 'high' = 'medium',
    tags: string[] = ['Feature']
  ) => {
    if (!title.trim()) return;
    playTactileSound('pop');
    const newTask: KanbanTask = {
      id: 'task-' + Date.now().toString(36),
      projectId,
      title: title.trim(),
      status: 'BACKLOG',
      priority,
      tags,
    };

    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== projectId) return p;
        return {
          ...p,
          tasks: [newTask, ...p.tasks],
          recentActivity: `Added task "${title}"`,
        };
      })
    );
  };

  const deleteKanbanTask = (projectId: string, taskId: string) => {
    playTactileSound('pop');
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== projectId) return p;
        return {
          ...p,
          tasks: p.tasks.filter((t) => t.id !== taskId),
        };
      })
    );
  };

  const recordFocusSession = (subject: string, durationMinutes: number, efficiency: number = 95) => {
    playTactileSound('success');
    const newLog: FocusSessionLog = {
      id: 'f-' + Date.now().toString(36),
      timestamp: Date.now(),
      durationMinutes,
      subject,
      efficiency,
    };
    setFocusLogs((prev) => [newLog, ...prev]);

    // Update subject study hours
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.name.toLowerCase() === subject.toLowerCase()) {
          return {
            ...s,
            studyHours: Number(((s.studyHours || 0) + durationMinutes / 60).toFixed(1)),
          };
        }
        return s;
      })
    );

    setFocusStreakDays((prev) => prev + 1);

    addToast({
      type: 'zenith',
      title: 'Focus Session Logged',
      message: `${durationMinutes}m logged for ${subject}. Focus efficiency: ${efficiency}%.`,
    });
  };

  return (
    <AcademicContext.Provider
      value={{
        subjects,
        goals,
        projects,
        focusStreakDays,
        totalStudyHours,
        focusLogs,
        dailyStats,
        addSubject,
        updateSubject,
        addGoal,
        updateGoal,
        toggleMilestone,
        optimizeGoalWithZenith,
        addProject,
        updateKanbanTaskStatus,
        addKanbanTask,
        deleteKanbanTask,
        recordFocusSession,
      }}
    >
      {children}
    </AcademicContext.Provider>
  );
};

export const useAcademic = () => {
  const context = useContext(AcademicContext);
  if (!context) {
    throw new Error('useAcademic must be used within an AcademicProvider');
  }
  return context;
};
