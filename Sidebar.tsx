
import React from 'react';
import { GamePhase, CharacterSheetData } from './types';

interface Props {
  phase: GamePhase;
  characterData: CharacterSheetData;
}

const Sidebar: React.FC<Props> = ({ phase, characterData }) => {
  const isGameplay = phase === GamePhase.GAMEPLAY;

  const renderPhaseNav = () => (
    <nav className="space-y-4 mb-10 animate-in fade-in duration-500">
      <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 border-b border-slate-800 pb-1">Progress</div>
      <div className={`flex items-center gap-3 p-3 rounded border ${phase === GamePhase.WORLD_DEFINITION ? 'bg-amber-900/20 border-amber-600/50 text-amber-400' : 'bg-slate-900 border-slate-800 text-slate-400 opacity-50'}`}>
        <i className="fa-solid fa-earth-europe"></i>
        <span className="text-sm font-semibold">Phase 1: World</span>
      </div>
      <div className={`flex items-center gap-3 p-3 rounded border ${phase === GamePhase.CHARACTER_CREATION ? 'bg-amber-900/20 border-amber-600/50 text-amber-400' : 'bg-slate-900 border-slate-800 text-slate-400 opacity-50'}`}>
        <i className="fa-solid fa-id-card"></i>
        <span className="text-sm font-semibold">Phase 2: Character</span>
      </div>
      <div className={`flex items-center gap-3 p-3 rounded border ${isGameplay ? 'bg-amber-900/20 border-amber-600/50 text-amber-400' : 'opacity-50 bg-slate-900 border-slate-800 text-slate-400'}`}>
        <i className="fa-solid fa-dice-d20"></i>
        <span className="text-sm font-semibold">Phase 3: Gameplay</span>
      </div>
    </nav>
  );

  const renderCharacterDashboard = () => (
    <div className="flex flex-col flex-1 animate-in slide-in-from-left duration-500">
      {/* Mini Profile */}
      <div className="mb-6 p-4 bg-gradient-to-br from-slate-900 to-slate-950 rounded-xl border border-amber-900/30 shadow-lg">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-amber-600/20 border border-amber-500/50 flex items-center justify-center text-amber-500">
            <i className="fa-solid fa-user-shield"></i>
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-amber-500 truncate">{characterData.name || 'Unknown Hero'}</h2>
            {/* Fix: replaced race and class with origin and role */}
            <p className="text-[10px] text-slate-500 uppercase font-bold truncate">{characterData.origin} {characterData.role}</p>
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-0.5">
            <span className="text-red-400">Health</span>
            <span className="text-slate-300">{(characterData.stats?.hp?.current ?? 0)}/{(characterData.stats?.hp?.max ?? 0)}</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <div 
              className="h-full bg-red-600 transition-all duration-500" 
              style={{ width: `${((characterData.stats?.hp?.current ?? 0) / (characterData.stats?.hp?.max ?? 1)) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stats Quick View */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        {['str', 'dex', 'con', 'int', 'wis', 'cha'].map((s) => (
          <div key={s} className="bg-slate-900 border border-slate-800 p-2 rounded flex flex-col items-center">
            <span className="text-[8px] uppercase font-bold text-slate-500">{s}</span>
            <span className="text-xs font-bold text-slate-200">{(characterData.stats as any)[s]}</span>
          </div>
        ))}
      </div>

      {/* Inventory Snippet */}
      <div className="mb-6">
        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center justify-between">
          <span><i className="fa-solid fa-backpack mr-2"></i> Inventory</span>
          <span className="text-slate-700">{characterData.inventory?.length ?? 0}</span>
        </h3>
        <div className="space-y-1 max-h-40 overflow-y-auto custom-scrollbar pr-1">
          {characterData.inventory?.length > 0 ? characterData.inventory.slice(0, 5).map(item => (
            <div key={item.id} className="text-[11px] bg-slate-900/50 border border-slate-800/50 p-2 rounded flex items-center gap-2 text-slate-300 hover:border-amber-600/30 transition-colors">
              <i className={`fa-solid ${item.type === 'weapon' ? 'fa-sword text-slate-500' : 'fa-circle text-[6px]'}`}></i>
              <span className="truncate flex-1">{item.name}</span>
              {item.quantity > 1 && <span className="text-amber-600 font-bold">x{item.quantity}</span>}
            </div>
          )) : (
            <p className="text-[10px] text-slate-600 italic text-center py-2">กระเป๋าว่างเปล่า</p>
          )}
          {(characterData.inventory?.length ?? 0) > 5 && (
            <p className="text-[9px] text-slate-500 text-center">+ {characterData.inventory.length - 5} more items</p>
          )}
        </div>
      </div>

      {/* Spells & Actions Snippet */}
      <div className="mb-6">
        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">
          <i className="fa-solid fa-hand-sparkles mr-2"></i> Actions & Spells
        </h3>
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2 mb-2">
             <button className="bg-amber-900/10 border border-amber-900/40 text-[9px] font-bold uppercase p-2 rounded hover:bg-amber-900/20 text-amber-500 transition-all">Attack</button>
             <button className="bg-blue-900/10 border border-blue-900/40 text-[9px] font-bold uppercase p-2 rounded hover:bg-blue-900/20 text-blue-400 transition-all">Dodge</button>
          </div>
          <div className="space-y-1">
            {characterData.spells?.length > 0 ? characterData.spells.map(spell => (
              <div key={spell.id} className="text-[11px] bg-indigo-950/10 border border-indigo-900/30 p-2 rounded flex items-center gap-2 text-indigo-300">
                <i className="fa-solid fa-wand-sparkles text-[10px]"></i>
                <span className="truncate">{spell.name}</span>
              </div>
            )) : (
              <p className="text-[10px] text-slate-600 italic text-center py-2">ไม่มีเวทมนตร์</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <aside className="w-80 h-screen bg-slate-950 border-r border-slate-800 hidden lg:flex flex-col p-6 overflow-y-auto custom-scrollbar transition-all duration-500">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-amber-500 tracking-widest mb-1">D&D</h1>
        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">
          {isGameplay ? 'Gameplay Mode' : 'Absolute Sandbox Realism'}
        </p>
      </div>

      {isGameplay ? renderCharacterDashboard() : renderPhaseNav()}

      {!isGameplay && (
        <div className="space-y-6">
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
               <i className="fa-solid fa-book-skull"></i> Lore & Rules
            </h3>
            <div className="text-xs text-slate-400 space-y-2 italic bg-slate-900/50 p-3 rounded-lg border border-slate-800">
              <p>"โลกไม่หมุนรอบผู้เล่น"</p>
              <p>"อำนาจสูง = ศัตรูมากขึ้น"</p>
              <p>"ทุกความตายคือเรื่องจริง"</p>
              <p className="pt-2 text-[10px] border-t border-slate-800">BG3 Combat Active</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-auto pt-6 border-t border-slate-800">
        <div className="flex items-center gap-2 text-xs text-slate-500 hover:text-amber-500 cursor-pointer transition-colors">
          <i className="fa-solid fa-gear"></i>
          <span>Game Settings</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
