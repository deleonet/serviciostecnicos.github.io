
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { TopMarquee } from './components/TopMarquee';

export enum Page {
  DASHBOARD = 'DASHBOARD',
  PROJECTS = 'PROJECTS',
  CONTACT = 'CONTACT',
  OPERATIONS = 'OPERATIONS',
  INTEL = 'INTEL',
  LOGS = 'LOGS'
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen w-full bg-background-dark overflow-hidden relative font-display">
      {/* Scanline Overlay */}
      <div className="scanline fixed inset-0 z-50 pointer-events-none"></div>

      {/* Sidebar Navigation */}
      <Sidebar 
        activePage={currentPage} 
        onPageChange={setCurrentPage} 
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <TopMarquee />
        
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-12 scroll-smooth bg-background-dark">
          {currentPage === Page.DASHBOARD && <Dashboard onContactClick={() => setCurrentPage(Page.CONTACT)} />}
          {currentPage === Page.PROJECTS && <Projects />}
          {currentPage === Page.CONTACT && <Contact />}
          
          {/* Placeholder for other pages to keep functionality realistic */}
          {(currentPage === Page.OPERATIONS || currentPage === Page.INTEL || currentPage === Page.LOGS) && (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <span className="material-symbols-outlined text-primary text-6xl animate-pulse">lock</span>
              <h2 className="text-3xl font-bold uppercase tracking-widest text-white">Access Denied</h2>
              <p className="text-slate-500 font-mono tracking-tighter">PERMISSION_LEVEL_INSUFFICIENT: AUTH_REQUIRED</p>
              <button 
                onClick={() => setCurrentPage(Page.DASHBOARD)}
                className="mt-4 px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-black transition-all font-mono uppercase text-xs"
              >
                Return to Base
              </button>
            </div>
          )}
        </div>

        {/* Global Footer */}
        <footer className="border-t border-surface-light bg-background-dark/80 backdrop-blur-md py-4 px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-xs font-mono text-slate-500 z-10">
          <div className="flex items-center gap-2">
            <span className="size-2 bg-green-500 rounded-full animate-pulse"></span>
            <span>SECURE CONNECTION ESTABLISHED v.2.0.4</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">PRIVACY_PROTOCOL</a>
            <a href="#" className="hover:text-primary transition-colors">TERMS_OF_ENGAGEMENT</a>
            <a href="#" className="hover:text-primary transition-colors">ENCRYPTED_MAIL</a>
          </div>
          <p className="opacity-50 uppercase">© 2024 DE LEON SECURITY</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
