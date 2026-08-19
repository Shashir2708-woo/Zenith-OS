import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Volume2, VolumeX, Mic, Search, MessageSquarePlus, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSystem } from '../../context/SystemContext';
import { useChat } from '../../context/ChatContext';
import { ClayButton } from '../common/ClayButton';
import { AIMode } from '../../types/chat';

export const Header: React.FC = () => {
  const { user } = useAuth();
  const { persona, updatePersona, playTactileSound } = useSystem();
  const { activeMode, setActiveMode, createNewConversation } = useChat();
  const navigate = useNavigate();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const modes: AIMode[] = ['STUDY', 'FOCUS', 'PROJECT', 'PLANNING', 'ANALYSIS', 'CASUAL'];

  const handleAskZenith = async () => {
    playTactileSound('zenith');
    await createNewConversation('Direct Directive • ' + new Date().toLocaleTimeString());
    navigate('/ai');
  };

  return (
    <header className="w-full bg-[#F4F7FB]/90 backdrop-blur-md border-b border-[#DCE4EC] px-5 sm:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 z-20 select-none">
      {/* Title & Greeting */}
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight font-heading">
            {getGreeting()}, {user?.displayName || 'Boss'}.
          </h2>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold shadow-clay-sm border border-indigo-100">
            <Sparkles className="w-3 h-3" />
            V3.2 OS
          </span>
        </div>
        <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">
          Here's your intelligence overview.
        </p>
      </div>

      {/* Action Controls & Mode Switcher */}
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Mode Selector Pill Strip */}
        <div className="hidden xl:flex items-center bg-[#EAF0F6] p-1 rounded-full shadow-clay-inset">
          {modes.map((mode) => (
            <button
              key={mode}
              onClick={() => {
                playTactileSound('click');
                setActiveMode(mode);
              }}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                activeMode === mode
                  ? 'bg-white text-indigo-600 shadow-clay-sm scale-100'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        {/* Sound FX Toggle */}
        <ClayButton
          size="icon"
          variant="subtle"
          title={persona.soundFxEnabled ? 'Sound FX Enabled' : 'Sound FX Muted'}
          onClick={() => updatePersona({ soundFxEnabled: !persona.soundFxEnabled })}
          className="w-10 h-10"
        >
          {persona.soundFxEnabled ? (
            <Volume2 className="w-4 h-4 text-indigo-600" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-400" />
          )}
        </ClayButton>

        {/* Voice Button */}
        <ClayButton
          size="icon"
          variant="subtle"
          title="Voice Directive"
          onClick={() => {
            playTactileSound('pop');
            navigate('/ai?voice=true');
          }}
          className="w-10 h-10"
        >
          <Mic className="w-4 h-4 text-slate-700" />
        </ClayButton>

        {/* Ask ZENITH Primary CTA */}
        <ClayButton
          variant="primary"
          size="md"
          soundType="zenith"
          onClick={handleAskZenith}
          leftIcon={<MessageSquarePlus className="w-4 h-4" />}
        >
          Ask ZENITH
        </ClayButton>
      </div>
    </header>
  );
};
