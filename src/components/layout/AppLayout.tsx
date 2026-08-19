import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { SystemStatusBar } from './SystemStatusBar';
import { MobileNav } from './MobileNav';
import { ToastContainer } from '../common/ToastContainer';

export const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-clay-bg flex flex-col antialiased text-slate-800">
      <SystemStatusBar />
      <div className="flex flex-1 min-h-[calc(100vh-32px)]">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-8">
          <Header />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            <Outlet />
          </main>
        </div>
      </div>
      <MobileNav />
      <ToastContainer />
    </div>
  );
};
