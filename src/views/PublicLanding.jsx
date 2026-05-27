import React, { useState } from 'react';
import { Check, Trophy, Dumbbell, Award, Flame, Shield, ArrowRight, User } from 'lucide-react';
import { badges as allBadges } from '../mockData';

export default function PublicLanding({ cmsData, clients, wods, onEnterAdmin }) {
  const [selectedLift, setSelectedLift] = useState('deadlift');
  const [selectedWodId, setSelectedWodId] = useState(wods[0]?.id || '');

  const activeWod = wods.find(w => w.id === selectedWodId) || wods[0];

  // Get Top 3 athletes for the active WOD
  const getWodTop3 = () => {
    if (!activeWod || !activeWod.results) return [];
    return [...activeWod.results]
      .sort((a, b) => {
        if (a.rx && !b.rx) return -1;
        if (!a.rx && b.rx) return 1;
        return a.score.localeCompare(b.score);
      })
      .slice(0, 3);
  };

  // Get Top 3 athletes for the selected lift
  const getLiftTop3 = () => {
    return [...clients]
      .filter(c => c.prs[selectedLift] > 0)
      .sort((a, b) => b.prs[selectedLift] - a.prs[selectedLift])
      .slice(0, 3);
  };

  // Get overall XP leaders (Top 3)
  const getXpLeaders = () => {
    return [...clients].sort((a, b) => b.xp - a.xp).slice(0, 3);
  };

  const wodTop3 = getWodTop3();
  const liftTop3 = getLiftTop3();
  const xpLeaders = getXpLeaders();

  return (
    <div style={{ background: '#07080a', minHeight: '100vh', color: '#f3f4f6', fontFamily: 'Outfit, sans-serif' }}>
      
      {/* Premium Navbar */}
      <header style={{ 
        position: 'sticky', 
        top: 0, 
        zIndex: 1000, 
        background: 'rgba(7, 8, 10, 0.8)', 
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        padding: '16px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '24px' }}>🏋️</span>
          <span style={{ fontStyle: 'italic', fontWeight: '900', color: 'var(--primary)', fontSize: '22px', letterSpacing: '1px' }}>
            CROSS<span style={{ color: 'white' }}>TRACK</span>
          </span>
        </div>
        
        <nav style={{ display: 'flex', gap: '30px', alignItems: 'center', fontSize: '15px', fontWeight: '600' }}>
          <a href="#filosofia" style={{ color: '#9ca3af', textDecoration: 'none', transition: '0.2s' }} onMouseEnter={(e)=>e.target.style.color='white'} onMouseLeave={(e)=>e.target.style.color='#9ca3af'}>Filosofía</a>
          <a href="#gamificacion" style={{ color: '#9ca3af', textDecoration: 'none', transition: '0.2s' }} onMouseEnter={(e)=>e.target.style.color='white'} onMouseLeave={(e)=>e.target.style.color='#9ca3af'}>Tabla de Honor</a>
          <a href="#planes" style={{ color: '#9ca3af', textDecoration: 'none', transition: '0.2s' }} onMouseEnter={(e)=>e.target.style.color='white'} onMouseLeave={(e)=>e.target.style.color='#9ca3af'}>Membresías</a>
          <a href="#horarios" style={{ color: '#9ca3af', textDecoration: 'none', transition: '0.2s' }} onMouseEnter={(e)=>e.target.style.color='white'} onMouseLeave={(e)=>e.target.style.color='#9ca3af'}>Horarios</a>
          
          <button 
            className="btn btn-primary" 
            style={{ padding: '8px 20px', borderRadius: '30px', fontSize: '13px' }}
            onClick={onEnterAdmin}
          >
            <Shield size={14} />
            Acceso Coach (Admin)
          </button>
        </nav>
      </header>

      {/* Hero Header Section */}
      <section style={{ 
        position: 'relative',
        padding: '120px 20px', 
        textAlign: 'center',
        background: 'radial-gradient(circle at 50% 40%, rgba(212, 255, 0, 0.08) 0%, rgba(8, 9, 10, 0) 60%)',
        borderBottom: '1px solid rgba(255,255,255,0.03)'
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <span style={{ 
            background: 'rgba(212, 255, 0, 0.1)', 
            color: 'var(--primary)', 
            padding: '6px 16px', 
            borderRadius: '30px', 
            fontSize: '12px', 
            fontWeight: '800', 
            textTransform: 'uppercase', 
            letterSpacing: '2px',
            border: '1px solid rgba(212, 255, 0, 0.2)',
            display: 'inline-block',
            marginBottom: '24px'
          }}>
            ⚡ El Primer Box Gamificado ⚡
          </span>
          <h1 style={{ 
            fontSize: '54px', 
            fontWeight: '800', 
            lineHeight: 1.1, 
            letterSpacing: '-1.5px', 
            marginBottom: '24px',
            background: 'linear-gradient(to bottom, #ffffff 60%, #9ca3af 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            {cmsData.hero.title}
          </h1>
          <p style={{ 
            color: '#c5c6c7', 
            fontSize: '18px', 
            maxWidth: '700px', 
            margin: '0 auto 40px', 
            lineHeight: 1.6 
          }}>
            {cmsData.hero.subtitle}
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <a href="#planes" className="btn btn-primary" style={{ padding: '14px 36px', borderRadius: '30px', textDecoration: 'none' }}>
              {cmsData.hero.ctaText}
              <ArrowRight size={16} />
            </a>
            <a href="#gamificacion" className="btn btn-secondary" style={{ padding: '14px 36px', borderRadius: '30px', textDecoration: 'none' }}>
              Ver Ránkings del Box
            </a>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="filosofia" style={{ padding: '80px 40px', background: '#0b0c0f' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '32px', fontWeight: '800', color: 'var(--primary)', letterSpacing: '-0.5px' }}>
              {cmsData.about.title}
            </h2>
            <p style={{ color: '#9ca3af', maxWidth: '750px', margin: '16px auto 0', fontSize: '16px', lineHeight: 1.7 }}>
              {cmsData.about.text}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {cmsData.about.highlights.map((h, i) => (
              <div key={h.id} className="glass-card" style={{ padding: '32px', textAlign: 'center' }}>
                <div style={{ 
                  width: '60px', 
                  height: '60px', 
                  borderRadius: '50%', 
                  background: 'rgba(212,255,0,0.05)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  border: '1px solid rgba(212,255,0,0.1)',
                  fontSize: '24px',
                  color: 'var(--primary)'
                }}>
                  {i === 0 ? '🎖️' : i === 1 ? '🔥' : '🤝'}
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '12px' }}>{h.title}</h3>
                <p style={{ color: '#9ca3af', fontSize: '14px', lineHeight: 1.6 }}>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gamification & Dynamic Hall of Fame Section (The requested stimulus feature) */}
      <section id="gamificacion" style={{ padding: '100px 40px', background: '#07080a', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span style={{ color: 'var(--primary)', fontWeight: '800', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px' }}>MOTIVACIÓN AL LÍMITE</span>
            <h2 style={{ fontSize: '36px', fontWeight: '800', marginTop: '8px', letterSpacing: '-1px' }}>Cuadro de Honor y Gamificación en Vivo</h2>
            <p style={{ color: '#9ca3af', maxWidth: '650px', margin: '12px auto 0', fontSize: '15px' }}>
              En nuestro Box, entrenar da sus frutos. Sube de nivel de XP, bate tus récords personales (PRs) y califica en los podios diarios.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
            
            {/* WOD Live Podio */}
            <div className="glass-card glow-primary" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Trophy color="var(--primary)" size={20} />
                  <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Podio Diario: WOD</h3>
                </div>
                <select 
                  className="form-select"
                  value={selectedWodId}
                  onChange={(e) => setSelectedWodId(e.target.value)}
                  style={{ width: '130px', padding: '4px 8px', fontSize: '12px', background: 'rgba(0,0,0,0.3)' }}
                >
                  {wods.map(w => (
                    <option key={w.id} value={w.id}>{w.name}</option>
                  ))}
                </select>
              </div>

              {activeWod ? (
                <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)', fontSize: '12px', color: 'var(--text-muted)' }}>
                    <strong>{activeWod.name} ({activeWod.type}):</strong>
                    <div style={{ marginTop: '4px', fontStyle: 'italic', fontFamily: 'monospace' }}>{activeWod.description.substring(0, 100)}...</div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {wodTop3.map((res, idx) => {
                      const athlete = clients.find(c => c.id === res.clientId) || { name: 'Atleta', avatar: '' };
                      return (
                        <div key={res.clientId} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.02)', padding: '10px 14px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
                          <span style={{ fontSize: '20px', fontWeight: 'bold' }}>{idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}</span>
                          <img src={athlete.avatar} alt={athlete.name} className="avatar-md" style={{ width: '32px', height: '32px' }} />
                          <div style={{ flexGrow: 1 }}>
                            <div style={{ fontWeight: '700', fontSize: '14px' }}>{athlete.name}</div>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Categoría: {res.rx ? 'RX' : 'Escalado'}</div>
                          </div>
                          <span style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '16px' }}>{res.score}</span>
                        </div>
                      );
                    })}
                    {wodTop3.length === 0 && (
                      <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)', fontSize: '13px' }}>
                        Nadie ha subido marca todavía hoy.
                      </div>
                    )}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Weightlifting Hall of Fame */}
            <div className="glass-card glow-primary" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Dumbbell color="var(--primary)" size={20} />
                  <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Hall of Fame: Fuerza</h3>
                </div>
                <select 
                  className="form-select"
                  value={selectedLift}
                  onChange={(e) => setSelectedLift(e.target.value)}
                  style={{ width: '130px', padding: '4px 8px', fontSize: '12px', background: 'rgba(0,0,0,0.3)' }}
                >
                  <option value="deadlift">Deadlift</option>
                  <option value="backSquat">Back Squat</option>
                  <option value="cleanJerk">Clean & Jerk</option>
                  <option value="snatch">Snatch</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flexGrow: 1 }}>
                {liftTop3.map((c, idx) => (
                  <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.02)', padding: '10px 14px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
                    <span style={{ fontSize: '20px', fontWeight: 'bold' }}>{idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}</span>
                    <img src={c.avatar} alt={c.name} className="avatar-md" style={{ width: '32px', height: '32px' }} />
                    <div style={{ flexGrow: 1 }}>
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>{c.name}</div>
                      <span style={{ background: 'rgba(212,255,0,0.1)', color: 'var(--primary)', padding: '1px 6px', borderRadius: '4px', fontSize: '9px', fontWeight: 'bold' }}>Lvl {c.level} Atleta</span>
                    </div>
                    <span style={{ fontWeight: '900', color: 'var(--primary)', fontSize: '18px' }}>{c.prs[selectedLift]} kg</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Overall Experience / Activity Leaders */}
            <div className="glass-card glow-primary" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Award color="var(--primary)" size={20} />
                  <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Ránking de Atletas: XP</h3>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--primary)', fontWeight: 'bold' }}>Líderes de Constancia</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flexGrow: 1 }}>
                {xpLeaders.map((c, idx) => (
                  <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.02)', padding: '10px 14px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
                    <span style={{ fontSize: '20px', fontWeight: 'bold' }}>{idx === 0 ? '👑' : idx === 1 ? '🥈' : '🥉'}</span>
                    <img src={c.avatar} alt={c.name} className="avatar-md" style={{ width: '32px', height: '32px' }} />
                    <div style={{ flexGrow: 1 }}>
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>{c.name}</div>
                      <div style={{ display: 'flex', gap: '3px', marginTop: '2px' }}>
                        {c.unlockedBadges.slice(0, 3).map(bId => {
                          const bad = allBadges.find(b => b.id === bId);
                          return bad ? <span key={bId} title={bad.name} style={{ fontSize: '11px' }}>{bad.icon}</span> : null;
                        })}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '14px', display: 'block' }}>{c.xp} XP</span>
                      <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Lvl {c.level}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Pricing / Memberships Section */}
      <section id="planes" style={{ padding: '80px 40px', background: '#0b0c0f' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '32px', fontWeight: '800', letterSpacing: '-0.5px' }}>Planes & Membresías Flexibles</h2>
            <p style={{ color: '#9ca3af', maxWidth: '600px', margin: '12px auto 0', fontSize: '15px' }}>
              Elige el plan ideal para tu ritmo de vida. Todos los planes incluyen acceso a nuestra app móvil para registrar tus PRs.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px', maxWidth: '950px', margin: '0 auto' }}>
            {cmsData.plans.map(plan => (
              <div 
                key={plan.id} 
                className="glass-card"
                style={{ 
                  background: plan.popular ? 'linear-gradient(180deg, rgba(212,255,0,0.03) 0%, rgba(22, 26, 33, 0.7) 100%)' : 'rgba(22, 26, 33, 0.7)', 
                  border: plan.popular ? '2px solid var(--primary)' : '1px solid rgba(255,255,255,0.06)',
                  padding: '40px 32px', 
                  borderRadius: '20px',
                  textAlign: 'center',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  transform: plan.popular ? 'scale(1.03)' : 'none',
                  boxShadow: plan.popular ? 'var(--shadow-glow)' : 'var(--shadow-md)'
                }}
              >
                {plan.popular && (
                  <span style={{ 
                    position: 'absolute', 
                    top: '-12px', 
                    left: '50%', 
                    transform: 'translateX(-50%)', 
                    background: 'var(--primary)', 
                    color: 'black', 
                    fontSize: '10px', 
                    fontWeight: '900', 
                    padding: '4px 14px', 
                    borderRadius: '12px', 
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}>
                    El más Elegido
                  </span>
                )}
                <h4 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '8px' }}>{plan.name}</h4>
                
                <div style={{ margin: '20px 0' }}>
                  <span style={{ fontSize: '42px', fontWeight: '900', color: 'white' }}>${plan.price}</span>
                  <span style={{ color: '#9ca3af', fontSize: '14px' }}> USD / {plan.duration}</span>
                </div>
                
                <ul style={{ listStyle: 'none', padding: 0, margin: '20px 0 30px', fontSize: '13px', color: '#c5c6c7', flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {plan.features?.map((f, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                      <Check size={14} color="var(--primary)" /> {f}
                    </li>
                  ))}
                </ul>
                
                <button 
                  className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}`} 
                  style={{ width: '100%', padding: '12px', borderRadius: '30px' }}
                  onClick={() => alert(`¡Felicitaciones! Has iniciado el proceso para adquirir el plan "${plan.name}". Te esperamos en el Box para completar tu registro.`)}
                >
                  Comprar Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Box Schedule Section */}
      <section id="horarios" style={{ padding: '80px 40px', background: '#07080a', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ fontSize: '32px', fontWeight: '800', letterSpacing: '-0.5px' }}>Horario de Clases</h2>
            <p style={{ color: '#9ca3af', fontSize: '15px', marginTop: '8px' }}>Consulta nuestras sesiones programadas de CrossFit, Levantamiento de Pesas y Gimnasia.</p>
          </div>

          <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="table-wrapper">
              <table className="custom-table" style={{ width: '100%' }}>
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                    <th style={{ padding: '20px' }}>Hora</th>
                    <th style={{ padding: '20px' }}>Lun - Miér - Vier</th>
                    <th style={{ padding: '20px' }}>Mar - Juev</th>
                    <th style={{ padding: '20px' }}>Sábado</th>
                  </tr>
                </thead>
                <tbody>
                  {cmsData.schedule.map((row, idx) => (
                    <tr key={idx}>
                      <td style={{ padding: '20px', fontWeight: '800', color: 'var(--primary)' }}>{row.time}</td>
                      <td style={{ padding: '20px', fontWeight: '600' }}>{row.monWedFri}</td>
                      <td style={{ padding: '20px', color: '#c5c6c7' }}>{row.tueThu}</td>
                      <td style={{ padding: '20px', color: '#9ca3af', fontStyle: 'italic' }}>{row.sat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        padding: '40px 20px', 
        borderTop: '1px solid rgba(255,255,255,0.05)', 
        background: '#040507', 
        textAlign: 'center', 
        color: '#9ca3af', 
        fontSize: '13px' 
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>
          <span>© {new Date().getFullYear()} CrossTrack CrossFit. Todos los derechos reservados.</span>
        </div>
        <p style={{ color: '#555' }}>Diseñado para atletas exigentes. Potenciado con gamificación real.</p>
      </footer>

    </div>
  );
}
