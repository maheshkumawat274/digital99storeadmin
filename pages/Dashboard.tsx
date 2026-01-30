
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Mail, ShoppingBag, IndianRupee, MessageSquare } from 'lucide-react';
import { ContactQuery, Digital99StoreConfig } from '../types/types';

interface DashboardProps {
  queries: ContactQuery[];
  storeConfig: Digital99StoreConfig;
}

const Dashboard: React.FC<DashboardProps> = ({ queries, storeConfig }) => {
  const successfulOrders = storeConfig.orders.filter(o => o.status === 'success');
  const totalStoreRevenue = successfulOrders.reduce((acc, curr) => acc + curr.amount, 0);
  
  const mainInquiries = queries.filter(q => q.source === 'main');
  const storeInquiries = queries.filter(q => q.source === 'store');
  
  const unreadMain = mainInquiries.filter(q => !q.isRead).length;
  const unreadStore = storeInquiries.filter(q => !q.isRead).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-white">Admin Control Hub</h1>
          <p className="text-slate-500 dark:text-zinc-400 text-lg font-medium">Monitoring consolidated performance metrics.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-500/20"><IndianRupee className="w-6 h-6" /></div>
            <div className="text-xs font-black text-emerald-500 uppercase">Rev</div>
          </div>
          <p className="text-slate-500 dark:text-zinc-400 text-[10px] font-black uppercase tracking-widest">Store Revenue</p>
          <p className="text-3xl font-black dark:text-white">₹{totalStoreRevenue.toLocaleString('en-IN')}</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"><ShoppingBag className="w-6 h-6" /></div>
            <div className="text-xs font-black text-indigo-500 uppercase">Sales</div>
          </div>
          <p className="text-slate-500 dark:text-zinc-400 text-[10px] font-black uppercase tracking-widest">Total Orders</p>
          <p className="text-3xl font-black dark:text-white">{storeConfig.orders.length}</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-2xl bg-primary-600 text-white shadow-lg shadow-primary-500/20"><Mail className="w-6 h-6" /></div>
            <div className="text-xs font-black text-primary-500 uppercase tracking-widest">{unreadMain} New</div>
          </div>
          <p className="text-slate-500 dark:text-zinc-400 text-[10px] font-black uppercase tracking-widest">Main Inquiries</p>
          <p className="text-3xl font-black dark:text-white">{mainInquiries.length}</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-2xl bg-rose-600 text-white shadow-lg shadow-rose-500/20"><MessageSquare className="w-6 h-6" /></div>
            <div className="text-xs font-black text-rose-500 uppercase tracking-widest">{unreadStore} New</div>
          </div>
          <p className="text-slate-500 dark:text-zinc-400 text-[10px] font-black uppercase tracking-widest">Store Inquiries</p>
          <p className="text-3xl font-black dark:text-white">{storeInquiries.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm">
          <h2 className="text-xl font-black dark:text-white mb-6 uppercase tracking-tight">Revenue Trend (₹)</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[ {n: 'Mon', v: 400}, {n: 'Tue', v: 300}, {n: 'Wed', v: 900}, {n: 'Thu', v: 600}, {n: 'Fri', v: 1200}, {n: 'Sat', v: 800}, {n: 'Sun', v: 1100} ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                <XAxis dataKey="n" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip contentStyle={{borderRadius: '16px', border: 'none', background: '#18181b', color: '#fff'}} />
                <Area type="monotone" dataKey="v" stroke="#10b981" strokeWidth={4} fill="rgba(16, 185, 129, 0.1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm overflow-hidden">
          <h2 className="text-xl font-black dark:text-white mb-6 uppercase tracking-tight">Recent Activity</h2>
          <div className="space-y-4">
            {storeConfig.orders.slice().reverse().slice(0, 5).map((ord) => (
              <div key={ord.id} className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-zinc-800/50 rounded-2xl transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm bg-primary-100 text-primary-600 dark:bg-primary-950/40">
                    {ord.customerName[0]}
                  </div>
                  <div>
                    <p className="font-bold text-sm dark:text-white">{ord.customerName}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-black">{ord.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-sm text-emerald-600">₹{ord.amount}</p>
                  <p className="text-[10px] uppercase font-bold text-slate-400">{ord.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
