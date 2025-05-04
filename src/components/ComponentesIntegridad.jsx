import React, { useState } from 'react';

const ComponentesIntegridad = () => {
  const [expandedStandard, setExpandedStandard] = useState('iec62443');
  
  // Estilos inline
  const styles = {
    container: {
      backgroundColor: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      padding: '1.5rem',
    },
    heading: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      marginBottom: '1.5rem',
      textAlign: 'center',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '1rem',
      marginBottom: '1.5rem',
    },
    card: {
      border: '1px solid',
      borderRadius: '0.5rem',
      cursor: 'pointer',
      transition: 'all 0.3s',
    },
    cardActive: {
      borderColor: '#3b82f6',
      boxShadow: '0 4px 6px rgba(59, 130, 246, 0.1)',
    },
    cardInactive: {
      borderColor: '#e5e7eb',
    },
    cardHeader: {
      padding: '1rem',
      display: 'flex',
      alignItems: 'flex-start',
    },
    iconContainer: {
      padding: '0.5rem',
      borderRadius: '9999px',
      marginRight: '0.75rem',
      backgroundColor: '#f3f4f6',
      flexShrink: 0,
    },
    cardTitle: {
      fontWeight: 'bold',
    },
    cardSubtitle: {
      fontSize: '0.875rem',
      color: '#6b7280',
    },
    detailContainer: {
      backgroundColor: '#f9fafb',
      borderRadius: '0.5rem',
      padding: '1.5rem',
      marginBottom: '1.5rem',
      animation: 'fadeIn 0.3s',
    },
    detailHeader: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '1rem',
    },
    detailIconContainer: {
      padding: '0.75rem',
      borderRadius: '9999px',
      marginRight: '1rem',
      backgroundColor: '#dbeafe',
      color: '#3b82f6',
    },
    detailTitle: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
    },
    detailSubtitle: {
      color: '#6b7280',
    },
    sectionTitle: {
      fontWeight: '600',
      marginBottom: '0.5rem',
      marginTop: '1rem',
    },
    paragraph: {
      color: '#4b5563',
      marginBottom: '1rem',
    },
    list: {
      listStyleType: 'disc',
      paddingLeft: '1.25rem',
      marginBottom: '1rem',
      marginTop: '0.5rem',
    },
    listItem: {
      color: '#4b5563',
      marginBottom: '0.25rem',
    },
    implementationTag: {
      display: 'inline-block',
      padding: '0.25rem 0.75rem',
      backgroundColor: '#dbeafe',
      color: '#1e40af',
      borderRadius: '9999px',
      fontSize: '0.875rem',
    },
    infoBox: {
      backgroundColor: '#ecfdf5',
      padding: '1rem',
      borderRadius: '0.5rem',
      border: '1px solid #d1fae5',
      marginTop: '1.5rem',
    },
    infoTitle: {
      display: 'flex',
      alignItems: 'center',
      fontWeight: 'bold',
      color: '#065f46',
      marginBottom: '0.5rem',
    },
    infoContent: {
      color: '#047857',
      fontSize: '0.875rem',
    },
  };

  // Iconos SVG simples
  const icons = {
    shield: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      </svg>
    ),
    lock: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
      </svg>
    ),
    signature: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 22l6.5-6.5c1.5 1 4 1.5 7 1.5s5.5-6.5 5.5-6.5-2.5 3-5.5 3-5-2.5-7-3c-2-.5-4 1-4 1L3 22z"></path>
        <path d="M19 9V6a2 2 0 0 0-2-2H4"></path>
        <polyline points="9 6 4 1 4 6"></polyline>
      </svg>
    ),
    check: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    ),
    warning: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
        <line x1="12" y1="9" x2="12" y2="13"></line>
        <line x1="12" y1="17" x2="12.01" y2="17"></line>
      </svg>
    ),
    info: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12.01" y2="8"></line>
      </svg>
    ),
    checkCircle: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#065f46" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
    ),
  };
  
  const standards = [
    {
      id: 'iec62443',
      title: 'IEC 62443',
      subtitle: 'Seguridad para Sistemas de Automatización y Control Industrial',
      icon: icons.shield,
      description: 'Estándar internacional para seguridad de sistemas de control industrial que establece requisitos y procesos para implementar controles de seguridad electrónica en entornos industriales.',
      keyPoints: [
        'IEC 62443-3-3: Requisitos de seguridad del sistema y niveles de seguridad',
        'IEC 62443-4-1: Requisitos del ciclo de vida de desarrollo seguro',
        'IEC 62443-4-2: Requisitos técnicos de seguridad para componentes'
      ],
      implementation: 'Implementado en los algoritmos de validación de datos industriales y arquitectura de segmentación de redes.',
      phase: 'Diseño y Ejecución'
    },
    {
      id: 'iso27001',
      title: 'ISO/IEC 27001',
      subtitle: 'Sistema de Gestión de Seguridad de la Información',
      icon: icons.lock,
      description: 'Estándar internacional que proporciona un marco para la gestión de la seguridad de la información, incluyendo controles específicos para la integridad de datos.',
      keyPoints: [
        'A.9: Control de Acceso',
        'A.12.2: Protección contra código malicioso',
        'A.12.4: Registro y monitorización',
        'A.14.1: Requisitos de seguridad de sistemas de información'
      ],
      implementation: 'Aplicado en el sistema de logs inmutables y políticas de control de acceso.',
      phase: 'Todas las fases'
    },
    {
      id: 'fips186',
      title: 'FIPS 186-4',
      subtitle: 'Estándar de Firma Digital',
      icon: icons.signature,
      description: 'Estándar federal de procesamiento de información que especifica algoritmos para la generación y verificación de firmas digitales.',
      keyPoints: [
        'Algoritmos de firma digital aprobados (RSA, ECDSA, DSA)',
        'Generación y validación de parámetros para firmas',
        'Requisitos de longitud de clave (2048 bits mínimo para RSA)'
      ],
      implementation: 'Implementado en el sistema de firmas digitales para autenticación de datos de sensores.',
      phase: 'Diseño y Ejecución'
    },
    {
      id: 'nist800',
      title: 'NIST SP 800-53',
      subtitle: 'Controles de Seguridad para Sistemas de Información',
      icon: icons.check,
      description: 'Guía del Instituto Nacional de Estándares y Tecnología (NIST) que proporciona un catálogo de controles de seguridad para sistemas federales de información.',
      keyPoints: [
        'SI: Controles de Integridad del Sistema y la Información',
        'CA: Evaluación, Autorización y Monitoreo de Seguridad',
        'SA: Adquisición de Sistemas y Servicios',
        'SC: Protección del Sistema y las Comunicaciones'
      ],
      implementation: 'Utilizado como guía para la implementación de controles de detección de anomalías.',
      phase: 'Monitoreo y Control'
    },
    {
      id: 'iso27031',
      title: 'ISO/IEC 27031',
      subtitle: 'Continuidad de Negocio para TIC',
      icon: icons.warning,
      description: 'Estándar que proporciona un marco y métodos para preparar las tecnologías de información y comunicación para la continuidad de negocio.',
      keyPoints: [
        'Estrategias de implementación para resistencia a fallos',
        'Ejercicios y pruebas de continuidad',
        'Monitorización y evaluación de la efectividad',
        'Mejora continua del programa de continuidad'
      ],
      implementation: 'Aplicado en el diseño de sistemas redundantes y mecanismos de consenso entre nodos.',
      phase: 'Planificación y Ejecución'
    },
    {
      id: 'iec61850',
      title: 'IEC 61850',
      subtitle: 'Comunicación en Subestaciones Eléctricas',
      icon: icons.info,
      description: 'Estándar internacional para comunicaciones en subestaciones eléctricas que define protocolos para la transmisión confiable de datos en entornos críticos.',
      keyPoints: [
        'Modelado de datos para sistemas de potencia',
        'Protocolos de comunicación de alta disponibilidad',
        'Arquitectura de sistema distribuido',
        'Sincronización temporal precisa'
      ],
      implementation: 'Implementado en protocolos de comunicación para infraestructura eléctrica y mecanismo de consenso.',
      phase: 'Ejecución'
    }
  ];
  
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Normativas y Estándares de Integridad</h2>
      
      <div style={styles.grid}>
        {standards.map(standard => (
          <div 
            key={standard.id}
            style={{
              ...styles.card,
              ...(expandedStandard === standard.id ? styles.cardActive : styles.cardInactive)
            }}
            onClick={() => setExpandedStandard(standard.id)}
          >
            <div style={styles.cardHeader}>
              <div style={styles.iconContainer}>
                {standard.icon}
              </div>
              <div>
                <h3 style={styles.cardTitle}>{standard.title}</h3>
                <p style={styles.cardSubtitle}>{standard.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Detailed view */}
      <div style={styles.detailContainer}>
        {standards.map(standard => (
          standard.id === expandedStandard && (
            <div key={standard.id}>
              <div style={styles.detailHeader}>
                <div style={styles.detailIconContainer}>
                  {standard.icon}
                </div>
                <div>
                  <h3 style={styles.detailTitle}>{standard.title}</h3>
                  <p style={styles.detailSubtitle}>{standard.subtitle}</p>
                </div>
              </div>
              
              <div>
                <h4 style={styles.sectionTitle}>Descripción:</h4>
                <p style={styles.paragraph}>{standard.description}</p>
              </div>
              
              <div>
                <h4 style={styles.sectionTitle}>Puntos Clave:</h4>
                <ul style={styles.list}>
                  {standard.keyPoints.map((point, index) => (
                    <li key={index} style={styles.listItem}>{point}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 style={styles.sectionTitle}>Implementación en Ecopolis:</h4>
                <p style={styles.paragraph}>{standard.implementation}</p>
              </div>
              
              <div style={styles.implementationTag}>
                Fase aplicable: {standard.phase}
              </div>
            </div>
          )
        ))}
      </div>
      
      <div style={styles.infoBox}>
        <h4 style={styles.infoTitle}>
          <span style={{ marginRight: '0.5rem' }}>{icons.checkCircle}</span>
          Cumplimiento Regulatorio
        </h4>
        <p style={styles.infoContent}>
          La implementación de estos estándares y normativas garantiza que la plataforma de monitoreo
          industrial de Ecopolis cumple con los requisitos legales y mejores prácticas internacionales
          para la protección de infraestructuras críticas.
        </p>
      </div>
    </div>
  );
};

export default ComponentesIntegridad;

