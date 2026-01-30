
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import StoreDashboard from './pages/digital99store/StoreDashboard';
import Contacts from './pages/Contacts';
import HeroSettings from './pages/digital99store/HeroSettings';
import BrowseSettings from './pages/digital99store/BrowseSettings';
import WhyChooseSettings from './pages/digital99store/WhyChooseSettings';
import NewsletterSettings from './pages/digital99store/NewsletterSettings';
import Categories from './pages/digital99store/Categories';
import Products from './pages/digital99store/Products';
import Orders from './pages/digital99store/Orders';
import Users from './pages/digital99store/Users';
import StoreSettings from './pages/digital99store/StoreSettings';
import EmailLogs from './pages/digital99store/EmailLogs';
import { ContactQuery, Digital99StoreConfig, RegisteredUser } from './types/types';
import { 
  INITIAL_QUERIES, 
  INITIAL_USERS, 
  INITIAL_STORE_CONFIG 
} from './dummydata/dummyData';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => localStorage.getItem('theme') === 'dark');
  // Store only store queries
  const [queries, setQueries] = useState<ContactQuery[]>(INITIAL_QUERIES.filter(q => q.source === 'store'));
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>(INITIAL_USERS);
  const [storeConfig, setStoreConfig] = useState<Digital99StoreConfig>(INITIAL_STORE_CONFIG);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const updateStoreConfig = (newConfig: Partial<Digital99StoreConfig>) => {
    setStoreConfig(prev => ({ ...prev, ...newConfig }));
  };

  const handleQueryDelete = (id: string) => setQueries(prev => prev.filter(q => q.id !== id));
  const handleQueryBulkDelete = (ids: string[]) => setQueries(prev => prev.filter(q => !ids.includes(q.id)));
  const handleQueryRead = (id: string) => setQueries(prev => prev.map(q => q.id === id ? { ...q, isRead: true } : q));

  return (
    <Router>
      <Layout 
        isDarkMode={isDarkMode} 
        toggleTheme={() => setIsDarkMode(!isDarkMode)} 
        queries={queries} 
        markAsRead={handleQueryRead}
      >
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          {/* Digital99Store Admin Routes */}
          <Route path="/dashboard" element={<StoreDashboard config={storeConfig} users={registeredUsers} onUpdateConfig={updateStoreConfig} queries={queries} />} />
          <Route path="/users" element={<Users users={registeredUsers} products={storeConfig.products} onUpdate={setRegisteredUsers} />} />
          <Route path="/orders" element={<Orders orders={storeConfig.orders} products={storeConfig.products} emailTemplates={storeConfig.settings.emailTemplates} emailLogs={storeConfig.emailLogs} onUpdate={(orders) => updateStoreConfig({ orders })} onUpdateLogs={(emailLogs) => updateStoreConfig({ emailLogs })} />} />
          <Route path="/email-logs" element={<EmailLogs logs={storeConfig.emailLogs} />} />
          <Route path="/queries" element={<Contacts queries={queries} onDelete={handleQueryDelete} onBulkDelete={handleQueryBulkDelete} onMarkAsRead={handleQueryRead} />} />
          <Route path="/products" element={<Products products={storeConfig.products} categories={storeConfig.categories} onSave={(products) => updateStoreConfig({ products })} />} />
          <Route path="/categories" element={<Categories categories={storeConfig.categories} onSave={(categories) => updateStoreConfig({ categories })} />} />
          <Route path="/hero" element={<HeroSettings config={storeConfig.hero} onSave={(hero) => updateStoreConfig({ hero })} />} />
          <Route path="/browse" element={<BrowseSettings config={storeConfig.browse} onSave={(browse) => updateStoreConfig({ browse })} />} />
          <Route path="/why-choose" element={<WhyChooseSettings config={storeConfig.whyChoose} onSave={(whyChoose) => updateStoreConfig({ whyChoose })} />} />
          <Route path="/newsletter" element={<NewsletterSettings config={storeConfig.newsletter} onSave={(newsletter) => updateStoreConfig({ newsletter })} />} />
          <Route path="/settings" element={<StoreSettings settings={storeConfig.settings} onSave={(settings) => updateStoreConfig({ settings })} />} />
          
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
