
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Trash2, 
  Search, 
  UserX, 
  UserCheck, 
  MessageCircle, 
  ShieldAlert, 
  Eye, 
  EyeOff, 
  Calendar,
  Mail,
  Smartphone,
  ShoppingCart,
  Heart,
  X,
  Package,
  Filter
} from 'lucide-react';
import { RegisteredUser, Product } from '../../types/types';

interface UsersProps {
  users: RegisteredUser[];
  products: Product[];
  onUpdate: (users: RegisteredUser[]) => void;
}

const Users: React.FC<UsersProps> = ({ users, products, onUpdate }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [showPasswordId, setShowPasswordId] = useState<string | null>(null);
  const [activityModal, setActivityModal] = useState<{ type: 'cart' | 'wishlist', userId: string } | null>(null);
  
  const wishlistFilter = searchParams.get('wishlistFilter');
  const filteredProduct = wishlistFilter ? products.find(p => p.id === wishlistFilter) : null;

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         u.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         u.mobile.includes(searchTerm);
    
    const matchesProductFilter = !wishlistFilter || 
                               u.wishlist.includes(wishlistFilter) || 
                               u.cart.includes(wishlistFilter);
                               
    return matchesSearch && matchesProductFilter;
  });

  const toggleStatus = (id: string) => {
    onUpdate(users.map(u => 
      u.id === id ? { ...u, status: u.status === 'active' ? 'blocked' : 'active' } : u
    ));
  };

  const deleteUser = (id: string) => {
    if (confirm('Permanently delete this user? This action cannot be undone.')) {
      onUpdate(users.filter(u => u.id !== id));
    }
  };

  const openWhatsApp = (mobile: string) => {
    const cleanMobile = mobile.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanMobile}`, '_blank');
  };

  const getActiveUser = activityModal ? users.find(u => u.id === activityModal.userId) : null;
  const activityItems = getActiveUser && activityModal 
    ? products.filter(p => (activityModal.type === 'cart' ? getActiveUser.cart : getActiveUser.wishlist).includes(p.id))
    : [];

  const clearProductFilter = () => {
    setSearchParams({});
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-white uppercase tracking-tighter">User Directory</h1>
          <p className="text-slate-500 dark:text-zinc-400 font-medium italic">Track registrations, security, and live purchasing intent.</p>
        </div>
        <div className="flex items-center gap-2">
           {wishlistFilter && (
             <button 
               onClick={clearProductFilter}
               className="px-4 py-2.5 bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 rounded-xl font-black text-[10px] uppercase tracking-widest border border-amber-100 dark:border-amber-900/40 flex items-center gap-2 shadow-sm animate-pulse"
             >
               <Filter className="w-3 h-3" /> Filtered by: {filteredProduct?.title || 'Unknown Product'} <X className="w-3 h-3" />
             </button>
           )}
           <div className="px-5 py-2.5 bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-sm">
             {filteredUsers.length} Results
           </div>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-zinc-800">
           <div className="relative max-w-lg">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
             <input 
               type="text" 
               placeholder="Search by name, email, or mobile..." 
               value={searchTerm} 
               onChange={(e) => setSearchTerm(e.target.value)} 
               className="w-full bg-slate-50 dark:bg-zinc-800 rounded-2xl pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-primary-500/20 border-none dark:text-white" 
             />
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-zinc-800/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
              <tr>
                <th className="px-8 py-5">Customer Identity</th>
                <th className="px-8 py-5">Contact Details</th>
                <th className="px-8 py-5">Behavioral Stats</th>
                <th className="px-8 py-5">Password</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
              {filteredUsers.slice().reverse().map(user => (
                <tr key={user.id} className={`hover:bg-slate-50/50 dark:hover:bg-zinc-800/30 transition-all ${user.status === 'blocked' ? 'opacity-50 grayscale-[0.8]' : ''}`}>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center font-black text-white shadow-lg shadow-primary-500/20">
                        {user.name[0]}
                      </div>
                      <div>
                        <p className="font-black dark:text-white leading-tight text-sm uppercase tracking-tight">{user.name}</p>
                        <div className="flex items-center gap-1.5 text-slate-400 mt-1">
                          <Calendar className="w-3 h-3" />
                          <span className="text-[10px] font-bold uppercase">Joined {user.joinedDate}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="space-y-1">
                       <div className="flex items-center gap-2 text-[11px] font-bold dark:text-white">
                          <Mail className="w-3.5 h-3.5 text-primary-500" /> {user.email}
                       </div>
                       <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 dark:text-zinc-400">
                             <Smartphone className="w-3.5 h-3.5" /> {user.mobile}
                          </div>
                          <button onClick={() => openWhatsApp(user.mobile)} className="text-emerald-500 hover:scale-110 transition-transform"><MessageCircle className="w-4 h-4" /></button>
                       </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                       <button 
                         onClick={() => setActivityModal({ type: 'cart', userId: user.id })}
                         className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all shadow-sm ${
                           wishlistFilter && user.cart.includes(wishlistFilter) 
                           ? 'bg-indigo-600 text-white border-indigo-500' 
                           : 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 border-indigo-100 dark:border-indigo-900/40 hover:scale-105'
                         }`}
                       >
                         <ShoppingCart className="w-3.5 h-3.5" />
                         <span className="text-[11px] font-black">{user.cart.length}</span>
                       </button>
                       <button 
                         onClick={() => setActivityModal({ type: 'wishlist', userId: user.id })}
                         className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all shadow-sm ${
                           wishlistFilter && user.wishlist.includes(wishlistFilter) 
                           ? 'bg-rose-600 text-white border-rose-500' 
                           : 'bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-900/40 hover:scale-105'
                         }`}
                       >
                         <Heart className="w-3.5 h-3.5" />
                         <span className="text-[11px] font-black">{user.wishlist.length}</span>
                       </button>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                       <input 
                         type={showPasswordId === user.id ? 'text' : 'password'} 
                         value={user.password} 
                         readOnly 
                         className="bg-transparent border-none p-0 text-xs font-mono dark:text-zinc-500 w-24 outline-none select-all" 
                       />
                       <button onClick={() => setShowPasswordId(showPasswordId === user.id ? null : user.id)} className="text-slate-400 hover:text-primary-500 transition-colors">
                         {showPasswordId === user.id ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                       </button>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl border ${
                      user.status === 'active' 
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/50' 
                        : 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/50'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => toggleStatus(user.id)}
                        className={`p-2.5 rounded-xl transition-all shadow-sm ${
                          user.status === 'active' 
                            ? 'bg-rose-50 text-rose-500 hover:bg-rose-100 dark:bg-rose-950/30' 
                            : 'bg-emerald-50 text-emerald-500 hover:bg-emerald-100 dark:bg-emerald-950/30'
                        }`}
                        title={user.status === 'active' ? 'Revoke Access' : 'Restore Access'}
                      >
                        {user.status === 'active' ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                      </button>
                      <button 
                        onClick={() => deleteUser(user.id)}
                        className="p-2.5 bg-slate-50 dark:bg-zinc-800 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-all border border-slate-100 dark:border-zinc-700 shadow-sm"
                        title="Delete User"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && (
            <div className="p-20 text-center space-y-4">
               <div className="w-20 h-20 bg-slate-50 dark:bg-zinc-800/50 rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-slate-200 dark:border-zinc-700">
                 <ShieldAlert className="w-8 h-8 text-slate-300" />
               </div>
               <div>
                  <p className="text-xl font-black dark:text-white uppercase tracking-tight">No match found</p>
                  <p className="text-slate-500 dark:text-zinc-400 font-medium">Try clearing your filters or checking different criteria.</p>
               </div>
               {wishlistFilter && (
                 <button onClick={clearProductFilter} className="text-primary-600 font-black uppercase text-[10px] tracking-widest hover:underline">Clear product filter</button>
               )}
            </div>
          )}
        </div>
      </div>

      {/* Activity Details Modal */}
      {activityModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
           <div className="bg-white dark:bg-zinc-900 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300 flex flex-col">
              <div className="p-8 border-b border-slate-100 dark:border-zinc-800 flex justify-between items-center bg-slate-50/50 dark:bg-zinc-800/50">
                 <div>
                    <h2 className="text-2xl font-black dark:text-white tracking-tight uppercase">User {activityModal.type === 'cart' ? 'Cart' : 'Wishlist'}</h2>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Activity for {getActiveUser?.name}</p>
                 </div>
                 <button onClick={() => setActivityModal(null)} className="p-3 bg-white dark:bg-zinc-900 rounded-full shadow-sm hover:scale-110 transition-transform"><X className="w-5 h-5 text-slate-400" /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-8 max-h-[400px]">
                 {activityItems.length > 0 ? (
                   <div className="space-y-4">
                      {activityItems.map(item => (
                        <div key={item.id} className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-zinc-800/40 border border-slate-100 dark:border-zinc-800 rounded-2xl group transition-all hover:border-primary-500/50">
                           <img src={item.thumbnail} className="w-14 h-14 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform" />
                           <div className="flex-1">
                              <p className="font-black dark:text-white text-sm leading-tight">{item.title}</p>
                              <p className="text-[10px] font-black text-primary-500 uppercase tracking-widest mt-0.5">{item.category}</p>
                              <p className="text-xs font-bold text-slate-500 mt-1">₹{item.price}</p>
                           </div>
                           <Package className="w-4 h-4 text-slate-300" />
                        </div>
                      ))}
                   </div>
                 ) : (
                   <div className="text-center py-12 space-y-4">
                      <div className="w-16 h-16 bg-slate-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto">
                        {activityModal.type === 'cart' ? <ShoppingCart className="w-6 h-6 text-slate-300" /> : <Heart className="w-6 h-6 text-slate-300" />}
                      </div>
                      <p className="text-sm font-bold text-slate-400 italic">This user has no items in their {activityModal.type}.</p>
                   </div>
                 )}
              </div>
              <div className="p-8 bg-slate-50/50 dark:bg-zinc-800/50 border-t border-slate-100 dark:border-zinc-800 flex justify-end">
                 <button onClick={() => setActivityModal(null)} className="bg-primary-600 text-white px-8 py-3 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-primary-500/20 transition-all active:scale-95">Dismiss</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Users;
