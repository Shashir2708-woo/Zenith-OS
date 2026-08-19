import React from 'react';
import { useSystem } from '../../context/SystemContext';
import { useAuth } from '../../context/AuthContext';

export const SystemStatusBar: React.FC = () => {
  const { status } = useSystem();
  const { isFirebaseLive } = useAuth();

  return (
    <div className="w-full bg-[#E5EDF5] border-y border-[#D8E2ED] px-4 py-1.5 flex items-center justify-between overflow-x-auto text-[11px] font-mono font-semibold text-slate-600 select-none scrollbar-none">
      <div className="flex items-center gap-4 sm:gap-6 min-w-max">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>ZENITH CORE</span>
          <span className="text-emerald-600 font-bold">{status.zenithCore}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-indigo-500" />
          <span>MEMORY</span>
          <span className="text-indigo-600 font-bold">{status.memoryVault}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-sky-500" />
          <span>CHAT DATABASE</span>
          <span className="text-sky-600 font-bold">{status.chatDatabase}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-purple-500" />
          <span>AI ENGINE</span>
          <span className="text-purple-600 font-bold">{status.aiEngine}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${isFirebaseLive ? 'bg-emerald-500' : 'bg-amber-500'}`} />
          <span>FIREBASE</span>
          <span className={`font-bold ${isFirebaseLive ? 'text-emerald-600' : 'text-amber-600'}`}>
            {isFirebaseLive ? 'LIVE' : 'DEMO_SANDBOX'}
          </span>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-2 text-slate-500 pl-4 border-l border-slate-300">
        <span className="w-2 h-2 rounded-full bg-emerald-500" />
        <span>SYSTEM: OPTIMAL</span>
      </div>
    </div>
  );
};
