import React, { useState } from 'react';
import { Server, Shield, Clock, AlertTriangle, BarChart2, Bell } from 'lucide-react';

const EcopolisConfiabilidad = () => {
  const [activeTab, setActiveTab] = useState(1);
  const [animateItems, setAnimateItems] = useState(true);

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
    tabsContainer: {
      display: 'flex',
      borderBottom: '1px solid #e5e7eb',
      marginBottom: '1.5rem'
    },
    tab: {
      padding: '0.75rem 1.5rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      borderBottom: '3px solid transparent',
      transition: 'all 0.3s'
    },
    activeTab: {
      color: '#0ea5e9',
      borderBottomColor: '#0ea5e9'
    },
    contentContainer: {
      flex: 1,
      overflow: 'auto',
      padding: '0 0.5rem'
    },
    section: {
      marginBottom: '2rem'
    },
    sectionTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      color: '#0ea5e9'
    },
    iconContainer: {
      backgroundColor: '#bae6fd',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '0.75rem'
    },
    box: {
      backgroundColor: '##a6d7f9',
      borderRadius: '0.5rem',
      padding: '1.5rem',
      marginBottom: '1.5rem',
      color: 'black'
    },
    item: {
      display: 'flex',
      alignItems: 'flex-start',
      marginBottom: '1rem',
      opacity: 0,
      transform: 'translateY(20px)',
      animation: 'fadeInUp 0.5s forwards'
    },
    itemStatic: {
      display: 'flex',
      alignItems: 'flex-start',
      marginBottom: '1rem'
    },
    itemIcon: {
      marginRight: '0.75rem',
      flexShrink: 0
    },
    itemText: {
      fontSize: '1.2rem'
    }
  };

  // Contenido de pestañas
  const tabs = [
    {
      id: 1,
      title: 'Arquitectura',
      content: (
        <div>
          <div style={styles.section}>
            <div style={styles.sectionTitle}>
              <div style={styles.iconContainer}>
                <Server size={24} color="#0ea5e9" />
              </div>
              <span>Arquitectura de Alta Disponibilidad</span>
            </div>
            <p style={{marginBottom: '1rem'}}>
              Confiabilidad según PMBOK para el Sistema de Monitoreo Industrial de Ecópolis.
            </p>
            
            <div style={styles.box}>
              <h3 style={{fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'center'}}>
                ARQUITECTURA DE ALTA DISPONIBILIDAD
              </h3>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.1s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <Shield size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Implementación cloud activo-activo</b> en múltiples zonas (AWS/Azure)
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.3s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <Shield size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Backups incrementales cada 6h</b> y completos diarios (retención: 30 días)
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.5s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <Shield size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>SLA de 99.99%</b> mediante clusters con balanceo de carga
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.7s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <Shield size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Monitoreo proactivo con New Relic</b> para detección temprana
                </div>
              </div>
            </div>
            
            <button 
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#bae6fd',
                border: 'none',
                borderRadius: '0.25rem',
                fontWeight: 'bold',
                color: '#0ea5e9',
                cursor: 'pointer'
              }}
              onClick={() => setAnimateItems(!animateItems)}
            >
              {animateItems ? 'Detener animación' : 'Animar elementos'}
            </button>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: 'Recuperación',
      content: (
        <div>
          <div style={styles.section}>
            <div style={styles.sectionTitle}>
              <div style={styles.iconContainer}>
                <Clock size={24} color="#0ea5e9" />
              </div>
              <span>Plan de Recuperación ante Desastres</span>
            </div>
            <p style={{marginBottom: '1rem'}}>
              Estrategias y procedimientos para garantizar la continuidad operativa en caso de fallos.
            </p>
            
            <div style={styles.box}>
              <div style={animateItems ? {...styles.item, animationDelay: '0.1s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <Clock size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>RTO: 4 horas / RPO: 15 minutos</b> documentados en DRP formal
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.3s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <Clock size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Enlaces redundantes</b> con fail-over automático entre infraestructuras
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.5s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <Clock size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Simulacros trimestrales</b> de fallos controlados
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.7s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <Clock size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Equipo de respuesta</b> con roles y responsabilidades definidos
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: 'Monitoreo',
      content: (
        <div>
          <div style={styles.section}>
            <div style={styles.sectionTitle}>
              <div style={styles.iconContainer}>
                <BarChart2 size={24} color="#0ea5e9" />
              </div>
              <span>Monitoreo en Tiempo Real</span>
            </div>
            <p style={{marginBottom: '1rem'}}>
              Sistemas de monitoreo continuo para detectar anomalías en la infraestructura industrial.
            </p>
            
            <div style={styles.box}>
              <div style={animateItems ? {...styles.item, animationDelay: '0.1s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <BarChart2 size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Sensores IoT industriales</b> para parámetros eléctricos (cada 5s)
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.3s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <BarChart2 size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Red de sensores hídricos</b> con transmisión constante de datos
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.5s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <BarChart2 size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Analizadores de emisiones</b> en plantas químicas con validación cruzada
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.7s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <BarChart2 size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Dashboards específicos</b> con indicadores de estado visual (semáforo)
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: 'Alertas',
      content: (
        <div>
          <div style={styles.section}>
            <div style={styles.sectionTitle}>
              <div style={styles.iconContainer}>
                <Bell size={24} color="#0ea5e9" />
              </div>
              <span>Sistema de Alertas y Respuesta</span>
            </div>
            <p style={{marginBottom: '1rem'}}>
              Mecanismos de alerta temprana y procedimientos de respuesta a incidentes.
            </p>
            
            <div style={styles.box}>
              <div style={animateItems ? {...styles.item, animationDelay: '0.1s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <Bell size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Umbrales basados en análisis históricos</b> y normativas sectoriales
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.3s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <Bell size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Notificaciones escalonadas</b> (app → SMS → llamada) según criticidad
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.5s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <Bell size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Workflows automatizados</b> para respuesta a incidentes comunes
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.7s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <Bell size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Sistema centralizado de logging</b> para documentación de incidentes
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 5,
      title: 'Validación',
      content: (
        <div>
          <div style={styles.section}>
            <div style={styles.sectionTitle}>
              <div style={styles.iconContainer}>
                <AlertTriangle size={24} color="#0ea5e9" />
              </div>
              <span>Validación de Integridad de Datos</span>
            </div>
            <p style={{marginBottom: '1rem'}}>
              Procesos de verificación para asegurar la integridad de los datos recopilados.
            </p>
            
            <div style={styles.box}>
              <div style={animateItems ? {...styles.item, animationDelay: '0.1s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <AlertTriangle size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Checksums y verificación</b> en cada punto de transmisión
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.3s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <AlertTriangle size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Algoritmos ML</b> para detección de anomalías basados en históricos
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.5s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <AlertTriangle size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Validación cruzada</b> entre múltiples sensores para lecturas críticas
                </div>
              </div>
              
              <div style={animateItems ? {...styles.item, animationDelay: '0.7s'} : styles.itemStatic}>
                <div style={styles.itemIcon}>
                  <AlertTriangle size={24} color="white" />
                </div>
                <div style={styles.itemText}>
                  <b>Registros inmutables</b> mediante blockchain para garantizar trazabilidad
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Confiabilidad en Ecópolis</h1>
        <p style={styles.subtitle}>Sistema de Alta Disponibilidad para Monitoreo Industrial</p>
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
        @keyframes fadeInUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default EcopolisConfiabilidad;
