
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Users, X, ShieldCheck, BarChart3, MessageSquare, 
  Settings as SettingsIcon, Mail, Send, CreditCard, 
  Package, Tags, Monitor, LayoutTemplate, Star
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: BarChart3 },
    { name: 'Manage Orders', path: '/orders', icon: CreditCard },
    { name: 'User Directory', path: '/users', icon: Users },
    { name: 'Product Catalog', path: '/products', icon: Package },
    { name: 'Support Inquiries', path: '/queries', icon: MessageSquare },
    { name: 'Email Logs', path: '/email-logs', icon: Send },
    { name: 'Category Manager', path: '/categories', icon: Tags },
    { name: 'Hero Editor', path: '/hero', icon: Monitor },
    { name: 'Browse Section', path: '/browse', icon: LayoutTemplate },
    { name: 'Trust Factors', path: '/why-choose', icon: Star },
    { name: 'Newsletter', path: '/newsletter', icon: Mail },
    { name: 'Site Settings', path: '/settings', icon: SettingsIcon },
  ];

  return (
    <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-white dark:bg-zinc-900 border-r border-slate-200 dark:border-zinc-800 transform transition-transform duration-300 md:translate-x-0 md:static ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="h-full flex flex-col">
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 p-1.5 rounded-lg shadow-lg shadow-emerald-500/20"><ShieldCheck className="w-6 h-6 text-white" /></div>
            <span className="text-lg font-black tracking-tight dark:text-white">Digital99Store</span>
          </div>
          <button onClick={onClose} className="md:hidden text-slate-500"><X className="w-6 h-6" /></button>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <p className="px-4 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-4">Core Management</p>
          
          {menuItems.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path} 
              className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 font-black shadow-sm' : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-800'}`}
            >
              <item.icon className="w-5 h-5" /> <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
        
        <div className="p-4 border-t border-slate-100 dark:border-zinc-800">
           <div className="bg-slate-50 dark:bg-zinc-800/50 p-4 rounded-2xl">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">System Status</p>
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                 <span className="text-xs font-bold dark:text-white">Live Operations</span>
              </div>
           </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
