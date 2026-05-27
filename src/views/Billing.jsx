import React, { useState } from 'react';
import { DollarSign, FileText, CheckCircle, Clock, AlertOctagon, Plus, X } from 'lucide-react';

export default function Billing({ clients, payments, onUpdateClients, onAddPayment, cmsPlans }) {
  const [isPayOpen, setIsPayOpen] = useState(false);
  const [payForm, setPayForm] = useState({
    clientId: '',
    planId: 'p3'
  });

  // Calculate quick metrics
  const totalPaid = clients.filter(c => c.membership.status === 'paid').length;
  const totalPending = clients.filter(c => c.membership.status === 'pending').length;
  const totalOverdue = clients.filter(c => c.membership.status === 'overdue').length;
  
  const pendingClients = clients.filter(c => c.membership.status !== 'paid');

  const handleRecordPaymentSubmit = (e) => {
    e.preventDefault();
    if (!payForm.clientId) {
      alert('Por favor selecciona un atleta.');
      return;
    }

    const client = clients.find(c => c.id === payForm.clientId);
    const plan = cmsPlans.find(p => p.id === payForm.planId) || { name: 'Elite Unlimited', price: 95 };

    // Update Client Membership to "paid" and shift expiry date by 30 days
    const updatedClients = clients.map(c => {
      if (c.id === payForm.clientId) {
        return {
          ...c,
          membership: {
            ...c.membership,
            planId: payForm.planId,
            status: 'paid',
            expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            price: plan.price
          }
        };
      }
      return c;
    });

    // Record transaction
    const transaction = {
      id: `pm-${Date.now()}`,
      clientId: payForm.clientId,
      date: new Date().toISOString().split('T')[0],
      planName: plan.name,
      amount: plan.price,
      status: 'paid'
    };

    onUpdateClients(updatedClients);
    onAddPayment(transaction);
    setIsPayOpen(false);
    setPayForm({ clientId: '', planId: 'p3' });
    alert(`¡Pago de $${plan.price} USD registrado con éxito para ${client.name}! Su membresía está ahora al día.`);
  };

  return (
    <div>
      <div className="top-header">
        <div>
          <h1>Control de Cuotas y Membresías</h1>
          <p className="subtitle">Lleva el control de cobros de mensualidades y planes activos del Box.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsPayOpen(true)}>
          <DollarSign size={18} />
          Registrar Cobro
        </button>
      </div>

      {/* KPI billing stats */}
      <div className="dashboard-grid" style={{ marginBottom: '32px' }}>
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '4px solid var(--color-success)' }}>
          <div className="card-icon-wrapper" style={{ color: 'var(--color-success)', marginBottom: 0 }}>
            <CheckCircle size={20} />
          </div>
          <div>
            <div className="card-title">Membresías Al Día</div>
            <div className="card-value" style={{ fontSize: '28px', margin: 0 }}>{totalPaid}</div>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '4px solid var(--color-pending)' }}>
          <div className="card-icon-wrapper" style={{ color: 'var(--color-pending)', marginBottom: 0 }}>
            <Clock size={20} />
          </div>
          <div>
            <div className="card-title">Cobros Pendientes</div>
            <div className="card-value" style={{ fontSize: '28px', margin: 0 }}>{totalPending}</div>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '4px solid var(--color-danger)' }}>
          <div className="card-icon-wrapper" style={{ color: 'var(--color-danger)', marginBottom: 0 }}>
            <AlertOctagon size={20} />
          </div>
          <div>
            <div className="card-title">Membresías Vencidas</div>
            <div className="card-value" style={{ fontSize: '28px', margin: 0 }}>{totalOverdue}</div>
          </div>
        </div>
      </div>

      <div className="section-grid">
        {/* Payments Ledger */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            <FileText size={20} color="var(--primary)" />
            <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Historial del Libro Diario (Pagos)</h3>
          </div>

          <div className="table-wrapper">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Atleta</th>
                  <th>Plan Cobrado</th>
                  <th>Fecha</th>
                  <th style={{ textAlign: 'right' }}>Monto</th>
                </tr>
              </thead>
              <tbody>
                {payments.map(p => {
                  const client = clients.find(c => c.id === p.clientId) || { name: 'Atleta Eliminado' };
                  return (
                    <tr key={p.id}>
                      <td style={{ fontWeight: '700' }}>{client.name}</td>
                      <td>{p.planName}</td>
                      <td style={{ color: 'var(--text-muted)' }}>{p.date}</td>
                      <td style={{ textAlign: 'right', fontWeight: '800', color: 'var(--primary)' }}>
                        ${p.amount} USD
                      </td>
                    </tr>
                  );
                })}
                {payments.length === 0 && (
                  <tr>
                    <td colSpan="4" style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                      No hay cobros registrados todavía en esta sesión.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Panel / Unpaid Alerts */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '800', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            Atletas Sin Pagar (Cobro Urgente)
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {pendingClients.map(c => (
              <div 
                key={c.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  background: 'rgba(255,255,255,0.01)', 
                  border: '1px solid rgba(255,255,255,0.04)',
                  padding: '12px', 
                  borderRadius: '8px' 
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img src={c.avatar} alt={c.name} className="avatar-md" />
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '14px' }}>{c.name}</div>
                    <span className={`status-badge ${c.membership.status}`} style={{ fontSize: '9px', padding: '2px 6px', marginTop: '4px' }}>
                      {c.membership.status === 'pending' ? 'Pendiente' : 'Vencido'}
                    </span>
                  </div>
                </div>
                <button 
                  className="btn btn-primary" 
                  style={{ padding: '6px 12px', fontSize: '11px' }}
                  onClick={() => {
                    setPayForm({ clientId: c.id, planId: c.membership.planId });
                    setIsPayOpen(true);
                  }}
                >
                  Cobrar
                </button>
              </div>
            ))}
            {pendingClients.length === 0 && (
              <div style={{ textAlign: 'center', color: 'var(--color-success)', padding: '20px', fontSize: '14px' }}>
                🎉 ¡Excelente! Todos los atletas tienen su membresía al día.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Record Payment Form Modal */}
      {isPayOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Registrar Pago de Membresía</h2>
              <button className="modal-close" onClick={() => setIsPayOpen(false)}><X /></button>
            </div>
            
            <form onSubmit={handleRecordPaymentSubmit}>
              <div className="form-group">
                <label>Atleta</label>
                <select 
                  className="form-select"
                  value={payForm.clientId}
                  onChange={(e) => setPayForm({...payForm, clientId: e.target.value})}
                  required
                >
                  <option value="">-- Selecciona un atleta --</option>
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.membership.status === 'paid' ? 'Al día' : c.membership.status === 'pending' ? 'Pendiente' : 'Vencido'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label>Plan de Membresía a Facturar</label>
                <select 
                  className="form-select"
                  value={payForm.planId}
                  onChange={(e) => setPayForm({...payForm, planId: e.target.value})}
                >
                  {cmsPlans.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} - ${p.price} USD / {p.duration}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsPayOpen(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Registrar Pago</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
