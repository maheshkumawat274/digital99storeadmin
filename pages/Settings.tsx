
import React, { useState } from 'react';
import { 
  Save, 
  MapPin, 
  Phone, 
  Mail, 
  Type,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { AppSettings } from '../types/types';

interface SettingsProps {
  settings: AppSettings;
  onSave: (newSettings: AppSettings) => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onSave }) => {
  const [formData, setFormData] = useState<AppSettings>(settings);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      onSave(formData);
      setIsSaving(false);
      setMessage({ type: 'success', text: 'Settings updated successfully!' });
      setTimeout(() => setMessage(null), 3000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight dark:text-white">Contact Settings</h1>
        <p className="text-slate-500 dark:text-zinc-400">Update your public contact information shown on the website.</p>
      </div>

      {message && (
        <div className={`p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 ${
          message.type === 'success' 
            ? 'bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400 border border-green-200 dark:border-green-900/50' 
            : 'bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border border-red-200 dark:border-red-900/50'
        }`}>
          {message.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <span className="font-medium">{message.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-sm space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Title */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-2">
                <Type className="w-4 h-4 text-slate-400" />
                Contact Section Title
              </label>
              <input
                type="text"
                name="contactTitle"
                value={formData.contactTitle}
                onChange={handleChange}
                placeholder="e.g., Get in Touch"
                className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm dark:text-zinc-300 placeholder-slate-400 focus:ring-2 focus:ring-primary-500/20"
                required
              />
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold px-1">Main heading of your contact page</p>
            </div>

            {/* Email Address */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400" />
                Support Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="support@company.com"
                className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm dark:text-zinc-300 placeholder-slate-400 focus:ring-2 focus:ring-primary-500/20"
                required
              />
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold px-1">Primary email for customer inquiries</p>
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400" />
                Contact Phone Number
              </label>
              <input
                type="text"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm dark:text-zinc-300 placeholder-slate-400 focus:ring-2 focus:ring-primary-500/20"
                required
              />
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold px-1">Official business phone line</p>
            </div>

            {/* Physical Address */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                Office Address
              </label>
              <textarea
                name="address"
                rows={3}
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Corporate Street, Building 4..."
                className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm dark:text-zinc-300 placeholder-slate-400 focus:ring-2 focus:ring-primary-500/20 resize-none"
                required
              />
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold px-1">Full physical headquarters address</p>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-zinc-800 flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className={`flex items-center gap-2 px-8 py-3 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-500/30 hover:bg-primary-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Saving Changes...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Save Settings
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Preview Section */}
      <div className="bg-slate-100 dark:bg-zinc-800/30 rounded-2xl p-8 border border-dashed border-slate-300 dark:border-zinc-700">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-6 text-center">Live Preview (Widget)</h3>
        <div className="max-w-sm mx-auto bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-xl border border-slate-200 dark:border-zinc-800">
          <h4 className="text-xl font-bold dark:text-white mb-4">{formData.contactTitle}</h4>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary-50 dark:bg-primary-950/30 rounded-full flex items-center justify-center text-primary-600 flex-shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Call us</div>
                <div className="text-sm font-semibold dark:text-white">{formData.phoneNumber}</div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary-50 dark:bg-primary-950/30 rounded-full flex items-center justify-center text-primary-600 flex-shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Email us</div>
                <div className="text-sm font-semibold dark:text-white">{formData.email}</div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary-50 dark:bg-primary-950/30 rounded-full flex items-center justify-center text-primary-600 flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Visit us</div>
                <div className="text-sm font-semibold dark:text-white">{formData.address}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
