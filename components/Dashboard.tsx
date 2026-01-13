
import React from 'react';
import { Terminal } from './Terminal';

interface DashboardProps {
  onContactClick: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onContactClick }) => {
  return (
    <div className="flex flex-col gap-12 max-w-7xl mx-auto w-full">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-surface-light/30 pb-12">
        <div className="flex flex-col gap-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-2 py-1 bg-surface-light/30 rounded border border-primary/20 w-fit">
            <span className="size-2 bg-primary rounded-full animate-pulse"></span>
            <span className="text-[10px] font-mono text-primary/80 tracking-widest uppercase">Available for Deployment</span>
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] text-white">
            EDGAR <br/>
            <span className="text-gradient">DE LEON</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl font-mono mt-4 max-w-xl">
            <span className="text-primary">&gt;</span> CRITICAL INFRASTRUCTURE & CYBERSECURITY SPECIALIST
          </p>
        </div>
        <button 
          onClick={onContactClick}
          className="group relative inline-flex items-center justify-center px-8 py-4 bg-primary text-background-dark font-bold text-sm tracking-widest uppercase overflow-hidden transition-all hover:bg-white shadow-[0_0_30px_rgba(255,255,0,0.3)]"
        >
          <span className="relative flex items-center gap-3">
            <span className="material-symbols-outlined text-[20px]">terminal</span>
            INITIATE_CONTACT
          </span>
        </button>
      </section>

      {/* Grid: Terminal & Threat Map */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Terminal />
        </div>
        <div className="flex flex-col gap-6">
          {/* Uptime and Status */}
          <div className="bg-surface-dark border border-surface-light rounded-sm p-8 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 text-surface-light/10 group-hover:text-primary/5 transition-colors duration-700">
              <span className="material-symbols-outlined text-[160px]">timer</span>
            </div>
            <div>
              <h3 className="text-slate-500 text-[10px] font-bold tracking-[0.3em] mb-2 uppercase">Session Uptime</h3>
              <p className="text-primary font-mono text-5xl glow-text">00:24:58</p>
            </div>
            <div className="mt-8 flex flex-col gap-4">
              <div>
                <div className="flex justify-between text-[10px] text-slate-400 font-mono mb-2">
                  <span>CPU LOAD</span>
                  <span className="text-primary">12%</span>
                </div>
                <div className="w-full bg-surface-light h-1 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[12%] animate-pulse"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-slate-400 font-mono mb-2">
                  <span>MEMORY</span>
                  <span className="text-primary">48%</span>
                </div>
                <div className="w-full bg-surface-light h-1 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[48%] shadow-[0_0_10px_rgba(255,255,0,0.3)]"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Simulated Threat Map */}
          <div className="bg-surface-dark border border-surface-light rounded-sm p-6 relative flex flex-col gap-4 overflow-hidden">
            <div className="flex justify-between items-center">
              <h3 className="text-slate-500 text-[10px] font-bold tracking-[0.3em] uppercase">Live Threat Intelligence</h3>
              <span className="text-red-500 text-[10px] font-mono animate-pulse">LIVE FEED</span>
            </div>
            <div className="h-32 bg-black/40 rounded border border-surface-light/50 relative overflow-hidden flex items-center justify-center">
              <svg viewBox="0 0 400 200" className="w-full h-full opacity-40">
                <path d="M50 100 L150 50 L250 150 L350 80" stroke="#ffff00" fill="none" strokeWidth="1" strokeDasharray="5,5" className="animate-pulse" />
                <circle cx="150" cy="50" r="3" fill="#ff0000" className="animate-ping" />
                <circle cx="250" cy="150" r="3" fill="#ff0000" className="animate-ping" style={{ animationDelay: '1s' }} />
                <text x="160" y="45" fill="#ff0000" fontSize="8" fontFamily="monospace">BOTNET_DETECTION</text>
              </svg>
              <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_40%,#112240_100%)]"></div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-[9px] font-mono text-slate-500">
                <span>NEW YORK, US</span>
                <span className="text-red-400">DDoS ATTEMPT</span>
              </div>
              <div className="flex justify-between text-[9px] font-mono text-slate-500">
                <span>FRANKFURT, DE</span>
                <span className="text-yellow-400">SQL_INJECTION</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Protocols */}
      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-black text-white tracking-tighter flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">deployed_code</span>
            ACTIVE PROTOCOLS
          </h2>
          <p className="text-slate-500 max-w-2xl font-body text-sm">
            Current operational capabilities deployed for client defense and infrastructure resilience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ProtocolCard 
            icon="security" 
            title="INCIDENT RESPONSE" 
            status="Active" 
            desc="Forensic analysis and threat neutralization. Rapid deployment to compromised nodes."
          />
          <ProtocolCard 
            icon="hub" 
            title="NETWORK SECURITY" 
            status="Secure" 
            desc="Hardened perimeter defense architectures. Zero-trust implementation and monitoring."
          />
          <ProtocolCard 
            icon="factory" 
            title="CRITICAL INFRA" 
            status="Monitoring" 
            desc="SCADA & ICS protection protocols. Grid monitoring active for high-value assets."
          />
        </div>
      </section>
    </div>
  );
};

const ProtocolCard: React.FC<{ icon: string; title: string; status: string; desc: string }> = ({ icon, title, status, desc }) => (
  <div className="group relative bg-surface-dark border border-surface-light p-6 hover:border-primary/50 transition-all duration-300">
    <div className="absolute top-0 left-0 w-full h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
    <div className="flex justify-between items-start mb-6">
      <div className="p-3 bg-background-dark border border-surface-light rounded text-white group-hover:text-primary transition-colors">
        <span className="material-symbols-outlined text-[32px]">{icon}</span>
      </div>
      <span className={`text-[9px] font-mono border px-2 py-0.5 rounded uppercase tracking-widest ${
        status === 'Active' || status === 'Monitoring' ? 'border-green-900 bg-green-900/20 text-green-400' : 'border-surface-light bg-surface-light/20 text-slate-300'
      }`}>
        {status}
      </span>
    </div>
    <h3 className="text-white text-lg font-bold mb-2 group-hover:text-primary transition-colors tracking-tight">{title}</h3>
    <p className="text-slate-400 text-xs leading-relaxed mb-4">{desc}</p>
    <a href="#" className="inline-flex items-center text-[10px] font-bold text-primary tracking-widest hover:underline decoration-primary underline-offset-4 uppercase">
      View Protocols <span className="material-symbols-outlined text-[14px] ml-1">arrow_forward</span>
    </a>
  </div>
);
