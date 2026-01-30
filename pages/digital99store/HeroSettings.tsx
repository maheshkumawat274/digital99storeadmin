
import React, { useState } from 'react';
import { Save, Type, FileText, Layout, CheckCircle2, List } from 'lucide-react';
import { StoreHeroConfig } from '../../types/types';

interface HeroSettingsProps {
  config: StoreHeroConfig;
  onSave: (config: StoreHeroConfig) => void;
}

const HeroSettings: React.FC<HeroSettingsProps> = ({ config, onSave }) => {
  const [formData, setFormData] = useState<StoreHeroConfig>(config);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      onSave(formData);
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 800);
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData({ ...formData, features: newFeatures });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight dark:text-white">Hero Section Settings</h1>
        <p className="text-slate-500 dark:text-zinc-400">Customize the top section of your digital store landing page.</p>
      </div>

      {showSuccess && (
        <div className="p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 rounded-2xl flex items-center gap-3 text-green-700 dark:text-green-400 animate-in zoom-in duration-300">
          <CheckCircle2 className="w-5 h-5" />
          <span className="font-bold text-sm">Hero section updated successfully!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-sm space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <Layout className="w-4 h-4" /> Top Accent Text
              </label>
              <input
                type="text"
                value={formData.topText}
                onChange={(e) => setFormData({ ...formData, topText: e.target.value })}
                className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm dark:text-zinc-300 focus:ring-2 focus:ring-primary-500/20"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <Type className="w-4 h-4" /> Main Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm dark:text-zinc-300 focus:ring-2 focus:ring-primary-500/20"
                required
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <FileText className="w-4 h-4" /> Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm dark:text-zinc-300 focus:ring-2 focus:ring-primary-500/20 resize-none"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <Layout className="w-4 h-4" /> Primary CTA Button
              </label>
              <input
                type="text"
                value={formData.btnText}
                onChange={(e) => setFormData({ ...formData, btnText: e.target.value })}
                className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm dark:text-zinc-300 focus:ring-2 focus:ring-primary-500/20"
                required
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest flex items-center gap-2">
              <List className="w-4 h-4" /> Feature Highlights (Max 4)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {formData.features.map((feature, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 font-bold text-xs">{idx + 1}.</div>
                  <input
                    type="text"
                    value={feature}
                    onChange={(e) => handleFeatureChange(idx, e.target.value)}
                    className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl pl-10 pr-4 py-3 text-sm dark:text-zinc-300 focus:ring-2 focus:ring-primary-500/20"
                    placeholder={`Feature ${idx + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-zinc-800 flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center gap-2 px-8 py-3 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-500/30 hover:bg-primary-700 active:scale-95 transition-all disabled:opacity-50"
            >
              {isSaving ? "Saving..." : <><Save className="w-5 h-5" /> Update Hero Section</>}
            </button>
          </div>
        </div>
      </form>
      
      {/* Preview */}
      <div className="bg-slate-100 dark:bg-zinc-800/20 border-2 border-dashed border-slate-300 dark:border-zinc-700 rounded-3xl p-8">
        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6 text-center">Hero Section Live Preview</h4>
        <div className="bg-white dark:bg-zinc-900 p-10 rounded-3xl shadow-2xl text-center space-y-6">
          <span className="px-4 py-1.5 bg-primary-100 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 rounded-full text-xs font-black uppercase tracking-widest">{formData.topText}</span>
          <h2 className="text-4xl font-black dark:text-white leading-tight">{formData.title}</h2>
          <p className="text-slate-500 dark:text-zinc-400 max-w-xl mx-auto">{formData.description}</p>
          <div className="flex flex-wrap justify-center gap-6 mt-4">
             {formData.features.map((f, i) => (
               <div key={i} className="flex items-center gap-2 text-sm font-bold dark:text-zinc-300">
                 <CheckCircle2 className="w-4 h-4 text-primary-500" /> {f}
               </div>
             ))}
          </div>
          <button className="px-8 py-4 bg-primary-600 text-white font-bold rounded-full shadow-xl shadow-primary-500/30">{formData.btnText}</button>
        </div>
      </div>
    </div>
  );
};

export default HeroSettings;
