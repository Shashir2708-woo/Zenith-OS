import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ZenithPersonaSettings, DEFAULT_PERSONA_SETTINGS } from '../data/zenithPersonality';

export interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'zenith';
  title: string;
  message: string;
  duration?: number;
}

export interface SystemStatusState {
  zenithCore: 'ONLINE' | 'STANDBY' | 'INITIALIZING';
  memoryVault: 'ACTIVE' | 'SYNCING' | 'OFFLINE';
  chatDatabase: 'CONNECTED' | 'RECONNECTING' | 'STANDALONE';
  aiEngine: 'READY' | 'PROCESSING' | 'RESTING';
  firebase: 'CONNECTED' | 'DEMO_SANDBOX' | 'OFFLINE';
  systemState: 'OPTIMAL' | 'DEGRADED' | 'ELEVATED';
  lastPing: number;
}

interface SystemContextType {
  status: SystemStatusState;
  persona: ZenithPersonaSettings;
  updatePersona: (settings: Partial<ZenithPersonaSettings>) => void;
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
  playTactileSound: (type?: 'click' | 'pop' | 'success' | 'zenith') => void;
}

const SystemContext = createContext<SystemContextType | undefined>(undefined);

export const SystemProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<SystemStatusState>({
    zenithCore: 'ONLINE',
    memoryVault: 'ACTIVE',
    chatDatabase: 'CONNECTED',
    aiEngine: 'READY',
    firebase: 'DEMO_SANDBOX',
    systemState: 'OPTIMAL',
    lastPing: Date.now(),
  });

  const [persona, setPersona] = useState<ZenithPersonaSettings>(() => {
    const saved = localStorage.getItem('zenith_persona_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return DEFAULT_PERSONA_SETTINGS;
      }
    }
    return DEFAULT_PERSONA_SETTINGS;
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const updatePersona = (settings: Partial<ZenithPersonaSettings>) => {
    setPersona((prev) => {
      const updated = { ...prev, ...settings };
      localStorage.setItem('zenith_persona_settings', JSON.stringify(updated));
      return updated;
    });
  };

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = 'toast-' + Math.random().toString(36).substring(2, 9);
    const newToast: ToastMessage = { ...toast, id };
    setToasts((prev) => [...prev, newToast]);

    const duration = toast.duration ?? 4500;
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, [removeToast]);

  // Tactile Web Audio Synthesizer
  const playTactileSound = useCallback((type: 'click' | 'pop' | 'success' | 'zenith' = 'click') => {
    if (!persona.soundFxEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.exponentialRampToValueAtTime(240, now + 0.04);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.04);
        osc.start(now);
        osc.stop(now + 0.04);
      } else if (type === 'pop') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(760, now + 0.08);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'success') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === 'zenith') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch {
      // Audio not permitted yet by user interaction
    }
  }, [persona.soundFxEnabled]);

  // Periodic heartbeat
  useEffect(() => {
    const interval = setInterval(() => {
      setStatus((prev) => ({
        ...prev,
        lastPing: Date.now(),
      }));
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SystemContext.Provider
      value={{
        status,
        persona,
        updatePersona,
        toasts,
        addToast,
        removeToast,
        playTactileSound,
      }}
    >
      {children}
    </SystemContext.Provider>
  );
};

export const useSystem = () => {
  const context = useContext(SystemContext);
  if (!context) {
    throw new Error('useSystem must be used within a SystemProvider');
  }
  return context;
};
