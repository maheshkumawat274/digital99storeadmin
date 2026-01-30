
import React, { useState } from 'react';
import { 
  Save, 
  ImageIcon, 
  Trash2, 
  Edit3, 
  Phone, 
  Mail, 
  MapPin, 
  Type, 
  Share2, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  Plus, 
  Smartphone,
  Layout,
  Globe,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
  MessageCircle,
  Send,
  AtSign,
  Pin,
  FileText,
  Clock,
  X
} from 'lucide-react';
import { StoreSiteSettings, SocialMediaLink, EmailTemplate } from '../../types/types';

interface StoreSettingsProps {
  settings: StoreSiteSettings;
  onSave: (settings: StoreSiteSettings) => void;
}

const StoreSettings: React.FC<StoreSettingsProps> = ({ settings, onSave }) => {
  const [formData, setFormData] = useState<StoreSiteSettings>(settings);
  const [activeTab, setActiveTab] = useState<'header' | 'footer' | 'contact' | 'emails'>('header');
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const SOCIAL_PLATFORMS = [
    { name: 'Instagram', icon: Instagram },
    { name: 'Facebook', icon: Facebook },
    { name: 'X (Twitter)', icon: Twitter },
    { name: 'YouTube', icon: Youtube },
    { name: 'LinkedIn', icon: Linkedin },
    { name: 'WhatsApp', icon: MessageCircle },
    { name: 'Telegram', icon: Send },
    { name: 'Threads', icon: AtSign },
    { name: 'Pinterest', icon: Pin }
  ];

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      onSave(formData);
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 800);
  };

  const updateTemplate = (type: 'success' | 'failed' | 'pending', field: keyof EmailTemplate, value: string) => {
    setFormData({
      ...formData,
      emailTemplates: {
        ...formData.emailTemplates,
        [type]: { ...formData.emailTemplates[type], [field]: value }
      }
    });
  };

  const handleLogoUpload = (section: 'header' | 'footer', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (section === 'header') {
          setFormData({ ...formData, header: { ...formData.header, logoUrl: reader.result as string } });
        } else {
          setFormData({ ...formData, footer: { ...formData.footer, logoUrl: reader.result as string } });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const deleteLogo = (section: 'header') => {
    if (section === 'header') {
      setFormData({ ...formData, header: { ...formData.header, logoUrl: '' } });
    }
  };

  const toggleSocialVisibility = (section: 'footer' | 'contact', id: string) => {
    if (section === 'footer') {
      setFormData({
        ...formData,
        footer: {
          ...formData.footer,
          socials: formData.footer.socials.map(s => s.id === id ? { ...s, isVisible: !s.isVisible } : s)
        }
      });
    } else {
      setFormData({
        ...formData,
        contactPage: {
          ...formData.contactPage,
          socials: formData.contactPage.socials.map(s => s.id === id ? { ...s, isVisible: !s.isVisible } : s)
        }
      });
    }
  };

  const addSocial = (section: 'footer' | 'contact') => {
    const newSocial: SocialMediaLink = { id: Date.now().toString(), platform: 'Instagram', url: '', isVisible: true };
    if (section === 'footer') {
      setFormData({ ...formData, footer: { ...formData.footer, socials: [...formData.footer.socials, newSocial] } });
    } else {
      setFormData({ ...formData, contactPage: { ...formData.contactPage, socials: [...formData.contactPage.socials, newSocial] } });
    }
  };

  const removeSocial = (section: 'footer' | 'contact', id: string) => {
    if (section === 'footer') {
      setFormData({ ...formData, footer: { ...formData.footer, socials: formData.footer.socials.filter(s => s.id !== id) } });
    } else {
      setFormData({ ...formData, contactPage: { ...formData.contactPage, socials: formData.contactPage.socials.filter(s => s.id !== id) } });
    }
  };

  const renderSocialIcon = (platform: string) => {
    const p = SOCIAL_PLATFORMS.find(s => s.name === platform);
    if (!p) return <Share2 className="w-4 h-4" />;
    return <p.icon className="w-4 h-4" />;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-emerald-50 uppercase tracking-tighter">Store Config</h1>
          <p className="text-slate-500 dark:text-zinc-400 font-medium italic">Deploy global updates to Digital99Store identity and rules.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="bg-emerald-600 text-white px-10 py-4 rounded-2xl shadow-2xl shadow-emerald-500/30 font-black flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
        >
          {isSaving ? 'Processing...' : <><Save className="w-5 h-5" /> Push Changes Live</>}
        </button>
      </div>

      {showSuccess && (
        <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 p-4 rounded-2xl flex items-center gap-3 text-emerald-600 dark:text-emerald-400 font-bold animate-in slide-in-from-top-4">
          <CheckCircle2 className="w-5 h-5" /> All configuration layers updated successfully!
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100 dark:bg-zinc-800 rounded-2xl w-fit">
        {[
          { id: 'header', label: 'Identity & Brand', icon: Layout },
          { id: 'footer', label: 'Footer & Data', icon: Globe },
          { id: 'contact', label: 'Contact Interface', icon: Smartphone },
          { id: 'emails', label: 'Email Templates', icon: Send }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-black transition-all ${activeTab === tab.id ? 'bg-white dark:bg-zinc-900 shadow-sm text-emerald-600' : 'text-slate-500 hover:text-emerald-600 dark:hover:text-zinc-300'}`}
          >
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm overflow-hidden min-h-[500px]">
        
        {/* Header Tab */}
        {activeTab === 'header' && (
          <div className="p-10 space-y-10 animate-in slide-in-from-left-4 duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h3 className="text-xl font-black dark:text-white uppercase tracking-tight flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-emerald-500" /> Navbar Logo Asset
                </h3>
                <div className="p-8 border-2 border-dashed border-emerald-100 dark:border-zinc-800 rounded-3xl bg-slate-50 dark:bg-zinc-800/20 text-center">
                  {formData.header.logoUrl ? (
                    <div className="space-y-4">
                      <img src={formData.header.logoUrl} alt="Header Logo" className="h-12 mx-auto object-contain" />
                      <div className="flex justify-center gap-2">
                         <label className="cursor-pointer bg-white dark:bg-zinc-900 p-2 rounded-xl border border-slate-200 dark:border-zinc-700 shadow-sm hover:text-emerald-500 transition-all">
                           <Edit3 className="w-4 h-4" />
                           <input type="file" className="hidden" accept="image/*" onChange={(e) => handleLogoUpload('header', e)} />
                         </label>
                         <button onClick={() => deleteLogo('header')} className="bg-white dark:bg-zinc-900 p-2 rounded-xl border border-slate-200 dark:border-zinc-700 shadow-sm hover:text-rose-500 transition-all">
                           <Trash2 className="w-4 h-4" />
                         </button>
                      </div>
                    </div>
                  ) : (
                    <label className="cursor-pointer space-y-2 block">
                      <div className="w-16 h-16 bg-slate-200 dark:bg-zinc-800 rounded-2xl flex items-center justify-center mx-auto text-slate-400"><Plus className="w-8 h-8" /></div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Upload Brand Mark</p>
                      <input type="file" className="hidden" accept="image/*" onChange={(e) => handleLogoUpload('header', e)} />
                    </label>
                  )}
                </div>
              </div>
              <div className="space-y-6">
                 <h3 className="text-xl font-black dark:text-white uppercase tracking-tight flex items-center gap-2">
                  <Type className="w-5 h-5 text-emerald-500" /> Navbar CTA Text
                </h3>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Button Text</label>
                   <input 
                     type="text" 
                     value={formData.header.ctaText} 
                     onChange={(e) => setFormData({ ...formData, header: { ...formData.header, ctaText: e.target.value } })}
                     className="w-full bg-slate-50 dark:bg-zinc-800 rounded-2xl px-6 py-4 font-bold dark:text-white border-none focus:ring-4 focus:ring-emerald-500/10"
                   />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Tab */}
        {activeTab === 'footer' && (
          <div className="p-10 space-y-12 animate-in slide-in-from-left-4 duration-300">
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="space-y-4">
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Footer Logo</h3>
                <div className="p-6 bg-slate-50 dark:bg-zinc-800/30 rounded-3xl border border-slate-100 dark:border-zinc-800 text-center relative group">
                  <img src={formData.footer.logoUrl} className="h-10 mx-auto mb-4 object-contain" />
                  <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl flex items-center justify-center cursor-pointer">
                    <Edit3 className="w-6 h-6 text-white" />
                    <input type="file" className="hidden" accept="image/*" onChange={(e) => handleLogoUpload('footer', e)} />
                  </label>
                </div>
              </div>
              <div className="lg:col-span-2 space-y-4">
                 <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Store Description</h3>
                 <textarea 
                   rows={3}
                   value={formData.footer.description}
                   onChange={(e) => setFormData({ ...formData, footer: { ...formData.footer, description: e.target.value } })}
                   className="w-full bg-slate-50 dark:bg-zinc-800 rounded-3xl px-6 py-4 text-sm dark:text-zinc-300 border-none resize-none focus:ring-4 focus:ring-emerald-500/10"
                 />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                 <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Base Contact Data</h3>
                 <div className="space-y-4">
                    <div className="flex items-center gap-3 bg-slate-50 dark:bg-zinc-800 p-4 rounded-2xl border border-transparent focus-within:border-emerald-500/30 transition-all">
                      <Mail className="w-4 h-4 text-emerald-500" />
                      <input type="email" value={formData.footer.email} onChange={(e) => setFormData({...formData, footer: {...formData.footer, email: e.target.value}})} className="bg-transparent border-none p-0 flex-1 text-sm font-bold dark:text-white" />
                    </div>
                    <div className="flex items-center gap-3 bg-slate-50 dark:bg-zinc-800 p-4 rounded-2xl border border-transparent focus-within:border-emerald-500/30 transition-all">
                      <MapPin className="w-4 h-4 text-emerald-500" />
                      <input type="text" value={formData.footer.address} onChange={(e) => setFormData({...formData, footer: {...formData.footer, address: e.target.value}})} className="bg-transparent border-none p-0 flex-1 text-sm font-bold dark:text-white" />
                    </div>
                 </div>
              </div>
              <div className="space-y-6">
                 <div className="flex items-center justify-between">
                   <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Social Links</h3>
                   <button onClick={() => addSocial('footer')} className="text-emerald-600 font-black text-[10px] uppercase tracking-widest">+ Add Social</button>
                 </div>
                 <div className="space-y-3">
                    {formData.footer.socials.map(social => (
                      <div key={social.id} className="flex items-center gap-3 bg-slate-50 dark:bg-zinc-800 p-3 rounded-2xl border border-slate-100 dark:border-zinc-700">
                         {renderSocialIcon(social.platform)}
                         <select value={social.platform} onChange={(e) => setFormData({...formData, footer: {...formData.footer, socials: formData.footer.socials.map(s => s.id === social.id ? {...s, platform: e.target.value} : s)}})} className="bg-transparent border-none p-0 text-xs font-black dark:text-white w-24 outline-none">
                            {SOCIAL_PLATFORMS.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
                         </select>
                         <input type="text" value={social.url} onChange={(e) => setFormData({...formData, footer: {...formData.footer, socials: formData.footer.socials.map(s => s.id === social.id ? {...s, url: e.target.value} : s)}})} className="bg-transparent border-none p-0 flex-1 text-xs font-bold dark:text-white" placeholder="URL" />
                         <button onClick={() => toggleSocialVisibility('footer', social.id)} className="text-slate-400 hover:text-emerald-500">{social.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}</button>
                         <button onClick={() => removeSocial('footer', social.id)} className="text-rose-400 hover:text-rose-600 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          </div>
        )}

        {/* Contact Page Tab - Now supporting 2 Contact Numbers */}
        {activeTab === 'contact' && (
          <div className="p-10 space-y-12 animate-in slide-in-from-left-4 duration-300">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                   <h3 className="text-xl font-black dark:text-white uppercase tracking-tight flex items-center gap-2">
                     <Smartphone className="w-5 h-5 text-emerald-500" /> Store Contact Channels
                   </h3>
                   <div className="grid grid-cols-1 gap-6">
                      {/* Contact Line 1 */}
                      <div className="bg-slate-50 dark:bg-zinc-800 p-6 rounded-[2rem] border border-slate-100 dark:border-zinc-700 shadow-sm">
                         <div className="flex items-center justify-between mb-4">
                            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Support Line 01</p>
                            <input type="checkbox" checked={formData.contactPage.phone1.isVisible} onChange={(e) => setFormData({...formData, contactPage: {...formData.contactPage, phone1: {...formData.contactPage.phone1, isVisible: e.target.checked}}})} className="rounded text-emerald-500 focus:ring-emerald-500" />
                         </div>
                         <div className="space-y-3">
                            <input type="text" value={formData.contactPage.phone1.title} onChange={(e) => setFormData({...formData, contactPage: {...formData.contactPage, phone1: {...formData.contactPage.phone1, title: e.target.value}}})} className="w-full bg-white dark:bg-zinc-900 border-none rounded-xl px-4 py-2 text-xs font-black dark:text-white shadow-sm" placeholder="Title (e.g. Technical Help)" />
                            <input type="text" value={formData.contactPage.phone1.number} onChange={(e) => setFormData({...formData, contactPage: {...formData.contactPage, phone1: {...formData.contactPage.phone1, number: e.target.value}}})} className="w-full bg-white dark:bg-zinc-900 border-none rounded-xl px-4 py-3 text-sm font-bold dark:text-emerald-500 shadow-sm" placeholder="Phone Number" />
                         </div>
                      </div>

                      {/* Contact Line 2 - New Feature */}
                      <div className="bg-slate-50 dark:bg-zinc-800 p-6 rounded-[2rem] border border-slate-100 dark:border-zinc-700 shadow-sm">
                         <div className="flex items-center justify-between mb-4">
                            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Support Line 02</p>
                            <input type="checkbox" checked={formData.contactPage.phone2.isVisible} onChange={(e) => setFormData({...formData, contactPage: {...formData.contactPage, phone2: {...formData.contactPage.phone2, isVisible: e.target.checked}}})} className="rounded text-emerald-500 focus:ring-emerald-500" />
                         </div>
                         <div className="space-y-3">
                            <input type="text" value={formData.contactPage.phone2.title} onChange={(e) => setFormData({...formData, contactPage: {...formData.contactPage, phone2: {...formData.contactPage.phone2, title: e.target.value}}})} className="w-full bg-white dark:bg-zinc-900 border-none rounded-xl px-4 py-2 text-xs font-black dark:text-white shadow-sm" placeholder="Title (e.g. Sales Inquiry)" />
                            <input type="text" value={formData.contactPage.phone2.number} onChange={(e) => setFormData({...formData, contactPage: {...formData.contactPage, phone2: {...formData.contactPage.phone2, number: e.target.value}}})} className="w-full bg-white dark:bg-zinc-900 border-none rounded-xl px-4 py-3 text-sm font-bold dark:text-emerald-500 shadow-sm" placeholder="Phone Number" />
                         </div>
                      </div>
                      
                      {/* Physical Location */}
                      <div className="bg-slate-50 dark:bg-zinc-800 p-6 rounded-[2rem] border border-slate-100 dark:border-zinc-700">
                         <div className="flex items-center justify-between mb-4">
                            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Office HQ Address</p>
                            <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                         </div>
                         <textarea 
                           rows={3} 
                           value={formData.contactPage.address} 
                           onChange={(e) => setFormData({...formData, contactPage: {...formData.contactPage, address: e.target.value}})} 
                           className="w-full bg-white dark:bg-zinc-900 border-none rounded-xl px-5 py-4 text-sm font-bold dark:text-white shadow-sm resize-none focus:ring-2 focus:ring-emerald-500/20" 
                         />
                      </div>
                   </div>
                </div>

                <div className="space-y-8">
                   <h3 className="text-xl font-black dark:text-white uppercase tracking-tight flex items-center gap-2">
                     <Share2 className="w-5 h-5 text-emerald-500" /> Social Presence Mapping
                   </h3>
                   <div className="space-y-6">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Section Title</label>
                         <input type="text" value={formData.contactPage.socialTitle} onChange={(e) => setFormData({...formData, contactPage: {...formData.contactPage, socialTitle: e.target.value}})} className="w-full bg-slate-50 dark:bg-zinc-800 rounded-2xl px-6 py-4 font-black dark:text-white border-none focus:ring-4 focus:ring-emerald-500/10" />
                      </div>
                      <div className="space-y-3">
                         <div className="flex items-center justify-between">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Connected Channels</p>
                            <button onClick={() => addSocial('contact')} className="text-emerald-600 font-black text-[10px] uppercase tracking-widest">+ Link Platform</button>
                         </div>
                         {formData.contactPage.socials.map(social => (
                           <div key={social.id} className="flex items-center gap-3 bg-slate-50 dark:bg-zinc-800 p-3 rounded-2xl border border-slate-100 dark:border-zinc-700">
                              {renderSocialIcon(social.platform)}
                              <select value={social.platform} onChange={(e) => setFormData({...formData, contactPage: {...formData.contactPage, socials: formData.contactPage.socials.map(s => s.id === social.id ? {...s, platform: e.target.value} : s)}})} className="bg-transparent border-none p-0 text-xs font-black dark:text-white w-24 outline-none">
                                 {SOCIAL_PLATFORMS.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
                              </select>
                              <input type="text" value={social.url} onChange={(e) => setFormData({...formData, contactPage: {...formData.contactPage, socials: formData.contactPage.socials.map(s => s.id === social.id ? {...s, url: e.target.value} : s)}})} className="bg-transparent border-none p-0 flex-1 text-xs font-bold dark:text-white" />
                              <button onClick={() => toggleSocialVisibility('contact', social.id)} className="text-slate-400 hover:text-emerald-500">{social.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}</button>
                              <button onClick={() => removeSocial('contact', social.id)} className="text-rose-400 hover:text-rose-600 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* Emails Tab */}
        {activeTab === 'emails' && (
          <div className="p-10 space-y-12 animate-in slide-in-from-left-4 duration-300">
             <div className="space-y-2">
                <h3 className="text-2xl font-black dark:text-white uppercase tracking-tighter">Automated Dispatch Templates</h3>
                <p className="text-slate-500 dark:text-zinc-400 font-medium italic">Standard dynamic variables: <code className="bg-emerald-50 dark:bg-emerald-950/20 px-1.5 py-0.5 rounded text-emerald-600 font-bold">{"{USER_NAME}"}</code>, <code className="bg-emerald-50 dark:bg-emerald-950/20 px-1.5 py-0.5 rounded text-emerald-600 font-bold">{"{ORDER_ID}"}</code>, <code className="bg-emerald-50 dark:bg-emerald-950/20 px-1.5 py-0.5 rounded text-emerald-600 font-bold">{"{PRODUCT_NAME}"}</code>.</p>
             </div>

             <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Success */}
                <div className="space-y-6 p-8 bg-emerald-50/40 dark:bg-emerald-950/10 rounded-[2.5rem] border border-emerald-100 dark:border-emerald-900/40">
                   <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5" /> Confirmation Email</h4>
                   <div className="space-y-4">
                      <input type="text" value={formData.emailTemplates.success.subject} onChange={(e) => updateTemplate('success', 'subject', e.target.value)} className="w-full bg-white dark:bg-zinc-900 rounded-xl px-4 py-3 text-xs font-black dark:text-white border-none shadow-sm focus:ring-4 focus:ring-emerald-500/10" placeholder="Subject" />
                      <textarea rows={8} value={formData.emailTemplates.success.body} onChange={(e) => updateTemplate('success', 'body', e.target.value)} className="w-full bg-white dark:bg-zinc-900 rounded-xl px-4 py-4 text-xs font-bold dark:text-zinc-300 border-none shadow-sm resize-none focus:ring-4 focus:ring-emerald-500/10" placeholder="Body" />
                   </div>
                </div>

                {/* Pending */}
                <div className="space-y-6 p-8 bg-amber-50/40 dark:bg-amber-950/10 rounded-[2.5rem] border border-amber-100 dark:border-amber-900/40">
                   <h4 className="text-[10px] font-black text-amber-600 uppercase tracking-widest flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Pending Payment Email</h4>
                   <div className="space-y-4">
                      <input type="text" value={formData.emailTemplates.pending.subject} onChange={(e) => updateTemplate('pending', 'subject', e.target.value)} className="w-full bg-white dark:bg-zinc-900 rounded-xl px-4 py-3 text-xs font-black dark:text-white border-none shadow-sm focus:ring-4 focus:ring-amber-500/10" placeholder="Subject" />
                      <textarea rows={8} value={formData.emailTemplates.pending.body} onChange={(e) => updateTemplate('pending', 'body', e.target.value)} className="w-full bg-white dark:bg-zinc-900 rounded-xl px-4 py-4 text-xs font-bold dark:text-zinc-300 border-none shadow-sm resize-none focus:ring-4 focus:ring-amber-500/10" placeholder="Body" />
                   </div>
                </div>

                {/* Failed */}
                <div className="space-y-6 p-8 bg-rose-50/40 dark:bg-rose-950/10 rounded-[2.5rem] border border-rose-100 dark:border-rose-900/40">
                   <h4 className="text-[10px] font-black text-rose-600 uppercase tracking-widest flex items-center gap-2"><X className="w-3.5 h-3.5" /> Failure Email</h4>
                   <div className="space-y-4">
                      <input type="text" value={formData.emailTemplates.failed.subject} onChange={(e) => updateTemplate('failed', 'subject', e.target.value)} className="w-full bg-white dark:bg-zinc-900 rounded-xl px-4 py-3 text-xs font-black dark:text-white border-none shadow-sm focus:ring-4 focus:ring-rose-500/10" placeholder="Subject" />
                      <textarea rows={8} value={formData.emailTemplates.failed.body} onChange={(e) => updateTemplate('failed', 'body', e.target.value)} className="w-full bg-white dark:bg-zinc-900 rounded-xl px-4 py-4 text-xs font-bold dark:text-zinc-300 border-none shadow-sm resize-none focus:ring-4 focus:ring-rose-500/10" placeholder="Body" />
                   </div>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreSettings;
