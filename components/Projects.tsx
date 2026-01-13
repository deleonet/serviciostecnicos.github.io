
import React from 'react';

const PROJECTS_DATA = [
  {
    id: "CASE-492",
    title: "Industrial Control Systems Audit",
    desc: "Comprehensive penetration testing of SCADA systems for a regional power grid. Identified and patched 4 critical vulnerabilities.",
    tags: ["NIST-800", "SCADA", "WIRESHARK"],
    status: "SECURE",
    icon: "encrypted",
    img: "https://picsum.photos/seed/server/600/400"
  },
  {
    id: "ARCH-104",
    title: "Cloud Security Architecture",
    desc: "Zero-trust implementation for a fintech enterprise handling high-frequency trading data. Reduced lateral movement vectors by 94%.",
    tags: ["AWS", "KUBERNETES", "TERRAFORM"],
    status: "COMPLETED",
    icon: "cloud_done",
    img: "https://picsum.photos/seed/network/600/400"
  },
  {
    id: "OPS-881",
    title: "Red Team Engagement",
    desc: "Advanced persistent threat simulation for a national defense contractor. Testing physical security and social engineering resilience.",
    tags: ["SOCIAL ENG", "COBALT STRIKE"],
    status: "ONGOING",
    icon: "bug_report",
    img: "https://picsum.photos/seed/code/600/400"
  },
  {
    id: "AUD-299",
    title: "Blockchain Forensics",
    desc: "Tracing illicit fund movements across decentralized exchanges for a federal investigation. Asset recovery of $12M.",
    tags: ["SOLIDITY", "FORENSICS", "CHAINALYSIS"],
    status: "COMPLETED",
    icon: "token",
    img: "https://picsum.photos/seed/chain/600/400"
  }
];

export const Projects: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-12">
      {/* Sidebar Filters */}
      <aside className="w-full lg:w-72 shrink-0 flex flex-col gap-10">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter text-white mb-2">Declassified</h1>
          <p className="text-slate-500 text-xs font-mono uppercase tracking-widest border-b border-surface-light pb-4">
            // Secure Archive
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="space-y-4">
            <h3 className="text-primary text-[10px] font-bold tracking-[0.3em] uppercase">Protocol Select</h3>
            <div className="flex flex-col gap-1">
              {['Infrastructure [12]', 'Compliance [08]', 'Cybersecurity [15]', 'Auditing [04]'].map((label, idx) => (
                <label key={idx} className="flex items-center gap-3 p-2 rounded hover:bg-surface-light/50 cursor-pointer group transition-colors">
                  <input type="checkbox" defaultChecked={idx < 2} className="size-4 border border-slate-600 bg-transparent text-primary focus:ring-0 checked:bg-primary rounded-none" />
                  <span className="text-xs font-mono text-slate-400 group-hover:text-white transition-colors">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-primary text-[10px] font-bold tracking-[0.3em] uppercase">Timeline</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-[10px] font-mono border border-primary bg-primary/10 text-primary">2024</button>
              <button className="px-3 py-1 text-[10px] font-mono border border-surface-light text-slate-500 hover:text-white transition-colors">2023</button>
              <button className="px-3 py-1 text-[10px] font-mono border border-surface-light text-slate-500 hover:text-white transition-colors">ARCHIVED</button>
            </div>
          </div>
        </div>

        <div className="bg-black/50 border border-surface-light p-4 font-mono text-[9px] leading-relaxed text-slate-600 h-40 overflow-hidden relative rounded">
          <div className="absolute top-2 right-2 size-2 bg-primary rounded-full animate-ping"></div>
          <p>&gt; SYSTEM LOG: INITIALIZED</p>
          <p>&gt; USER: GUEST_ACCESS</p>
          <p>&gt; LOADING ASSETS... DONE</p>
          <p className="text-primary/70">&gt; FILTERING MATRIX ACTIVE...</p>
          <p>&gt; SEARCHING DATABASE...</p>
          <p>&gt; 49 RECORDS FOUND</p>
          <p className="animate-pulse">_</p>
        </div>
      </aside>

      {/* Main Grid */}
      <main className="flex-1">
        <div className="flex items-center justify-between mb-8 text-[10px] font-mono text-slate-500">
          <span>DISPLAYING 1-4 OF 49 RECORDS</span>
          <button className="flex items-center gap-2 hover:text-primary uppercase tracking-widest">
            <span className="material-symbols-outlined text-[14px]">sort</span> SORT: DATE_DESC
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS_DATA.map((project) => (
            <article key={project.id} className="group relative flex flex-col bg-surface-dark border border-surface-light overflow-hidden hover:border-primary/50 transition-all duration-300">
              <div className="h-48 w-full bg-cover bg-center relative overflow-hidden">
                <img src={project.img} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-background-dark/40 group-hover:bg-transparent transition-all"></div>
                <div className="absolute top-4 right-4">
                  <span className={`text-[9px] font-bold px-2 py-1 rounded border uppercase tracking-widest flex items-center gap-1 backdrop-blur-md ${
                    project.status === 'ONGOING' ? 'bg-primary text-black border-primary' : 'bg-black/80 text-slate-300 border-slate-700'
                  }`}>
                    {project.status === 'ONGOING' && <span className="size-1.5 rounded-full bg-black animate-ping"></span>}
                    {project.status === 'SECURE' && <span className="size-1.5 rounded-full bg-primary animate-pulse"></span>}
                    {project.status}
                  </span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1 gap-4">
                <div className="flex justify-between items-start border-b border-surface-light/30 pb-4">
                  <div>
                    <p className="text-[10px] font-mono text-slate-500 mb-1">ID: {project.id}</p>
                    <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors tracking-tight">{project.title}</h3>
                  </div>
                  <span className="material-symbols-outlined text-slate-600 group-hover:text-primary transition-colors">{project.icon}</span>
                </div>
                
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{project.desc}</p>
                
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 text-[9px] font-mono border border-surface-light text-slate-500 bg-background-dark/50">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <button className="w-full mt-2 flex items-center justify-between px-4 py-2.5 bg-primary/5 hover:bg-primary border border-primary/20 hover:border-primary text-primary hover:text-black text-[10px] font-black tracking-widest uppercase transition-all rounded-sm">
                  <span>Access Case Study</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward_ios</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button className="group flex items-center gap-3 px-8 py-3 border border-surface-light hover:border-primary bg-background-dark/50 text-slate-500 hover:text-primary transition-all font-mono text-xs uppercase tracking-widest">
            <span className="material-symbols-outlined text-[18px] group-hover:animate-spin">sync</span>
            [ FETCH NEXT BATCH ]
          </button>
        </div>
      </main>
    </div>
  );
};
