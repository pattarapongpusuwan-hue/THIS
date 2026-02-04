
import React, { useState } from 'react';
import { CharacterSheetData } from '../types';

interface Props {
  data: CharacterSheetData | null;
  onClose: () => void;
}

const CharacterSheet: React.FC<Props> = ({ data, onClose }) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'inventory' | 'spells'>('stats');

  if (!data) return null;

  const renderStats = () => (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 animate-in fade-in duration-300">
      {Object.entries(data.stats || {}).map(([key, value]) => {
        if (typeof value === 'object' || ['level', 'ac', 'initiative', 'speed', 'proficiencyBonus'].includes(key)) return null;
        const numVal = typeof value === 'number' ? value : 10;
        const mod = Math.floor((numVal - 10) / 2);
        return (
          <div key={key} className="bg-slate-900/80 border border-amber-900/30 p-4 rounded-lg flex flex-col items-center group hover:border-amber-500/50 transition-colors">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">{key}</span>
            <span className="text-2xl font-bold text-amber-500">{numVal}</span>
            <span className="text-xs font-semibold text-slate-400">({mod >= 0 ? `+${mod}` : mod})</span>
          </div>
        );
      })}
      <div className="col-span-full grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        <div className="bg-red-950/20 border border-red-900/30 p-4 rounded-lg flex flex-col items-center">
          <span className="text-[10px] uppercase font-bold text-red-400 tracking-widest">HP</span>
          <span className="text-xl font-bold">{(data.stats?.hp?.current ?? 0)} / {(data.stats?.hp?.max ?? 0)}</span>
        </div>
        <div className="bg-indigo-950/20 border border-indigo-900/30 p-4 rounded-lg flex flex-col items-center">
          <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-widest">AC</span>
          <span className="text-xl font-bold">{data.stats?.ac ?? 10}</span>
        </div>
        <div className="bg-emerald-950/20 border border-emerald-900/30 p-4 rounded-lg flex flex-col items-center">
          <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-widest">Initiative</span>
          <span className="text-xl font-bold">+{data.stats?.initiative ?? 0}</span>
        </div>
        <div className="bg-amber-950/20 border border-amber-900/30 p-4 rounded-lg flex flex-col items-center">
          <span className="text-[10px] uppercase font-bold text-amber-400 tracking-widest">Speed</span>
          <span className="text-xl font-bold">{data.stats?.speed ?? 30}ft</span>
        </div>
      </div>
    </div>
  );

  const renderInventory = () => (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 animate-in slide-in-from-bottom-2 duration-300">
      {data.inventory?.length > 0 ? data.inventory.map((item) => (
        <div key={item.id} className="aspect-square bg-slate-900 border border-slate-800 p-2 rounded relative group hover:border-amber-600/50 cursor-pointer">
          <div className="w-full h-full flex flex-col items-center justify-center gap-1">
             <i className={`fa-solid ${item.type === 'weapon' ? 'fa-sword' : item.type === 'potion' ? 'fa-flask' : 'fa-box-open'} text-slate-600 group-hover:text-amber-500 transition-colors text-xl`}></i>
             <span className="text-[10px] text-center font-bold text-slate-300 truncate w-full px-1">{item.name}</span>
          </div>
          {item.quantity > 1 && (
            <span className="absolute bottom-1 right-1 text-[9px] bg-slate-800 px-1 rounded text-amber-400 font-bold border border-slate-700">x{item.quantity}</span>
          )}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/90 p-2 text-[9px] flex items-center justify-center text-center">
             {item.description || 'No description available'}
          </div>
        </div>
      )) : (
        <div className="col-span-full py-12 text-center text-slate-500 italic">Inventory is empty.</div>
      )}
    </div>
  );

  const renderSpells = () => (
    <div className="space-y-2 animate-in slide-in-from-bottom-2 duration-300">
      {data.spells?.length > 0 ? data.spells.map((spell) => (
        <div key={spell.id} className="bg-slate-900 border border-slate-800 p-3 rounded-lg flex items-center justify-between group hover:border-indigo-500/50 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-950/30 border border-indigo-900/50 rounded flex items-center justify-center text-indigo-400">
              <i className="fa-solid fa-wand-sparkles"></i>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-200">{spell.name}</h4>
              <p className="text-[10px] uppercase text-slate-500 font-bold">Level {spell.level === 0 ? 'Cantrip' : spell.level}</p>
            </div>
          </div>
          <button className="text-[10px] px-3 py-1 border border-slate-700 rounded uppercase font-bold hover:bg-slate-800 transition-colors">Details</button>
        </div>
      )) : (
        <div className="py-12 text-center text-slate-500 italic">No spells or special actions known.</div>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-4xl max-h-[90vh] bg-slate-950 border border-amber-900/50 shadow-2xl rounded-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <header className="p-6 border-b border-amber-900/30 bg-gradient-to-r from-amber-950/20 to-transparent flex justify-between items-start">
          <div className="flex gap-6 items-center">
            <div className="w-20 h-20 rounded-full border-2 border-amber-600 bg-slate-900 flex items-center justify-center text-3xl text-amber-500 shadow-lg shadow-amber-900/20">
              <i className="fa-solid fa-user-ninja"></i>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-amber-500 tracking-wider mb-1">{data.name || 'Unknown Hero'}</h2>
              <div className="flex gap-3 text-xs uppercase font-bold tracking-widest text-slate-500">
                {/* Fix: replaced race with origin */}
                <span>{data.origin}</span>
                <span>•</span>
                {/* Fix: replaced class with role */}
                <span>{data.role} Lvl {data.stats?.level ?? 1}</span>
                <span>•</span>
                {/* Fix: replaced background with setting */}
                <span className="text-amber-700">{data.setting}</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors p-2 text-2xl">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </header>

        {/* Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-900/30">
          <button 
            onClick={() => setActiveTab('stats')}
            className={`flex-1 py-4 text-xs uppercase font-bold tracking-[0.2em] transition-all border-b-2 ${activeTab === 'stats' ? 'border-amber-600 text-amber-500 bg-amber-900/10' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
          >
            Attributes
          </button>
          <button 
            onClick={() => setActiveTab('inventory')}
            className={`flex-1 py-4 text-xs uppercase font-bold tracking-[0.2em] transition-all border-b-2 ${activeTab === 'inventory' ? 'border-amber-600 text-amber-500 bg-amber-900/10' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
          >
            Inventory
          </button>
          <button 
            onClick={() => setActiveTab('spells')}
            className={`flex-1 py-4 text-xs uppercase font-bold tracking-[0.2em] transition-all border-b-2 ${activeTab === 'spells' ? 'border-amber-600 text-amber-500 bg-amber-900/10' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
          >
            Spellbook
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-[radial-gradient(circle_at_center,_#1e1b1b_0%,_#0a0a0a_100%)]">
           {activeTab === 'stats' && renderStats()}
           {activeTab === 'inventory' && renderInventory()}
           {activeTab === 'spells' && renderSpells()}
        </div>

        {/* Footer */}
        <footer className="p-4 bg-slate-950 border-t border-amber-900/20 text-[10px] text-slate-600 flex justify-between uppercase font-bold tracking-widest">
          <span>Status: {data.statusEffects?.length > 0 ? data.statusEffects.join(', ') : 'Normal'}</span>
          <span>Proficiency Bonus: +{data.stats?.proficiencyBonus ?? 2}</span>
        </footer>
      </div>
    </div>
  );
};

export default CharacterSheet;
