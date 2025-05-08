import React, { useState } from 'react';
import { CheckCircle, FileText, Shield, Lock, Clock } from 'lucide-react';

const EcopolisCumplimiento = () => {
  const [activeSection, setActiveSection] = useState('normativas');
  const [hoverItem, setHoverItem] = useState(null);
  
  // Estilos
  const styles = {
    container: {
      backgroundColor: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      padding: '1.5rem',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    },
    header: {
      backgroundColor: '#2563eb',
      borderRadius: '0.5rem',
      padding: '1.5rem',
      marginBottom: '1.5rem',
      color: 'white',
      textAlign: 'center'
    },
    title: {
      fontSize: '2rem',
      fontWeight: 'bold',
      marginBottom: '0.5rem'
    },
    subtitle: {
      fontSize: '1.2rem'
    },
    navigation: {
      display: 'flex',
      borderBottom: '1px solid #e5e7eb',
      marginBottom: '1.5rem'
    },
    navItem: {
      padding: '0.75rem 1.5rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      borderBottom: '3px solid transparent',
      transition: 'all 0.3s'
    },
    activeNavItem: {
      color: '#10b981',
      borderBottomColor: '#10b981'
    },
    contentContainer: {
      flex: 1,
      overflow: 'auto'
    },
    section: {
      padding: '1rem'
    },
    box: {
      backgroundColor: '#0d9488',
      borderRadius: '0.5rem',
      padding: '1.5rem',
      marginBottom: '1.5rem',
      color: 'white'
    },
    cardContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '1rem',
      marginBottom: '1.5rem'
    },
    card: {
      backgroundColor: '#ecfdf5',
      borderRadius: '0.5rem',
      padding: '1.5rem',
      border: '1px solid #d1fae5',
      transition: 'transform 0.3s, box-shadow 0.3s',
      height: '100%'
    },
    cardHover: {
      transform: 'translateY(-5px)',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
    },
    cardTitle: {
      fontSize: '1.2rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      color: '#047857',
      display: 'flex',
      alignItems: 'center'
    },
    cardIcon: {
      backgroundColor: '#d1fae5',
      borderRadius: '50%',
      width: '32px',
      height: '32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '0.75rem'
    },
    list: {
      listStyleType: 'none',
      padding: 0
    },
    listItem: {
      display: 'flex',
      alignItems: 'flex-start',
      marginBottom: '0.75rem',
      color: '#065f46'
    },
    itemIcon: {
      minWidth: '20px',
      marginRight: '0.5rem',
      marginTop: '0.25rem'
    },
    listTitle: {
      fontWeight: 'bold',
      fontSize: '1.1rem',
      marginBottom: '0.5rem',
      color: '#047857'
    },
    planItem: {
      backgroundColor: '#0d9488',
      borderRadius: '0.5rem',
      padding: '1rem',
      marginBottom: '1rem',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      transition: 'transform 0.3s',
      cursor: 'pointer'
    },
    planItemHover: {
      transform: 'translateX(10px)'
    },
    planIcon: {
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '1rem'
    },
    planContent: {
      flex: 1
    },
    planTitle: {
      fontWeight: 'bold',
      fontSize: '1.1rem',
      marginBottom: '0.25rem'
    },
    planDuration: {
      fontSize: '0.9rem',
      opacity: 0.8
    },
    planNumber: {
      backgroundColor: '#065f46',
      borderRadius: '50%',
      width: '30px',
      height: '30px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold'
    }
  };

  // Contenido de las secciones
  const sections = {
    normativas: (
      <div style={styles.section}>
        <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#10b981'}}>
          Normativas de Referencia
        </h2>
        <div style={styles.cardContainer}>
          <div 
            style={{
              ...styles.card, 
              ...(hoverItem === 'iso27001' ? styles.cardHover : {})
            }}
            onMouseEnter={() => setHoverItem('iso27001')}
            onMouseLeave={() => setHoverItem(null)}
          >
            <div style={styles.cardTitle}>
              <div style={styles.cardIcon}>
                <Shield size={20} color="#059669" />
              </div>
              <span>ISO/IEC 27001:2013</span>
            </div>
            <ul style={styles.list}>
              <li style={styles.listItem}>
                <CheckCircle size={16} style={styles.itemIcon} color="#059669" />
                <span>Gestión de seguridad de la información</span>
              </li>
              <li style={styles.listItem}>
                <CheckCircle size={16} style={styles.itemIcon} color="#059669" />
                <span>Evaluación de riesgos de seguridad</span>
              </li>
              <li style={styles.listItem}>
                <CheckCircle size={16} style={styles.itemIcon} color="#059669" />
                <span>Controles técnicos y organizativos</span>
              </li>
            </ul>
          </div>
          
          <div 
            style={{
              ...styles.card, 
              ...(hoverItem === 'iec61508' ? styles.cardHover : {})
            }}
            onMouseEnter={() => setHoverItem('iec61508')}
            onMouseLeave={() => setHoverItem(null)}
          >
            <div style={styles.cardTitle}>
              <div style={styles.cardIcon}>
                <Shield size={20} color="#059669" />
              </div>
              <span>IEC 61508 (Seguridad Funcional)</span>
            </div>
            <ul style={styles.list}>
              <li style={styles.listItem}>
                <CheckCircle size={16} style={styles.itemIcon} color="#059669" />
                <span>Sistemas eléctricos/electrónicos programables</span>
              </li>
              <li style={styles.listItem}>
                <CheckCircle size={16} style={styles.itemIcon} color="#059669" />
                <span>Ciclo de vida de seguridad</span>
              </li>
              <li style={styles.listItem}>
                <CheckCircle size={16} style={styles.itemIcon} color="#059669" />
                <span>Niveles de integridad de seguridad (SIL)</span>
              </li>
            </ul>
          </div>
          
          <div 
            style={{
              ...styles.card, 
              ...(hoverItem === 'nist800' ? styles.cardHover : {})
            }}
            onMouseEnter={() => setHoverItem('nist800')}
            onMouseLeave={() => setHoverItem(null)}
          >
            <div style={styles.cardTitle}>
              <div style={styles.cardIcon}>
                <Shield size={20} color="#059669" />
              </div>
              <span>NIST SP 800-82</span>
            </div>
            <ul style={styles.list}>
              <li style={styles.listItem}>
                <CheckCircle size={16} style={styles.itemIcon} color="#059669" />
                <span>Guía para sistemas de control industrial</span>
              </li>
              <li style={styles.listItem}>
                <CheckCircle size={16} style={styles.itemIcon} color="#059669" />
                <span>Arquitecturas de referencia</span>
              </li>
              <li style={styles.listItem}>
                <CheckCircle size={16} style={styles.itemIcon} color="#059669" />
                <span>Protección de infraestructuras críticas</span>
              </li>
            </ul>
          </div>
        </div>
        <br />
                <br />
                <br />
        
        <div style={styles.box}>
          <h3 style={{fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center'}}>
            Implementación de Normativas en Ecópolis
          </h3>
          <p style={{marginBottom: '1rem'}}>
            La implementación de estas normativas y estándares garantiza que la plataforma de monitoreo 
            industrial de Ecópolis cumple con los requisitos legales y mejores prácticas internacionales
            para la protección de infraestructuras críticas.
          </p>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: '1rem'}}>
            <button 
              style={{
                backgroundColor: 'white',
                color: '#0d9488',
                border: 'none',
                borderRadius: '0.25rem',
                padding: '0.5rem 1rem',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
              onClick={() => setActiveSection('regulatorio')}
            >
              Ver Cumplimiento Regulatorio
            </button>
          </div>
        </div>
      </div>
    ),
    regulatorio: (
      <div style={styles.section}>
        <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#10b981'}}>
          Cumplimiento Regulatorio
        </h2>
        
        <div style={styles.box}>
          <div style={{marginBottom: '2rem'}}>
            <h3 style={{fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.75rem', color: 'white'}}>
              Ley de Protección de Infraestructuras Críticas
            </h3>
            <ul style={{...styles.list, color: 'white'}}>
              <li style={{...styles.listItem, color: 'white', marginBottom: '0.5rem'}}>
                <CheckCircle size={16} style={styles.itemIcon} color="white" />
                <span>Requisitos de ciberseguridad obligatorios</span>
              </li>
              <li style={{...styles.listItem, color: 'white', marginBottom: '0.5rem'}}>
                <CheckCircle size={16} style={styles.itemIcon} color="white" />
                <span>Planes de contingencia y recuperación</span>
              </li>
              <li style={{...styles.listItem, color: 'white'}}>
                <CheckCircle size={16} style={styles.itemIcon} color="white" />
                <span>Notificación obligatoria de incidentes</span>
              </li>
            </ul>
          </div>
          
          <div style={{marginBottom: '2rem'}}>
            <h3 style={{fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.75rem', color: 'white'}}>
              Ley General de Protección de Datos
            </h3>
            <ul style={{...styles.list, color: 'white'}}>
              <li style={{...styles.listItem, color: 'white', marginBottom: '0.5rem'}}>
                <CheckCircle size={16} style={styles.itemIcon} color="white" />
                <span>Protección de datos personales en sistemas</span>
              </li>
              <li style={{...styles.listItem, color: 'white', marginBottom: '0.5rem'}}>
                <CheckCircle size={16} style={styles.itemIcon} color="white" />
                <span>Controles de acceso y cifrado</span>
              </li>
              <li style={{...styles.listItem, color: 'white'}}>
                <CheckCircle size={16} style={styles.itemIcon} color="white" />
                <span>Registro de actividades de procesamiento</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 style={{fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.75rem', color: 'white'}}>
              Norma IEC 62443
            </h3>
            <ul style={{...styles.list, color: 'white'}}>
              <li style={{...styles.listItem, color: 'white', marginBottom: '0.5rem'}}>
                <CheckCircle size={16} style={styles.itemIcon} color="white" />
                <span>Seguridad para sistemas de automatización industrial</span>
              </li>
              <li style={{...styles.listItem, color: 'white', marginBottom: '0.5rem'}}>
                <CheckCircle size={16} style={styles.itemIcon} color="white" />
                <span>Requisitos técnicos para componentes de sistemas</span>
              </li>
              <li style={{...styles.listItem, color: 'white'}}>
                <CheckCircle size={16} style={styles.itemIcon} color="white" />
                <span>Análisis de vulnerabilidades y gestión de parches</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div style={{textAlign: 'center', marginBottom: '1rem'}}>
          <button 
            style={{
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '0.25rem',
              padding: '0.5rem 1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
            onClick={() => setActiveSection('plan')}
          >
            Ver Plan de Implementación
          </button>
        </div>
      </div>
    ),
    plan: (
      <div style={styles.section}>
        <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#10b981'}}>
          Plan de Implementación
        </h2>
        
        <div 
          style={{
            ...styles.planItem, 
            ...(hoverItem === 'plan1' ? styles.planItemHover : {})
          }}
          onMouseEnter={() => setHoverItem('plan1')}
          onMouseLeave={() => setHoverItem(null)}
        >
          <div style={styles.planIcon}>
            <FileText size={24} color="white" />
          </div>
          <div style={styles.planContent}>
            <div style={styles.planTitle}>Diseño de arquitectura e infraestructura</div>
            <div style={styles.planDuration}>Duración: 2 meses</div>
          </div>
          <div style={styles.planNumber}>1</div>
        </div>
        
        <div 
          style={{
            ...styles.planItem, 
            ...(hoverItem === 'plan2' ? styles.planItemHover : {})
          }}
          onMouseEnter={() => setHoverItem('plan2')}
          onMouseLeave={() => setHoverItem(null)}
        >
          <div style={styles.planIcon}>
            <Lock size={24} color="white" />
          </div>
          <div style={styles.planContent}>
            <div style={styles.planTitle}>Desarrollo e integración de sistemas</div>
            <div style={styles.planDuration}>Duración: 4 meses</div>
          </div>
          <div style={styles.planNumber}>2</div>
        </div>
        
        <div 
          style={{
            ...styles.planItem, 
            ...(hoverItem === 'plan3' ? styles.planItemHover : {})
          }}
          onMouseEnter={() => setHoverItem('plan3')}
          onMouseLeave={() => setHoverItem(null)}
        >
          <div style={styles.planIcon}>
            <Shield size={24} color="white" />
          </div>
          <div style={styles.planContent}>
            <div style={styles.planTitle}>Pruebas y validación de confiabilidad</div>
            <div style={styles.planDuration}>Duración: 1.5 meses</div>
          </div>
          <div style={styles.planNumber}>3</div>
        </div>
        
        <div 
          style={{
            ...styles.planItem, 
            ...(hoverItem === 'plan4' ? styles.planItemHover : {})
          }}
          onMouseEnter={() => setHoverItem('plan4')}
          onMouseLeave={() => setHoverItem(null)}
        >
          <div style={styles.planIcon}>
            <Clock size={24} color="white" />
          </div>
          <div style={styles.planContent}>
            <div style={styles.planTitle}>Despliegue y monitoreo inicial</div>
            <div style={styles.planDuration}>Duración: 0.5 meses</div>
          </div>
          <div style={styles.planNumber}>4</div>
        </div>
        
        <div 
          style={{
            ...styles.planItem, 
            ...(hoverItem === 'plan5' ? styles.planItemHover : {})
          }}
          onMouseEnter={() => setHoverItem('plan5')}
          onMouseLeave={() => setHoverItem(null)}
        >
          <div style={styles.planIcon}>
            <FileText size={24} color="white" />
          </div>
          <div style={styles.planContent}>
            <div style={styles.planTitle}>Capacitación y transferencia de conocimiento</div>
            <div style={styles.planDuration}>Duración: 1 mes</div>
          </div>
          <div style={styles.planNumber}>5</div>
        </div>
        
        <div style={{textAlign: 'center', marginTop: '2rem'}}>
          <div style={{marginBottom: '1rem', color: '#10b981', fontWeight: 'bold'}}>
            Tiempo total de implementación: 9 meses
          </div>
          <button 
            style={{
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '0.25rem',
              padding: '0.5rem 1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
            onClick={() => setActiveSection('garantias')}
          >
            Ver Garantías de Confiabilidad
          </button>
        </div>
      </div>
    ),
    garantias: (
      <div style={styles.section}>
        <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#10b981'}}>
          Garantías de Confiabilidad
        </h2>
        
        <div style={styles.cardContainer}>
          <div 
            style={{
              ...styles.card, 
              ...(hoverItem === 'garantia1' ? styles.cardHover : {})
            }}
            onMouseEnter={() => setHoverItem('garantia1')}
            onMouseLeave={() => setHoverItem(null)}
          >
            <div style={styles.cardTitle}>
              <div style={styles.cardIcon}>
                <Clock size={20} color="#059669" />
              </div>
              <span>Operación continua</span>
            </div>
            <p style={{color: '#065f46'}}>
              Garantizamos el funcionamiento constante de infraestructuras críticas de 
              Ecópolis mediante sistemas redundantes y alta disponibilidad.
            </p>
          </div>
          
          <div 
            style={{
              ...styles.card, 
              ...(hoverItem === 'garantia2' ? styles.cardHover : {})
            }}
            onMouseEnter={() => setHoverItem('garantia2')}
            onMouseLeave={() => setHoverItem(null)}
          >
            <div style={styles.cardTitle}>
              <div style={styles.cardIcon}>
                <Shield size={20} color="#059669" />
              </div>
              <span>Respuesta inmediata</span>
            </div>
            <p style={{color: '#065f46'}}>
              Detección y respuesta en tiempo real ante anomalías o incidentes, 
              con equipos de soporte disponibles 24/7.
            </p>
          </div>
          
          <div 
            style={{
              ...styles.card, 
              ...(hoverItem === 'garantia3' ? styles.cardHover : {})
            }}
            onMouseEnter={() => setHoverItem('garantia3')}
            onMouseLeave={() => setHoverItem(null)}
          >
            <div style={styles.cardTitle}>
              <div style={styles.cardIcon}>
                <FileText size={20} color="#059669" />
              </div>
              <span>Cumplimiento normativo</span>
            </div>
            <p style={{color: '#065f46'}}>
              Conformidad certificada con todas las normativas técnicas y 
              regulatorias aplicables a sistemas industriales críticos.
            </p>
          </div>
          
          <div 
            style={{
              ...styles.card, 
              ...(hoverItem === 'garantia4' ? styles.cardHover : {})
            }}
            onMouseEnter={() => setHoverItem('garantia4')}
            onMouseLeave={() => setHoverItem(null)}
          >
            <div style={styles.cardTitle}>
              <div style={styles.cardIcon}>
                <Lock size={20} color="#059669" />
              </div>
              <span>Protección integral</span>
            </div>
            <p style={{color: '#065f46'}}>
              Defensa completa contra amenazas físicas y cibernéticas mediante 
              controles de acceso, cifrado y auditoría continua.
            </p>
          </div>
        </div>
        
        <div style={styles.box}>
          <h3 style={{fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center'}}>
            Alineación con Dependencias del Proyecto
          </h3>
          
          <ul style={{...styles.list, color: 'white'}}>
            <li style={{...styles.listItem, color: 'white', marginBottom: '1rem'}}>
              <CheckCircle size={24} style={styles.itemIcon} color="white" />
              <div>
                <div style={{fontWeight: 'bold', marginBottom: '0.25rem'}}>Obligatorias:</div>
                <div>Integración con sensores y sistemas OT existentes</div>
              </div>
            </li>
            <li style={{...styles.listItem, color: 'white', marginBottom: '1rem'}}>
              <CheckCircle size={24} style={styles.itemIcon} color="white" />
              <div>
                <div style={{fontWeight: 'bold', marginBottom: '0.25rem'}}>Discrecionales:</div>
                <div>Flexibilidad en proveedores cloud según disponibilidad</div>
              </div>
            </li>
            <li style={{...styles.listItem, color: 'white', marginBottom: '1rem'}}>
              <CheckCircle size={24} style={styles.itemIcon} color="white" />
              <div>
                <div style={{fontWeight: 'bold', marginBottom: '0.25rem'}}>Externas:</div>
                <div>Coordinación con proveedores de hardware y seguridad</div>
              </div>
            </li>
            <li style={{...styles.listItem, color: 'white'}}>
              <CheckCircle size={24} style={styles.itemIcon} color="white" />
              <div>
                <div style={{fontWeight: 'bold', marginBottom: '0.25rem'}}>Internas:</div>
                <div>Colaboración entre equipos de desarrollo y operaciones</div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    )
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Cumplimiento Regulatorio en Ecópolis</h1>
        <p style={styles.subtitle}>Normativas y Estándares para la Protección de Infraestructuras Críticas</p>
      </div>
      
      <div style={styles.navigation}>
        <div 
          style={{
            ...styles.navItem,
            ...(activeSection === 'normativas' ? styles.activeNavItem : {})
          }}
          onClick={() => setActiveSection('normativas')}
        >
          Normativas
        </div>
        <div 
          style={{
            ...styles.navItem,
            ...(activeSection === 'regulatorio' ? styles.activeNavItem : {})
          }}
          onClick={() => setActiveSection('regulatorio')}
        >
          Regulatorio
        </div>
        <div 
          style={{
            ...styles.navItem,
            ...(activeSection === 'plan' ? styles.activeNavItem : {})
          }}
          onClick={() => setActiveSection('plan')}
        >
          Plan
        </div>
        <div 
          style={{
            ...styles.navItem,
            ...(activeSection === 'garantias' ? styles.activeNavItem : {})
          }}
          onClick={() => setActiveSection('garantias')}
        >
          Garantías
        </div>
      </div>
      
      <div style={styles.contentContainer}>
        {sections[activeSection]}
      </div>
    </div>
  );
};

export default EcopolisCumplimiento;
