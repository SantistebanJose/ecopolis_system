import React, { useState } from 'react';
import { Shield, Lock, AlertTriangle, Database, FileText, BarChart2 } from 'lucide-react';

const EcopolisCuidado = () => {
  const [activeTab, setActiveTab] = useState(1);
  
  // Estilos
  const styles = {
    container: {
      backgroundColor: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      padding: '1.5rem',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
    },
    header: {
      backgroundColor: '#2563eb',
      borderRadius: '0.5rem',
      padding: '1.5rem',
      marginBottom: '1.5rem',
      color: 'white',
      textAlign: 'center',
    },
    title: {
      fontSize: '2rem',
      fontWeight: 'bold',
      marginBottom: '0.5rem',
    },
    subtitle: {
      fontSize: '1.2rem',
    },
    tabsContainer: {
      display: 'flex',
      borderBottom: '1px solid #e5e7eb',
      marginBottom: '1.5rem',
    },
    tab: {
      padding: '0.75rem 1.5rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      borderBottom: '3px solid transparent',
      transition: 'all 0.3s',
    },
    activeTab: {
      color: '#f87171',
      borderBottomColor: '#f87171',
    },
    contentContainer: {
      flex: 1,
      overflow: 'auto',
      padding: '0 0.5rem',
    },
    section: {
      marginBottom: '2rem',
    },
    sectionTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      color: '#f87171',
    },
    iconContainer: {
      backgroundColor: '#fecaca',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '0.75rem',
    },
    card: {
      backgroundColor: '#f9fafb',
      borderRadius: '0.5rem',
      padding: '1.5rem',
      marginBottom: '1rem',
      border: '1px solid #e5e7eb',
      transition: 'transform 0.3s, box-shadow 0.3s',
      cursor: 'pointer',
    },
    cardHover: {
      transform: 'translateY(-5px)',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    },
    cardTitle: {
      fontSize: '1.2rem',
      fontWeight: 'bold',
      marginBottom: '0.5rem',
      display: 'flex',
      alignItems: 'center',
    },
    cardIconContainer: {
      backgroundColor: '#dbeafe',
      borderRadius: '50%',
      width: '32px',
      height: '32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '0.75rem',
    },
    cardContent: {
      color: '#4b5563',
    },
    alertContainer: {
      backgroundColor: '#fef2f2',
      borderRadius: '0.5rem',
      padding: '1rem',
      marginBottom: '1rem',
      border: '1px solid #fee2e2',
      display: 'flex',
      alignItems: 'center',
    },
    alertIcon: {
      color: '#ef4444',
      marginRight: '0.75rem',
    },
    monitoringPanel: {
      backgroundColor: '#f8fafc',
      borderRadius: '0.5rem',
      padding: '1rem',
      border: '1px solid #e2e8f0',
    },
    monitoringValue: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '0.5rem 0',
      borderBottom: '1px solid #e2e8f0',
    },
    warningLabel: {
      color: '#b91c1c',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
    },
    button: {
      backgroundColor: '#e2e8f0',
      border: 'none',
      borderRadius: '0.25rem',
      padding: '0.4rem 0.75rem',
      cursor: 'pointer',
      fontWeight: 'bold',
      transition: 'background-color 0.3s',
    },
    buttonHover: {
      backgroundColor: '#cbd5e1',
    },
    implementationList: {
      listStyleType: 'none',
      padding: '0',
    },
    implementationItem: {
      padding: '0.5rem 0',
      display: 'flex',
      alignItems: 'flex-start',
    },
    implementationBullet: {
      minWidth: '24px',
      height: '24px',
      backgroundColor: '#fecaca',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '0.75rem',
      marginTop: '0.25rem',
      fontSize: '0.875rem',
      fontWeight: 'bold',
      color: '#f87171',
    }
  };

  // Estado para hover en cards
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(false);

  // Contenido de pestañas
  const tabs = [
    {
      id: 1,
      title: 'Protección de Datos',
      content: (
        <div>
          <div style={styles.section}>
            <div style={styles.sectionTitle}>
              <div style={styles.iconContainer}>
                <Shield size={24} color="#f87171" />
              </div>
              <span>1. Protección de Datos</span>
            </div>
            <p style={{marginBottom: '1rem'}}>
              Componentes esenciales para implementar la protección de datos sensibles en el sistema de monitoreo industrial de Ecópolis.
            </p>
            
            <div 
              style={{...styles.card, ...(hoveredCard === 'cifrado' ? styles.cardHover : {})}}
              onMouseEnter={() => setHoveredCard('cifrado')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.cardTitle}>
                <div style={styles.cardIconContainer}>
                  <Lock size={20} color="#3b82f6" />
                </div>
                <span>Módulo de Cifrado</span>
              </div>
              <p style={styles.cardContent}>
                Implementación para proteger datos en tránsito y reposo utilizando algoritmos AES-256 
                con rotación regular de claves criptográficas y gestión segura de certificados digitales.
              </p>
            </div>
            
            <div 
              style={{...styles.card, ...(hoveredCard === 'verificacion' ? styles.cardHover : {})}}
              onMouseEnter={() => setHoveredCard('verificacion')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.cardTitle}>
                <div style={styles.cardIconContainer}>
                  <Shield size={20} color="#3b82f6" />
                </div>
                <span>Verificación de Integridad</span>
              </div>
              <p style={styles.cardContent}>
                Sistema para garantizar que los datos no sean alterados mediante hashes SHA-256 
                y firma digital en cada punto de la cadena de transmisión.
              </p>
            </div>
          </div>
          
          <div style={styles.section}>
            <div style={styles.sectionTitle}>
              <div style={styles.iconContainer}>
                <Database size={24} color="#f87171" />
              </div>
              <span>Implementación del Cuidado</span>
            </div>
            
            <ul style={styles.implementationList}>
              <li style={styles.implementationItem}>
                <div style={styles.implementationBullet}>1</div>
                <div>
                  <strong>Módulo de Cifrado</strong>
                  <p>Implementación para proteger datos en tránsito y reposo</p>
                </div>
              </li>
              <li style={styles.implementationItem}>
                <div style={styles.implementationBullet}>2</div>
                <div>
                  <strong>Verificación de Integridad</strong>
                  <p>Sistema para garantizar que los datos no sean alterados</p>
                </div>
              </li>
              <li style={styles.implementationItem}>
                <div style={styles.implementationBullet}>3</div>
                <div>
                  <strong>Control de Acceso</strong>
                  <p>Autenticación de múltiples factores y control de privilegios granular</p>
                </div>
              </li>
              <li style={styles.implementationItem}>
                <div style={styles.implementationBullet}>4</div>
                <div>
                  <strong>Auditoría Completa</strong>
                  <p>Registro inmutable de todas las operaciones</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: 'Control de Acceso',
      content: (
        <div>
          <div style={styles.section}>
            <div style={styles.sectionTitle}>
              <div style={styles.iconContainer}>
                <Lock size={24} color="#f87171" />
              </div>
              <span>2. Control de Acceso al Sistema</span>
            </div>
            <p style={{marginBottom: '1rem'}}>
              Implementación de autenticación y autorización para el software de Ecópolis.
            </p>
            
            <div style={{...styles.card, backgroundColor: '#f8fafc', padding: '2rem', animation: 'fadeIn 0.5s'}}>
              <h3 style={{textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.3rem', fontWeight: 'bold'}}>
                Demostración interactiva: Autenticación de Usuario
              </h3>
              
              <div style={{marginBottom: '1rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 'bold'}}>Usuario:</label>
                <input 
                  type="text" 
                  defaultValue="admin" 
                  style={{
                    width: '100%', 
                    padding: '0.75rem', 
                    borderRadius: '0.375rem', 
                    border: '1px solid #cbd5e1',
                    backgroundColor: 'white'
                  }} 
                />
              </div>
              
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 'bold'}}>Contraseña:</label>
                <input 
                  type="password" 
                  defaultValue="12345678" 
                  style={{
                    width: '100%', 
                    padding: '0.75rem', 
                    borderRadius: '0.375rem', 
                    border: '1px solid #cbd5e1',
                    backgroundColor: 'white'
                  }} 
                />
              </div>
              
              <div style={{textAlign: 'center'}}>
                <button 
                  style={{
                    backgroundColor: '#f87171',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.375rem',
                    padding: '0.75rem 1.5rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'background-color 0.3s'
                  }}
                  onMouseEnter={() => setHoveredButton(true)}
                  onMouseLeave={() => setHoveredButton(false)}
                  onMouseDown={(e) => e.target.style.backgroundColor = '#ef4444'}
                  onMouseUp={(e) => e.target.style.backgroundColor = hoveredButton ? '#f87171' : '#ef4444'}
                >
                  Iniciar Sesión
                </button>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: 'Monitoreo y Alertas',
      content: (
        <div>
          <div style={styles.section}>
            <div style={styles.sectionTitle}>
              <div style={styles.iconContainer}>
                <BarChart2 size={24} color="#f87171" />
              </div>
              <span>3. Sistema de Monitoreo y Alertas</span>
            </div>
            <p style={{marginBottom: '1rem'}}>
              Implementación del sistema de detección de anomalías y alertas para operadores.
            </p>
            
            <div style={styles.monitoringPanel}>
              <h3 style={{textAlign: 'center', marginBottom: '1rem', fontSize: '1.3rem', fontWeight: 'bold'}}>
                Panel de Monitoreo en Tiempo Real
              </h3>
              
              <div style={{marginBottom: '1.5rem'}}>
                <div style={styles.monitoringValue}>
                  <span style={{fontWeight: 'bold'}}>Temperatura:</span>
                  <span>21.1°C</span>
                </div>
                <div style={styles.monitoringValue}>
                  <span style={{fontWeight: 'bold'}}>Presión:</span>
                  <span>1011 hPa</span>
                </div>
                <div style={styles.monitoringValue}>
                  <span style={{fontWeight: 'bold'}}>Flujo:</span>
                  <span style={{color: '#ef4444', fontWeight: 'bold'}}>65 L/min</span>
                </div>
                <div style={styles.monitoringValue}>
                  <span style={{fontWeight: 'bold'}}>pH:</span>
                  <span>7.3</span>
                </div>
              </div>
              
              <div style={styles.alertContainer}>
                <AlertTriangle size={24} style={styles.alertIcon} />
                <div>
                  <div style={styles.warningLabel}>ADVERTENCIA</div>
                  <div>Valor ANORMAL de flujo: 65 L/min (Rango normal: 75-85 L/min)</div>
                </div>
              </div>
              
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem'}}>
                <div>2/5/2025, 10:45:23</div>
                <button 
                  style={{
                    ...styles.button,
                    ...(hoveredButton ? styles.buttonHover : {})
                  }}
                  onMouseEnter={() => setHoveredButton(true)}
                  onMouseLeave={() => setHoveredButton(false)}
                >
                  Reconocer
                </button>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: 'Integridad de Datos',
      content: (
        <div>
          <div style={styles.section}>
            <div style={styles.sectionTitle}>
              <div style={styles.iconContainer}>
                <FileText size={24} color="#f87171" />
              </div>
              <span>4. Integridad de Datos</span>
            </div>
            <p style={{marginBottom: '1rem'}}>
              Implementación del sistema de validación y verificación de datos en tiempo real.
            </p>
            
            <div style={{...styles.card, backgroundColor: '#f8fafc', padding: '1.5rem'}}>
              <h3 style={{fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem', color: '#f87171'}}>
                La implementación de la protección de datos en Ecópolis se basa en:
              </h3>
              
              <ul style={{listStyleType: 'none', padding: '0'}}>
                <li style={{marginBottom: '0.75rem', display: 'flex', alignItems: 'center'}}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: '#fecaca',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: 'bold',
                    color: '#f87171',
                  }}>1</div>
                  <span>Cifrado de datos sensibles de sensores</span>
                </li>
                <li style={{marginBottom: '0.75rem', display: 'flex', alignItems: 'center'}}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: '#fecaca',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: 'bold',
                    color: '#f87171',
                  }}>2</div>
                  <span>Control de acceso con autenticación de múltiples factores</span>
                </li>
                <li style={{marginBottom: '0.75rem', display: 'flex', alignItems: 'center'}}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: '#fecaca',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: 'bold',
                    color: '#f87171',
                  }}>3</div>
                  <span>Monitoreo en tiempo real y sistema de alertas</span>
                </li>
                <li style={{marginBottom: '0.75rem', display: 'flex', alignItems: 'center'}}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: '#fecaca',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: 'bold',
                    color: '#f87171',
                  }}>4</div>
                  <span>Validación y verificación de integridad de datos</span>
                </li>
              </ul>
              
              <h3 style={{fontSize: '1.2rem', fontWeight: 'bold', marginTop: '2rem', marginBottom: '1rem', color: '#f87171'}}>
                Próximos pasos:
              </h3>
              
              <ul style={{listStyleType: 'none', padding: '0'}}>
                <li style={{marginBottom: '0.75rem', display: 'flex', alignItems: 'center'}}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: '#dbeafe',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: 'bold',
                    color: '#3b82f6',
                  }}>→</div>
                  <span>Implementación de auditoría completa de operaciones</span>
                </li>
                <li style={{marginBottom: '0.75rem', display: 'flex', alignItems: 'center'}}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: '#dbeafe',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: 'bold',
                    color: '#3b82f6',
                  }}>→</div>
                  <span>Integración con sistemas de respaldo y recuperación</span>
                </li>
                <li style={{display: 'flex', alignItems: 'center'}}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: '#dbeafe',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: 'bold',
                    color: '#3b82f6',
                  }}>→</div>
                  <span>Pruebas de penetración y evaluación de seguridad</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Implementación del Cuidado en Ecópolis</h1>
        <p style={styles.subtitle}>Protección de Datos en el Software de Monitoreo Industrial</p>
      </div>
      
      <div style={styles.tabsContainer}>
        {tabs.map(tab => (
          <div 
            key={tab.id}
            style={{
              ...styles.tab,
              ...(activeTab === tab.id ? styles.activeTab : {})
            }}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.title}
          </div>
        ))}
      </div>
      
      <div style={styles.contentContainer}>
        {tabs.find(tab => tab.id === activeTab)?.content}
      </div>
      
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default EcopolisCuidado;
