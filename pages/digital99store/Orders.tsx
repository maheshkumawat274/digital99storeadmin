
import React, { useState } from 'react';
import { CreditCard, CheckCircle2, Clock, Trash2, ExternalLink, ShieldCheck, Mail, Send, AlertCircle } from 'lucide-react';
import { Order, Product, PaymentStatus, EmailTemplate, EmailLog } from '../../types/types';

interface OrdersProps {
  orders: Order[];
  products: Product[];
  emailTemplates: { success: EmailTemplate; failed: EmailTemplate; pending: EmailTemplate };
  emailLogs: EmailLog[];
  onUpdate: (orders: Order[]) => void;
  onUpdateLogs: (logs: EmailLog[]) => void;
}

const Orders: React.FC<OrdersProps> = ({ orders, products, emailTemplates, emailLogs, onUpdate, onUpdateLogs }) => {
  const [toast, setToast] = useState<string | null>(null);

  const triggerEmail = (order: Order, type: 'success' | 'failed' | 'pending') => {
    let template;
    if (type === 'success') template = emailTemplates.success;
    else if (type === 'failed') template = emailTemplates.failed;
    else template = emailTemplates.pending;
    
    // Process template variables
    const process = (text: string) => text
      .replace('{ORDER_ID}', order.id)
      .replace('{USER_NAME}', order.customerName)
      .replace('{PRODUCT_NAME}', order.productTitle);

    const newLog: EmailLog = {
      id: `LOG-${Date.now()}`,
      orderId: order.id,
      recipientEmail: order.customerEmail,
      recipientName: order.customerName,
      type: type,
      timestamp: new Date().toLocaleString(),
      subject: process(template.subject),
      content: process(template.body)
    };

    onUpdateLogs([...emailLogs, newLog]);
    setToast(`${type.charAt(0).toUpperCase() + type.slice(1)} Email Dispatched`);
    setTimeout(() => setToast(null), 3000);
  };

  const updateStatus = (orderId: string, newStatus: PaymentStatus) => {
    const updatedOrders = orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
    onUpdate(updatedOrders);

    // Auto-trigger emails for transitions
    const order = orders.find(o => o.id === orderId);
    if (order && (newStatus === 'success' || newStatus === 'failed' || newStatus === 'pending')) {
      triggerEmail(order, newStatus);
    }
  };

  const deleteOrder = (id: string) => {
    if (confirm('Permanently remove this order record?')) {
      onUpdate(orders.filter(o => o.id !== id));
    }
  };

  const getStatusStyle = (status: PaymentStatus) => {
    switch (status) {
      case 'success': return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400';
      case 'pending': return 'bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400';
      case 'failed': return 'bg-rose-100 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-white uppercase">Transaction Control</h1>
          <p className="text-slate-500 dark:text-zinc-400 font-medium italic">Manage payments and monitor digital asset delivery.</p>
        </div>
        {toast && (
          <div className="bg-emerald-600 text-white px-6 py-3 rounded-2xl shadow-xl shadow-emerald-500/30 flex items-center gap-2 animate-in slide-in-from-top-4">
            <Send className="w-4 h-4" /> <span className="text-xs font-black uppercase tracking-widest">{toast}</span>
          </div>
        )}
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-zinc-800/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
              <tr>
                <th className="px-8 py-5">TX ID</th>
                <th className="px-8 py-5">Customer Identity</th>
                <th className="px-8 py-5">Product SKU</th>
                <th className="px-8 py-5">Payment Flow</th>
                <th className="px-8 py-5">Email Sync</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
              {orders.slice().reverse().map(ord => {
                const logsForOrder = emailLogs.filter(l => l.orderId === ord.id);
                return (
                  <tr key={ord.id} className="hover:bg-slate-50 dark:hover:bg-zinc-800/20 transition-all group">
                    <td className="px-8 py-6 font-mono text-[10px] dark:text-zinc-400 uppercase">{ord.id}</td>
                    <td className="px-8 py-6">
                      <p className="font-black dark:text-white text-sm uppercase tracking-tight leading-tight">{ord.customerName}</p>
                      <p className="text-[10px] text-slate-500 font-bold mt-0.5">{ord.customerEmail}</p>
                    </td>
                    <td className="px-8 py-6">
                       <p className="text-xs font-black dark:text-zinc-300 uppercase truncate max-w-[150px]">{ord.productTitle}</p>
                       <p className="text-[10px] text-emerald-600 font-black tracking-widest mt-0.5">₹{ord.amount}</p>
                    </td>
                    <td className="px-8 py-6">
                      <select 
                        value={ord.status} 
                        onChange={(e) => updateStatus(ord.id, e.target.value as PaymentStatus)}
                        className={`text-[10px] font-black uppercase px-4 py-2 rounded-xl border-none focus:ring-0 cursor-pointer shadow-sm ${getStatusStyle(ord.status)}`}
                      >
                        <option value="success">Confirmed</option>
                        <option value="pending">Processing</option>
                        <option value="failed">Declined</option>
                        <option value="refunded">Reversed</option>
                      </select>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <div className={`w-2.5 h-2.5 rounded-full ${logsForOrder.length > 0 ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                          {logsForOrder.length} {logsForOrder.length === 1 ? 'Sent' : 'Dispatched'}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button onClick={() => deleteOrder(ord.id)} className="p-2.5 bg-slate-50 dark:bg-zinc-800 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all shadow-sm"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
