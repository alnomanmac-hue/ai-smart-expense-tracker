
import React, { useState } from 'react';
import { Transaction, CustomCategory } from '../types';
import { ICON_LIBRARY } from '../constants';
import { Trash2, Calendar, Edit3, X, Check, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

interface ExpenseListProps {
  expenses: Transaction[];
  currency: string;
  categories: CustomCategory[];
  onDelete: (id: string) => void;
  onEdit: (transaction: Transaction) => void;
}

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, currency, categories, onDelete, onEdit }) => {
  const [editingExpense, setEditingExpense] = useState<Transaction | null>(null);
  const [filterType, setFilterType] = useState<'All' | 'Income' | 'Expense'>('All');

  const filtered = expenses.filter(t => filterType === 'All' || t.type === filterType);
  const sortedExpenses = [...filtered].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingExpense) {
      onEdit(editingExpense);
      setEditingExpense(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h3 className="text-2xl font-black text-slate-800 dark:text-white flex items-center gap-3">
          <Calendar size={24} className="text-indigo-600" />
          লেনদেনের ইতিহাস
        </h3>
        
        <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl border border-slate-200 dark:border-slate-800 w-fit">
          {['All', 'Income', 'Expense'].map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type as any)}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${filterType === type ? 'bg-white dark:bg-slate-800 shadow-sm text-indigo-600' : 'text-slate-400'}`}
            >
              {type === 'All' ? 'সব' : type === 'Income' ? 'আয়' : 'ব্যয়'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {sortedExpenses.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-[2.5rem] border-2 border-dashed border-slate-100 dark:border-slate-800">
            <p className="text-slate-400 dark:text-slate-500 font-bold uppercase text-[10px] tracking-widest">এখনো কোনো রেকর্ড পাওয়া যায়নি</p>
          </div>
        ) : (
          sortedExpenses.map((expense) => {
            const catInfo = categories.find(c => c.label === expense.category) || { label: expense.category, iconName: 'LayoutGrid', color: expense.type === 'Income' ? '#10b981' : '#6366f1' };
            const Icon = ICON_LIBRARY[catInfo.iconName] || (expense.type === 'Income' ? ArrowUpCircle : ArrowDownCircle);
            
            return (
              <div 
                key={expense.id} 
                className="group flex items-center justify-between p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-50 dark:border-slate-800 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-5">
                  <div className={`p-4 rounded-2xl ${expense.type === 'Income' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500' : 'bg-rose-50 dark:bg-rose-900/20 text-rose-500'} transition-all group-hover:scale-110`}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100 leading-tight">{expense.note}</h4>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${expense.type === 'Income' ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30' : 'text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30'}`}>
                        {catInfo.label}
                      </span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold">
                        {new Date(expense.date).toLocaleDateString('bn-BD', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-lg font-black ${expense.type === 'Income' ? 'text-emerald-500' : 'text-slate-800 dark:text-white'}`}>
                    {expense.type === 'Income' ? '+' : '-'}{currency}{expense.amount.toLocaleString()}
                  </span>
                  <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => setEditingExpense(expense)} className="p-2 text-slate-300 hover:text-indigo-500"><Edit3 size={16} /></button>
                    <button onClick={() => onDelete(expense.id)} className="p-2 text-slate-300 hover:text-rose-500"><Trash2 size={16} /></button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Edit Modal (Keeping existing logic) */}
      {editingExpense && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setEditingExpense(null)}></div>
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl">
            <h4 className="text-xl font-black mb-6">সম্পাদনা করুন</h4>
            <form onSubmit={handleUpdate} className="space-y-4">
               <input 
                  type="text"
                  value={editingExpense.note}
                  onChange={(e) => setEditingExpense({...editingExpense, note: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 rounded-2xl px-5 py-3 outline-none focus:ring-2 ring-indigo-500"
               />
               <input 
                  type="number"
                  value={editingExpense.amount}
                  onChange={(e) => setEditingExpense({...editingExpense, amount: parseFloat(e.target.value) || 0})}
                  className="w-full bg-slate-50 dark:bg-slate-800 rounded-2xl px-5 py-3 outline-none"
               />
               <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black">আপডেট</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseList;
