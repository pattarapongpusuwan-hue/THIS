
import React from 'react';
import { GamePhase, CharacterSheetData } from '../types';

interface Props {
  phase: GamePhase;
  characterData: CharacterSheetData;
}

const Sidebar: React.FC<Props> = ({ phase, characterData }) => {
  // Show dashboard during creation (Phase 2) and gameplay (Phase 3)
  const showDashboard = phase === GamePhase.CHARACTER_CREATION || phase === GamePhase.GAMEPLAY;

  const renderInventory = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 border-b border-white/5 pb-2">
        <span>Storage Matrix</span>
        <span className="text-amber-500/70">{characterData.inventory?.length || 0} items</span>
      </div>
      <div className="space-y-2 max-h-[400px] overflow-y-auto custom-scrollbar pr-3">
        {characterData.inventory && characterData.inventory.length > 0 ? characterData.inventory.map(item => (
          <div key={item.id} className="group p-3 rounded-xl bg-white/[0.01] border border-white/[0.04] hover:border-amber-500/40 hover:bg-white/[0.04] transition-all relative overflow-hidden">
            <div className="flex items-center gap-4">
              <div className="w-9 h-9 rounded-lg bg-slate-950 border border-white/5 flex items-center justify-center text-sm text-slate-600 group-hover:text-amber-500 transition-all">
                {item.type === 'weapon' ? <i className="fa-solid fa-sword"></i> : 
                 item.type === 'potion' ? <i className="fa-solid fa-flask-vial"></i> : 
                 item.type === 'armor' ? <i className="fa-solid fa-shield-halved"></i> :
                 item.type === 'accessory' ? <i className="fa-solid fa-gem"></i> :
                 <i className="fa-solid fa-box-archive"></i>}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[12px] font-bold text-slate-300 truncate group-hover:text-white">{item.name}</div>
                <div className="text-[9px] text-slate-600 uppercase font-black tracking-widest">{item.type}</div>
              </div>
              {item.quantity > 1 && (
                <div className="text-[10px] font-mono font-black text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/20">
                  x{item.quantity}
                </div>
              )}
            </div>
          </div>
        )) : (
          <div className="py-8 text-center border border-dashed border-white/[0.03] rounded-2xl">
             <p className="text-[10px] text-slate-700 font-black uppercase tracking-[0.3em]">No items in matrix</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderStats = () => (
    <div className="space-y-4">
       <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 border-b border-white/5 pb-2">Matrix Metrics</div>
       <div className="grid grid-cols-3 gap-2">
          {Object.entries(characterData.stats?.attributes || {}).map(([key, val]) => (
            <div key={key} className="p-2 rounded-xl bg-white/[0.01] border border-white/[0.04] flex flex-col items-center hover:bg-white/[0.03] transition-all">
               <span className="text-[8px] font-black text-slate-600 uppercase mb-1 tracking-widest">{key}</span>
               <span className="text-xs font-black text-slate-200">{val}</span>
            </div>
          ))}
       </div>
    </div>
  );

  return (
    <aside className="w-80 h-screen bg-[#030508] border-r border-slate-900 hidden lg:flex flex-col p-8 overflow-hidden z-30 shadow-2xl">
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-2">
           <div className="w-2.5 h-10 bg-amber-600 rounded-full shadow-[0_0_20px_rgba(217,119,6,0.7)]"></div>
           <h1 className="text-3xl font-black text-white tracking-[0.2em] uppercase">Architect</h1>
        </div>
        <p className="text-[10px] text-slate-600 uppercase font-black tracking-[0.4em] ml-6 truncate">{characterData.setting || 'Analyzing Context...'}</p>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-12 pr-2">
        {showDashboard ? (
          <>
            <div className="p-6 rounded-3xl bg-slate-900/40 border border-white/5 relative overflow-hidden group shadow-xl">
               <div className="absolute top-0 right-0 p-5 opacity-10 group-hover:opacity-30 transition-all rotate-12">
                  <i className="fa-solid fa-user-gear text-5xl"></i>
               </div>
               <div className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] mb-1.5">{characterData.role || 'Identifying...'}</div>
               <div className="text-2xl font-black text-white truncate mb-6">{characterData.name || 'New Soul'}</div>
               <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-black text-red-500/70 uppercase tracking-widest">
                      <span>Health</span>
                      <span>{characterData.stats?.hp?.current}/{characterData.stats?.hp?.max}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-white/5">
                      <div className="h-full bg-red-600 shadow-[0_0_8px_red]" style={{ width: `${((characterData.stats?.hp?.current ?? 0) / (characterData.stats?.hp?.max ?? 1)) * 100}%` }} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-black text-indigo-500/70 uppercase tracking-widest">
                      <span>{characterData.stats?.resource?.name || 'Stamina'}</span>
                      <span>{characterData.stats?.resource?.current}/{characterData.stats?.resource?.max}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-white/5">
                      <div className="h-full bg-indigo-600" style={{ width: `${((characterData.stats?.resource?.current ?? 0) / (characterData.stats?.resource?.max ?? 1)) * 100}%` }} />
                    </div>
                  </div>
               </div>
            </div>
            {renderStats()}
            {renderInventory()}
          </>
        ) : (
          <div className="space-y-10 py-10">
            <div className={`p-5 rounded-2xl border transition-all duration-500 ${(phase as any) === GamePhase.WORLD_DEFINITION ? 'bg-amber-500/10 border-amber-500/40 shadow-lg' : 'bg-white/5 border-white/5 opacity-50'}`}>
              <div className="flex items-center gap-4">
                <i className={`fa-solid fa-earth-asia ${(phase as any) === GamePhase.WORLD_DEFINITION ? 'text-amber-500' : 'text-slate-600'}`}></i>
                <span className={`text-xs font-black uppercase tracking-widest ${(phase as any) === GamePhase.WORLD_DEFINITION ? 'text-white' : 'text-slate-500'}`}>World Setup</span>
              </div>
            </div>
            <div className="pt-24 text-center">
               <div className="w-16 h-16 border-2 border-slate-900 border-t-amber-600 rounded-full animate-spin mx-auto mb-6"></div>
               <p className="text-[11px] text-slate-600 font-black uppercase tracking-[0.5em] animate-pulse">Initializing Matrix</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto pt-8 border-t border-slate-900">
        <div className="group flex items-center gap-4 p-5 rounded-2xl bg-white/[0.01] border border-white/[0.04] text-slate-600 transition-all cursor-pointer">
          <i className="fa-solid fa-microchip text-base group-hover:text-amber-500 group-hover:scale-110 transition-all"></i>
          <span className="text-[11px] font-black uppercase tracking-[0.4em]">Matrix v5.0 Active</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
