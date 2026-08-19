import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Bot,
  MessageSquare,
  BrainCircuit,
  Target,
  GraduationCap,
  Kanban,
  SunMedium,
  BarChart3,
  Tv,
  Settings,
  Sparkles,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSystem } from '../../context/SystemContext';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/ai', label: 'AI Core', icon: Bot, badge: 'Active' },
  { path: '/chat', label: 'Chat History', icon: MessageSquare },
  { path: '/memory', label: 'Memory Vault', icon: BrainCircuit },
  { path: '/goals', label: 'Goals', icon: Target },
  { path: '/study', label: 'Study Hub', icon: GraduationCap },
  { path: '/projects', label: 'Projects', icon: Kanban },
  { path: '/daily', label: 'Daily Intelligence', icon: SunMedium },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/anime', label: 'Anime Break', icon: Tv },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const { playTactileSound } = useSystem();

  return (
    <aside className="w-72 hidden lg:flex flex-col h-screen sticky top-0 bg-[#F4F7FB] border-r border-[#DCE4EC] p-5 justify-between select-none z-30">
      {/* Brand Header */}
      <div className="space-y-6">
        <div className="flex items-center gap-3.5 px-2">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center shadow-clay-accent text-white border border-white/40">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 tracking-tight font-heading">
              ZENITH
            </h1>
            <p className="text-[11px] font-semibold text-indigo-600 tracking-wider uppercase">
              Personal Intelligence
            </p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5 overflow-y-auto max-h-[calc(100vh-280px)] pr-1 scrollbar-none">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => playTactileSound('click')}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#EEF2F8] text-indigo-600 shadow-clay-inset font-bold translate-x-1'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-[#F8FAFD] hover:shadow-clay-sm'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? 'text-indigo-600' : 'text-slate-400'
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-bold">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile & Status Card */}
      <div className="space-y-3 pt-4 border-t border-slate-200/80">
        {/* Status indicator */}
        <div className="bg-[#EAF0F6] px-3.5 py-2 rounded-2xl shadow-clay-inset flex items-center justify-between text-xs font-semibold text-slate-700">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="font-bold text-slate-800">ZENITH ONLINE</span>
          </div>
          <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
        </div>

        {/* User Card */}
        <div className="bg-[#F8FAFD] p-3.5 rounded-2xl shadow-clay-sm border border-white/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-clay-sm shrink-0">
              {user?.displayName?.[0] || 'B'}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">
                {user?.displayName || 'Boss'}
              </p>
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                {user?.role || 'Boss'}
              </p>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              playTactileSound('pop');
              logout();
            }}
            title="Sign out"
            className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </aside>
  );
};
