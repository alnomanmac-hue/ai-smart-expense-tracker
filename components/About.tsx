
import React from 'react';
import { ChevronLeft, Facebook, Heart, Sparkles, Zap, MessageCircle, Globe, User } from 'lucide-react';

interface AboutProps {
  onBack: () => void;
}

const About: React.FC<AboutProps> = ({ onBack }) => {
  return (
    <div className="space-y-8 animate-subtle pb-10">
      <div className="flex items-center gap-4">
        <button 
          onClick={onBack}
          className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
        >
          <ChevronLeft size={20} />
        </button>
        <div>
           <h2 className="text-xl font-black text-slate-800 dark:text-white">অ্যাপ সম্পর্কে</h2>
           <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">পেছনের গল্প</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-3 text-indigo-600 dark:text-indigo-400">
            <Zap size={24} fill="currentColor" />
            <h3 className="text-2xl font-black tracking-tight">অর্থলিপি v4.5.0</h3>
          </div>
          
          <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
            অর্থলিপি একটি আধুনিক AI চালিত খরচ ট্র্যাকার। এটি আপনার প্রতিদিনের অগোছালো খরচের হিসাবকে বুদ্ধিমত্তার সাথে সাজিয়ে দেয় এবং আপনাকে আরও ভালো আর্থিক সিদ্ধান্ত নিতে সাহায্য করে।
          </p>

          <div className="pt-6 border-t border-slate-50 dark:border-slate-800 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                <User size={20} className="text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h4 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">ডেভেলপার</h4>
                <p className="text-sm font-black text-slate-800 dark:text-white">আব্দুল্লাহ আল-নোমান</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Sparkles size={20} />
              </div>
              <div>
                <h4 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">সহযোগিতায়</h4>
                <p className="text-sm font-black text-slate-800 dark:text-white">Gemini AI (Google)</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-50 dark:bg-indigo-900/10 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-2">আমার সাথে যোগাযোগ</h3>
        
        <div className="grid grid-cols-1 gap-3">
          <a 
            href="https://www.facebook.com/1xNoman"
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full p-6 bg-[#1877F2] text-white rounded-[2rem] flex items-center justify-between shadow-xl shadow-blue-100 dark:shadow-none hover:-translate-y-1 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-2 rounded-xl">
                <Facebook size={24} />
              </div>
              <span className="font-black text-sm">ফেইসবুকে আমি</span>
            </div>
            <Globe size={20} className="opacity-50 group-hover:rotate-12 transition-transform" />
          </a>

          <a 
            href="https://wa.me/8801580369537"
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full p-6 bg-[#25D366] text-white rounded-[2rem] flex items-center justify-between shadow-xl shadow-emerald-100 dark:shadow-none hover:-translate-y-1 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-2 rounded-xl">
                <MessageCircle size={24} />
              </div>
              <span className="font-black text-sm">হোয়াটস্যঅ্যাপ নম্বর</span>
            </div>
            <span className="text-[10px] font-black bg-white/20 px-3 py-1 rounded-full">01580369537</span>
          </a>
        </div>

        <div className="bg-slate-900 dark:bg-indigo-950 rounded-[2rem] p-8 text-white mt-4 border border-indigo-900/30">
           <div className="flex items-center gap-2 mb-4">
              <Heart size={16} className="text-rose-400" />
              <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-300">ভবিষ্যত পরিকল্পনা</h4>
           </div>
           <ul className="space-y-3">
              <li className="flex items-start gap-3 text-xs font-medium text-slate-400 dark:text-slate-300">
                 <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1 shrink-0" />
                 ভয়েস কমান্ডের মাধ্যমে খরচ এন্ট্রি
              </li>
              <li className="flex items-start gap-3 text-xs font-medium text-slate-400 dark:text-slate-300">
                 <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1 shrink-0" />
                 মাসিক খরচের ওপর ভিত্তি করে অটো-বাজেট প্ল্যানিং
              </li>
              <li className="flex items-start gap-3 text-xs font-medium text-slate-400 dark:text-slate-300">
                 <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1 shrink-0" />
                 ফ্যামিলি শেয়ারিং মোড
              </li>
           </ul>
        </div>
      </div>

      <p className="text-center text-[9px] font-black text-slate-300 dark:text-slate-700 uppercase tracking-[0.3em] pt-4 flex flex-col gap-2">
        <span>Designed & Developed by Abdullah Al-Noman</span>
        <span>Made with Love & AI • 2025</span>
      </p>
    </div>
  );
};

export default About;
