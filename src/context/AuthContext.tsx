import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserProfileData, UserEducationData, UserSkillsData, UserGoalsData, UserPreferencesData, UserAIPreferencesData } from '../types/auth';
import { auth, db, isFirebaseConfigured } from '../firebase/config';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface OnboardingPayload {
  profile: UserProfileData;
  education: UserEducationData;
  skills: UserSkillsData;
  goals: UserGoalsData;
  preferences: UserPreferencesData;
  aiPreferences: UserAIPreferencesData;
  personalizationScore: number;
}

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  isOnboarded: boolean;
  isFirebaseLive: boolean;
  login: (email: string, pass: string) => Promise<void>;
  signup: (email: string, pass: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
  updateBossProfile: (name: string, role?: string) => void;
  saveOnboardingProfile: (payload: OnboardingPayload) => Promise<void>;
  triggerReOnboarding: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_STORAGE_USER_KEY = 'zenith_boss_auth_v2';
const LOCAL_STORAGE_USERS_KEY = 'zenith_local_users';

/** Normalize email: lowercase + trim */
function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  
  const [loading, setLoading] = useState<boolean>(true);

  // On mount: restore session from localStorage if available
  useEffect(() => {
    if (isFirebaseConfigured && auth && typeof auth.onAuthStateChanged === 'function') {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          try {
            let firestoreProfile: Partial<UserProfile> = {};
            if (db) {
              const docRef = doc(db, 'users', firebaseUser.uid);
              const docSnap = await getDoc(docRef);
              if (docSnap.exists()) {
                firestoreProfile = docSnap.data() as Partial<UserProfile>;
              }
            }

            const profile: UserProfile = {
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              displayName: firestoreProfile.displayName || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
              role: firestoreProfile.role || 'Boss',
              createdAt: firestoreProfile.createdAt || Date.now(),
              onboarded: firestoreProfile.onboarded ?? false,
              personalizationScore: firestoreProfile.personalizationScore ?? 0,
              profile: firestoreProfile.profile,
              education: firestoreProfile.education,
              skills: firestoreProfile.skills,
              goals: firestoreProfile.goals,
              preferences: firestoreProfile.preferences,
              aiPreferences: firestoreProfile.aiPreferences,
            };

            setUser(profile);
            localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(profile));
          } catch (err) {
            console.warn('Firestore load profile error, falling back', err);
          }
        } else {
          setUser(null);
          localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
        }
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
      // No Firebase — restore session from localStorage
      const saved = localStorage.getItem(LOCAL_STORAGE_USER_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as UserProfile;
          if (parsed && parsed.uid && parsed.email) {
            setUser(parsed);
          }
        } catch {
          // corrupted data, stay logged out
        }
      }
      setLoading(false);
    }
  }, []);

  const login = async (email: string, pass: string) => {
    setLoading(true);
    try {
      const normalizedEmail = normalizeEmail(email);

      if (isFirebaseConfigured && auth) {
        const res = await signInWithEmailAndPassword(auth, email, pass);
        let userDocData: any = {};
        if (db) {
          const snap = await getDoc(doc(db, 'users', res.user.uid));
          if (snap.exists()) {
            userDocData = snap.data();
          }
        }

        const profile: UserProfile = {
          uid: res.user.uid,
          email: res.user.email,
          displayName: userDocData.displayName || res.user.displayName || email.split('@')[0],
          role: userDocData.role || 'Boss',
          createdAt: userDocData.createdAt || Date.now(),
          onboarded: userDocData.onboarded ?? false,
          personalizationScore: userDocData.personalizationScore ?? 0,
          profile: userDocData.profile,
          education: userDocData.education,
          skills: userDocData.skills,
          goals: userDocData.goals,
          preferences: userDocData.preferences,
          aiPreferences: userDocData.aiPreferences,
        };
        setUser(profile);
        localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(profile));
      } else {
        // Local-only login
        const storedUsers = JSON.parse(localStorage.getItem(LOCAL_STORAGE_USERS_KEY) || '{}');
        const storedUser = storedUsers[normalizedEmail];
        
        if (!storedUser) {
          throw new Error('No account found with this email. Please sign up first.');
        }
        if (storedUser.password !== pass) {
          throw new Error('Incorrect password. Please try again.');
        }

        const profile: UserProfile = {
          uid: storedUser.uid,
          email: normalizedEmail,
          displayName: storedUser.displayName || normalizedEmail.split('@')[0],
          role: 'Boss',
          createdAt: storedUser.createdAt,
          onboarded: storedUser.onboarded ?? false,
          personalizationScore: storedUser.personalizationScore ?? 0,
          profile: storedUser.profile,
          education: storedUser.education,
          skills: storedUser.skills,
          goals: storedUser.goals,
          preferences: storedUser.preferences,
          aiPreferences: storedUser.aiPreferences,
        };
        setUser(profile);
        localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(profile));
      }
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email: string, pass: string, name?: string) => {
    setLoading(true);
    try {
      const normalizedEmail = normalizeEmail(email);

      if (isFirebaseConfigured && auth) {
        const res = await createUserWithEmailAndPassword(auth, email, pass);
        const profile: UserProfile = {
          uid: res.user.uid,
          email: res.user.email,
          displayName: name || email.split('@')[0],
          role: 'Boss',
          createdAt: Date.now(),
          onboarded: false,
          personalizationScore: 0,
        };
        
        if (db) {
          await setDoc(doc(db, 'users', res.user.uid), profile);
        }

        setUser(profile);
        localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(profile));
      } else {
        // Local-only signup
        const storedUsers = JSON.parse(localStorage.getItem(LOCAL_STORAGE_USERS_KEY) || '{}');
        
        if (storedUsers[normalizedEmail]) {
          throw new Error('An account with this email already exists. Please log in instead.');
        }

        const uid = 'user-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
        const userData = {
          uid,
          email: normalizedEmail,
          password: pass,
          displayName: name || normalizedEmail.split('@')[0],
          createdAt: Date.now(),
          onboarded: false,
          personalizationScore: 0,
        };
        storedUsers[normalizedEmail] = userData;
        localStorage.setItem(LOCAL_STORAGE_USERS_KEY, JSON.stringify(storedUsers));

        const profile: UserProfile = {
          uid,
          email: normalizedEmail,
          displayName: name || normalizedEmail.split('@')[0] || 'User',
          role: 'Boss',
          createdAt: Date.now(),
          onboarded: false,
          personalizationScore: 0,
        };
        setUser(profile);
        localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(profile));
      }
    } finally {
      setLoading(false);
    }
  };

  const saveOnboardingProfile = async (payload: OnboardingPayload) => {
    if (!user) return;

    const updatedProfile: UserProfile = {
      ...user,
      displayName: payload.profile.preferredName || payload.profile.name || user.displayName,
      onboarded: true,
      personalizationScore: payload.personalizationScore,
      profile: payload.profile,
      education: payload.education,
      skills: payload.skills,
      goals: payload.goals,
      preferences: payload.preferences,
      aiPreferences: payload.aiPreferences,
    };

    setUser(updatedProfile);
    localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(updatedProfile));

    // Update local user store — preserve password
    if (user.email) {
      const normalizedEmail = normalizeEmail(user.email);
      const storedUsers = JSON.parse(localStorage.getItem(LOCAL_STORAGE_USERS_KEY) || '{}');
      const existing = storedUsers[normalizedEmail];
      
      if (existing) {
        // Merge profile data but KEEP the original password and uid
        storedUsers[normalizedEmail] = {
          ...existing,
          ...updatedProfile,
          password: existing.password,   // always preserve password
          uid: existing.uid,             // always preserve uid
        };
        localStorage.setItem(LOCAL_STORAGE_USERS_KEY, JSON.stringify(storedUsers));
      }
    }

    // Save to Firestore if available
    if (isFirebaseConfigured && db && user.uid) {
      try {
        await setDoc(doc(db, 'users', user.uid), updatedProfile, { merge: true });
      } catch (err) {
        console.warn('Firestore save onboarding profile error:', err);
      }
    }
  };

  const triggerReOnboarding = () => {
    if (!user) return;
    const resetUser = { ...user, onboarded: false };
    setUser(resetUser);
    localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(resetUser));
  };

  const logout = async () => {
    if (isFirebaseConfigured && auth && typeof auth.signOut === 'function') {
      try {
        await signOut(auth);
      } catch (e) {
        console.error(e);
      }
    }
    setUser(null);
    localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
  };

  const updateBossProfile = (name: string, role: string = 'Boss') => {
    if (user) {
      const updated: UserProfile = {
        ...user,
        displayName: name,
        role: role as 'Boss' | 'Architect' | 'Strategist',
      };
      setUser(updated);
      localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(updated));

      if (isFirebaseConfigured && db && user.uid) {
        setDoc(doc(db, 'users', user.uid), { displayName: name, role }, { merge: true }).catch(console.warn);
      }
    }
  };

  const isOnboarded = Boolean(user && user.onboarded);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isOnboarded,
        isFirebaseLive: isFirebaseConfigured,
        login,
        signup,
        logout,
        updateBossProfile,
        saveOnboardingProfile,
        triggerReOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
