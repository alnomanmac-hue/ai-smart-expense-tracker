
import React, { useState, useEffect } from 'react';
import { LayoutGrid, PieChart as ChartIcon, User as UserIcon, PlusCircle, BrainCircuit, Sparkles, Moon, Sun, FileText } from 'lucide-react';
import { Transaction, UserProfile } from './types';
import { DEFAULT_PROFILE } from './constants';
import Dashboard from './components/Dashboard';
import AddExpense from './components/AddExpense';
import ExpenseList from './components/ExpenseList';
import ProfileSettings from './components/ProfileSettings';
import AIInsights from './components/AIInsights';
import DetailedReport from './components/DetailedReport';
import About from './components/About';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'history' | 'add' | 'ai' | 'profile' | 'about' | 'report'>('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [loading, setLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('arthoLipi_theme');
    return (saved as 'light' | 'dark') || 'light';
  });

  useEffect(() => {
    const savedData = localStorage.getItem('arthoLipi_v5_data');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setTransactions(parsed.transactions || []);
      setProfile(parsed.profile || DEFAULT_PROFILE);
    }
    
    setTimeout(() => {
      setShowSplash(false);
      setLoading(false);
    }, 2000);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('arthoLipi_v5_data', JSON.stringify({ transactions, profile }));
    }
  }, [transactions, profile, loading]);

  useEffect(() => {
    localStorage.setItem('arthoLipi_theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const handleAddTransactions = (newItems: Partial<Transaction>[]) => {
    const newEntries: Transaction[] = newItems.map(item => ({
      id: crypto.randomUUID(),
      date: item.date || new Date().toISOString(),
      amount: item.amount || 0,
      category: item.category || 'Other',
      note: item.note || 'বিবরণ নেই',
      type: item.type || 'Expense'
    }));
    setTransactions(prev => [...newEntries, ...prev]);
    setActiveTab('dashboard');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard transactions={transactions} profile={profile} />;
      case 'history': return (
        <ExpenseList 
          expenses={transactions} 
          currency={profile.currency} 
          categories={profile.categories}
          onDelete={(id) => setTransactions(prev => prev.filter(t => t.id !== id))} 
          onEdit={(updated) => setTransactions(prev => prev.map(t => t.id === updated.id ? updated : t))}
        />
      );
      case 'add': return (
        <AddExpense onAdd={(items) => handleAddTransactions(items as any)} categories={profile.categories} />
      );
      case 'report': return <DetailedReport transactions={transactions} profile={profile} />;
      case 'ai': return <AIInsights expenses={transactions} profile={profile} />;
      case 'profile': return <ProfileSettings profile={profile} onSave={setProfile} onExport={() => {}} onImport={() => {}} onAbout={() => setActiveTab('about')} />;
      case 'about': return <About onBack={() => setActiveTab('profile')} />;
      default: return <Dashboard transactions={transactions} profile={profile} />;
    }
  };

  return (
    <div className="min-h-screen pb-32 max-w-2xl mx-auto px-5 pt-10 transition-colors">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">
            <span className="text-indigo-600">অর্থ</span>লিপি
          </h1>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">Smart Cash Flow</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button onClick={() => setActiveTab('report')} className={`p-3 rounded-2xl border ${activeTab === 'report' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'}`}>
            <FileText size={18} />
          </button>
          <div className="w-10 h-10 rounded-full border-2 border-indigo-600 p-0.5">
             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.name}`} className="rounded-full bg-slate-100" alt="Avatar" />
          </div>
        </div>
      </header>

      <main className="animate-subtle">{renderContent()}</main>

      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-sm:w-[95%] max-w-sm nav-blur border border-white/50 dark:border-slate-800/50 shadow-2xl rounded-[2.5rem] px-6 py-4 flex justify-between items-center z-50">
        <NavButton active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<LayoutGrid size={20} />} />
        <NavButton active={activeTab === 'history'} onClick={() => setActiveTab('history')} icon={<ChartIcon size={20} />} />
        <button onClick={() => setActiveTab('add')} className="relative -top-8 bg-indigo-600 text-white p-5 rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all">
          <PlusCircle size={28} />
        </button>
        <NavButton active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} icon={<BrainCircuit size={20} />} />
        <NavButton active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon={<UserIcon size={20} />} />
      </nav>
    </div>
  );
};

const NavButton = ({ active, onClick, icon }: { active: boolean, onClick: () => void, icon: React.ReactNode }) => (
  <button onClick={onClick} className={`p-3 rounded-2xl transition-all ${active ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}>
    {icon}
  </button>
);

export default App;
