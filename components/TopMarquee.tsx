
import React from 'react';

export const TopMarquee: React.FC = () => {
  return (
    <div className="sticky top-0 z-40 bg-black/80 backdrop-blur border-b border-primary/20 h-10 flex items-center overflow-hidden">
      <div className="px-4 bg-primary text-black text-[10px] font-black tracking-widest h-full flex items-center shrink-0 z-10 shadow-[5px_0_10px_rgba(0,0,0,0.5)]">
        DEFCON 3
      </div>
      <div className="whitespace-nowrap overflow-hidden flex-1 relative h-full flex items-center">
        <p className="text-primary/80 text-[10px] font-mono animate-marquee absolute uppercase">
          // THREAT LEVEL: MODERATE // NEW CVE-2024-9921 DETECTED IN SECTOR 7 // SYSTEM INTEGRITY AT 99.9% // INCIDENT RESPONSE TEAM DEPLOYED TO NODE_04 // FIREWALL PATCH APPLIED SUCCESSFULLY // WELCOME ADMIN_01 // LATENCY: 12ms // 
        </p>
      </div>
      <div className="hidden lg:flex gap-4 items-center px-4 font-mono text-[10px] text-slate-400 shrink-0">
        <span className="text-green-500">LAT: 34.0522 N</span>
        <span className="text-green-500">LON: 118.2437 W</span>
      </div>
    </div>
  );
};
