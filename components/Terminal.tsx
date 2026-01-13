
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";

const INITIAL_LOGS = [
  "// INITIALIZING DE LEON COMMAND CENTER PROTOCOLS...",
  "// [OK] KERNEL_MODULES_LOADED",
  "// [OK] QUANTUM_ENCRYPTION_ACTIVE",
  "// WELCOME ADMIN_01. AWAITING INPUT.",
  "// Type 'help' for available commands or talk to CYBER_AI."
];

export const Terminal: React.FC = () => {
  const [logs, setLogs] = useState<string[]>(INITIAL_LOGS);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const addLog = (message: string) => {
    setLogs(prev => [...prev, message]);
  };

  const handleCommand = async (cmd: string) => {
    const command = cmd.toLowerCase().trim();
    addLog(`root@deleon:~# ${cmd}`);

    if (command === 'help') {
      addLog("Available commands: help, scan, clear, decrypt, status, whoami");
    } else if (command === 'clear') {
      setLogs([]);
    } else if (command === 'scan') {
      setIsTyping(true);
      addLog("Initiating deep packet inspection...");
      setTimeout(() => addLog("[SCAN] 127.0.0.1 - NO THREATS FOUND"), 800);
      setTimeout(() => addLog("[SCAN] 192.168.1.1 - LATENCY_SPIKE_DETECTED"), 1500);
      setTimeout(() => {
        addLog("[SCAN] COMPLETED. 1 POTENTIAL ANOMALY LOGGED.");
        setIsTyping(false);
      }, 2200);
    } else if (command === 'whoami') {
      addLog("User: ADMIN_01 | Role: Infrastructure Specialist | Clearance: LEVEL_BLACK");
    } else if (command === 'status') {
      addLog("Core Temp: 42°C | Power: GRID_STABLE | Uplink: ENCRYPTED_10Gbps");
    } else {
      // Send to Gemini AI Assistant
      setIsTyping(true);
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: command,
          config: {
            systemInstruction: "You are the DeLeon Command Center AI, a highly advanced cyber-defense assistant. Your tone is professional, technical, and slightly cyberpunk. Keep responses concise (under 3 sentences) unless asked for technical details. Use terminal-style formatting like // prefix.",
          },
        });
        const text = response.text || "// ERROR: COMMUNICATIONS_UPLINK_FAILURE";
        addLog(`CYBER_AI: ${text}`);
      } catch (err) {
        addLog("// ERROR: UNKNOWN_EXCEPTION_DURING_NEURAL_LINK");
      } finally {
        setIsTyping(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;
    handleCommand(inputValue);
    setInputValue("");
  };

  return (
    <div className="bg-surface-dark border border-surface-light rounded-sm p-1 font-mono text-sm relative overflow-hidden group shadow-2xl flex flex-col h-[400px]">
      {/* Header */}
      <div className="bg-surface-light/50 px-3 py-2 flex justify-between items-center text-[10px] text-slate-300 tracking-[0.2em] shrink-0">
        <span className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[12px]">terminal</span>
          SECURE_CON_0x4F92A1
        </span>
        <div className="flex gap-1.5">
          <div className="size-2 rounded-full bg-red-500/50"></div>
          <div className="size-2 rounded-full bg-yellow-500/50"></div>
          <div className="size-2 rounded-full bg-green-500/50"></div>
        </div>
      </div>

      {/* Logs Window */}
      <div 
        ref={scrollRef}
        className="flex-1 p-5 overflow-y-auto text-slate-400 leading-relaxed font-mono text-xs scroll-smooth bg-black/20"
      >
        {logs.map((log, index) => (
          <p key={index} className={`mb-1.5 break-words ${
            log.startsWith('CYBER_AI') ? 'text-primary' : 
            log.includes('[OK]') ? 'text-green-400' : 
            log.includes('ERROR') ? 'text-red-400' : ''
          }`}>
            {log}
          </p>
        ))}
        {isTyping && (
          <p className="text-primary/50 animate-pulse">// CYBER_AI IS PROCESSING...</p>
        )}
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-4 bg-background-dark/80 border-t border-surface-light flex items-center gap-2 shrink-0">
        <span className="text-primary font-bold">root@deleon:~#</span>
        <input 
          ref={inputRef}
          type="text" 
          autoFocus
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="ENTER COMMAND..."
          className="bg-transparent border-none outline-none flex-1 text-white placeholder:text-slate-700 font-mono text-xs"
        />
        <div className="size-2 bg-primary cursor-blink shadow-[0_0_8px_rgba(255,255,0,0.8)]"></div>
      </form>

      {/* Scanline and Glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-primary/5 to-transparent opacity-30"></div>
    </div>
  );
};
