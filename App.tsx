
import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { GamePhase, ChatMessage as ChatMessageType, CharacterSheetData } from './types';
import { dmService } from './services/geminiService';
import ChatMessage from './components/ChatMessage';
import Sidebar from './components/Sidebar';
import CharacterSheet from './components/CharacterSheet';

const INITIAL_CHARACTER: CharacterSheetData = {
  name: "New Soul",
  origin: "Unknown",
  role: "Survivor",
  setting: "Analyzing Reality...",
  stats: {
    attributes: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
    hp: { current: 10, max: 10 },
    resource: { name: "Stamina", current: 10, max: 10 },
    level: 1,
    ac: 10,
    initiative: 0,
    speed: 30
  },
  inventory: [],
  abilities: [],
  appearance: "",
  statusEffects: []
};

const App: React.FC = () => {
  const [phase, setPhase] = useState<GamePhase>(GamePhase.WORLD_DEFINITION);
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [characterData, setCharacterData] = useState<CharacterSheetData>(INITIAL_CHARACTER);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isAutoScrollEnabled, setIsAutoScrollEnabled] = useState(true);

  useEffect(() => {
    initGame();
  }, []);

  const initGame = async () => {
    setIsLoading(true);
    const initialPrompt: ChatMessageType = {
      role: 'user',
      parts: [{ text: "เริ่มต้นระบุแนวเกมและโลกที่ต้องการเล่น (PHASE 1) ตามกฎ Absolute Sandbox Realism" }]
    };
    setMessages([initialPrompt]);
    await fetchResponse([initialPrompt]);
  };

  const fetchResponse = async (history: ChatMessageType[]) => {
    setIsLoading(true);
    let fullResponse = "";
    
    setMessages(prev => [...prev, { role: 'model', parts: [{ text: "" }] }]);

    try {
      const stream = dmService.generateStreamResponse(history);
      
      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => {
          const newMessages = [...prev];
          const lastMsg = newMessages[newMessages.length - 1];
          if (lastMsg.role === 'model') {
            lastMsg.parts = [{ text: fullResponse }];
          }
          return newMessages;
        });
      }
      
      processResponseMetadata(fullResponse);
    } catch (e: any) {
      console.error("Stream Error:", e);
    } finally {
      setIsLoading(false);
    }
  };

  const processResponseMetadata = (text: string) => {
    const match = text.match(/<character_update>([\s\S]*?)<\/character_update>/);
    if (match) {
      try {
        const jsonStr = match[1].trim();
        const update = JSON.parse(jsonStr);
        
        setCharacterData(prev => ({
          ...prev,
          ...update,
          stats: update.stats ? { 
            ...prev.stats, 
            ...update.stats,
            hp: update.stats.hp || prev.stats.hp,
            resource: update.stats.resource || prev.stats.resource
          } : prev.stats,
          inventory: Array.isArray(update.inventory) ? update.inventory : prev.inventory,
          abilities: Array.isArray(update.abilities) ? update.abilities : prev.abilities
        }));
      } catch (e) {
        console.error("Matrix Sync Error:", e);
      }
    }

    const upperText = text.toUpperCase();
    if (upperText.includes("[ENTER_SIMULATION]") || upperText.includes("PHASE 3")) {
      setPhase(GamePhase.GAMEPLAY);
    } else if (upperText.includes("PHASE 2") || upperText.includes("ORIGIN & IDENTITY")) {
      setPhase(GamePhase.CHARACTER_CREATION);
    }
  };

  useLayoutEffect(() => {
    if (scrollRef.current && isAutoScrollEnabled) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isAutoScrollEnabled]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMsg: ChatMessageType = {
      role: 'user',
      parts: [{ text: inputValue }]
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInputValue('');
    setIsAutoScrollEnabled(true);
    
    await fetchResponse(nextMessages.slice(-20)); // Limit history to prevent token issues
  };

  return (
    <div className="flex h-screen bg-[#020408] overflow-hidden font-sans text-slate-100">
      <Sidebar phase={phase} characterData={characterData} />
      
      <main className="flex-1 flex flex-col min-w-0 bg-[#07090e] relative">
        <header className="h-28 border-b border-white/5 bg-slate-950/80 backdrop-blur-3xl flex items-center justify-between px-8 z-20">
          <div className="flex items-center gap-10">
            <div className="flex flex-col">
              <span className="text-[9px] font-black text-amber-500/40 uppercase tracking-[0.4em] mb-2">Architect Link</span>
              <div className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full ${isLoading ? 'bg-amber-500 animate-ping' : 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]'}`}></div>
                <span className="text-[12px] font-black text-slate-200 uppercase tracking-widest">{phase}</span>
              </div>
            </div>
            
            <div className="h-14 w-px bg-white/5 hidden lg:block"></div>
            
            <div className="hidden lg:flex flex-col gap-3 justify-center">
              <div className="flex items-center gap-4">
                 <span className="text-[10px] font-black text-red-500/70 uppercase tracking-[0.2em] w-16 text-right">Health</span>
                 <div className="w-48 h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                    <div className="h-full bg-red-600 transition-all duration-700" style={{width: `${((characterData.stats?.hp?.current ?? 0) / (characterData.stats?.hp?.max ?? 1)) * 100}%`}}></div>
                 </div>
                 <span className="text-[13px] font-mono font-black text-red-400 min-w-[70px]">{characterData.stats?.hp?.current}/{characterData.stats?.hp?.max}</span>
              </div>
              
              <div className="flex items-center gap-4">
                 <span className="text-[10px] font-black text-indigo-500/70 uppercase tracking-[0.2em] w-16 text-right">{characterData.stats?.resource?.name || 'Stamina'}</span>
                 <div className="w-48 h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                    <div className="h-full bg-indigo-600 transition-all duration-700" style={{width: `${((characterData.stats?.resource?.current ?? 0) / (characterData.stats?.resource?.max ?? 1)) * 100}%`}}></div>
                 </div>
                 <span className="text-[13px] font-mono font-black text-indigo-400 min-w-[70px]">{characterData.stats?.resource?.current}/{characterData.stats?.resource?.max}</span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={() => setIsSheetOpen(true)}
              className="group px-7 py-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-[11px] font-black uppercase tracking-[0.3em] transition-all flex items-center gap-4 shadow-xl"
            >
              <i className="fa-solid fa-address-card text-amber-500 text-lg group-hover:scale-125 transition-transform duration-300"></i>
              Character Matrix
            </button>
          </div>
        </header>

        <div 
          ref={scrollRef} 
          onScroll={(e) => {
            const target = e.currentTarget;
            setIsAutoScrollEnabled(Math.abs(target.scrollHeight - target.clientHeight - target.scrollTop) < 150);
          }}
          className="flex-1 overflow-y-auto p-4 md:p-12 custom-scrollbar scroll-smooth"
        >
          <div className="max-w-4xl mx-auto space-y-16 pb-72">
            {messages.map((msg, i) => (
              <ChatMessage key={i} message={msg} />
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-[#020408] via-[#020408]/90 to-transparent z-10">
          <div className="max-w-4xl mx-auto">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-600/10 via-white/5 to-amber-600/10 rounded-[2.5rem] blur-3xl opacity-0 group-focus-within:opacity-100 transition duration-1000"></div>
              <div className="relative flex gap-6 items-end bg-[#0a0e1a]/90 border border-white/10 rounded-[2.5rem] p-7 backdrop-blur-3xl shadow-[0_40px_80px_rgba(0,0,0,0.7)]">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                  placeholder="Declare your action..."
                  className="flex-1 bg-transparent text-slate-100 p-1 outline-none resize-none min-h-[44px] max-h-[350px] text-base placeholder:text-slate-700 font-medium custom-scrollbar"
                  rows={1}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={isLoading || !inputValue.trim()}
                  className={`h-14 w-14 rounded-[1.2rem] flex items-center justify-center transition-all ${
                    isLoading || !inputValue.trim()
                      ? 'bg-slate-800/50 text-slate-700 border border-white/5'
                      : 'bg-white text-black hover:bg-amber-500 hover:text-white shadow-2xl active:scale-90'
                  }`}
                >
                  <i className={`fa-solid ${isLoading ? 'fa-spinner fa-spin' : 'fa-bolt-lightning'} text-2xl`}></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        {isSheetOpen && (
          <CharacterSheet data={characterData} onClose={() => setIsSheetOpen(false)} />
        )}
      </main>
    </div>
  );
};

export default App;
