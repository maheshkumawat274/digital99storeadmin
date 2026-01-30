
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, 
  Menu, 
  Sun, 
  Moon, 
  Search,
  ShieldCheck,
  LogOut
} from 'lucide-react';
import { ContactQuery } from '../types/types';

interface HeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  toggleSidebar: () => void;
  queries: ContactQuery[];
  markAsRead: (id: string) => void;
}

const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleTheme, toggleSidebar, queries, markAsRead }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  
  const unreadQueries = queries.filter(q => !q.isRead);
  const unreadCount = unreadQueries.length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNotificationClick = (id: string) => {
    markAsRead(id);
    setShowNotifications(false);
    navigate(`/contacts?highlight=${id}`);
  };

  return (
    <header className="h-16 bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20 transition-colors duration-200">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg md:hidden"
        >
          <Menu className="w-6 h-6" />
        </button>
        
        <div className="hidden md:flex items-center bg-slate-100 dark:bg-zinc-800 px-3 py-1.5 rounded-full border border-slate-200 dark:border-zinc-700 w-64">
          <Search className="w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search Admin..." 
            className="bg-transparent border-none outline-none text-sm ml-2 w-full dark:text-zinc-300 placeholder-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <button 
          onClick={toggleTheme}
          className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
          aria-label="Toggle Theme"
        >
          {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
        </button>

        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full relative transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white dark:border-zinc-900">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 md:w-96 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="p-4 bg-slate-50 dark:bg-zinc-800/50 flex items-center justify-between border-b border-slate-200 dark:border-zinc-800">
                <h3 className="font-black text-xs uppercase tracking-widest dark:text-white">Recent Inquiries</h3>
                <span className="text-[10px] font-black px-2 py-0.5 bg-primary-100 text-primary-600 dark:bg-primary-950/30 dark:text-primary-400 rounded-full">
                  {unreadCount} New
                </span>
              </div>
              
              <div className="max-h-96 overflow-y-auto">
                {unreadQueries.length > 0 ? (
                  unreadQueries.slice().reverse().slice(0, 5).map((query) => (
                    <div 
                      key={query.id} 
                      onClick={() => handleNotificationClick(query.id)}
                      className="p-4 border-b border-slate-100 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800/80 cursor-pointer transition-colors bg-primary-50/30 dark:bg-primary-950/10"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-sm dark:text-white">{query.name}</span>
                        <span className="text-[10px] text-slate-400">{query.date}</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-zinc-400 line-clamp-1">{query.message}</p>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-slate-400 text-sm font-medium italic">No new queries found.</div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-zinc-800 ml-2">
           <div className="bg-primary-600 p-2 rounded-xl text-white shadow-lg shadow-primary-500/20">
              <ShieldCheck className="w-5 h-5" />
           </div>
           <div className="hidden lg:block">
              <p className="text-xs font-black leading-tight dark:text-white uppercase tracking-tight">Admin Console</p>
              <p className="text-[10px] text-slate-500 dark:text-zinc-400 leading-none">Nexus Integrated</p>
           </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
