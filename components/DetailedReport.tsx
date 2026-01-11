
import React from 'react';
import { Transaction, UserProfile } from '../types';
import { Printer, Download, ArrowUpCircle, ArrowDownCircle, FileText } from 'lucide-react';

interface DetailedReportProps {
  transactions: Transaction[];
  profile: UserProfile;
}

const DetailedReport: React.FC<DetailedReportProps> = ({ transactions, profile }) => {
  const currentMonth = new Date().toLocaleDateString('bn-BD', { month: 'long', year: 'numeric' });
  
  const totalExpense = transactions.filter(t => t.type === 'Expense').reduce((sum, t) => sum + t.amount, 0);
  const totalIncome = transactions.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
  const netSavings = totalIncome - totalExpense;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-subtle pb-10">
      <div className="flex justify-between items-center no-print">
        <h2 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2">
          <FileText size={24} className="text-indigo-600" />
          আর্থিক রিপোর্ট
        </h2>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 bg-slate-900 dark:bg-indigo-600 text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          <Printer size={16} /> রিপোর্ট ডাউনলোড (PDF)
        </button>
      </div>

      <div id="printable-report" className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-sm print:shadow-none print:border-none">
        <div className="flex justify-between items-start border-b border-slate-100 pb-8 mb-8">
           <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">মাসিক আর্থিক বিবরণী</h1>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{currentMonth}</p>
           </div>
           <div className="text-right">
              <h2 className="text-lg font-black text-indigo-600">অর্থলিপি AI</h2>
              <p className="text-[10px] font-bold text-slate-400">User: {profile.name}</p>
           </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-12">
           <div className="p-6 bg-emerald-50 dark:bg-emerald-900/10 rounded-3xl text-center">
              <ArrowUpCircle size={24} className="text-emerald-500 mx-auto mb-2" />
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">মোট আয়</p>
              <h3 className="text-xl font-black text-emerald-600">{profile.currency}{totalIncome.toLocaleString()}</h3>
           </div>
           <div className="p-6 bg-rose-50 dark:bg-rose-900/10 rounded-3xl text-center">
              <ArrowDownCircle size={24} className="text-rose-500 mx-auto mb-2" />
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">মোট ব্যয়</p>
              <h3 className="text-xl font-black text-rose-600">{profile.currency}{totalExpense.toLocaleString()}</h3>
           </div>
           <div className="p-6 bg-indigo-50 dark:bg-indigo-900/10 rounded-3xl text-center">
              <FileText size={24} className="text-indigo-500 mx-auto mb-2" />
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">নেট সঞ্চয়</p>
              <h3 className="text-xl font-black text-indigo-600">{profile.currency}{netSavings.toLocaleString()}</h3>
           </div>
        </div>

        <div className="space-y-6">
           <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest border-b pb-2">লেনদেনের বিস্তারিত</h4>
           <table className="w-full text-left">
              <thead>
                 <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <th className="pb-4">তারিখ</th>
                    <th className="pb-4">বিবরণ</th>
                    <th className="pb-4">ধরণ</th>
                    <th className="pb-4 text-right">পরিমাণ</th>
                 </tr>
              </thead>
              <tbody className="text-sm font-medium text-slate-700 dark:text-slate-300">
                 {transactions.slice(0, 50).map((t, i) => (
                    <tr key={i} className="border-b border-slate-50 dark:border-slate-800/50">
                       <td className="py-3 text-[10px]">{new Date(t.date).toLocaleDateString('bn-BD')}</td>
                       <td className="py-3">{t.note}</td>
                       <td className="py-3">
                          <span className={`text-[9px] px-2 py-0.5 rounded-full ${t.type === 'Income' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                             {t.type === 'Income' ? 'আয়' : 'ব্যয়'}
                          </span>
                       </td>
                       <td className={`py-3 text-right font-black ${t.type === 'Income' ? 'text-emerald-500' : 'text-slate-900 dark:text-white'}`}>
                          {t.type === 'Income' ? '+' : '-'}{profile.currency}{t.amount.toLocaleString()}
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-50 text-center text-[10px] text-slate-300 italic">
           অর্থলিপি AI দ্বারা জেনারেটেড • তারিখ: {new Date().toLocaleDateString('bn-BD')}
        </div>
      </div>

      <style>{`
        @media print {
          body * { visibility: hidden; }
          #printable-report, #printable-report * { visibility: visible; }
          #printable-report { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default DetailedReport;
