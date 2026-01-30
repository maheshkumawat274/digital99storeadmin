
import React, { useState } from 'react';
import { Save, Type, FileText, Layout, CheckCircle2 } from 'lucide-react';
import { StoreBrowseConfig } from '../../types/types';

interface BrowseSettingsProps {
  config: StoreBrowseConfig;
  onSave: (config: StoreBrowseConfig) => void;
}

const BrowseSettings: React.FC<BrowseSettingsProps> = ({ config, onSave }) => {
  const [formData, setFormData] = useState<StoreBrowseConfig>(config);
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

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight dark:text-white">Browse Section Settings</h1>
        <p className="text-slate-500 dark:text-zinc-400">Manage titles and CTAs for your product browsing area.</p>
      </div>

      {showSuccess && (
        <div className="p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 rounded-2xl flex items-center gap-3 text-green-700 dark:text-green-400">
          <CheckCircle2 className="w-5 h-5" />
          <span className="font-bold text-sm">Browse section updated!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-sm space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest flex items-center gap-2">
              <Type className="w-4 h-4" /> Section Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm dark:text-zinc-300 focus:ring-2 focus:ring-primary-500/20"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest flex items-center gap-2">
              <Layout className="w-4 h-4" /> Button Text
            </label>
            <input
              type="text"
              value={formData.btnText}
              onChange={(e) => setFormData({ ...formData, btnText: e.target.value })}
              className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm dark:text-zinc-300 focus:ring-2 focus:ring-primary-500/20"
              required
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest flex items-center gap-2">
              <FileText className="w-4 h-4" /> Section Sub-description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm dark:text-zinc-300 focus:ring-2 focus:ring-primary-500/20 resize-none"
              required
            />
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 dark:border-zinc-800 flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="flex items-center gap-2 px-8 py-3 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-500/30 hover:bg-primary-700 active:scale-95 transition-all disabled:opacity-50"
          >
            {isSaving ? "Saving..." : <><Save className="w-5 h-5" /> Save Browse Config</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BrowseSettings;
