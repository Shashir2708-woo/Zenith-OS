export interface DailyStudyStat {
  day: string;
  hours: number;
  focusScore: number;
  target: number;
}

export interface FocusSessionLog {
  id: string;
  timestamp: number;
  durationMinutes: number;
  subject: string;
  notes?: string;
  efficiency: number; // 1-100%
}

export interface ProductivityTrend {
  week: string;
  studyHours: number;
  tasksCompleted: number;
  goalsAdvanced: number;
  focusAverage: number;
}

export interface AnalyticsSummary {
  weeklyStudyHours: number;
  studyHoursTrendPct: number;
  focusAveragePct: number;
  focusStreakDays: number;
  tasksCompletedCount: number;
  goalsOnTrackCount: number;
  learningVelocityIndex: number;
}
