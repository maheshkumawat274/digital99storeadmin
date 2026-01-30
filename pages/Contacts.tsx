
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Trash2, Search, Download, CheckCircle2, CheckCheck, MessageSquare
} from 'lucide-react';
import { ContactQuery } from '../types/types';

interface ContactsProps {
  queries: ContactQuery[];
  onDelete: (id: string) => void;
  onBulkDelete: (ids: string[]) => void;
  onMarkAsRead: (id: string) => void;
}

const Contacts: React.FC<ContactsProps> = ({ queries, onDelete, onBulkDelete, onMarkAsRead }) => {
  const [selected, setSelected] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation();
  const [highlightId, setHighlightId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const id = params.get('highlight');
    if (id) {
      setHighlightId(id);
      setTimeout(() => {
        const element = document.getElementById(`query-${id}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 500);
      const timer = setTimeout(() => setHighlightId(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [location.search]);

  const filteredQueries = queries.filter(q => 
    q.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    q.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (q.subject && q.subject.toLowerCase().includes(searchTerm.toLowerCase())) ||
    q.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) setSelected(filteredQueries.map(q => q.id));
    else setSelected([]);
  };

  const handleSelectOne = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Subject', 'Message', 'Date', 'Status'];
    const rows = queries.map(q => [q.id, `"${q.name}"`, q.email, `"${q.subject || ''}"`, `"${q.message}"`, q.date, q.isRead ? 'Read' : 'Unread']);
    const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Store_Inquiries_Export.csv`;
    link.click();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight dark:text-white uppercase tracking-tighter">Inquiry Hub</h1>
          <p className="text-slate-500 dark:text-zinc-400 font-medium italic">Managing feedback and support tickets from Digital99Store users.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={exportToCSV} className="flex items-center gap-2 px-6 py-2.5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs font-black uppercase dark:text-white hover:bg-slate-50 transition-all active:scale-95 shadow-sm">
            <Download className="w-4 h-4 text-emerald-500" /> Export Data
          </button>
          {selected.length > 0 && (
            <button onClick={() => { if(confirm('Delete selected inquiries?')) onBulkDelete(selected); setSelected([]); }} className="flex items-center gap-2 px-6 py-2.5 bg-rose-600 text-white rounded-xl text-xs font-black uppercase active:scale-95 shadow-lg shadow-rose-500/20">
              <Trash2 className="w-4 h-4" /> Clear Selected ({selected.length})
            </button>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-slate-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-zinc-800">
          <div className="relative max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
            <input 
              type="text" 
              placeholder="Search by name, email, or subject..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="w-full bg-slate-50 dark:bg-zinc-800 border-none rounded-2xl pl-12 pr-4 py-4 text-sm dark:text-zinc-300 focus:ring-2 focus:ring-emerald-500/20" 
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-zinc-800/50 text-slate-500 dark:text-zinc-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-5 w-12"><input type="checkbox" onChange={handleSelectAll} checked={selected.length === filteredQueries.length && filteredQueries.length > 0} className="w-4 h-4 rounded border-slate-300" /></th>
                <th className="px-8 py-5">Sender Identity</th>
                <th className="px-8 py-5">Topic/Subject</th>
                <th className="px-8 py-5">Message Preview</th>
                <th className="px-8 py-5">Timestamp</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
              {filteredQueries.slice().reverse().map((q) => (
                <tr id={`query-${q.id}`} key={q.id} className={`hover:bg-slate-50/50 dark:hover:bg-zinc-800/30 transition-all ${highlightId === q.id ? 'bg-emerald-50 dark:bg-emerald-950/20' : ''}`}>
                  <td className="px-8 py-6"><input type="checkbox" checked={selected.includes(q.id)} onChange={() => handleSelectOne(q.id)} className="w-4 h-4 rounded border-slate-300" /></td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center font-black text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50">{q.name[0]}</div>
                      <div>
                        <div className="font-black dark:text-white flex items-center gap-2 text-sm uppercase tracking-tight">
                          {q.name} 
                          {!q.isRead && <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50"></span>}
                        </div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase">{q.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="flex items-center gap-1.5 text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400">
                      <MessageSquare className="w-3.5 h-3.5" /> {q.subject || 'No Subject'}
                    </span>
                  </td>
                  <td className="px-8 py-6 max-w-xs">
                    <p className={`text-[11px] line-clamp-1 ${q.isRead ? 'text-slate-400' : 'text-slate-600 dark:text-zinc-300 font-bold italic'}`}>
                      {q.message}
                    </p>
                  </td>
                  <td className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-tight">{q.date}</td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-3">
                      {!q.isRead ? (
                        <button onClick={() => onMarkAsRead(q.id)} className="p-2.5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-xl hover:scale-110 transition-transform shadow-sm" title="Mark as Read">
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      ) : (
                        <div className="p-2.5 bg-slate-50 dark:bg-zinc-800 text-slate-400 rounded-xl">
                          <CheckCheck className="w-4 h-4 text-emerald-500" />
                        </div>
                      )}
                      <button onClick={() => { if(confirm('Permanently delete this inquiry?')) onDelete(q.id); }} className="p-2.5 bg-slate-50 dark:bg-zinc-800 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-all" title="Delete Inquiry">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredQueries.length === 0 && (
            <div className="p-20 text-center space-y-4">
              <div className="w-20 h-20 bg-slate-50 dark:bg-zinc-800/50 rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-slate-200 dark:border-zinc-700">
                <MessageSquare className="w-8 h-8 text-slate-300" />
              </div>
              <div>
                <p className="text-xl font-black dark:text-white uppercase tracking-tight">No inquiries matched</p>
                <p className="text-slate-500 dark:text-zinc-400 font-medium italic">Try checking for unread messages or broad search terms.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contacts;
