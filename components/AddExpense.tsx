
import React, { useState } from 'react';
import { Send, Sparkles, Loader2, ListPlus } from 'lucide-react';
import { geminiService } from '../geminiService';
import { Transaction, CustomCategory } from '../types';

interface AddExpenseProps {
  onAdd: (transactions: Partial<Transaction>[]) => void;
  categories?: CustomCategory[];
}

const AddExpense: React.FC<AddExpenseProps> = ({ onAdd, categories = [] }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    setLoading(true);
    try {
      const parsed = await geminiService.parseTransactions(input, categories);
      if (parsed && parsed.length > 0) {
        onAdd(parsed);
        setInput('');
      }
    } catch (error) {
      console.error(error);
      alert('সঠিকভাবে বুঝতে পারিনি। আবার লিখুন।');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card rounded-[2.5rem] p-8 animate-subtle">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg">
          <ListPlus size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">স্মার্ট এন্ট্রি</h2>
          <p className="text-xs text-slate-400 font-medium">আয় বা ব্যয় যেকোনো ভাষায় লিখুন</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="relative">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='যেমন:
বেতন পেলাম ২৫০০০ টাকা
বাজারে ৫০০ টাকা খরচ
Salary credited 50000'
          className="w-full bg-slate-50/50 dark:bg-slate-800/50 border-2 border-slate-100 dark:border-slate-800 rounded-3xl p-6 text-slate-700 dark:text-slate-200 outline-none focus:border-indigo-500 transition-all min-h-[180px] resize-none pr-16 text-lg font-medium"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="absolute bottom-6 right-6 p-4 bg-indigo-600 text-white rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
        >
          {loading ? <Loader2 size={24} className="animate-spin" /> : <Send size={24} />}
        </button>
      </form>
      
      <div className="mt-8 p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 rounded-2xl flex items-center gap-3">
        <Sparkles size={16} className="text-amber-500" />
        <p className="text-[10px] text-amber-700 dark:text-amber-300 font-bold leading-relaxed">
          টিপস: "বেতন পেলাম" বললে সেটি আয় (Income) হিসেবে জমা হবে।
        </p>
      </div>
    </div>
  );
};

export default AddExpense;
