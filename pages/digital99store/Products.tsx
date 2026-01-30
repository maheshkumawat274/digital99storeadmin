
import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Search, X, Save, Link as LinkIcon, Lock, ImageIcon, FileText, Tag, IndianRupee, Star, TrendingUp, Award, Upload } from 'lucide-react';
import { Product, Category } from '../../types/types';

interface ProductsProps {
  products: Product[];
  categories: Category[];
  onSave: (products: Product[]) => void;
}

const Products: React.FC<ProductsProps> = ({ products, categories, onSave }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formState, setFormState] = useState<Partial<Product>>({
    title: '', description: '', price: 0, category: categories[0]?.name || '', 
    thumbnail: '', rating: 5, sales: 0, 
    isBestSeller: false, isTrending: false, driveLink: ''
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      onSave(products.map(p => p.id === editingProduct.id ? { ...p, ...formState } as Product : p));
    } else {
      onSave([...products, { ...formState, id: Date.now().toString() } as Product]);
    }
    setIsModalOpen(false);
  };

  const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormState(prev => ({ ...prev, thumbnail: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const filteredProducts = products.filter(p => {
    const mSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
    const mCat = selectedCategory === 'All' || p.category === selectedCategory;
    return mSearch && mCat;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-emerald-50 uppercase tracking-tighter">Product Catalog</h1>
          <p className="text-slate-500 dark:text-zinc-400 font-medium italic">Manage your digital inventory, metrics, and distribution links.</p>
        </div>
        <button onClick={() => { setEditingProduct(null); setFormState({title:'', price:0, category: categories[0]?.name, driveLink: '', thumbnail: '', description: '', rating: 5, sales: 0, isBestSeller: false, isTrending: false}); setIsModalOpen(true); }} className="bg-emerald-600 text-white px-8 py-3 rounded-2xl shadow-xl shadow-emerald-500/30 font-black flex items-center gap-2 transition-all active:scale-95">
          <Plus className="w-5 h-5" /> Add New Asset
        </button>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-zinc-800 flex flex-col md:flex-row gap-4 items-center">
           <div className="relative flex-1 w-full">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
             <input type="text" placeholder="Filter by product name..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-slate-50 dark:bg-zinc-800 rounded-2xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500/20 border-none dark:text-white" />
           </div>
           <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="w-full md:w-auto bg-slate-50 dark:bg-zinc-800 rounded-2xl px-6 py-3 text-sm font-bold border-none dark:text-white outline-none">
             <option value="All">All Collections</option>
             {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
           </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-zinc-800/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
              <tr>
                <th className="px-8 py-5 min-w-[250px]">Product Identity</th>
                <th className="px-8 py-5 text-center">Status Badges</th>
                <th className="px-8 py-5 text-center">Rating & Sales</th>
                <th className="px-8 py-5">Classification</th>
                <th className="px-8 py-5">Price Point</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
              {filteredProducts.slice().reverse().map(p => (
                <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-zinc-800/20 transition-all group">
                  <td className="px-8 py-6 flex items-center gap-4">
                    <img src={p.thumbnail || 'https://via.placeholder.com/150'} className="w-14 h-14 rounded-2xl object-cover shadow-md group-hover:scale-105 transition-transform" />
                    <div>
                      <p className="font-black dark:text-white leading-tight uppercase tracking-tight text-sm">{p.title}</p>
                      <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">UID: {p.id}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                     <div className="flex flex-col gap-1.5 items-center">
                        {p.isBestSeller && <span className="text-[8px] font-black uppercase tracking-[0.2em] px-2 py-0.5 bg-amber-100 text-amber-600 dark:bg-amber-950/30 rounded flex items-center gap-1"><Award className="w-2 h-2" /> Bestseller</span>}
                        {p.isTrending && <span className="text-[8px] font-black uppercase tracking-[0.2em] px-2 py-0.5 bg-indigo-100 text-indigo-600 dark:bg-indigo-950/30 rounded flex items-center gap-1"><TrendingUp className="w-2 h-2" /> Trending</span>}
                     </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                     <div className="flex flex-col gap-0.5">
                        <div className="flex items-center justify-center gap-1 text-emerald-600 font-black text-xs">
                           <Star className="w-3 h-3 fill-emerald-500" /> {p.rating}
                        </div>
                        <p className="text-[9px] font-black text-slate-400 uppercase">{p.sales} Sales</p>
                     </div>
                  </td>
                  <td className="px-8 py-6"><span className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50 rounded-xl">{p.category}</span></td>
                  <td className="px-8 py-6 text-emerald-600 font-black tracking-tighter">₹{p.price}</td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => { setEditingProduct(p); setFormState(p); setIsModalOpen(true); }} className="p-2.5 bg-slate-50 dark:bg-zinc-800 rounded-xl text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all shadow-sm"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => confirm('Permanently delete this product?') && onSave(products.filter(it => it.id !== p.id))} className="p-2.5 bg-rose-50 dark:bg-rose-950/20 rounded-xl text-rose-400 hover:text-rose-600 transition-all shadow-sm"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Centered Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300 flex flex-col max-h-[92vh]">
            
            {/* Header */}
            <div className="px-10 py-7 border-b border-slate-100 dark:border-zinc-800 flex justify-between items-center bg-slate-50/50 dark:bg-zinc-800/50">
              <div>
                <h2 className="text-2xl font-black dark:text-white tracking-tighter uppercase">{editingProduct ? 'Modify Resource' : 'Register New Asset'}</h2>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1 italic flex items-center gap-2">
                   <Award className="w-3 h-3 text-emerald-500" /> Digital Supply Chain Entry
                </p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-3.5 bg-white dark:bg-zinc-800 rounded-full shadow-lg hover:scale-110 transition-transform text-slate-400 border border-slate-100 dark:border-zinc-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Form - Centered Content with internal scroll */}
            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {/* Thumbnail Upload */}
                 <div className="md:col-span-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-3 block">Product Thumbnail (System Upload)</label>
                   <div className="flex items-center gap-6 p-6 bg-slate-50 dark:bg-zinc-800 rounded-[2rem] border-2 border-dashed border-slate-200 dark:border-zinc-700 hover:border-emerald-500/50 transition-all group">
                      <div className="w-24 h-24 rounded-2xl bg-white dark:bg-zinc-900 flex items-center justify-center overflow-hidden border border-slate-100 dark:border-zinc-700 shadow-inner relative">
                         {formState.thumbnail ? (
                           <img src={formState.thumbnail} className="w-full h-full object-cover" />
                         ) : (
                           <ImageIcon className="w-10 h-10 text-slate-300" />
                         )}
                         <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                            <Upload className="w-6 h-6 text-white" />
                            <input type="file" className="hidden" accept="image/*" onChange={handleThumbnailUpload} />
                         </label>
                      </div>
                      <div className="flex-1 space-y-1">
                         <p className="text-xs font-black dark:text-white uppercase">Upload High-Res Cover</p>
                         <p className="text-[10px] text-slate-500 font-medium">Recommended: 600x400px (JPG/PNG). Click frame to browse files.</p>
                      </div>
                   </div>
                 </div>

                 {/* Title */}
                 <div className="space-y-2 md:col-span-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Asset Name</label>
                   <input required type="text" value={formState.title} onChange={(e)=>setFormState({...formState, title:e.target.value})} className="w-full bg-slate-50 dark:bg-zinc-800 rounded-[1.2rem] px-6 py-4 font-black dark:text-white border-none focus:ring-4 focus:ring-emerald-500/10 outline-none" placeholder="e.g. Modern UI Kit Pro" />
                 </div>

                 {/* Desc */}
                 <div className="space-y-2 md:col-span-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Marketing Description</label>
                   <textarea rows={3} value={formState.description} onChange={(e)=>setFormState({...formState, description:e.target.value})} className="w-full bg-slate-50 dark:bg-zinc-800 rounded-[1.2rem] px-6 py-4 text-sm font-medium dark:text-zinc-300 border-none outline-none focus:ring-4 focus:ring-emerald-500/10 resize-none" placeholder="Full feature breakdown..." />
                 </div>

                 {/* Cat & Price */}
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Category</label>
                    <select value={formState.category} onChange={(e)=>setFormState({...formState, category:e.target.value})} className="w-full bg-slate-50 dark:bg-zinc-800 rounded-[1.2rem] px-6 py-4 font-black dark:text-white border-none outline-none focus:ring-4 focus:ring-emerald-500/10">
                      {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Unit Price (INR ₹)</label>
                    <div className="relative">
                      <IndianRupee className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                      <input required type="number" step="1" value={formState.price} onChange={(e)=>setFormState({...formState, price:parseFloat(e.target.value)})} className="w-full bg-slate-50 dark:bg-zinc-800 rounded-[1.2rem] pl-14 pr-6 py-4 font-black dark:text-white border-none outline-none focus:ring-4 focus:ring-emerald-500/10" />
                    </div>
                 </div>

                 {/* Metrics: Rating & Sales */}
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Initial Rating (1-5)</label>
                    <div className="relative">
                      <Star className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
                      <input type="number" min="1" max="5" step="0.1" value={formState.rating} onChange={(e)=>setFormState({...formState, rating:parseFloat(e.target.value)})} className="w-full bg-slate-50 dark:bg-zinc-800 rounded-[1.2rem] pl-14 pr-6 py-4 font-black dark:text-white border-none focus:ring-4 focus:ring-emerald-500/10" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Sales Simulation Count</label>
                    <div className="relative">
                      <TrendingUp className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                      <input type="number" value={formState.sales} onChange={(e)=>setFormState({...formState, sales:parseInt(e.target.value)})} className="w-full bg-slate-50 dark:bg-zinc-800 rounded-[1.2rem] pl-14 pr-6 py-4 font-black dark:text-white border-none focus:ring-4 focus:ring-emerald-500/10" />
                    </div>
                 </div>

                 {/* Badges Toggle */}
                 <div className="md:col-span-2 grid grid-cols-2 gap-4">
                    <button type="button" onClick={()=>setFormState({...formState, isBestSeller: !formState.isBestSeller})} className={`p-4 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 transition-all border-2 ${formState.isBestSeller ? 'bg-amber-50 border-amber-200 text-amber-600' : 'bg-slate-50 dark:bg-zinc-800 border-transparent text-slate-400'}`}>
                       <Award className="w-4 h-4" /> Bestseller
                    </button>
                    <button type="button" onClick={()=>setFormState({...formState, isTrending: !formState.isTrending})} className={`p-4 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 transition-all border-2 ${formState.isTrending ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'bg-slate-50 dark:bg-zinc-800 border-transparent text-slate-400'}`}>
                       <TrendingUp className="w-4 h-4" /> Trending
                    </button>
                 </div>

                 {/* Secure Link */}
                 <div className="md:col-span-2 p-8 bg-emerald-50/20 dark:bg-emerald-950/10 rounded-[2.5rem] border border-emerald-100 dark:border-emerald-900/50">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-emerald-600 rounded-lg shadow-lg shadow-emerald-500/30 text-white"><Lock className="w-4 h-4" /></div>
                      <label className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 tracking-[0.2em]">Master Asset Storage Link</label>
                    </div>
                    <input required type="url" placeholder="Paste Private Drive/S3 URL..." value={formState.driveLink} onChange={(e)=>setFormState({...formState, driveLink:e.target.value})} className="w-full bg-white dark:bg-zinc-900 rounded-[1.2rem] px-6 py-4 text-sm font-bold dark:text-white border-none shadow-sm focus:ring-4 focus:ring-emerald-500/30" />
                 </div>
               </div>
            </form>

            {/* Footer */}
            <div className="p-10 border-t border-slate-100 dark:border-zinc-800 flex flex-col md:flex-row justify-end gap-4 bg-slate-50/50 dark:bg-zinc-800/50">
               <button type="button" onClick={()=>setIsModalOpen(false)} className="px-8 py-4 font-black text-slate-400 hover:text-slate-600 uppercase text-[10px] tracking-[0.2em]">Cancel</button>
               <button onClick={handleSave} className="bg-emerald-600 text-white px-14 py-4 rounded-[1.5rem] font-black shadow-2xl shadow-emerald-500/30 flex items-center justify-center gap-3 transition-all active:scale-95">
                 <Save className="w-5 h-5" /> 
                 {editingProduct ? 'Commit Updates' : 'Launch Asset'}
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
