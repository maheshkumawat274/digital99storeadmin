
import React, { useState } from 'react';
import { 
  Save, 
  Type, 
  FileText, 
  CheckCircle2, 
  Star, 
  Plus, 
  Trash2, 
  Shield, 
  Zap, 
  Lock, 
  Award, 
  Users, 
  Clock,
  Settings,
  // Added Layout to the imports
  Layout
} from 'lucide-react';
import { StoreWhyChooseConfig, WhyChooseCard } from '../../types/types';

// Available icons for selection
const ICON_OPTIONS = [
  { name: 'Shield', icon: Shield },
  { name: 'Zap', icon: Zap },
  { name: 'Lock', icon: Lock },
  { name: 'Award', icon: Award },
  { name: 'Users', icon: Users },
  { name: 'Clock', icon: Clock },
  { name: 'Star', icon: Star },
  { name: 'Settings', icon: Settings },
];

interface WhyChooseSettingsProps {
  config: StoreWhyChooseConfig;
  onSave: (config: StoreWhyChooseConfig) => void;
}

const WhyChooseSettings: React.FC<WhyChooseSettingsProps> = ({ config, onSave }) => {
  const [formData, setFormData] = useState<StoreWhyChooseConfig>(config);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate API delay
    setTimeout(() => {
      onSave(formData);
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 600);
  };

  const addCard = () => {
    const newCard: WhyChooseCard = {
      id: Date.now().toString(),
      title: "New Feature Title",
      description: "Explain why this feature is valuable to your customers.",
      icon: "Shield"
    };
    setFormData({ ...formData, cards: [...formData.cards, newCard] });
  };

  const removeCard = (id: string) => {
    setFormData({ ...formData, cards: formData.cards.filter(c => c.id !== id) });
  };

  const updateCard = (id: string, field: keyof WhyChooseCard, value: string) => {
    setFormData({
      ...formData,
      cards: formData.cards.map(c => c.id === id ? { ...c, [field]: value } : c)
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-white">"Why Choose Us" Editor</h1>
          <p className="text-slate-500 dark:text-zinc-400">Configure the trust factors and unique benefits of your store.</p>
        </div>
        <div className="flex items-center gap-3">
           <button
            type="button"
            onClick={addCard}
            className="flex items-center gap-2 px-6 py-2.5 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-200 font-bold rounded-xl shadow-sm hover:bg-slate-50 dark:hover:bg-zinc-700 transition-all active:scale-95"
          >
            <Plus className="w-5 h-5 text-primary-500" /> Add Card
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSaving}
            className="flex items-center gap-2 px-8 py-2.5 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-500/30 hover:bg-primary-700 active:scale-95 transition-all disabled:opacity-50"
          >
            {isSaving ? "Saving..." : <><Save className="w-5 h-5" /> Save Changes</>}
          </button>
        </div>
      </div>

      {showSuccess && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-2xl flex items-center gap-3 text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="w-5 h-5" />
          <span className="font-bold text-sm">Trust section configuration has been updated!</span>
        </div>
      )}

      {/* Main Section Header Settings */}
      <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-sm space-y-6">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Layout className="w-4 h-4" /> Section Header Configuration
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest">Section Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm dark:text-zinc-300 focus:ring-2 focus:ring-primary-500/20 font-bold"
              placeholder="e.g. Why People Trust Us"
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest">Section Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={2}
              className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm dark:text-zinc-300 focus:ring-2 focus:ring-primary-500/20 resize-none"
              placeholder="Short introductory text for this section..."
            />
          </div>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {formData.cards.map((card) => (
          <div key={card.id} className="group bg-white dark:bg-zinc-900 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col relative overflow-hidden">
            <div className="p-6 space-y-6 flex-1">
              <div className="flex items-start justify-between">
                <div className="space-y-4 w-full">
                  <div className="flex flex-wrap gap-2">
                    {ICON_OPTIONS.map((opt) => (
                      <button
                        key={opt.name}
                        type="button"
                        onClick={() => updateCard(card.id, 'icon', opt.name)}
                        className={`p-2 rounded-lg transition-all ${card.icon === opt.name ? 'bg-primary-500 text-white shadow-md' : 'bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-zinc-500 hover:text-primary-500'}`}
                        title={opt.name}
                      >
                        <opt.icon className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                  <div className="h-px bg-slate-100 dark:bg-zinc-800" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Card Title</label>
                  <input 
                    type="text" 
                    value={card.title}
                    onChange={(e) => updateCard(card.id, 'title', e.target.value)}
                    className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-2 text-sm font-bold dark:text-white focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Card Description</label>
                  <textarea 
                    value={card.description}
                    onChange={(e) => updateCard(card.id, 'description', e.target.value)}
                    rows={3}
                    className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-2 text-xs text-slate-600 dark:text-zinc-400 focus:ring-2 focus:ring-primary-500/20 resize-none"
                  />
                </div>
              </div>
            </div>

            <button 
              type="button"
              onClick={() => { if(confirm('Delete this card?')) removeCard(card.id); }}
              className="absolute top-2 right-2 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-full transition-all opacity-0 group-hover:opacity-100"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}

        {/* Add Card Placeholder */}
        <button
          type="button"
          onClick={addCard}
          className="border-2 border-dashed border-slate-200 dark:border-zinc-800 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 text-slate-400 hover:border-primary-500 hover:text-primary-500 hover:bg-primary-50/5 dark:hover:bg-primary-950/5 transition-all group min-h-[300px]"
        >
          <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-zinc-800 flex items-center justify-center group-hover:bg-primary-100 dark:group-hover:bg-primary-950/30 transition-colors">
            <Plus className="w-6 h-6" />
          </div>
          <span className="font-bold text-sm">Add New Trust Factor</span>
        </button>
      </div>

      {/* Preview Section */}
      <div className="bg-slate-100 dark:bg-zinc-800/20 border-2 border-dashed border-slate-300 dark:border-zinc-700 rounded-3xl p-10 mt-12">
        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-8 text-center">Live Site Preview</h4>
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl font-black dark:text-white">{formData.title}</h2>
          <p className="text-slate-500 dark:text-zinc-400 max-w-2xl mx-auto">{formData.description}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {formData.cards.map((c) => {
            const IconComp = ICON_OPTIONS.find(o => o.name === c.icon)?.icon || Shield;
            return (
              <div key={c.id} className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-zinc-800 text-center space-y-4 transform hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <IconComp className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold dark:text-white">{c.title}</h3>
                <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">{c.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WhyChooseSettings;
