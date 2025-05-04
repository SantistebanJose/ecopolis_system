import React, { useState, useEffect } from 'react';

const IntegrityFlow = () => {
  const [step, setStep] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [dataValid, setDataValid] = useState(true);
  
  // Auto-animate through steps
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!animating) {
        setAnimating(true);
        setTimeout(() => {
          setStep((prev) => (prev + 1) % 6);
          setAnimating(false);
          // Randomly show an integrity issue once in a while
          if (Math.random() > 0.8) {
            setDataValid(false);
            setTimeout(() => setDataValid(true), 2000);
          } else {
            setDataValid(true);
          }
        }, 1000);
      }
    }, 3000);
    
    return () => clearTimeout(timer);
  }, [step, animating]);
  
  const containerStyle = {
    padding: '1.5rem',
    backgroundColor: 'white',
    borderRadius: '0.5rem',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  };
  
  const titleStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '2rem',
  };
  
  const flowContainerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
  };
  
  const getNodeStyle = (stepNum) => {
    const baseStyle = {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      width: '8rem',
      padding: '1rem',
      borderRadius: '0.5rem',
    };
    
    if (stepNum === step) return { ...baseStyle, color: '#3b82f6', backgroundColor: '#eff6ff' };
    if (stepNum < step) return { ...baseStyle, color: '#22c55e', backgroundColor: '#f0fdf4' };
    return { ...baseStyle, color: '#9ca3af', backgroundColor: '#f9fafb' };
  };
  
  const connectionStyle = {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 0.5rem',
  };
  
  const getLineStyle = (stepNum) => {
    const baseStyle = {
      height: '0.5rem',
      width: '100%',
      borderRadius: '0.25rem',
      transition: 'all 0.5s',
    };
    
    if (stepNum === 2 && !dataValid) return { ...baseStyle, backgroundColor: '#ef4444' };
    if (stepNum < step) return { ...baseStyle, backgroundColor: '#22c55e' };
    return { ...baseStyle, backgroundColor: '#d1d5db' };
  };
  
  const arrowStyle = (stepNum) => {
    let color = '#d1d5db';
    if (stepNum === 2 && step > 2 && !dataValid) color = '#ef4444';
    else if (step > stepNum) color = '#22c55e';
    
    return {
      color: color,
      margin: '0 0.5rem',
      width: '24px',
      height: '24px',
    };
  };
  
  const statusStyle = {
    marginTop: '2.5rem',
    padding: '1rem',
    borderRadius: '0.5rem',
    border: '1px solid #e5e7eb',
  };
  
  const progressBarStyle = {
    marginTop: '0.5rem',
    width: '100%',
    backgroundColor: '#e5e7eb',
    borderRadius: '9999px',
    height: '0.625rem',
  };
  
  const progressIndicatorStyle = {
    height: '0.625rem',
    borderRadius: '9999px',
    transition: 'width 0.5s',
    backgroundColor: dataValid ? '#22c55e' : '#ef4444',
    width: `${(step + 1) * 16.6}%`,
  };
  
  // SVG Icon components to replace Lucide
  const ActivityIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
    </svg>
  );
  
  const ShieldIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  );
  
  const CheckIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );
  
  const AlertTriangleIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
      <line x1="12" y1="9" x2="12" y2="13"></line>
      <line x1="12" y1="17" x2="12.01" y2="17"></line>
    </svg>
  );
  
  const DatabaseIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
    </svg>
  );
  
  const ServerIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
      <line x1="6" y1="6" x2="6.01" y2="6"></line>
      <line x1="6" y1="18" x2="6.01" y2="18"></line>
    </svg>
  );
  
  const ArrowRightIcon = ({ style }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={style.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );
  
  const CheckDoubleIcon = () => (
    <div style={{ display: 'flex' }}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '-0.25rem' }}>
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </div>
  );
  
  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Flujo de Integridad de Datos</h2>
      
      <div style={flowContainerStyle}>
        {/* Sensor Node */}
        <div style={getNodeStyle(0)}>
          <div style={{ padding: '1rem', borderRadius: '9999px', marginBottom: '0.5rem' }}>
            <ActivityIcon />
          </div>
          <span style={{ textAlign: 'center', fontWeight: '500' }}>Sensor</span>
          <span style={{ fontSize: '0.75rem', textAlign: 'center', marginTop: '0.25rem' }}>Captura de datos</span>
        </div>
        
        {/* Connection line */}
        <div style={connectionStyle}>
          <div style={getLineStyle(0)}></div>
          <ArrowRightIcon style={arrowStyle(0)} />
        </div>
        
        {/* Firma Digital */}
        <div style={getNodeStyle(1)}>
          <div style={{ padding: '1rem', borderRadius: '9999px', marginBottom: '0.5rem' }}>
            <ShieldIcon />
          </div>
          <span style={{ textAlign: 'center', fontWeight: '500' }}>Firma Digital</span>
          <span style={{ fontSize: '0.75rem', textAlign: 'center', marginTop: '0.25rem' }}>Autenticación</span>
        </div>
        
        {/* Connection line */}
        <div style={connectionStyle}>
          <div style={getLineStyle(1)}></div>
          <ArrowRightIcon style={arrowStyle(1)} />
        </div>
        
        {/* Validación */}
        <div style={getNodeStyle(2)}>
          <div style={{ padding: '1rem', borderRadius: '9999px', marginBottom: '0.5rem' }}>
            {dataValid ? <CheckIcon /> : <AlertTriangleIcon />}
          </div>
          <span style={{ textAlign: 'center', fontWeight: '500' }}>Validación</span>
          <span style={{ fontSize: '0.75rem', textAlign: 'center', marginTop: '0.25rem' }}>Verificación de datos</span>
        </div>
        
        {/* Connection line */}
        <div style={connectionStyle}>
          <div style={getLineStyle(2)}></div>
          <ArrowRightIcon style={arrowStyle(2)} />
        </div>
        
        {/* Almacenamiento Redundante */}
        <div style={getNodeStyle(3)}>
          <div style={{ padding: '1rem', borderRadius: '9999px', marginBottom: '0.5rem' }}>
            <DatabaseIcon />
          </div>
          <span style={{ textAlign: 'center', fontWeight: '500' }}>Almacenamiento</span>
          <span style={{ fontSize: '0.75rem', textAlign: 'center', marginTop: '0.25rem' }}>Base de datos redundante</span>
        </div>
      </div>
      
      {/* Second row for larger screens */}
      <div style={{ display: 'flex', marginTop: '2rem', justifyContent: 'center', alignItems: 'center' }}>
        {/* Logs Inmutables */}
        <div style={getNodeStyle(4)}>
          <div style={{ padding: '1rem', borderRadius: '9999px', marginBottom: '0.5rem' }}>
            <ServerIcon />
          </div>
          <span style={{ textAlign: 'center', fontWeight: '500' }}>Logs Inmutables</span>
          <span style={{ fontSize: '0.75rem', textAlign: 'center', marginTop: '0.25rem' }}>Auditoría</span>
        </div>
        
        {/* Connection line */}
        <div style={{ ...connectionStyle, maxWidth: '8rem' }}>
          <div style={getLineStyle(4)}></div>
          <ArrowRightIcon style={arrowStyle(4)} />
        </div>
        
        {/* Consenso */}
        <div style={getNodeStyle(5)}>
          <div style={{ padding: '1rem', borderRadius: '9999px', marginBottom: '0.5rem' }}>
            <CheckDoubleIcon />
          </div>
          <span style={{ textAlign: 'center', fontWeight: '500' }}>Consenso</span>
          <span style={{ fontSize: '0.75rem', textAlign: 'center', marginTop: '0.25rem' }}>Verificación entre nodos</span>
        </div>
      </div>
      
      {/* Status bar */}
      <div style={statusStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: '500' }}>Estado:</span>
          <span style={{ 
            color: dataValid ? '#22c55e' : '#ef4444', 
            fontWeight: '600' 
          }}>
            {dataValid ? "Integridad Verificada" : "¡ALERTA! Posible manipulación detectada"}
          </span>
        </div>
        <div style={progressBarStyle}>
          <div style={progressIndicatorStyle}></div>
        </div>
      </div>
    </div>
  );
};

export default IntegrityFlow;