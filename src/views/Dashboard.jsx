import React from 'react';
import { Users, DollarSign, ShoppingBag, Activity, Flame, Calendar, Award } from 'lucide-react';

export default function Dashboard({ clients, sales, payments, wods, onNavigate }) {
  // Compute Stats
  const totalClients = clients.length;
  const activeClients = clients.filter(c => c.membership.status === 'paid').length;
  const totalRevenue = payments.reduce((acc, curr) => acc + curr.amount, 0);
  const totalStoreSales = sales.reduce((acc, curr) => acc + curr.total, 0);
  
  // Get Today's WOD (the first one)
  const todayWod = wods[0] || { name: 'Rest Day', type: 'N/A', description: '¡Día de descanso! Recupera bien tu cuerpo.' };
  
  // Find top athlete based on levels
  const topAthlete = [...clients].sort((a, b) => b.xp - a.xp)[0] || { name: 'Ninguno', level: 0, xp: 0 };

  return (
    <div>
      <div className="top-header">
        <div>
          <h1>Dashboard General</h1>
          <p className="subtitle">Bienvenido a la consola de administración de tu Box.</p>
        </div>
        <div className="athlete-badge-top">
          <Flame size={16} color="var(--primary)" />
          <span>Top Atleta: <strong>{topAthlete.name}</strong> (Lvl {topAthlete.level})</span>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="dashboard-grid">
        <div className="glass-card glow-primary" onClick={() => onNavigate('clientes')} style={{ cursor: 'pointer' }}>
          <div className="card-icon-wrapper">
            <Users size={24} />
          </div>
          <div className="card-title">Atletas Registrados</div>
          <div className="card-value">{totalClients}</div>
          <div className="card-trending trending-up">
            <Activity size={14} />
            <span>{activeClients} activos ahora</span>
          </div>
        </div>

        <div className="glass-card glow-primary" onClick={() => onNavigate('cuotas')} style={{ cursor: 'pointer' }}>
          <div className="card-icon-wrapper" style={{ color: 'var(--color-success)' }}>
            <DollarSign size={24} />
          </div>
          <div className="card-title">Ingresos Membresías</div>
          <div className="card-value">${totalRevenue} USD</div>
          <div className="card-trending trending-up">
            <span>Sección de facturación y control</span>
          </div>
        </div>

        <div className="glass-card glow-primary" onClick={() => onNavigate('tienda')} style={{ cursor: 'pointer' }}>
          <div className="card-icon-wrapper" style={{ color: 'var(--secondary)' }}>
            <ShoppingBag size={24} />
          </div>
          <div className="card-title">Ventas de Tienda</div>
          <div className="card-value">${totalStoreSales} USD</div>
          <div className="card-trending trending-up">
            <span>POS rápido y control de stock</span>
          </div>
        </div>

        <div className="glass-card glow-primary" onClick={() => onNavigate('gamificacion')} style={{ cursor: 'pointer' }}>
          <div className="card-icon-wrapper" style={{ color: '#fbbf24' }}>
            <Award size={24} />
          </div>
          <div className="card-title">Nivel Promedio Box</div>
          <div className="card-value">Lvl {Math.round(clients.reduce((acc, c) => acc + c.level, 0) / totalClients) || 1}</div>
          <div className="card-trending trending-up">
            <span>Gamificación & Ránking del WOD</span>
          </div>
        </div>
      </div>

      {/* Two Column Section */}
      <div className="section-grid">
        {/* Today's WOD Details */}
        <div className="glass-card glow-primary" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Calendar color="var(--primary)" size={20} />
              <h3 style={{ fontSize: '20px', fontWeight: '800' }}>WOD del Día: {todayWod.name}</h3>
            </div>
            <span className="status-badge paid" style={{ background: 'rgba(212, 255, 0, 0.1)', color: 'var(--primary)', borderColor: 'var(--primary)' }}>
              {todayWod.type}
            </span>
          </div>
          
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px', whiteSpace: 'pre-line', fontFamily: 'monospace', color: '#c5c6c7', fontSize: '15px', border: '1px solid rgba(255, 255, 255, 0.03)' }}>
            {todayWod.description}
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Resultados registrados hoy: <strong>{todayWod.results?.length || 0} atletas</strong></span>
            <button className="btn btn-primary" onClick={() => onNavigate('gamificacion')}>
              Ver Leaderboard
            </button>
          </div>
        </div>

        {/* Quick PR Activity Feed */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '800', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            Últimos Récords Personales (PRs)
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {clients.slice(0, 4).map(client => {
              // Select a random PR just for display
              const prs = Object.entries(client.prs);
              const [lift, weight] = prs[Math.floor((client.name.length) % prs.length)] || ['deadlift', 100];
              const formatLift = lift === 'deadlift' ? 'Deadlift' : lift === 'cleanJerk' ? 'Clean & Jerk' : lift === 'snatch' ? 'Snatch' : 'Back Squat';
              return (
                <div key={client.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.02)', padding: '10px 14px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
                  <img src={client.avatar} alt={client.name} className="avatar-md" />
                  <div style={{ flexGrow: 1 }}>
                    <div style={{ fontWeight: '700', fontSize: '14px' }}>{client.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Subió su marca de <strong style={{ color: 'var(--primary)' }}>{formatLift}</strong></div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontWeight: '800', fontSize: '16px', color: 'var(--primary)' }}>{weight} kg</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
