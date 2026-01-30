
import React, { useState } from 'react';
import { Mail, Search, Clock, Send, Eye, X, User, AlertCircle, CheckCircle2 } from 'lucide-react';
import { EmailLog } from '../../types/types';

interface EmailLogsProps {
  logs: EmailLog[];
}

const EmailLogs: React.FC<EmailLogsProps> = ({ logs }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLog, setSelectedLog] = useState<EmailLog | null>(null);

  const filteredLogs = logs.filter(l => 
    l.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.recipientEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.orderId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-emerald-50 uppercase tracking-tighter">Communication Logs</h1>
          <p className="text-slate-500 dark:text-zinc-400 font-medium italic">Tracking all automated transactional emails dispatched to users.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-zinc-800">
           <div className="relative max-w-lg">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
             <input 
               type="text" 
               placeholder="Search by name, email, or order ID..." 
               value={searchTerm} 
               onChange={(e) => setSearchTerm(e.target.value)} 
               className="w-full bg-emerald-50/10 dark:bg-zinc-800 rounded-2xl pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-emerald-500/20 border-none dark:text-white" 
             />
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-emerald-50/30 dark:bg-zinc-800/50 text-emerald-700 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest">
              <tr>
                <th className="px-8 py-5">Event Detail</th>
                <th className="px-8 py-5">Recipient</th>
                <th className="px-8 py-5">Status Context</th>
                <th className="px-8 py-5">Timestamp</th>
                <th className="px-8 py-5 text-right">Dispatch Preview</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-50 dark:divide-zinc-800">
              {filteredLogs.slice().reverse().map(log => (
                <tr key={log.id} className="hover:bg-emerald-50/20 dark:hover:bg-zinc-800/30 transition-all">
                  <td className="px-8 py-6 font-mono text-[10px] dark:text-zinc-400 uppercase">{log.orderId}</td>
                  <td className="px-8 py-6">
                    <p className="font-black text-sm dark:text-white leading-tight uppercase tracking-tight">{log.recipientName}</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-tight font-bold">{log.recipientEmail}</p>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl border flex items-center gap-2 w-fit ${
                      log.type === 'success' 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/30' 
                      : log.type === 'pending'
                      ? 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/30'
                      : 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-950/30'
                    }`}>
                      {log.type === 'success' ? <CheckCircle2 className="w-3 h-3" /> : log.type === 'pending' ? <Clock className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                      Payment {log.type}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-[10px] font-bold text-slate-400 flex items-center gap-1.5 italic">
                    <Clock className="w-3.5 h-3.5" /> {log.timestamp}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => setSelectedLog(log)}
                      className="p-2.5 bg-emerald-50 dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400 rounded-xl hover:scale-110 transition-transform shadow-sm border border-emerald-100 dark:border-zinc-700"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredLogs.length === 0 && (
            <div className="p-20 text-center space-y-4">
               <div className="w-20 h-20 bg-emerald-50 dark:bg-zinc-800/50 rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-emerald-200 dark:border-zinc-700">
                 <Send className="w-8 h-8 text-emerald-300" />
               </div>
               <div>
                  <p className="text-xl font-black dark:text-white uppercase tracking-tight">No dispatch records found</p>
                  <p className="text-slate-500 dark:text-zinc-400 font-medium italic">Transactional emails are logged here after automated events.</p>
               </div>
            </div>
          )}
        </div>
      </div>

      {/* Email Preview Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
           <div className="bg-white dark:bg-zinc-900 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300 flex flex-col">
              <div className="p-8 border-b border-emerald-50 dark:border-zinc-800 flex justify-between items-center bg-emerald-50/30 dark:bg-zinc-800/50">
                 <div>
                    <h2 className="text-2xl font-black dark:text-white tracking-tight uppercase">Email Snapshot</h2>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 italic">Post-Dispatch Inspection Trace</p>
                 </div>
                 <button onClick={() => setSelectedLog(null)} className="p-3 bg-white dark:bg-zinc-800 rounded-full shadow-sm hover:scale-110 transition-transform"><X className="w-5 h-5 text-slate-400" /></button>
              </div>
              <div className="flex-1 p-8 space-y-6 overflow-y-auto max-h-[500px]">
                 <div className="space-y-4">
                    <div className="flex items-center gap-3 text-xs bg-emerald-50/20 dark:bg-zinc-800 p-4 rounded-2xl border border-emerald-50 dark:border-zinc-700">
                       <User className="w-4 h-4 text-emerald-500" />
                       <div>
                          <p className="font-black text-[10px] text-slate-400 uppercase tracking-widest">Recipient Identity</p>
                          <p className="dark:text-white font-bold">{selectedLog.recipientName} ({selectedLog.recipientEmail})</p>
                       </div>
                    </div>
                    <div className="space-y-2">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Encoded Subject</p>
                       <p className="text-sm font-black dark:text-white p-4 bg-emerald-50/10 dark:bg-zinc-800 rounded-2xl border border-emerald-50 dark:border-zinc-700">{selectedLog.subject}</p>
                    </div>
                    <div className="space-y-2">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Message Payload</p>
                       <div className="text-sm dark:text-zinc-300 p-6 bg-slate-50 dark:bg-zinc-800 rounded-2xl border border-slate-100 dark:border-zinc-800 whitespace-pre-wrap leading-relaxed font-medium italic">
                         {selectedLog.content}
                       </div>
                    </div>
                 </div>
              </div>
              <div className="p-8 bg-emerald-50/30 dark:bg-zinc-800/50 border-t border-emerald-50 dark:border-zinc-800 flex justify-end">
                 <button onClick={() => setSelectedLog(null)} className="bg-emerald-600 text-white px-8 py-3 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-emerald-500/20 transition-all active:scale-95">Dismiss View</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default EmailLogs;
