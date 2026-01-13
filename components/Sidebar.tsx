
import React from 'react';
import { Page } from '../App';

interface SidebarProps {
  activePage: Page;
  onPageChange: (page: Page) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage, onPageChange, isOpen, toggleSidebar }) => {
  const navItems = [
    { id: Page.DASHBOARD, label: 'DASHBOARD', icon: 'grid_view' },
    { id: Page.PROJECTS, label: 'PROJECTS', icon: 'deployed_code' },
    { id: Page.OPERATIONS, label: 'OPERATIONS', icon: 'shield' },
    { id: Page.INTEL, label: 'INTEL', icon: 'radar' },
    { id: Page.LOGS, label: 'LOGS', icon: 'encrypted' },
    { id: Page.CONTACT, label: 'SECURE UPLINK', icon: 'wifi_tethering' },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        onClick={toggleSidebar}
        className="md:hidden fixed top-2 left-4 z-[60] bg-surface-dark p-2 border border-surface-light text-white rounded"
      >
        <span className="material-symbols-outlined">{isOpen ? 'close' : 'menu'}</span>
      </button>

      <aside className={`
        fixed md:static inset-y-0 left-0 z-50 w-72 flex flex-col justify-between 
        bg-background-dark border-r border-surface-light/50 h-full 
        transition-transform duration-300 transform
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
      `}>
        <div className="p-6 flex flex-col gap-8">
          {/* User Profile */}
          <div className="flex gap-4 items-center border-b border-surface-light/30 pb-6">
            <div className="relative">
              <div 
                className="bg-center bg-no-repeat bg-cover rounded-md size-12 border border-primary/50 grayscale hover:grayscale-0 transition-all duration-300" 
                style={{ backgroundImage: `url('https://picsum.photos/seed/edgar/100/100')` }}
              ></div>
              <div className="absolute -bottom-1 -right-1 size-3 bg-primary rounded-full animate-pulse-fast border border-background-dark"></div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-white text-sm font-bold tracking-widest uppercase">DE LEON, E.</h1>
              <p className="text-slate-400 text-[10px] font-mono">ID: ADMIN_01</p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onPageChange(item.id);
                  if (window.innerWidth < 768) toggleSidebar();
                }}
                className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all group border-l-2 ${
                  activePage === item.id 
                    ? 'bg-primary/10 border-primary text-primary shadow-[0_0_15px_rgba(255,255,0,0.1)]' 
                    : 'hover:bg-surface-light border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <span className={`material-symbols-outlined text-[20px] ${activePage === item.id ? 'fill-current' : ''}`}>
                  {item.icon}
                </span>
                <span className="text-xs font-mono tracking-wider group-hover:translate-x-1 transition-transform">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-6 border-t border-surface-light/50 bg-background-dark/50 backdrop-blur-sm">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span>SYSTEM_STATUS</span>
              <span className="text-primary animate-pulse">ONLINE</span>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span>ENCRYPTION</span>
              <span className="text-white">AES-256-GCM</span>
            </div>
            <button className="mt-2 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded border border-surface-light bg-transparent hover:bg-primary hover:text-background-dark hover:border-primary transition-colors h-10 px-4 text-[10px] font-bold font-mono tracking-widest text-slate-400">
              TERMINATE_SESSION
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
