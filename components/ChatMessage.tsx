
import React from 'react';
import { ChatMessage as ChatMessageType } from '../types';

interface Props {
  message: ChatMessageType;
}

const ChatMessage: React.FC<Props> = ({ message }) => {
  const isModel = message.role === 'model';
  const text = message.parts.map(p => p.text).join('') || '';

  // Filter out character update tags
  const visibleText = text.replace(/<character_update>[\s\S]*?<\/character_update>/, '').trim();

  if (!visibleText && isModel) return null;

  return (
    <div className={`flex w-full ${isModel ? 'justify-start' : 'justify-end'} animate-message-entry`}>
      <div className={`max-w-[95%] md:max-w-[85%] p-6 rounded-3xl transition-all duration-700 ${
        isModel 
          ? 'bg-[#0f1422]/60 backdrop-blur-xl border border-white/5 shadow-2xl text-slate-200' 
          : 'bg-amber-900/10 backdrop-blur-sm border border-amber-500/20 shadow-lg text-amber-50 ml-12'
      }`}>
        <div className="flex items-center gap-3 mb-5">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs ${isModel ? 'bg-amber-600/20 text-amber-500' : 'bg-white/10 text-slate-300'}`}>
            {isModel ? <i className="fa-solid fa-brain"></i> : <i className="fa-solid fa-user-check"></i>}
          </div>
          <span className={`text-[10px] uppercase font-black tracking-[0.4em] opacity-40 ${isModel ? 'text-amber-500' : 'text-slate-300'}`}>
            {isModel ? 'ARCHITECT' : 'INGRESS'}
          </span>
        </div>
        <div className="space-y-6 whitespace-pre-wrap leading-[1.8] text-[15px] font-medium selection:bg-amber-500/40 opacity-0 animate-fade-in fill-mode-forwards delay-300">
          {visibleText}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
