
import React, { useState } from 'react';
import { CustomCategory } from '../types';
import { ICON_LIBRARY } from '../constants';
import { Plus, Trash2, Check, X } from 'lucide-react';

interface CategoryManagerProps {
  categories: CustomCategory[];
  onUpdate: (categories: CustomCategory[]) => void;
}

const CategoryManager: React.FC<CategoryManagerProps> = ({ categories, onUpdate }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newIcon, setNewIcon] = useState('LayoutGrid');
  const [newColor, setNewColor] = useState('#6366f1');

  const addCategory = () => {
    if (!newLabel.trim()) return;
    const newCat: CustomCategory = {
      id: crypto.randomUUID(),
      label: newLabel,
      iconName: newIcon,
      color: newColor
    };
    onUpdate([...categories, newCat]);
    setNewLabel('');
    setShowAdd(false);
  };

  const removeCategory = (id: string) => {
    onUpdate(categories.filter(c => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h4 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">আমার ক্যাটাগরিগুলো</h4>
        <button 
          onClick={() => setShowAdd(true)}
          className="p-2 bg-indigo-600 text-white rounded-xl shadow-lg hover:scale-110 transition-transform"
        >
          <Plus size={16} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {categories.map(cat => {
          const Icon = ICON_LIBRARY[cat.iconName] || ICON_LIBRARY.LayoutGrid;
          return (
            <div key={cat.id} className="p-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-50 dark:border-slate-800 flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl" style={{ backgroundColor: `${cat.color}20`, color: cat.color }}>
                  <Icon size={16} />
                </div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{cat.label}</span>
              </div>
              <button 
                onClick={() => removeCategory(cat.id)}
                className="p-1.5 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all"
              >
                <Trash2 size={14} />
              </button>
            </div>
          );
        })}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAdd(false)}></div>
          <div className="relative w-full max-w-sm glass-card rounded-[2.5rem] p-8 animate-subtle shadow-2xl">
            <h4 className="text-lg font-black text-slate-800 dark:text-white mb-6">নতুন ক্যাটাগরি</h4>
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="ক্যাটাগরির নাম (যেমন: ধোপা)"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-800 rounded-2xl px-5 py-3 outline-none focus:border-indigo-500"
              />
              <div className="grid grid-cols-5 gap-2">
                {Object.keys(ICON_LIBRARY).slice(0, 10).map(icon => {
                  const Icon = ICON_LIBRARY[icon];
                  return (
                    <button 
                      key={icon}
                      onClick={() => setNewIcon(icon)}
                      className={`p-3 rounded-xl flex items-center justify-center ${newIcon === icon ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}
                    >
                      <Icon size={16} />
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-2">
                {['#f97316', '#0ea5e9', '#f43f5e', '#10b981', '#6366f1', '#a855f7'].map(color => (
                  <button 
                    key={color}
                    onClick={() => setNewColor(color)}
                    className={`w-8 h-8 rounded-full border-4 ${newColor === color ? 'border-white dark:border-slate-700' : 'border-transparent'}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={() => setShowAdd(false)} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 rounded-2xl text-[10px] font-black uppercase text-slate-500">বাতিল</button>
                <button onClick={addCategory} className="flex-1 py-3 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase shadow-lg shadow-indigo-100">যোগ করুন</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryManager;
