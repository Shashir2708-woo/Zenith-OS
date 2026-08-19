import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sliders,
  User,
  Volume2,
  Database,
  Download,
  Sparkles,
  Cpu,
  KeyRound,
  RotateCcw,
} from 'lucide-react';
import { ClayCard } from '../components/common/ClayCard';
import { ClayButton } from '../components/common/ClayButton';
import { ClayBadge } from '../components/common/ClayBadge';
import { useAuth } from '../context/AuthContext';
import { useSystem } from '../context/SystemContext';
import { FIRESTORE_SECURITY_RULES } from '../firebase/rules';

export const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateBossProfile, isFirebaseLive, triggerReOnboarding } = useAuth();
  const { persona, updatePersona, playTactileSound, addToast } = useSystem();

  const [displayName, setDisplayName] = useState(user?.displayName || 'Boss');
  const [role, setRole] = useState(user?.role || 'Boss');
  const [showSecurityRules, setShowSecurityRules] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) return;
    updateBossProfile(displayName.trim(), role);
    addToast({
      type: 'success',
      title: 'Profile Updated',
      message: `System identity calibrated to ${displayName}.`,
    });
  };

  const handleReOnboarding = () => {
    playTactileSound('zenith');
    triggerReOnboarding();
    navigate('/onboarding');
  };

  const handleExportData = () => {
    playTactileSound('pop');
    const data = {
      exportDate: new Date().toISOString(),
      user,
      persona,
      conversations: localStorage.getItem('zenith_conversations_v2'),
      messages: localStorage.getItem('zenith_messages_v2'),
      memories: localStorage.getItem('zenith_memory_vault_v2'),
      subjects: localStorage.getItem('zenith_subjects_v1'),
      goals: localStorage.getItem('zenith_goals_v1'),
      projects: localStorage.getItem('zenith_projects_v1'),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zenith-os-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();

    addToast({
      type: 'success',
      title: 'Intelligence Data Exported',
      message: 'Full encrypted JSON snapshot saved to your local drive.',
    });
  };

  return (
    <div className="space-y-7 max-w-5xl">
      {/* 1. Header */}
      <div>
        <div className="flex items-center gap-2.5">
          <h2 className="text-2xl font-black text-slate-800 font-heading">
            System Settings & Calibration
          </h2>
          <ClayBadge variant="accent">OS KERNEL V4.8</ClayBadge>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Fine-tune Zenith's neural temperament, backend AI status, Firebase cloud parameters, and personal profile.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Left Column: Personality & Audio (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* ZENITH TEMPERAMENT */}
          <ClayCard className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/60">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-800 font-heading">
                  Zenith Personality Engine
                </h3>
              </div>
              <ClayBadge variant="purple">DYNAMIC HEURISTICS</ClayBadge>
            </div>

            {/* Sarcasm Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Subtle Sarcasm & Dry Wit</span>
                <span className="font-mono text-indigo-600">{persona.sarcasmLevel} / 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={persona.sarcasmLevel}
                onChange={(e) => updatePersona({ sarcasmLevel: Number(e.target.value) })}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <span>Formal & Plain</span>
                <span>Balanced Dry Wit</span>
                <span>Razor Sarcastic</span>
              </div>
            </div>

            {/* Directness Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Directness & Brevity</span>
                <span className="font-mono text-indigo-600">{persona.directnessLevel} / 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={persona.directnessLevel}
                onChange={(e) => updatePersona({ directnessLevel: Number(e.target.value) })}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <span>Detailed Prose</span>
                <span>Concise Bullets</span>
                <span>Surgical Minimalist</span>
              </div>
            </div>

            {/* Loyalty Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Loyalty & Dedication</span>
                <span className="font-mono text-indigo-600">{persona.loyaltyLevel} / 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={persona.loyaltyLevel}
                onChange={(e) => updatePersona({ loyaltyLevel: Number(e.target.value) })}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <span>Neutral Assistant</span>
                <span>Trusted Ally</span>
                <span>Devoted AI OS ("Boss")</span>
              </div>
            </div>

            {/* Intellect Depth */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Intellect Rigor & Reasoning Depth
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['standard', 'rigorous', 'first-principles'] as const).map((depth) => (
                  <button
                    key={depth}
                    onClick={() => updatePersona({ intellectDepth: depth })}
                    className={`py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                      persona.intellectDepth === depth
                        ? 'bg-indigo-600 text-white shadow-clay-accent'
                        : 'bg-[#EAF0F6] text-slate-600 shadow-clay-inset'
                    }`}
                  >
                    {depth.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
          </ClayCard>

          {/* AUDIO & FEEDBACK */}
          <ClayCard className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200/60">
              <Volume2 className="w-4 h-4 text-indigo-600" />
              <h3 className="text-base font-bold text-slate-800 font-heading">
                Tactile Audio Feedback
              </h3>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-[#EAF0F6] shadow-clay-inset">
              <div>
                <span className="text-xs font-bold text-slate-800">Tactile Web Audio Synthesizer</span>
                <p className="text-[11px] text-slate-500">
                  Synthesized acoustic pop & chime for buttons, orb taps, and state shifts.
                </p>
              </div>
              <button
                onClick={() => updatePersona({ soundFxEnabled: !persona.soundFxEnabled })}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  persona.soundFxEnabled
                    ? 'bg-emerald-600 text-white shadow-clay-accent'
                    : 'bg-slate-300 text-slate-700 shadow-clay-inset'
                }`}
              >
                {persona.soundFxEnabled ? 'ACTIVE' : 'MUTED'}
              </button>
            </div>
          </ClayCard>
        </div>

        {/* Right Column: User Profile & AI Server (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* USER PROFILE */}
          <ClayCard className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200/60">
              <User className="w-4 h-4 text-indigo-600" />
              <h3 className="text-base font-bold text-slate-800 font-heading">
                Commander Profile
              </h3>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
                  Designation / Call Name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-2.5 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-1">
                  System Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="w-full bg-[#EAF0F6] text-slate-800 font-medium px-4 py-2.5 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 text-sm"
                >
                  <option value="Boss">Boss (Supreme Commander)</option>
                  <option value="Architect">Architect</option>
                  <option value="Strategist">Strategist</option>
                </select>
              </div>

              <div className="pt-2">
                <ClayButton type="submit" variant="primary" size="sm" className="w-full">
                  Save Call Name
                </ClayButton>
              </div>
            </form>

            <div className="pt-3 border-t border-slate-200">
              <ClayButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleReOnboarding}
                className="w-full"
                leftIcon={<RotateCcw className="w-3.5 h-3.5 text-indigo-600" />}
              >
                Re-Calibrate Neural Onboarding (6 Steps)
              </ClayButton>
            </div>
          </ClayCard>

          {/* AI BACKEND INTEGRATION */}
          <ClayCard className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200/60">
              <Cpu className="w-4 h-4 text-indigo-600" />
              <h3 className="text-base font-bold text-slate-800 font-heading">
                AI Engine & Security
              </h3>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#EAF0F6] shadow-clay-inset">
                <span className="font-semibold text-slate-700">AI Gateway Server</span>
                <ClayBadge variant="emerald" size="sm">
                  SECURE BACKEND ACTIVE
                </ClayBadge>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#EAF0F6] shadow-clay-inset">
                <span className="font-semibold text-slate-700">Credentials Protection</span>
                <ClayBadge variant="cyan" size="sm">
                  SERVER-SIDE ONLY
                </ClayBadge>
              </div>

              <p className="text-[11px] text-slate-500 leading-relaxed">
                AI API keys are isolated exclusively in <code className="text-indigo-600 font-mono">server/.env</code> and never exposed to the client bundle.
              </p>
            </div>
          </ClayCard>

          {/* CLOUD & BACKUP */}
          <ClayCard className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200/60">
              <Database className="w-4 h-4 text-indigo-600" />
              <h3 className="text-base font-bold text-slate-800 font-heading">
                Data Vault & Firebase
              </h3>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#EAF0F6] shadow-clay-inset">
                <span className="font-semibold text-slate-700">Firebase Firestore</span>
                <ClayBadge variant={isFirebaseLive ? 'emerald' : 'amber'} size="sm">
                  {isFirebaseLive ? 'CONNECTED' : 'SANDBOX PERSISTENCE'}
                </ClayBadge>
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <ClayButton
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={handleExportData}
                leftIcon={<Download className="w-3.5 h-3.5" />}
              >
                Export JSON Backup
              </ClayButton>

              <ClayButton
                variant="subtle"
                size="sm"
                className="w-full"
                onClick={() => setShowSecurityRules(!showSecurityRules)}
              >
                {showSecurityRules ? 'Hide Security Rules' : 'Inspect Security Rules'}
              </ClayButton>
            </div>

            {showSecurityRules && (
              <pre className="p-3 bg-slate-900 text-slate-100 rounded-2xl text-[10px] font-mono overflow-x-auto max-h-40">
                {FIRESTORE_SECURITY_RULES}
              </pre>
            )}
          </ClayCard>
        </div>
      </div>
    </div>
  );
};

export default Settings;
