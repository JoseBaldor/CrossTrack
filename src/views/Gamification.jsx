import React, { useState } from 'react';
import { Award, Zap, Trophy, Plus, Dumbbell, Calendar, Heart, X } from 'lucide-react';

export default function Gamification({ wods, clients, onUpdateWods, onUpdateClients }) {
  const [selectedWodId, setSelectedWodId] = useState(wods[0]?.id || '');
  const [selectedLift, setSelectedLift] = useState('deadlift');
  
  // Modals state
  const [isWodScoreOpen, setIsWodScoreOpen] = useState(false);
  const [isNewWodOpen, setIsNewWodOpen] = useState(false);

  // New WOD Form State
  const [newWod, setNewWod] = useState({
    name: '',
    type: 'Por Tiempo (For Time)',
    description: ''
  });

  // Score Form State
  const [scoreForm, setScoreForm] = useState({
    clientId: '',
    score: '',
    rx: true
  });

  const activeWod = wods.find(w => w.id === selectedWodId) || wods[0];

  // Weightlifting Leaderboard calculations
  const getLiftLeaderboard = () => {
    return [...clients]
      .filter(c => c.prs[selectedLift] > 0)
      .sort((a, b) => b.prs[selectedLift] - a.prs[selectedLift]);
  };

  // WOD Leaderboard sorting (Time-based, sort ASC e.g. "03:42" is faster than "04:15")
  const getWodLeaderboard = () => {
    if (!activeWod || !activeWod.results) return [];
    return [...activeWod.results].sort((a, b) => {
      // Sort RX first, then by time
      if (a.rx && !b.rx) return -1;
      if (!a.rx && b.rx) return 1;
      return a.score.localeCompare(b.score);
    });
  };

  // Register WOD Score
  const handleScoreSubmit = (e) => {
    e.preventDefault();
    if (!scoreForm.clientId || !scoreForm.score) {
      alert('Por favor completa todos los campos.');
      return;
    }

    const client = clients.find(c => c.id === scoreForm.clientId);
    const xpReward = scoreForm.rx ? 300 : 150;

    // Check if athlete already logged score for this WOD
    const alreadyLogged = activeWod.results.some(r => r.clientId === scoreForm.clientId);
    if (alreadyLogged) {
      alert(`${client.name} ya registró su resultado para este WOD.`);
      return;
    }

    // 1. Update WOD results
    const newResult = {
      clientId: scoreForm.clientId,
      score: scoreForm.score,
      rx: scoreForm.rx,
      date: new Date().toISOString().split('T')[0]
    };

    const updatedWods = wods.map(w => {
      if (w.id === activeWod.id) {
        return {
          ...w,
          results: [...w.results, newResult]
        };
      }
      return w;
    });

    // 2. Award XP and attendance increment
    const updatedClients = clients.map(c => {
      if (c.id === scoreForm.clientId) {
        const newXp = c.xp + xpReward;
        const newLevel = Math.floor(newXp / 1000) + 1;
        return {
          ...c,
          xp: newXp,
          level: newLevel,
          attendanceCount: c.attendanceCount + 1
        };
      }
      return c;
    });

    onUpdateWods(updatedWods);
    onUpdateClients(updatedClients);
    setIsWodScoreOpen(false);
    setScoreForm({ clientId: '', score: '', rx: true });
    alert(`¡Resultado registrado! ${client.name} obtuvo +${xpReward} XP y +1 asistencia en su perfil.`);
  };

  // Create new WOD
  const handleNewWodSubmit = (e) => {
    e.preventDefault();
    if (!newWod.name || !newWod.description) {
      alert('Por favor completa el nombre y descripción del WOD.');
      return;
    }

    const created = {
      id: `w-${Date.now()}`,
      name: newWod.name,
      type: newWod.type,
      description: newWod.description,
      date: new Date().toISOString().split('T')[0],
      results: []
    };

    const updated = [created, ...wods];
    onUpdateWods(updated);
    setSelectedWodId(created.id);
    setIsNewWodOpen(false);
    setNewWod({ name: '', type: 'Por Tiempo (For Time)', description: '' });
    alert(`¡WOD "${created.name}" publicado en el Box! Atletas ya pueden registrar marcas.`);
  };

  const liftLeaderboard = getLiftLeaderboard();
  const wodLeaderboard = getWodLeaderboard();

  return (
    <div>
      <div className="top-header">
        <div>
          <h1>Gamificación & Clasificaciones</h1>
          <p className="subtitle">Leaderboards globales de levantamiento de peso y registro interactivo del WOD diario.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-secondary" onClick={() => setIsNewWodOpen(true)}>
            <Plus size={18} />
            Crear WOD del Día
          </button>
          <button className="btn btn-primary" onClick={() => setIsWodScoreOpen(true)}>
            <Zap size={18} />
            Registrar Marca WOD
          </button>
        </div>
      </div>

      <div className="section-grid" style={{ marginBottom: '32px' }}>
        
        {/* WOD Leaderboard Column */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Trophy color="var(--primary)" size={20} />
              <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Leaderboard del WOD</h3>
            </div>
            
            <select 
              className="form-select"
              value={selectedWodId}
              onChange={(e) => setSelectedWodId(e.target.value)}
              style={{ width: '180px', padding: '6px 12px', fontSize: '13px' }}
            >
              {wods.map(w => (
                <option key={w.id} value={w.id}>{w.name} ({w.date})</option>
              ))}
            </select>
          </div>

          {activeWod ? (
            <div>
              <div style={{ background: 'rgba(0,0,0,0.15)', padding: '12px 16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.02)', marginBottom: '20px' }}>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--primary)', fontWeight: '800' }}>{activeWod.type}</span>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', whiteSpace: 'pre-line', marginTop: '4px', fontFamily: 'monospace' }}>
                  {activeWod.description}
                </p>
              </div>

              <div className="table-wrapper">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th style={{ width: '60px' }}>Rango</th>
                      <th>Atleta</th>
                      <th>Marca</th>
                      <th style={{ textAlign: 'right' }}>Categoría</th>
                    </tr>
                  </thead>
                  <tbody>
                    {wodLeaderboard.map((res, index) => {
                      const athlete = clients.find(c => c.id === res.clientId) || { name: 'Atleta', avatar: '' };
                      return (
                        <tr key={res.clientId}>
                          <td style={{ fontWeight: '800' }}>
                            {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                          </td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <img src={athlete.avatar} className="avatar-md" style={{ width: '28px', height: '28px' }} />
                              <span style={{ fontWeight: '700' }}>{athlete.name}</span>
                            </div>
                          </td>
                          <td style={{ fontWeight: '800', color: 'var(--primary)' }}>
                            {res.score}
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <span className="status-badge paid" style={{ fontSize: '9px', padding: '2px 8px', background: res.rx ? 'rgba(212,255,0,0.08)' : 'rgba(255,255,255,0.05)', color: res.rx ? 'var(--primary)' : 'var(--text-muted)' }}>
                              {res.rx ? 'RX' : 'Scaled'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                    {wodLeaderboard.length === 0 && (
                      <tr>
                        <td colSpan="4" style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                          Nadie ha registrado marca para este WOD todavía.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '30px' }}>
              No hay WODs programados todavía.
            </div>
          )}
        </div>

        {/* Lifting PR Hall of Fame Column */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Dumbbell color="var(--primary)" size={20} />
              <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Hall of Fame (Fuerza PR)</h3>
            </div>
            
            <select 
              className="form-select"
              value={selectedLift}
              onChange={(e) => setSelectedLift(e.target.value)}
              style={{ width: '150px', padding: '6px 12px', fontSize: '13px' }}
            >
              <option value="deadlift">Deadlift</option>
              <option value="backSquat">Back Squat</option>
              <option value="cleanJerk">Clean & Jerk</option>
              <option value="snatch">Snatch</option>
            </select>
          </div>

          <div className="table-wrapper">
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>Rango</th>
                  <th>Atleta</th>
                  <th>Rango Box</th>
                  <th style={{ textAlign: 'right' }}>Marca Max</th>
                </tr>
              </thead>
              <tbody>
                {liftLeaderboard.map((c, index) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: '800' }}>
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <img src={c.avatar} className="avatar-md" style={{ width: '28px', height: '28px' }} />
                        <span style={{ fontWeight: '700' }}>{c.name}</span>
                      </div>
                    </td>
                    <td>
                      <span style={{ background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', color: 'var(--primary)', fontWeight: 'bold' }}>
                        Lvl {c.level}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right', fontWeight: '900', color: 'var(--primary)', fontSize: '16px' }}>
                      {c.prs[selectedLift]} kg
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Log WOD Score Modal */}
      {isWodScoreOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Registrar Resultado WOD</h2>
              <button className="modal-close" onClick={() => setIsWodScoreOpen(false)}><X /></button>
            </div>
            
            <form onSubmit={handleScoreSubmit}>
              <div className="form-group">
                <label>Atleta</label>
                <select 
                  className="form-select"
                  value={scoreForm.clientId}
                  onChange={(e) => setScoreForm({...scoreForm, clientId: e.target.value})}
                  required
                >
                  <option value="">-- Elige Atleta --</option>
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.name} (Lvl {c.level})</option>
                  ))}
                </select>
              </div>

              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                <div className="form-group">
                  <label>Marca (Tiempo o Reps)</label>
                  <input 
                    type="text" 
                    className="form-input"
                    placeholder="ej. 04:30 o 155 reps"
                    value={scoreForm.score}
                    onChange={(e) => setScoreForm({...scoreForm, score: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Modalidad de Carga</label>
                  <select 
                    className="form-select"
                    value={scoreForm.rx ? 'rx' : 'scaled'}
                    onChange={(e) => setScoreForm({...scoreForm, rx: e.target.value === 'rx'})}
                  >
                    <option value="rx">RX (Carga Oficial - +300 XP)</option>
                    <option value="scaled">Scaled (Escalado - +150 XP)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsWodScoreOpen(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Registrar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Daily WOD Modal */}
      {isNewWodOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Crear WOD del Box</h2>
              <button className="modal-close" onClick={() => setIsNewWodOpen(false)}><X /></button>
            </div>
            
            <form onSubmit={handleNewWodSubmit}>
              <div className="form-group">
                <label>Nombre del WOD</label>
                <input 
                  type="text" 
                  className="form-input"
                  placeholder="ej. Grace, Cindy, Mary, AMRAP 20..."
                  value={newWod.name}
                  onChange={(e) => setNewWod({...newWod, name: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Formato / Tipo de WOD</label>
                <select 
                  className="form-select"
                  value={newWod.type}
                  onChange={(e) => setNewWod({...newWod, type: e.target.value})}
                >
                  <option value="Por Tiempo (For Time)">Por Tiempo (For Time)</option>
                  <option value="AMRAP (As Many Reps As Possible)">AMRAP (As Many Reps As Possible)</option>
                  <option value="EMOM (Every Minute on the Minute)">EMOM (Every Minute on the Minute)</option>
                  <option value="Por Rondas / Peso">Por Rondas / Peso Máximo</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label>Detalle de Ejercicios y Cargas</label>
                <textarea 
                  className="form-textarea"
                  style={{ minHeight: '120px' }}
                  placeholder="Escribe la lista de movimientos, series, repeticiones y cargas aconsejadas..."
                  value={newWod.description}
                  onChange={(e) => setNewWod({...newWod, description: e.target.value})}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsNewWodOpen(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Publicar WOD</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
