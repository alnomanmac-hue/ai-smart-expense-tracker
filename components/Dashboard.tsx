
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Transaction, UserProfile } from '../types';
import { Wallet, TrendingUp, ArrowUpCircle, ArrowDownCircle, Zap, PieChart } from 'lucide-react';

interface DashboardProps {
  transactions: Transaction[];
  profile: UserProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ transactions, profile }) => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const monthly = transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalExpense = monthly.filter(t => t.type === 'Expense').reduce((sum, t) => sum + t.amount, 0);
  const totalIncome = monthly.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
  const savings = totalIncome - totalExpense;
  const budgetProgress = (totalExpense / profile.monthlyBudget) * 100;

  // Income source data
  const incomeSources = monthly
    .filter(t => t.type === 'Income')
    .reduce((acc: any[], t) => {
      const existing = acc.find(item => item.name === t.category);
      if (existing) existing.value += t.amount;
      else acc.push({ name: t.category, value: t.amount });
      return acc;
    }, []);

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const dayExp = transactions
      .filter(t => t.date.startsWith(dateStr) && t.type === 'Expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const dayInc = transactions
      .filter(t => t.date.startsWith(dateStr) && t.type === 'Income')
      .reduce((sum, t) => sum + t.amount, 0);
    return { 
      name: d.toLocaleDateString('bn-BD', { day: 'numeric', month: 'short' }), 
      expense: dayExp,
      income: dayInc
    };
  });

  return (
    <div className="space-y-6">
      {/* Smart Balance Card */}
      <div className="bg-slate-900 dark:bg-indigo-950 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-center opacity-70 mb-2">
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">অবশিষ্ট সঞ্চয়</span>
            <Wallet size={20} />
          </div>
          <h2 className="text-4xl font-black tracking-tighter">
            {profile.currency}{savings.toLocaleString()}
          </h2>
          
          <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/10">
            <div>
              <p className="text-[10px] font-bold text-emerald-400 uppercase mb-1">মোট আয়</p>
              <p className="text-xl font-black flex items-center gap-2">
                <ArrowUpCircle size={16} /> {profile.currency}{totalIncome.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-rose-400 uppercase mb-1">মোট ব্যয়</p>
              <p className="text-xl font-black flex items-center gap-2">
                <ArrowDownCircle size={16} /> {profile.currency}{totalExpense.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* Main Cashflow Trend Chart */}
      <div className="glass-card rounded-[2.5rem] p-8 animate-subtle">
        <div className="flex justify-between items-center mb-8">
           <h3 className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">লেনদেনের প্রবাহ</h3>
           <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full">
             <TrendingUp size={12} /> গত ৭ দিন
           </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={last7Days}>
              <defs>
                <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorInc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold'}} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorExp)" />
              <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorInc)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Income Source Breakdown */}
      <div className="glass-card rounded-[2.5rem] p-8 animate-subtle">
        <div className="flex justify-between items-center mb-6">
           <h3 className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">আয়ের খাতসমূহ</h3>
           <PieChart size={16} className="text-emerald-500" />
        </div>
        {incomeSources.length > 0 ? (
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={incomeSources} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 10, fontWeight: 'bold'}} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={20}>
                  {incomeSources.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={['#10b981', '#34d399', '#6ee7b7', '#a7f3d0'][index % 4]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-center text-xs text-slate-400 py-10 font-bold">এখনো আয়ের কোনো উৎস যোগ করা হয়নি।</p>
        )}
      </div>

      {/* Quick Insights Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-indigo-50 dark:border-slate-800 shadow-sm flex flex-col justify-between group hover:border-indigo-500 transition-colors">
          <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 mb-2">
            <Zap size={16} className="text-amber-500" />
            <span className="text-[10px] font-black uppercase tracking-wider">বাজেট ব্যবহার</span>
          </div>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-black text-slate-800 dark:text-white">{Math.round(budgetProgress)}%</p>
            <span className="text-[10px] font-bold text-slate-400">ব্যবহৃত</span>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-indigo-50 dark:border-slate-800 shadow-sm flex flex-col justify-between group hover:border-emerald-500 transition-colors">
          <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 mb-2">
            <TrendingUp size={16} className="text-emerald-500" />
            <span className="text-[10px] font-black uppercase tracking-wider">সঞ্চয় হার</span>
          </div>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-black text-slate-800 dark:text-white">
              {totalIncome > 0 ? Math.round((savings / totalIncome) * 100) : 0}%
            </p>
            <span className="text-[10px] font-bold text-slate-400">সাশ্রয়</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
