
import React from 'react';

export const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto w-full flex flex-col gap-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-surface-light/30 pb-10">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-primary font-mono text-[10px] tracking-[0.3em] mb-1">
            <span className="material-symbols-outlined text-[14px]">lock</span>
            ENCRYPTED CONNECTION
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter glow-text uppercase text-white">Secure Uplink</h1>
          <p className="text-slate-500 text-sm md:text-base max-w-2xl font-body leading-relaxed">
            Establish encrypted communication channel for critical infrastructure defense inquiries. All transmissions are end-to-end encrypted via asymmetric key exchange.
          </p>
        </div>
        <div className="hidden md:block text-right">
          <div className="text-[10px] font-mono text-slate-500 mb-1 uppercase tracking-widest">Session ID</div>
          <div className="text-2xl font-mono text-primary shadow-[0_0_10px_rgba(255,255,0,0.2)]">0x4F_92A1</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column */}
        <div className="lg:col-span-7">
          <div className="bg-surface-dark border border-surface-light rounded-sm p-1 relative overflow-hidden shadow-2xl">
            {/* Cyber Accents */}
            <div className="absolute top-0 left-0 size-4 border-t-2 border-l-2 border-primary"></div>
            <div className="absolute top-0 right-0 size-4 border-t-2 border-r-2 border-primary"></div>
            <div className="absolute bottom-0 left-0 size-4 border-b-2 border-l-2 border-primary"></div>
            <div className="absolute bottom-0 right-0 size-4 border-b-2 border-r-2 border-primary"></div>
            
            <div className="bg-background-dark/50 p-6 md:p-10">
              <h3 className="font-mono text-[10px] text-primary mb-8 flex items-center gap-3 tracking-[0.2em] uppercase">
                <span className="size-2 bg-primary rounded-full animate-pulse"></span>
                Initiate_Transmission_Protocol
              </h3>
              <form className="flex flex-col gap-8" onSubmit={e => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2 group">
                    <span className="text-[10px] font-bold tracking-widest text-slate-500 group-focus-within:text-primary transition-colors">IDENTITY (NAME)</span>
                    <input 
                      type="text" 
                      placeholder="Enter designation"
                      className="bg-transparent border-b border-surface-light focus:border-primary px-0 py-3 text-lg focus:ring-0 placeholder:text-slate-700 transition-all font-mono text-white"
                    />
                  </div>
                  <div className="flex flex-col gap-2 group">
                    <span className="text-[10px] font-bold tracking-widest text-slate-500 group-focus-within:text-primary transition-colors">FREQUENCY (EMAIL)</span>
                    <input 
                      type="email" 
                      placeholder="secure@return.addr"
                      className="bg-transparent border-b border-surface-light focus:border-primary px-0 py-3 text-lg focus:ring-0 placeholder:text-slate-700 transition-all font-mono text-white"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2 group">
                  <span className="text-[10px] font-bold tracking-widest text-slate-500 group-focus-within:text-primary transition-colors">CLEARANCE LEVEL (SUBJECT)</span>
                  <select className="bg-transparent border-b border-surface-light focus:border-primary px-0 py-3 text-lg focus:ring-0 text-white font-mono cursor-pointer appearance-none">
                    <option className="bg-background-dark">LEVEL 1: General Inquiry</option>
                    <option className="bg-background-dark">LEVEL 2: System Audit Request</option>
                    <option className="bg-background-dark">LEVEL 3: Vulnerability Report</option>
                    <option className="bg-background-dark text-primary font-bold">LEVEL 4: CRITICAL INCIDENT</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2 group">
                  <span className="text-[10px] font-bold tracking-widest text-slate-500 group-focus-within:text-primary transition-colors">PAYLOAD (MESSAGE)</span>
                  <textarea 
                    rows={6}
                    placeholder="// Enter encrypted message content here..."
                    className="bg-black/30 border border-surface-light focus:border-primary rounded p-5 text-sm focus:ring-1 focus:ring-primary/20 placeholder:text-slate-700 transition-all resize-none font-mono text-white"
                  ></textarea>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4">
                  <div className="hidden md:flex items-center gap-3 text-[10px] text-slate-500 font-mono tracking-widest">
                    <span className="material-symbols-outlined text-[16px]">encrypted</span>
                    <span>TLS 1.3 ENABLED</span>
                  </div>
                  <button className="flex-1 md:flex-none bg-primary text-black hover:bg-white active:scale-95 transition-all font-black text-xs tracking-[0.2em] px-10 py-4 rounded shadow-[0_0_20px_rgba(255,255,0,0.1)] flex items-center justify-center gap-3 uppercase">
                    Establish Connection
                    <span className="material-symbols-outlined text-[18px]">send</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Info Column */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          {/* Direct Uplinks */}
          <div className="bg-surface-dark border border-surface-light rounded-sm p-8 shadow-xl">
            <h3 className="font-mono text-[10px] font-bold tracking-[0.3em] text-slate-500 mb-6 uppercase">Direct Uplinks</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <UplinkCard title="TELEGRAM" sub="@DeLeon_Ops" color="#0088cc" icon="send" />
              <UplinkCard title="WHATSAPP" sub="+1 800 SECURE" color="#25D366" icon="chat" />
              <div className="sm:col-span-2 flex items-center justify-between p-4 bg-background-dark/50 border border-surface-light hover:border-white transition-all group">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-surface-light/30 rounded text-white group-hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">key</span>
                  </div>
                  <div>
                    <div className="font-bold text-xs tracking-widest">SIGNAL PRIVATE</div>
                    <div className="text-[10px] text-slate-500 font-mono">End-to-end Verified</div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-600 group-hover:text-white transition-colors">open_in_new</span>
              </div>
            </div>
          </div>

          {/* PGP Block */}
          <div className="bg-black border border-surface-light rounded-sm overflow-hidden flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3 border-b border-surface-light bg-surface-dark/50">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[14px]">vpn_key</span>
                <span className="font-mono text-[10px] font-bold text-primary tracking-widest uppercase">Public_Key_Block</span>
              </div>
              <button className="text-[9px] bg-surface-light/50 hover:bg-primary hover:text-black transition-colors px-3 py-1 rounded-sm text-white font-mono font-bold tracking-widest uppercase">
                Copy
              </button>
            </div>
            <div className="p-6">
              <div className="text-[9px] text-slate-500 font-mono mb-3 uppercase tracking-widest">Fingerprint: <span className="text-white">928A 4F3C 1109 B27D</span></div>
              <div className="h-48 overflow-y-auto font-mono text-[9px] leading-loose text-slate-500 break-all bg-black/80 p-4 border border-surface-light/30 rounded-sm">
                -----BEGIN PGP PUBLIC KEY BLOCK-----<br/>
                Version: OpenPGP.js v4.10.10<br/>
                Comment: https://openpgpjs.org<br/><br/>
                xsBNBF9/6cEBCAC/0K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j
                1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j
                1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j
                1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j
                1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j
                1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j
                1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j
                1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j
                1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j
                1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j1K8j
                -----END PGP PUBLIC KEY BLOCK-----
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const UplinkCard: React.FC<{ title: string; sub: string; color: string; icon: string }> = ({ title, sub, color, icon }) => (
  <a href="#" className="flex flex-col gap-4 p-5 bg-background-dark/50 border border-surface-light hover:border-primary/50 transition-all group rounded-sm">
    <div className="flex items-center justify-between">
      <span className="material-symbols-outlined text-[32px] group-hover:scale-110 transition-transform" style={{ color }}>{icon}</span>
      <span className="material-symbols-outlined text-slate-600 group-hover:text-white opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">arrow_forward</span>
    </div>
    <div>
      <div className="font-black text-xs tracking-widest text-white uppercase">{title}</div>
      <div className="text-[10px] text-slate-500 font-mono">{sub}</div>
    </div>
  </a>
);
