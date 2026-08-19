import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Bot, MessageSquare, BrainCircuit, Target, GraduationCap, Kanban } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';

const MOBILE_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/ai', label: 'AI Core', icon: Bot },
  { path: '/chat', label: 'Chat', icon: MessageSquare },
  { path: '/memory', label: 'Memory', icon: BrainCircuit },
  { path: '/goals', label: 'Goals', icon: Target },
  { path: '/study', label: 'Study', icon: GraduationCap },
  { path: '/projects', label: 'Projects', icon: Kanban },
];

export const MobileNav: React.FC = () => {
  const { playTactileSound } = useSystem();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F8FAFD]/95 backdrop-blur-lg border-t border-[#DCE4EC] px-3 py-2 flex items-center justify-around shadow-clay-xl select-none">
      {MOBILE_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => playTactileSound('click')}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 p-2 rounded-2xl transition-all ${
                isActive
                  ? 'bg-indigo-50 text-indigo-600 shadow-clay-sm font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-semibold">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};
