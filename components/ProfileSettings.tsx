
import React, { useState } from 'react';
import { UserProfile, CustomCategory } from '../types';
import { CURRENCIES } from '../constants';
import { User, Save, Info, CheckCircle, Wallet, TrendingUp } from 'lucide-react';
import CategoryManager from './CategoryManager';

interface ProfileSettingsProps {
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
  onExport: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAbout: () => void;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ profile, onSave, onExport, onImport, onAbout }) => {
  const [name, setName] = useState(profile.name);
  const [budget, setBudget] = useState(profile.monthlyBudget.toString());
  const [income, setIncome] = useState(profile.monthlyIncome.toString());
  const [currency, setCurrency] = useState(profile.currency);
  const [categories, setCategories] = useState(profile.categories);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave({ 
      name, 
      monthlyBudget: parseInt(budget) || 0, 
      monthlyIncome: parseInt(income) || 0,
      currency,
      categories
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8 animate-subtle pb-10">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-[2rem] bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-inner">
           <User size={32} />
        </div>
        <div>
           <h2 className="text-xl font-black text-slate-800 dark:text-white">আপনার প্রোফাইল</h2>
           <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">কাস্টমাইজেশন ও সেটিংস</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">ব্যবহারকারীর নাম</label>
          <input 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-800 rounded-2xl px-5 py-4 focus:border-indigo-500 outline-none font-bold text-slate-700 dark:text-slate-200"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div className="space-y-2">
             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 flex items-center gap-1">
               <TrendingUp size={10} /> মাসিক আয়
             </label>
             <input 
               type="number" 
               value={income}
               onChange={(e) => setIncome(e.target.value)}
               className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-800 rounded-2xl px-5 py-4 outline-none font-black text-slate-700 dark:text-emerald-400"
             />
           </div>
           <div className="space-y-2">
             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 flex items-center gap-1">
               <Wallet size={10} /> মাসিক বাজেট
             </label>
             <input 
               type="number" 
               value={budget}
               onChange={(e) => setBudget(e.target.value)}
               className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-800 rounded-2xl px-5 py-4 outline-none font-black text-slate-700 dark:text-rose-400"
             />
           </div>
        </div>

        <div className="space-y-2">
           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">মুদ্রা (Currency)</label>
           <select 
             value={currency}
             onChange={(e) => setCurrency(e.target.value)}
             className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-800 rounded-2xl px-5 py-4 outline-none font-black text-slate-700 dark:text-slate-200"
           >
             {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
           </select>
        </div>

        <CategoryManager categories={categories} onUpdate={setCategories} />

        <button 
          onClick={handleSave}
          disabled={saved}
          className={`w-full py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-2 ${saved ? 'bg-emerald-500 text-white' : 'bg-slate-900 dark:bg-indigo-600 text-white hover:bg-black shadow-xl shadow-slate-200 dark:shadow-none'}`}
        >
          {saved ? <CheckCircle size={18} /> : <Save size={18} />}
          {saved ? 'সংরক্ষিত' : 'সব আপডেট সেভ করুন'}
        </button>
      </div>
      
      <div className="flex gap-4">
        <button onClick={onExport} className="flex-1 py-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-[10px] font-black uppercase text-slate-500">ব্যাকআপ</button>
        <button onClick={onAbout} className="flex-1 py-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-[10px] font-black uppercase text-slate-500">অ্যাপ সম্পর্কে</button>
      </div>
    </div>
  );
};

export default ProfileSettings;
