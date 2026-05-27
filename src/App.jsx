import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  ShoppingBag, 
  Trophy, 
  Settings, 
  Activity, 
  Flame,
  Globe
} from 'lucide-react';

import Dashboard from './views/Dashboard';
import ClientList from './views/ClientList';
import Billing from './views/Billing';
import Store from './views/Store';
import Gamification from './views/Gamification';
import CMSManager from './views/CMSManager';
import PublicLanding from './views/PublicLanding';

import { 
  initialCmsData, 
  initialClients, 
  initialProducts, 
  initialSales, 
  initialPayments, 
  initialWods 
} from './mockData';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');

  // Core App States (loaded from localStorage or seeded from mockData)
  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem('crosstrack_clients');
    return saved ? JSON.parse(saved) : initialClients;
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('crosstrack_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [sales, setSales] = useState(() => {
    const saved = localStorage.getItem('crosstrack_sales');
    return saved ? JSON.parse(saved) : initialSales;
  });

  const [payments, setPayments] = useState(() => {
    const saved = localStorage.getItem('crosstrack_payments');
    return saved ? JSON.parse(saved) : initialPayments;
  });

  const [wods, setWods] = useState(() => {
    const saved = localStorage.getItem('crosstrack_wods');
    return saved ? JSON.parse(saved) : initialWods;
  });

  const [cmsData, setCmsData] = useState(() => {
    const saved = localStorage.getItem('crosstrack_cms');
    return saved ? JSON.parse(saved) : initialCmsData;
  });

  // Synchronization with localStorage on changes
  useEffect(() => {
    localStorage.setItem('crosstrack_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('crosstrack_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('crosstrack_sales', JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem('crosstrack_payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem('crosstrack_wods', JSON.stringify(wods));
  }, [wods]);

  useEffect(() => {
    localStorage.setItem('crosstrack_cms', JSON.stringify(cmsData));
  }, [cmsData]);

  // State Handlers
  const handleUpdateClients = (updated) => setClients(updated);
  const handleUpdateProducts = (updated) => setProducts(updated);
  const handleUpdateWods = (updated) => setWods(updated);
  const handleUpdateCms = (updated) => setCmsData(updated);

  const handleAddPayment = (newPayment) => {
    setPayments([newPayment, ...payments]);
  };

  const handleAddSale = (newSale) => {
    setSales([newSale, ...sales]);
  };

  // Standalone Fullscreen Public Landing Route Check
  if (activeView === 'public_site') {
    return (
      <PublicLanding 
        cmsData={cmsData} 
        clients={clients} 
        wods={wods} 
        onEnterAdmin={() => setActiveView('dashboard')} 
      />
    );
  }

  // View Router Renderer
  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard 
            clients={clients} 
            sales={sales} 
            payments={payments} 
            wods={wods} 
            onNavigate={setActiveView} 
          />
        );
      case 'clientes':
        return (
          <ClientList 
            clients={clients} 
            onUpdateClients={handleUpdateClients} 
          />
        );
      case 'cuotas':
        return (
          <Billing 
            clients={clients} 
            payments={payments} 
            onUpdateClients={handleUpdateClients} 
            onAddPayment={handleAddPayment} 
            cmsPlans={cmsData.plans}
          />
        );
      case 'tienda':
        return (
          <Store 
            products={products} 
            clients={clients} 
            sales={sales} 
            onUpdateProducts={handleUpdateProducts} 
            onAddSale={handleAddSale} 
            onUpdateClients={handleUpdateClients} 
          />
        );
      case 'gamificacion':
        return (
          <Gamification 
            wods={wods} 
            clients={clients} 
            onUpdateWods={handleUpdateWods} 
            onUpdateClients={handleUpdateClients} 
          />
        );
      case 'cms':
        return (
          <CMSManager 
            cmsData={cmsData} 
            clients={clients}
            wods={wods}
            onUpdateCms={handleUpdateCms} 
          />
        );
      default:
        return <Dashboard clients={clients} sales={sales} payments={payments} wods={wods} onNavigate={setActiveView} />;
    }
  };

  return (
    <div className="app-container">
      
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="logo-container">
          <span className="logo-icon">🏋️</span>
          <span className="logo-text">CROSS<span className="logo-accent">TRACK</span></span>
        </div>

        <nav className="nav-links">
          <li className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`}>
            <button onClick={() => setActiveView('dashboard')}>
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </button>
          </li>
          <li className={`nav-item ${activeView === 'clientes' ? 'active' : ''}`}>
            <button onClick={() => setActiveView('clientes')}>
              <Users size={18} />
              <span>Atletas</span>
            </button>
          </li>
          <li className={`nav-item ${activeView === 'cuotas' ? 'active' : ''}`}>
            <button onClick={() => setActiveView('cuotas')}>
              <CreditCard size={18} />
              <span>Cuotas</span>
            </button>
          </li>
          <li className={`nav-item ${activeView === 'tienda' ? 'active' : ''}`}>
            <button onClick={() => setActiveView('tienda')}>
              <ShoppingBag size={18} />
              <span>Tienda & POS</span>
            </button>
          </li>
          <li className={`nav-item ${activeView === 'gamificacion' ? 'active' : ''}`}>
            <button onClick={() => setActiveView('gamificacion')}>
              <Trophy size={18} />
              <span>Gamificación</span>
            </button>
          </li>
          <li className={`nav-item ${activeView === 'cms' ? 'active' : ''}`}>
            <button onClick={() => setActiveView('cms')}>
              <Settings size={18} />
              <span>Configurar Web</span>
            </button>
          </li>

          {/* Quick jump to Public Website View */}
          <li style={{ marginTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px' }} className="nav-item">
            <button onClick={() => setActiveView('public_site')} style={{ color: 'var(--primary)', background: 'rgba(212, 255, 0, 0.05)' }}>
              <Globe size={18} stroke="var(--primary)" />
              <span>Ver Web Pública</span>
            </button>
          </li>
        </nav>

        <div className="sidebar-footer">
          <div className="box-status-card">
            <span className="status-dot"></span>
            <div>
              <div style={{ fontWeight: '700', fontSize: '13px' }}>CrossTrack Box</div>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Panel Administrador</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main View Container */}
      <main className="main-content">
        {renderView()}
      </main>

    </div>
  );
}
