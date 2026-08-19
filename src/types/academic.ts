export interface Subject {
  id: string;
  name: string;
  code?: string;
  progress: number;
  topicsCompleted: number;
  topicsRemaining: number;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Intense';
  nextTopic: string;
  color: string;
  studyHours: number;
}

export interface Assignment {
  id: string;
  subjectId: string;
  subjectName: string;
  title: string;
  dueDate: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
}

export interface Exam {
  id: string;
  subjectName: string;
  title: string;
  date: string;
  daysRemaining: number;
  preparedness: number; // 0-100
}

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string;
}

export interface Goal {
  id: string;
  userId: string;
  name: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  deadline: string;
  progress: number;
  milestones: Milestone[];
  aiActionPlan?: string[];
  category: 'Academics' | 'Career' | 'Physical' | 'Coding' | 'Mindset';
  createdAt: number;
}

export type KanbanStatus = 'BACKLOG' | 'IN PROGRESS' | 'REVIEW' | 'COMPLETED';

export interface KanbanTask {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: KanbanStatus;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
  assignee?: string;
  dueDate?: string;
}

export interface Project {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: 'active' | 'completed' | 'on_hold';
  progress: number;
  technologies: string[];
  deadline: string;
  recentActivity: string;
  notes?: string;
  tasks: KanbanTask[];
  aiSuggestions?: string[];
  createdAt: number;
}

export interface AnimeRecommendation {
  id: string;
  title: string;
  romajiTitle?: string;
  genre: string[];
  episodeDurationMinutes: number;
  matchScore: number;
  whyRecommended: string;
  imageUrl: string;
  rating: string;
  synopsis: string;
  tags: string[];
}
