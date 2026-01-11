
import React, { useState, useEffect, useRef } from 'react';
import { Transaction, UserProfile, AIInsight, ChatMessage } from '../types';
import { geminiService } from '../geminiService';
import { BrainCircuit, Send, Sparkles, Loader2, MessageCircle, Info } from 'lucide-react';

interface AIInsightsProps {
  expenses: Transaction[];
  profile: UserProfile;
}

const AIInsights: React.FC<AIInsightsProps> = ({ expenses, profile }) => {
  const [mode, setMode] = useState<'insights' | 'consultant'>('insights');
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (expenses.length >= 3 && !insight) fetchInsights();
  }, [expenses]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchInsights = async () => {
    setLoading(true);
    try {
      // Fixed: Passed 3 arguments (expenses, monthlyBudget, monthlyIncome)
      const data = await geminiService.getDetailedInsights(expenses, profile.monthlyBudget, profile.monthlyIncome);
      setInsight(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || chatLoading) return;
    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setChatLoading(true);
    try {
      // Fixed: Correctly calling askConsultant which is now added to geminiService
      const answer = await geminiService.askConsultant(expenses, input, profile.monthlyBudget);
      setMessages(prev => [...prev, { role: 'model', text: answer }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', text: "দুঃখিত, কোনো সমস্যা হয়েছে।" }]);
    } finally {
      setChatLoading(false);
    }
  };

  if (expenses.length < 3) {
    return (
      <div className="glass-card rounded-[2.5rem] p-12 text-center">
        <div className="bg-slate-50 dark:bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <BrainCircuit size={40} className="text-slate-200 dark:text-slate-700" />
        </div>
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">AI বিশ্লেষণ শুরু করতে ৩টি খরচ যোগ করুন</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 max-w-[200px] mx-auto leading-relaxed">আপনার ব্যয়ের প্যাটার্ন বুঝতে AI-র কমপক্ষে ৩টি লেনদেন প্রয়োজন।</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex bg-slate-100/50 dark:bg-slate-900/50 p-1.5 rounded-2xl border border-slate-100 dark:border-slate-800">
        <button 
          onClick={() => setMode('insights')}
          className={`flex-1 py-3 text-[11px] font-black uppercase tracking-widest rounded-xl transition-all ${mode === 'insights' ? 'bg-white dark:bg-slate-800 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-600'}`}
        >
          গভীর বিশ্লেষণ
        </button>
        <button 
          onClick={() => setMode('consultant')}
          className={`flex-1 py-3 text-[11px] font-black uppercase tracking-widest rounded-xl transition-all ${mode === 'consultant' ? 'bg-white dark:bg-slate-800 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-600'}`}
        >
          AI পরামর্শদাতা
        </button>
      </div>

      {mode === 'insights' ? (
        <div className="space-y-6">
          {loading ? (
            <div className="py-20 flex justify-center"><Loader2 className="animate-spin text-indigo-500" /></div>
          ) : insight && (
            <>
              <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-indigo-100 dark:shadow-none">
                 <div className="flex items-center gap-2 mb-4 opacity-70">
                    <Sparkles size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">প্রধান সতর্কতা</span>
                 </div>
                 <p className="text-lg font-bold leading-relaxed">{insight.warning}</p>
              </div>

              <div className="glass-card rounded-[2.5rem] p-8 space-y-6">
                 <h4 className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <Info size={16} className="text-indigo-500" /> বিশেষ পরামর্শসমূহ
                 </h4>
                 <div className="space-y-4">
                   {insight.suggestions.map((s, i) => (
                     <div key={i} className="flex gap-4 p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-50 dark:border-slate-800 shadow-sm">
                        <div className="w-6 h-6 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 text-[10px] font-black">{i+1}</div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{s}</p>
                     </div>
                   ))}
                 </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="flex flex-col h-[55vh] glass-card rounded-[2.5rem] overflow-hidden">
           <div className="p-5 border-b border-slate-50 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-100 dark:shadow-none">
                   <MessageCircle size={20} />
                </div>
                <div>
                   <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase">ফিন্যান্স এক্সপার্ট</h4>
                   <p className="text-[9px] text-emerald-500 dark:text-emerald-400 font-bold uppercase">অনলাইন • আপনার জন্য প্রস্তুত</p>
                </div>
              </div>
           </div>

           <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center px-10">
                   <Sparkles size={32} className="text-indigo-200 dark:text-indigo-900/50 mb-3" />
                   <p className="text-[11px] text-slate-400 dark:text-slate-600 font-bold uppercase tracking-widest">খরচ কমানো বা সঞ্চয় নিয়ে প্রশ্ন করুন</p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                   <div className={`max-w-[85%] p-4 rounded-3xl text-sm font-medium leading-relaxed shadow-sm ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-tl-none'}`}>
                      {m.text}
                   </div>
                </div>
              ))}
              {chatLoading && (
                <div className="flex justify-start">
                   <div className="bg-white dark:bg-slate-800 px-4 py-3 rounded-2xl flex items-center gap-1.5 border border-slate-50 dark:border-slate-800">
                      <div className="w-1 h-1 bg-indigo-300 dark:bg-indigo-900 rounded-full animate-bounce" />
                      <div className="w-1 h-1 bg-indigo-300 dark:bg-indigo-900 rounded-full animate-bounce delay-75" />
                      <div className="w-1 h-1 bg-indigo-300 dark:bg-indigo-900 rounded-full animate-bounce delay-150" />
                   </div>
                </div>
              )}
              <div ref={chatEndRef} />
           </div>

           <form onSubmit={handleSendMessage} className="p-4 bg-white/50 dark:bg-slate-900/50 border-t border-slate-50 dark:border-slate-800 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="জিজ্ঞাসা করুন..."
                className="flex-1 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl px-5 py-3 text-sm text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-all"
              />
              <button 
                type="submit" 
                disabled={chatLoading || !input.trim()}
                className="bg-indigo-600 text-white p-3 rounded-2xl shadow-xl shadow-indigo-100 dark:shadow-none disabled:bg-slate-200 dark:disabled:bg-slate-800 hover:bg-indigo-700 transition-all"
              >
                <Send size={18} />
              </button>
           </form>
        </div>
      )}
    </div>
  );
};

export default AIInsights;
