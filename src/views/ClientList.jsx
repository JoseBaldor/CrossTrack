import React, { useState } from 'react';
import { Search, UserPlus, Flame, Award, Dumbbell, ShieldAlert, Plus, X } from 'lucide-react';
import { badges as allBadges } from '../mockData';

export default function ClientList({ clients, onUpdateClients }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedClient, setSelectedClient] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // New Client Form State
  const [newClient, setNewClient] = useState({
    name: '',
    email: '',
    phone: '',
    planId: 'p3',
    deadlift: 100,
    cleanJerk: 60,
    snatch: 40,
    backSquat: 80
  });

  // PR Form State for Selected Client edit
  const [editingPrs, setEditingPrs] = useState({
    deadlift: 0,
    cleanJerk: 0,
    snatch: 0,
    backSquat: 0
  });

  const handleSearchChange = (e) => setSearchTerm(e.target.value);
  const handleFilterChange = (e) => setStatusFilter(e.target.value);

  // Filter clients
  const filteredClients = clients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          client.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = statusFilter === 'all' || client.membership.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  // Open details and load editing PRs
  const openDetails = (client) => {
    setSelectedClient(client);
    setEditingPrs({ ...client.prs });
  };

  // Add XP and level up if needed (1000 XP per level)
  const addXp = (clientId, amount) => {
    const updated = clients.map(c => {
      if (c.id === clientId) {
        const newXp = c.xp + amount;
        const newLevel = Math.floor(newXp / 1000) + 1;
        return {
          ...c,
          xp: newXp,
          level: newLevel,
          attendanceCount: amount === 100 ? c.attendanceCount + 1 : c.attendanceCount
        };
      }
      return c;
    });
    onUpdateClients(updated);
    // Refresh modal focus
    const newSelected = updated.find(c => c.id === clientId);
    setSelectedClient(newSelected);
  };

  // Save PR values and award XP (+150 XP for setting a new PR!)
  const savePrs = () => {
    const updated = clients.map(c => {
      if (c.id === selectedClient.id) {
        let xpGained = 0;
        // Check if any PR is higher than before
        Object.keys(editingPrs).forEach(key => {
          if (editingPrs[key] > c.prs[key]) {
            xpGained += 250; // 250 XP per new PR!
          }
        });

        const newXp = c.xp + xpGained;
        const newLevel = Math.floor(newXp / 1000) + 1;

        return {
          ...c,
          prs: { ...editingPrs },
          xp: newXp,
          level: newLevel
        };
      }
      return c;
    });
    onUpdateClients(updated);
    const newSelected = updated.find(c => c.id === selectedClient.id);
    setSelectedClient(newSelected);
    alert('¡Récords Personales (PRs) actualizados con éxito! ' + (selectedClient.xp !== newSelected.xp ? 'Se han otorgado XP adicionales.' : ''));
  };

  // Award Badge
  const toggleBadge = (badgeId) => {
    const updated = clients.map(c => {
      if (c.id === selectedClient.id) {
        const hasBadge = c.unlockedBadges.includes(badgeId);
        const newBadges = hasBadge 
          ? c.unlockedBadges.filter(id => id !== badgeId)
          : [...c.unlockedBadges, badgeId];
        
        // Award 500 XP on new badge
        const xpGained = !hasBadge ? 500 : 0;
        const newXp = c.xp + xpGained;
        const newLevel = Math.floor(newXp / 1000) + 1;

        return {
          ...c,
          unlockedBadges: newBadges,
          xp: newXp,
          level: newLevel
        };
      }
      return c;
    });
    onUpdateClients(updated);
    setSelectedClient(updated.find(c => c.id === selectedClient.id));
  };

  // Handle adding new client
  const handleAddClientSubmit = (e) => {
    e.preventDefault();
    if (!newClient.name || !newClient.email) {
      alert('Por favor completa Nombre e Email.');
      return;
    }

    const created = {
      id: `c-${Date.now()}`,
      name: newClient.name,
      email: newClient.email,
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 900000)}?auto=format&fit=crop&q=80&w=200`,
      phone: newClient.phone || '+52 555-000-0000',
      joinDate: new Date().toISOString().split('T')[0],
      level: 1,
      xp: 100,
      membership: {
        planId: newClient.planId,
        status: 'pending',
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        price: newClient.planId === 'p3' ? 95 : newClient.planId === 'p2' ? 65 : 15
      },
      prs: {
        deadlift: Number(newClient.deadlift),
        cleanJerk: Number(newClient.cleanJerk),
        snatch: Number(newClient.snatch),
        backSquat: Number(newClient.backSquat)
      },
      unlockedBadges: [],
      attendanceCount: 0
    };

    onUpdateClients([...clients, created]);
    setIsAddOpen(false);
    // Reset form
    setNewClient({
      name: '',
      email: '',
      phone: '',
      planId: 'p3',
      deadlift: 100,
      cleanJerk: 60,
      snatch: 40,
      backSquat: 80
    });
    alert('Atleta agregado correctamente. ¡Bienvenido a CrossTrack!');
  };

  return (
    <div>
      {/* Top Header */}
      <div className="top-header">
        <div>
          <h1>Gestión de Atletas</h1>
          <p className="subtitle">Administra tu comunidad, otorga logros y monitorea marcas personales.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsAddOpen(true)}>
          <UserPlus size={18} />
          Agregar Atleta
        </button>
      </div>

      {/* Roster Controls */}
      <div className="glass-card" style={{ marginBottom: '24px', padding: '16px 24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Search bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.2)', padding: '8px 16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', flexGrow: 1, maxWidth: '400px' }}>
            <Search size={18} color="var(--text-muted)" />
            <input 
              type="text" 
              placeholder="Buscar atleta por nombre o email..." 
              value={searchTerm}
              onChange={handleSearchChange}
              style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none', fontFamily: 'inherit' }}
            />
          </div>

          {/* Filters */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <select 
              value={statusFilter} 
              onChange={handleFilterChange} 
              className="form-select"
              style={{ background: 'rgba(0,0,0,0.3)', padding: '10px 16px' }}
            >
              <option value="all">Todas las Membresías</option>
              <option value="paid">Al Día (Pagado)</option>
              <option value="pending">Pendientes</option>
              <option value="overdue">Vencidos</option>
            </select>
          </div>

        </div>
      </div>

      {/* Roster Table */}
      <div className="glass-card" style={{ padding: '0px' }}>
        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Atleta</th>
                <th>Membresía</th>
                <th>Clases</th>
                <th>Gamificación</th>
                <th style={{ textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map(client => (
                <tr key={client.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img src={client.avatar} alt={client.name} className="avatar-md" />
                      <div>
                        <div style={{ fontWeight: '700', fontSize: '15px' }}>{client.name}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{client.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${client.membership.status}`}>
                      {client.membership.status === 'paid' ? 'Pagado' : client.membership.status === 'pending' ? 'Pendiente' : 'Vencido'}
                    </span>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                      Expira: {client.membership.expiryDate}
                    </div>
                  </td>
                  <td style={{ fontWeight: '600' }}>
                    {client.attendanceCount} asistencias
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ background: 'var(--primary)', color: 'var(--bg-darker)', padding: '2px 8px', borderRadius: '4px', fontWeight: '800', fontSize: '11px' }}>
                        LVL {client.level}
                      </span>
                      <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                        {client.xp} XP
                      </span>
                      <span style={{ display: 'flex', gap: '2px' }}>
                        {client.unlockedBadges.slice(0, 3).map(bId => {
                          const bad = allBadges.find(b => b.id === bId);
                          return bad ? <span key={bId} title={bad.name} style={{ fontSize: '14px' }}>{bad.icon}</span> : null;
                        })}
                        {client.unlockedBadges.length > 3 && <span style={{ fontSize: '11px', color: 'var(--primary)', fontWeight: 'bold' }}>+{client.unlockedBadges.length - 3}</span>}
                      </span>
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => openDetails(client)}>
                      Ver Ficha / Gamificar
                    </button>
                  </td>
                </tr>
              ))}
              {filteredClients.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                    No se encontraron atletas con los filtros seleccionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Athlete Modal */}
      {isAddOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Nuevo Atleta</h2>
              <button className="modal-close" onClick={() => setIsAddOpen(false)}><X /></button>
            </div>
            <form onSubmit={handleAddClientSubmit}>
              <div className="form-group">
                <label>Nombre Completo</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={newClient.name} 
                  onChange={(e) => setNewClient({...newClient, name: e.target.value})} 
                  placeholder="ej. Juan Pérez"
                  required
                />
              </div>
              <div className="form-group">
                <label>Correo Electrónico</label>
                <input 
                  type="email" 
                  className="form-input" 
                  value={newClient.email} 
                  onChange={(e) => setNewClient({...newClient, email: e.target.value})} 
                  placeholder="ej. juan@email.com"
                  required
                />
              </div>
              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label>Teléfono</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={newClient.phone} 
                    onChange={(e) => setNewClient({...newClient, phone: e.target.value})} 
                    placeholder="+52..."
                  />
                </div>
                <div className="form-group">
                  <label>Plan de Membresía</label>
                  <select 
                    className="form-select" 
                    value={newClient.planId} 
                    onChange={(e) => setNewClient({...newClient, planId: e.target.value})}
                  >
                    <option value="p3">Elite Unlimited ($95)</option>
                    <option value="p2">Estándar 3x ($65)</option>
                    <option value="p1">Daily Pass ($15)</option>
                  </select>
                </div>
              </div>

              <div style={{ margin: '20px 0 10px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '15px' }}>
                <label style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--primary)', textTransform: 'uppercase' }}>Marcas Iniciales (PRs en kg)</label>
              </div>

              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
                <div className="form-group">
                  <label>Deadlift</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={newClient.deadlift} 
                    onChange={(e) => setNewClient({...newClient, deadlift: e.target.value})} 
                  />
                </div>
                <div className="form-group">
                  <label>Back Squat</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={newClient.backSquat} 
                    onChange={(e) => setNewClient({...newClient, backSquat: e.target.value})} 
                  />
                </div>
                <div className="form-group">
                  <label>Clean & Jerk</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={newClient.cleanJerk} 
                    onChange={(e) => setNewClient({...newClient, cleanJerk: e.target.value})} 
                  />
                </div>
                <div className="form-group">
                  <label>Snatch</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={newClient.snatch} 
                    onChange={(e) => setNewClient({...newClient, snatch: e.target.value})} 
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsAddOpen(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Guardar Atleta</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Details & Gamification Modal */}
      {selectedClient && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '650px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div className="modal-header">
              <h2>Ficha de Atleta</h2>
              <button className="modal-close" onClick={() => setSelectedClient(null)}><X /></button>
            </div>
            
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '24px', background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <img src={selectedClient.avatar} alt={selectedClient.name} className="avatar-lg" />
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '800' }}>{selectedClient.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{selectedClient.email} | {selectedClient.phone}</p>
                <div style={{ display: 'flex', gap: '8px', marginTop: '10px', alignItems: 'center' }}>
                  <span style={{ background: 'var(--primary)', color: 'var(--bg-darker)', padding: '4px 10px', borderRadius: '4px', fontWeight: '900', fontSize: '12px' }}>
                    LEVEL {selectedClient.level}
                  </span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
                    {selectedClient.xp} XP Totales
                  </span>
                  <span style={{ fontSize: '12px', background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '4px', color: 'var(--text-muted)' }}>
                    {selectedClient.attendanceCount} Asistencias
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Gamify Action triggers */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: '800', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '10px' }}>Acciones Rápidas de Gamificación</h4>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button className="btn btn-secondary" style={{ padding: '8px 12px', fontSize: '12px' }} onClick={() => addXp(selectedClient.id, 100)}>
                  🏋️ Log Asistencia (+100 XP)
                </button>
                <button className="btn btn-secondary" style={{ padding: '8px 12px', fontSize: '12px' }} onClick={() => addXp(selectedClient.id, 300)}>
                  🔥 Completar WOD RX (+300 XP)
                </button>
                <button className="btn btn-secondary" style={{ padding: '8px 12px', fontSize: '12px' }} onClick={() => addXp(selectedClient.id, 150)}>
                  ⚡ Completar WOD Escala (+150 XP)
                </button>
              </div>
            </div>

            {/* PRs Management Board */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: '800', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Dumbbell size={16} /> Marcas Personales (PRs en kg)
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label style={{ fontSize: '11px' }}>Deadlift</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={editingPrs.deadlift}
                    onChange={(e) => setEditingPrs({...editingPrs, deadlift: Number(e.target.value)})}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label style={{ fontSize: '11px' }}>Back Squat</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={editingPrs.backSquat}
                    onChange={(e) => setEditingPrs({...editingPrs, backSquat: Number(e.target.value)})}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label style={{ fontSize: '11px' }}>Clean & Jerk</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={editingPrs.cleanJerk}
                    onChange={(e) => setEditingPrs({...editingPrs, cleanJerk: Number(e.target.value)})}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label style={{ fontSize: '11px' }}>Snatch</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={editingPrs.snatch}
                    onChange={(e) => setEditingPrs({...editingPrs, snatch: Number(e.target.value)})}
                  />
                </div>
              </div>
              <button className="btn btn-primary" style={{ width: '100%', marginTop: '12px', padding: '8px 12px', fontSize: '13px' }} onClick={savePrs}>
                Guardar PRs (+250 XP por aumento)
              </button>
            </div>

            {/* Badges / Medals section */}
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: '800', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Award size={16} /> Medallas e Insignias de Honor
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {allBadges.map(badge => {
                  const unlocked = selectedClient.unlockedBadges.includes(badge.id);
                  return (
                    <div 
                      key={badge.id} 
                      className={`badge-item tier-${badge.tier}`} 
                      style={{ 
                        opacity: unlocked ? 1 : 0.4, 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        cursor: 'pointer',
                        background: unlocked ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.01)'
                      }}
                      onClick={() => toggleBadge(badge.id)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span className="badge-icon">{badge.icon}</span>
                        <div>
                          <div style={{ fontWeight: '700', fontSize: '13px', color: unlocked ? 'white' : 'var(--text-muted)' }}>{badge.name}</div>
                          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{badge.desc}</div>
                        </div>
                      </div>
                      <span style={{ fontSize: '11px', fontWeight: '800', color: unlocked ? 'var(--primary)' : 'var(--text-muted)' }}>
                        {unlocked ? 'ADQUIRIDA' : 'BLOQUEADA'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
