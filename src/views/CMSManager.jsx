import React, { useState } from 'react';
import { Eye, Edit3, Save, Check, Award, Layout } from 'lucide-react';
import PublicLanding from './PublicLanding';

export default function CMSManager({ cmsData, clients, wods, onUpdateCms }) {
  const [activeTab, setActiveTab] = useState('edit'); // edit | preview
  const [localCms, setLocalCms] = useState({ ...cmsData });

  const handleInputChange = (section, field, value) => {
    setLocalCms({
      ...localCms,
      [section]: {
        ...localCms[section],
        [field]: value
      }
    });
  };

  const handleHighlightChange = (index, field, value) => {
    const newHighlights = [...localCms.about.highlights];
    newHighlights[index] = {
      ...newHighlights[index],
      [field]: value
    };
    setLocalCms({
      ...localCms,
      about: {
        ...localCms.about,
        highlights: newHighlights
      }
    });
  };

  const handlePlanChange = (index, field, value) => {
    const newPlans = [...localCms.plans];
    newPlans[index] = {
      ...newPlans[index],
      [field]: field === 'price' ? Number(value) : value
    };
    setLocalCms({
      ...localCms,
      plans: newPlans
    });
  };

  const handleSave = () => {
    onUpdateCms(localCms);
    alert('¡Configuración de la web guardada exitosamente!');
  };

  return (
    <div>
      <div className="top-header">
        <div>
          <h1>Personalización de Sitio Web</h1>
          <p className="subtitle">Edita los contenidos de la landing page pública de tu Box de CrossFit.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            className={`btn ${activeTab === 'edit' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('edit')}
          >
            <Edit3 size={16} />
            Editar Secciones
          </button>
          <button 
            className={`btn ${activeTab === 'preview' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('preview')}
          >
            <Eye size={16} />
            Previsualizar Web
          </button>
        </div>
      </div>

      {activeTab === 'edit' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Hero Section Edit */}
          <div className="glass-card">
            <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '10px', color: 'var(--primary)' }}>
              Sección Principal (Hero Banner)
            </h3>
            <div className="form-group">
              <label>Título del Banner</label>
              <input 
                type="text" 
                className="form-input"
                value={localCms.hero.title}
                onChange={(e) => handleInputChange('hero', 'title', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Subtítulo / Eslogan</label>
              <textarea 
                className="form-textarea"
                value={localCms.hero.subtitle}
                onChange={(e) => handleInputChange('hero', 'subtitle', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Texto del Botón (CTA)</label>
              <input 
                type="text" 
                className="form-input"
                value={localCms.hero.ctaText}
                onChange={(e) => handleInputChange('hero', 'ctaText', e.target.value)}
              />
            </div>
          </div>

          {/* About Section Edit */}
          <div className="glass-card">
            <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '10px', color: 'var(--primary)' }}>
              Sección Sobre Nosotros (Filosofía)
            </h3>
            <div className="form-group">
              <label>Título</label>
              <input 
                type="text" 
                className="form-input"
                value={localCms.about.title}
                onChange={(e) => handleInputChange('about', 'title', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Descripción General</label>
              <textarea 
                className="form-textarea"
                value={localCms.about.text}
                onChange={(e) => handleInputChange('about', 'text', e.target.value)}
              />
            </div>

            <div style={{ marginTop: '20px' }}>
              <label style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--text-muted)' }}>DESTACADOS DEL BOX</label>
              <div className="cms-grid">
                {localCms.about.highlights.map((highlight, idx) => (
                  <div key={highlight.id} style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div className="form-group">
                      <label style={{ fontSize: '10px' }}>Título Destacado</label>
                      <input 
                        type="text" 
                        className="form-input"
                        value={highlight.title}
                        onChange={(e) => handleHighlightChange(idx, 'title', e.target.value)}
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label style={{ fontSize: '10px' }}>Descripción Destacado</label>
                      <textarea 
                        className="form-textarea"
                        style={{ minHeight: '60px' }}
                        value={highlight.desc}
                        onChange={(e) => handleHighlightChange(idx, 'desc', e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing Plans Edit */}
          <div className="glass-card">
            <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '10px', color: 'var(--primary)' }}>
              Planes de Membresía Públicos
            </h3>
            <div className="cms-grid">
              {localCms.plans.map((plan, idx) => (
                <div key={plan.id} style={{ background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div className="form-group">
                    <label>Nombre del Plan</label>
                    <input 
                      type="text" 
                      className="form-input"
                      value={plan.name}
                      onChange={(e) => handlePlanChange(idx, 'name', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Precio ($ USD)</label>
                    <input 
                      type="number" 
                      className="form-input"
                      value={plan.price}
                      onChange={(e) => handlePlanChange(idx, 'price', e.target.value)}
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Duración</label>
                    <input 
                      type="text" 
                      className="form-input"
                      value={plan.duration}
                      onChange={(e) => handlePlanChange(idx, 'duration', e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Save Button */}
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '16px' }}
            onClick={handleSave}
          >
            <Save size={18} />
            Guardar Todos los Cambios
          </button>
        </div>
      ) : (
        /* Dynamic Public Landing Page Preview Frame */
        <div style={{ background: '#07080a', border: '2px solid rgba(255,255,255,0.1)', borderRadius: '20px', overflow: 'hidden', padding: '0px', boxShadow: 'var(--shadow-lg)' }}>
          {/* Header Bar representing a Browser */}
          <div style={{ background: '#12161a', padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></span>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }}></span>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }}></span>
            <div style={{ background: '#0a0d0f', color: '#888', padding: '4px 24px', borderRadius: '20px', fontSize: '11px', flexGrow: 1, textAligh: 'center', fontFamily: 'monospace', maxWidth: '300px', marginLeft: '20px' }}>
              https://www.crosstrackbox.com/welcome (Vista Previa en Vivo)
            </div>
          </div>

          {/* Render Actual Real Public Landing in mini frame! */}
          <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
            <PublicLanding 
              cmsData={localCms} 
              clients={clients} 
              wods={wods} 
              onEnterAdmin={() => alert('¡Esto es la vista previa de Coach!')} 
            />
          </div>
        </div>
      )}
    </div>
  );
}
