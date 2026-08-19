export interface UserProfileData {
  name: string;
  preferredName: string;
  age: string;
  country: string;
  timezone: string;
}

export interface UserEducationData {
  status: 'Student' | 'Working' | 'Other';
  institution: string;
  course: string;
  branch: string;
  year: string;
  semester: string;
  subjects: string[];
  currentGoals?: string;
}

export interface UserSkillsData {
  current: string[];
  learning: string[];
  level: string;
}

export interface UserGoalsData {
  shortTerm: string[];
  longTerm: string[];
  academic: string[];
  career: string[];
  personal: string[];
  currentProjects: string[];
}

export interface UserPreferencesData {
  learningStyle: string;
  studyTime: string;
  responseStyle: string;
  personalityPreference: string;
  interests: string[];
  hobbies: string[];
  animePreferences: string[];
}

export interface UserAIPreferencesData {
  enabledModules: string[];
  personality: string;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string;
  role: 'Boss' | 'Architect' | 'Strategist';
  avatarUrl?: string;
  createdAt: number;
  onboarded?: boolean;
  personalizationScore?: number;
  profile?: UserProfileData;
  education?: UserEducationData;
  skills?: UserSkillsData;
  goals?: UserGoalsData;
  preferences?: UserPreferencesData;
  aiPreferences?: UserAIPreferencesData;
}

export interface AuthState {
  user: UserProfile | null;
  loading: boolean;
  isOnboarded: boolean;
}
