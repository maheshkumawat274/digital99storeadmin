
import React from 'react';
import { ShoppingCart, Heart, Download, User as UserIcon, ShieldCheck, ExternalLink, Package, Clock } from 'lucide-react';
import { User, Digital99StoreConfig } from '../../types/types';

interface UserDashboardProps {
  user: User;
  config: Digital99StoreConfig;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, config }) => {
  const purchasedProducts = config.orders
    .filter(o => o.customerEmail === user.email && o.status === 'success')
    .map(o => config.products.find(p => p.id === o.productId))
    .filter(Boolean);

  const stats = [
    { label: 'In Cart', value: user.cartCount, icon: ShoppingCart, color: 'bg-indigo-500' },
    { label: 'Wishlist', value: user.wishlistCount, icon: Heart, color: 'bg-rose-500' },
    { label: 'Downloads', value: purchasedProducts.length, icon: Download, color: 'bg-emerald-500' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] p-8 md:p-12 border border-slate-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row items-center gap-8">
        <div className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-950/40 flex items-center justify-center text-primary-600 font-black text-4xl shadow-inner border-4 border-white dark:border-zinc-800">
          {user.name[0]}
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-black dark:text-white">Welcome back, {user.name}!</h1>
          <p className="text-slate-500 dark:text-zinc-400 font-medium mt-1">Manage your library and account from one place.</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
             <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50 dark:bg-zinc-800 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-zinc-700">
                <UserIcon className="w-3.5 h-3.5" /> {user.email}
             </div>
             <div className="flex items-center gap-2 text-xs font-bold text-emerald-500 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1.5 rounded-lg border border-emerald-100 dark:border-emerald-900/50">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified User
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-sm group hover:scale-[1.02] transition-all">
            <div className="flex justify-between items-center mb-6">
              <div className={`p-4 rounded-2xl text-white shadow-lg ${s.color}`}>
                <s.icon className="w-6 h-6" />
              </div>
              <p className="text-4xl font-black dark:text-white">{s.value}</p>
            </div>
            <p className="text-slate-500 dark:text-zinc-400 font-black uppercase tracking-widest text-xs">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm overflow-hidden p-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black dark:text-white flex items-center gap-3">
             <Package className="w-6 h-6 text-primary-500" /> My Purchased Products
          </h2>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{purchasedProducts.length} Items</span>
        </div>

        {purchasedProducts.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {purchasedProducts.map((p: any) => (
              <div key={p.id} className="p-6 bg-slate-50 dark:bg-zinc-800/30 rounded-3xl border border-slate-100 dark:border-zinc-800 flex items-center justify-between hover:border-primary-500/50 transition-colors group">
                <div className="flex items-center gap-4">
                  <img src={p.thumbnail} className="w-16 h-16 rounded-2xl object-cover shadow-sm" />
                  <div>
                    <h3 className="font-bold dark:text-white">{p.title}</h3>
                    <p className="text-[10px] font-black text-emerald-600">₹{p.price}</p>
                  </div>
                </div>
                <a 
                  href={p.driveLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-primary-600 text-white p-4 rounded-2xl shadow-xl shadow-primary-500/20 active:scale-90 transition-all hover:bg-primary-700"
                >
                  <Download className="w-5 h-5" />
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 space-y-4">
            <div className="w-20 h-20 bg-slate-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto">
              <Package className="w-8 h-8 text-slate-300" />
            </div>
            <div>
              <p className="text-xl font-bold dark:text-white">No products purchased yet.</p>
              <p className="text-slate-500 dark:text-zinc-400 mt-1">Explore our store and grab the best digital deals!</p>
            </div>
            <button className="bg-primary-600 text-white px-8 py-3 rounded-2xl font-black shadow-xl shadow-primary-500/20 inline-flex items-center gap-2">
               Go to Store <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
