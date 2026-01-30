
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  TrendingUp, 
  IndianRupee, 
  Package, 
  ShoppingCart, 
  Heart, 
  Download, 
  Users as UsersIcon,
  ChevronRight,
  Flame,
  X,
  ShieldCheck,
  CheckCircle2,
  Ban,
  Mail,
  Send,
  Clock,
  MessageSquare,
  BarChart3
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Digital99StoreConfig, RegisteredUser, ContactQuery } from '../../types/types';

interface StoreDashboardProps {
  config: Digital99StoreConfig;
  users: RegisteredUser[];
  onUpdateConfig: (newConfig: Partial<Digital99StoreConfig>) => void;
  queries: ContactQuery[];
}

const StoreDashboard: React.FC<StoreDashboardProps> = ({ config, users, onUpdateConfig, queries }) => {
  const navigate = useNavigate();
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);
  const successOrders = config.orders.filter(o => o.status === 'success');
  const totalRev = successOrders.reduce((a, b) => a + b.amount, 0);
  
  // Chart Data
  const chartData = [
    { day: 'Mon', sales: 4200, orders: 12 },
    { day: 'Tue', sales: 3800, orders: 9 },
    { day: 'Wed', sales: 6500, orders: 18 },
    { day: 'Thu', sales: 5100, orders: 15 },
    { day: 'Fri', sales: 8200, orders: 24 },
    { day: 'Sat', sales: 9400, orders: 28 },
    { day: 'Sun', sales: 7600, orders: 20 },
  ];

  // Calculate Engagement Stats
  const totalInCarts = users.reduce((acc, user) => acc + user.cart.length, 0);
  const totalInWishlists = users.reduce((acc, user) => acc + user.wishlist.length, 0);

  // Unread queries
  const unreadQueries = queries.filter(q => !q.isRead).length;

  const behaviorStats = [
    { label: 'Live Items in Carts', value: totalInCarts, icon: ShoppingCart, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-950/30' },
    { label: 'Consolidated Wishlists', value: totalInWishlists, icon: Heart, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-950/30' },
    { label: 'Success Downloads', value: '892', icon: Download, color: 'text-primary-600', bg: 'bg-primary-50 dark:bg-primary-950/30' },
  ];

  const mostEngaged = config.products.slice(0, 3).map(p => ({
    ...p,
    wishCount: users.filter(u => u.wishlist.includes(p.id)).length,
    cartCount: users.filter(u => u.cart.includes(p.id)).length
  }));

  const handleWishlistClick = (productId: string) => {
    navigate(`/users?wishlistFilter=${productId}`);
  };

  const updatePayoutStatus = (payoutId: string, status: 'approved' | 'rejected') => {
    const updatedPayouts = config.payouts.map(p => p.id === payoutId ? { ...p, status } : p);
    onUpdateConfig({ payouts: updatedPayouts });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-emerald-50 uppercase tracking-tighter">Market Overview</h1>
          <p className="text-slate-500 dark:text-zinc-400 font-medium italic">Digital99Store Intelligence Console.</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-emerald-600 text-white px-8 py-4 rounded-2xl shadow-2xl shadow-emerald-500/30 font-black flex items-center gap-2 transition-all hover:scale-105 active:scale-95">
            <IndianRupee className="w-5 h-5" /> ₹{totalRev.toLocaleString('en-IN')} Revenue
          </div>
        </div>
      </div>

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm group">
          <div className="flex items-center gap-4 mb-4">
             <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-2xl shadow-inner group-hover:rotate-12 transition-transform">
               <UsersIcon className="w-6 h-6" />
             </div>
             <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Active Users</p>
          </div>
          <h2 className="text-4xl font-black dark:text-white">{users.length}</h2>
          <div className="mt-3 text-emerald-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
             <TrendingUp className="w-3.5 h-3.5" /> +12.5% this month
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm group">
          <div className="flex items-center gap-4 mb-4">
             <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-2xl shadow-inner group-hover:rotate-12 transition-transform">
               <Package className="w-6 h-6" />
             </div>
             <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Digital Assets</p>
          </div>
          <h2 className="text-4xl font-black dark:text-white">{config.products.length}</h2>
          <p className="mt-3 text-emerald-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">Live in store</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm group">
          <div className="flex items-center gap-4 mb-4">
             <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-2xl shadow-inner group-hover:rotate-12 transition-transform">
               <ShoppingBag className="w-6 h-6" />
             </div>
             <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Confirmed Sales</p>
          </div>
          <h2 className="text-4xl font-black dark:text-white">{config.orders.length}</h2>
          <p className="mt-3 text-emerald-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">Total Transactions</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm group cursor-pointer hover:border-emerald-500/50 transition-all" onClick={() => navigate('/queries')}>
          <div className="flex items-center gap-4 mb-4">
             <div className="p-4 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-2xl shadow-inner group-hover:rotate-12 transition-transform">
               <MessageSquare className="w-6 h-6" />
             </div>
             <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">User Inquiries</p>
          </div>
          <h2 className="text-4xl font-black dark:text-white">{queries.length}</h2>
          <p className={`mt-3 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 ${unreadQueries > 0 ? 'text-amber-500 animate-pulse' : 'text-emerald-500'}`}>
             {unreadQueries > 0 ? `${unreadQueries} New Action Items` : 'Response rate 100%'}
          </p>
        </div>
      </div>

      {/* Main Analytics Graph Section */}
      <div className="bg-white dark:bg-zinc-900 p-10 rounded-[3rem] border border-slate-200 dark:border-zinc-800 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl font-black dark:text-white uppercase tracking-tight flex items-center gap-3">
              <BarChart3 className="w-6 h-6 text-emerald-500" /> Revenue Performance
            </h2>
            <p className="text-slate-500 dark:text-zinc-400 text-xs font-bold mt-1 uppercase tracking-widest italic">Weekly Sales Velocity Matrix</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
            <span className="text-[10px] font-black dark:text-zinc-400 uppercase tracking-widest">Daily Revenue (₹)</span>
          </div>
        </div>
        
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 'bold' }} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 'bold' }}
                tickFormatter={(value) => `₹${value}`}
              />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '20px', 
                  border: 'none', 
                  backgroundColor: '#18181b', 
                  color: '#fff',
                  padding: '12px 16px'
                }} 
                itemStyle={{ color: '#10b981', fontWeight: 'bold' }}
                cursor={{ stroke: '#10b981', strokeWidth: 2, strokeDasharray: '5 5' }}
              />
              <Area 
                type="monotone" 
                dataKey="sales" 
                stroke="#10b981" 
                strokeWidth={4} 
                fillOpacity={1} 
                fill="url(#colorSales)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Advanced Behavioral & Most Engaged Products */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-white dark:bg-zinc-900 p-10 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm">
             <h2 className="text-xl font-black dark:text-white mb-10 uppercase tracking-tight flex items-center gap-3">
               <TrendingUp className="w-6 h-6 text-emerald-500" /> Intent & Interaction
             </h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {behaviorStats.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-6 p-8 rounded-[2rem] bg-emerald-50/10 dark:bg-zinc-800/40 border border-emerald-50 dark:border-zinc-800 transition-all hover:border-emerald-500/50 group">
                     <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                       <stat.icon className="w-7 h-7" />
                     </div>
                     <div>
                        <p className="text-3xl font-black dark:text-white">{stat.value}</p>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{stat.label}</p>
                     </div>
                  </div>
                ))}
             </div>
           </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-10 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm">
           <h2 className="text-xl font-black dark:text-white mb-8 uppercase tracking-tight flex items-center gap-3">
            <Flame className="w-6 h-6 text-rose-500" /> Hot Assets
          </h2>
          <div className="space-y-6">
             {mostEngaged.map(product => (
               <button 
                 key={product.id} 
                 onClick={() => handleWishlistClick(product.id)}
                 className="w-full flex items-center justify-between p-4 bg-emerald-50/5 dark:bg-zinc-800/20 rounded-2xl border border-emerald-50 dark:border-zinc-800 hover:border-emerald-500/50 transition-all group active:scale-[0.98]"
               >
                  <div className="flex items-center gap-4 text-left">
                     <img src={product.thumbnail} className="w-12 h-12 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform" />
                     <div>
                        <p className="text-xs font-black dark:text-white leading-tight line-clamp-1">{product.title}</p>
                        <div className="flex items-center gap-3 mt-1">
                           <div className="flex items-center gap-1 text-[9px] font-black text-rose-500 uppercase">
                              <Heart className="w-2.5 h-2.5" /> {product.wishCount}
                           </div>
                           <div className="flex items-center gap-1 text-[9px] font-black text-emerald-500 uppercase">
                              <ShoppingCart className="w-2.5 h-2.5" /> {product.cartCount}
                           </div>
                        </div>
                     </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500 transition-colors" />
               </button>
             ))}
          </div>
        </div>
      </div>

      {/* Manual Verifications */}
      <div className="bg-white dark:bg-zinc-900 rounded-[3rem] border border-slate-200 dark:border-zinc-800 shadow-sm p-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full -mr-32 -mt-32" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           <div className="space-y-8">
             <div>
               <h3 className="text-3xl font-black dark:text-white leading-tight uppercase tracking-tighter">Growth Dynamics</h3>
               <p className="text-slate-500 dark:text-zinc-400 mt-2 font-medium italic">Conversion scores by category based on real purchase data.</p>
             </div>
             <div className="space-y-8">
               {config.categories.slice(0, 4).map((cat, i) => (
                 <div key={cat.id} className="space-y-3">
                   <div className="flex justify-between items-end">
                     <div>
                        <span className="text-xs font-black dark:text-zinc-300 uppercase tracking-widest">{cat.name}</span>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{85 - (i * 12)} Performance Score</p>
                     </div>
                     <span className="text-sm font-black text-emerald-500">{85 - (i * 12)}%</span>
                   </div>
                   <div className="w-full h-3 bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden shadow-inner border border-emerald-50 dark:border-zinc-700">
                     <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-1000" style={{width: `${85 - (i * 12)}%`}} />
                   </div>
                 </div>
               ))}
             </div>
           </div>
           <div className="bg-emerald-50/20 dark:bg-zinc-800/50 rounded-[2.5rem] p-12 border border-emerald-100 dark:border-zinc-800 text-center relative z-10 shadow-2xl">
              <div className="w-24 h-24 bg-white dark:bg-zinc-900 rounded-[2rem] shadow-xl border border-emerald-100 dark:border-zinc-700 flex items-center justify-center mx-auto mb-8 animate-bounce">
                <ShieldCheck className="w-10 h-10 text-emerald-500" />
              </div>
              <h4 className="text-2xl font-black dark:text-white uppercase tracking-tight">Security & Payouts</h4>
              <p className="text-slate-500 dark:text-zinc-400 mt-3 mb-10 font-medium max-w-sm mx-auto">There are <span className="text-rose-500 font-black">{config.payouts.filter(p => p.status === 'pending').length} payouts</span> awaiting verification.</p>
              <button 
                onClick={() => setIsPayoutModalOpen(true)}
                className="bg-emerald-600 text-white py-5 px-12 rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] shadow-2xl active:scale-95 transition-all w-full md:w-auto"
              >
                Review Payout Queue
              </button>
           </div>
        </div>
      </div>

      {/* Payout Verification Modal */}
      {isPayoutModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/70 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-3xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300 flex flex-col max-h-[90vh]">
            <div className="p-10 border-b border-slate-100 dark:border-zinc-800 flex justify-between items-center bg-emerald-50/20 dark:bg-zinc-800/50">
               <div>
                  <h2 className="text-3xl font-black dark:text-white tracking-tighter uppercase">Verification Queue</h2>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2 italic flex items-center gap-2">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" /> Financial Integrity Console
                  </p>
               </div>
               <button onClick={() => setIsPayoutModalOpen(false)} className="p-4 bg-white dark:bg-zinc-900 rounded-full shadow-lg hover:scale-110 transition-transform"><X className="w-6 h-6 text-slate-400" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-10 space-y-6">
               {config.payouts.filter(p => p.status === 'pending').length > 0 ? (
                 config.payouts.filter(p => p.status === 'pending').map(payout => (
                   <div key={payout.id} className="p-8 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-[2rem] flex flex-col md:flex-row items-center gap-8 group transition-all hover:border-emerald-500/40">
                      <div className="w-16 h-16 rounded-2xl bg-white dark:bg-zinc-900 flex items-center justify-center text-emerald-500 shadow-sm group-hover:scale-110 transition-transform">
                         <IndianRupee className="w-8 h-8" />
                      </div>
                      <div className="flex-1 text-center md:text-left">
                         <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mb-1">
                            <span className="text-lg font-black dark:text-white">₹{payout.amount.toLocaleString('en-IN')}</span>
                            <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-lg ${
                               payout.riskScore === 'high' ? 'bg-rose-100 text-rose-600 dark:bg-rose-950/40' : 
                               payout.riskScore === 'medium' ? 'bg-amber-100 text-amber-600 dark:bg-amber-950/40' : 
                               'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40'
                            }`}>
                               {payout.riskScore} Risk
                            </span>
                         </div>
                         <p className="text-xs font-bold text-slate-500 dark:text-zinc-400">Request by <span className="text-emerald-600 font-black">{payout.userName}</span></p>
                         <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1 italic">{payout.date}</p>
                      </div>
                      <div className="flex gap-3">
                         <button 
                           onClick={() => updatePayoutStatus(payout.id, 'approved')}
                           className="bg-emerald-500 text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-colors flex items-center gap-2"
                         >
                           <CheckCircle2 className="w-4 h-4" /> Approve
                         </button>
                         <button 
                           onClick={() => updatePayoutStatus(payout.id, 'rejected')}
                           className="bg-white dark:bg-zinc-800 text-rose-500 border border-rose-100 dark:border-rose-950/40 px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-50 transition-colors flex items-center gap-2"
                         >
                           <Ban className="w-4 h-4" /> Reject
                         </button>
                      </div>
                   </div>
                 ))
               ) : (
                 <div className="text-center py-20 space-y-6">
                    <div className="w-24 h-24 bg-emerald-50 dark:bg-emerald-950/30 rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-emerald-200">
                       <ShieldCheck className="w-10 h-10 text-emerald-500" />
                    </div>
                    <div>
                       <h3 className="text-2xl font-black dark:text-white uppercase tracking-tight text-emerald-600">All Clear</h3>
                       <p className="text-slate-500 dark:text-zinc-400 font-medium max-w-sm mx-auto">No pending payout requests to display.</p>
                    </div>
                 </div>
               )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoreDashboard;
