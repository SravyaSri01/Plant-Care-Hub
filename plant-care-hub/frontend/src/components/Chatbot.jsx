import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { getChatbotResponse } from '../utils/chatbotLogic';

export default function Chatbot() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { setMessages([{ role: 'bot', text: t('chatbot.greeting') }]); }, [i18n.language]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, open]);

  const send = (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setThinking(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', text: getChatbotResponse(msg, i18n.language) }]);
      setThinking(false);
    }, 600);
  };

  const suggestions = t('chatbot.suggestions', { returnObjects: true });

  return (
    <>
      <button onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white w-14 h-14 rounded-full shadow-2xl hover:bg-emerald-800 active:scale-95 transition-all flex items-center justify-center animate-float border-2 border-emerald-500/30"
        aria-label="Open chat">
        {open ? <X size={22}/> : <MessageCircle size={22}/>}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl shadow-2xl flex flex-col animate-slide-up overflow-hidden"
          style={{ maxHeight:'520px', background:'rgba(255,255,255,0.12)', backdropFilter:'blur(20px)', border:'1px solid rgba(255,255,255,0.2)' }}>
          <div className="bg-emerald-800/80 px-4 py-3 flex items-center gap-2">
            <div className="bg-white/15 p-1.5 rounded-lg"><Bot size={16} className="text-white"/></div>
            <span className="text-white font-semibold text-sm">{t('chatbot.title')}</span>
            <div className="ml-auto w-2 h-2 rounded-full bg-emerald-300 animate-pulse-slow"/>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3" style={{ minHeight:200, maxHeight:300 }}>
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${m.role==='bot'?'bg-emerald-500/30':'bg-white/20'}`}>
                  {m.role==='bot' ? <Bot size={13} className="text-emerald-200"/> : <User size={13} className="text-white/80"/>}
                </div>
                <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                  m.role==='bot' ? 'text-white/90 rounded-tl-sm' : 'bg-emerald-600/80 text-white rounded-tr-sm'
                }`} style={m.role==='bot' ? { background:'rgba(255,255,255,0.12)' } : {}}>
                  {m.text}
                </div>
              </div>
            ))}
            {thinking && (
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-full bg-emerald-500/30 flex items-center justify-center"><Bot size={13} className="text-emerald-200"/></div>
                <div className="px-4 py-3 rounded-2xl rounded-tl-sm" style={{ background:'rgba(255,255,255,0.12)' }}>
                  <div className="flex gap-1">
                    {[0,1,2].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce" style={{ animationDelay:`${i*0.15}s`}}/>)}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef}/>
          </div>
          <div className="px-4 py-2 flex gap-1.5 flex-wrap border-t border-white/10">
            {Array.isArray(suggestions) && suggestions.map((s, i) => (
              <button key={i} onClick={() => send(s)} className="text-xs bg-white/10 text-white/70 border border-white/15 px-2.5 py-1 rounded-full hover:bg-white/20 transition-colors">{s}</button>
            ))}
          </div>
          <div className="px-4 py-3 border-t border-white/10 flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key==='Enter' && send()} placeholder={t('chatbot.placeholder')} className="input text-sm py-2 bg-white/10 border-white/20 text-white placeholder-white/40 focus:ring-emerald-400" />
            <button onClick={() => send()} disabled={!input.trim()||thinking} className="btn-primary px-3 py-2 disabled:opacity-40"><Send size={15}/></button>
          </div>
        </div>
      )}
    </>
  );
}
