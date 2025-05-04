// SistemaIntegridad.jsx
import React, { useState } from 'react';

const SistemaIntegridad = () => {
  const [activeTab, setActiveTab] = useState('validation');
  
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
    tabContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      marginBottom: '1.5rem',
      backgroundColor: '#f3f4f6',
      borderRadius: '0.5rem',
      padding: '0.5rem',
    },
    tabButton: {
      display: 'flex',
      alignItems: 'center',
      padding: '0.5rem 1rem',
      margin: '0.25rem',
      borderRadius: '0.375rem',
      transition: 'all 0.3s',
      border: 'none',
      cursor: 'pointer',
    },
    activeTabButton: {
      backgroundColor: '#2563eb',
      color: 'white',
      boxShadow: '0 2px 4px rgba(37, 99, 235, 0.3)',
    },
    inactiveTabButton: {
      backgroundColor: 'white',
      color: '#4b5563',
    },
    iconMargin: {
      marginRight: '0.5rem',
    },
    contentContainer: {
      backgroundColor: '#f9fafb',
      borderRadius: '0.5rem',
      padding: '1.5rem',
      transition: 'all 0.3s',
    },
    componentBlock: {
      transition: 'opacity 0.3s',
    },
    hidden: {
      display: 'none',
      opacity: 0,
    },
    visible: {
      display: 'block',
      opacity: 1,
    },
    componentHeader: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '1rem',
    },
    iconContainer: {
      padding: '0.75rem',
      borderRadius: '9999px',
      backgroundColor: '#dbeafe',
      color: '#3b82f6',
      marginRight: '1rem',
    },
    componentTitle: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
    },
    description: {
      color: '#4b5563',
      marginBottom: '1rem',
    },
    codeBlock: {
      backgroundColor: '#1f2937',
      color: '#e5e7eb',
      padding: '1rem',
      borderRadius: '0.5rem',
      overflowX: 'auto',
      marginBottom: '1.5rem',
      fontFamily: 'monospace',
      whiteSpace: 'pre',
      fontSize: '0.875rem',
    },
    standardBox: {
      marginTop: '1.5rem',
    },
    standardTitle: {
      fontWeight: '600',
      marginBottom: '0.5rem',
    },
    standardContent: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#dbeafe',
      padding: '0.75rem',
      borderRadius: '0.5rem',
    },
    standardIcon: {
      marginRight: '0.75rem',
      color: '#3b82f6',
    },
    benefitBox: {
      marginTop: '1rem',
      display: 'flex',
      alignItems: 'center',
    },
    benefitIconContainer: {
      flexShrink: 0,
      height: '3rem',
      width: '3rem',
      borderRadius: '9999px',
      backgroundColor: '#dbeafe',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '1rem',
    },
    benefitContent: {
      marginLeft: '1rem',
    },
    benefitTitle: {
      fontSize: '0.875rem',
      fontWeight: '500',
      color: '#111827',
    },
    benefitDescription: {
      fontSize: '0.875rem',
      color: '#6b7280',
    },
    footerBox: {
      marginTop: '1.5rem',
      padding: '1rem',
      backgroundColor: '#dbeafe',
      borderRadius: '0.5rem',
    },
    footerTitle: {
      fontWeight: 'bold',
      color: '#1e40af',
      marginBottom: '0.5rem',
    },
    footerContent: {
      color: '#3b82f6',
    },
  };

  // Iconos SVG
  const icons = {
    checkCircle: (size = 24, color = 'currentColor') => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
    ),
    shield: (size = 24, color = 'currentColor') => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      </svg>
    ),
    database: (size = 24, color = 'currentColor') => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
      </svg>
    ),
    alertTriangle: (size = 24, color = 'currentColor') => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
        <line x1="12" y1="9" x2="12" y2="13"></line>
        <line x1="12" y1="17" x2="12.01" y2="17"></line>
      </svg>
    ),
    server: (size = 24, color = 'currentColor') => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
        <line x1="6" y1="6" x2="6.01" y2="6"></line>
        <line x1="6" y1="18" x2="6.01" y2="18"></line>
      </svg>
    ),
    clock: (size = 24, color = 'currentColor') => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>
    ),
    lock: (size = 24, color = 'currentColor') => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
      </svg>
    ),
  };
  
  const components = [
    {
      id: 'validation',
      title: 'Algoritmos de Validación',
      icon: icons.checkCircle,
      iconColor: '#3b82f6',
      benefitIconColor: '#3b82f6',
      description: 'Validación específica por tipo de sensor (eléctrico, agua, químico). Verifica rangos válidos y relaciones entre parámetros.',
      code: `def validate_electrical_data(voltage, current, frequency):
    valid_voltage_range = (220 * 0.9, 220 * 1.1)
    valid_current_range = (0, 100)
    valid_frequency_range = (49.5, 50.5)
    
    return (valid_voltage_range[0] <= voltage <= valid_voltage_range[1] and
            valid_current_range[0] <= current <= valid_current_range[1] and
            valid_frequency_range[0] <= frequency <= valid_frequency_range[1])`,
      standard: 'IEC 62443-3-3 (Validación de Datos Industriales)',
      benefit: 'Detección inmediata de datos fuera de parámetros normales'
    },
    {
      id: 'signatures',
      title: 'Firmas Digitales',
      icon: icons.shield,
      iconColor: '#8b5cf6',
      benefitIconColor: '#8b5cf6',
      description: 'Garantiza autenticidad e integridad. Cada sensor posee par de claves RSA para firmar datos transmitidos.',
      code: `def verify_sensor_data(received_data):
    # Extraer componentes
    data = received_data['data']
    signature_hex = received_data['signature']
    
    # Verificar firma
    public_key = get_sensor_public_key(data['sensor_id'])
    message = json.dumps(data, sort_keys=True).encode('utf-8')
    signature = bytes.fromhex(signature_hex)
    
    try:
        public_key.verify(signature, message, 
                         padding.PSS(...), hashes.SHA256())
        return True  # Firma verificada
    except Exception:
        return False  # Firma inválida`,
      standard: 'FIPS 186-4 (Digital Signature Standard)',
      benefit: 'Garantía de autenticidad del origen de los datos'
    },
    {
      id: 'logs',
      title: 'Logs Inmutables',
      icon: icons.database,
      iconColor: '#10b981',
      benefitIconColor: '#10b981',
      description: 'Sistema inspirado en blockchain para registrar todas las operaciones, previniendo alteración posterior de registros.',
      code: `def log_event(self, event_type, user_id, details):
    timestamp = datetime.utcnow().isoformat()
    
    # Crear cadena con hash anterior (blockchain simple)
    data = f"{self.previous_hash}|{timestamp}|{event_type}|{user_id}|{details}"
    current_hash = hashlib.sha256(data.encode()).hexdigest()
    
    # Almacenar en base de datos
    self.db.execute("""
        INSERT INTO audit_log 
        VALUES (?, ?, ?, ?, ?, ?)
    """, (timestamp, event_type, user_id, details, 
          self.previous_hash, current_hash))
    
    self.previous_hash = current_hash`,
      standard: 'ISO 27001:2013 A.12.4 (Registro y monitorización)',
      benefit: 'Trazabilidad completa de todas las operaciones'
    },
    {
      id: 'anomaly',
      title: 'Detección de Anomalías',
      icon: icons.alertTriangle,
      iconColor: '#f59e0b',
      benefitIconColor: '#f59e0b',
      description: 'Detecta patrones sospechosos usando Machine Learning para identificar posibles manipulaciones de datos.',
      code: `def is_anomaly(self, value):
    # Para sensores nuevos: regla 3-sigma
    if not self.trained:
        if len(self.historical_data) < 2:
            return False
        
        mean = np.mean(self.historical_data)
        std = np.std(self.historical_data)
        return abs(value - mean) > 3 * std
    
    # Modelo entrenado para detección avanzada
    X = np.array([value]).reshape(1, -1)
    prediction = self.model.predict(X)
    return prediction[0] == -1  # -1 indica anomalía`,
      standard: 'IEC 62443-2-4 (Detección de eventos anómalos)',
      benefit: 'Identificación proactiva de patrones sospechosos'
    },
    {
      id: 'redundancy',
      title: 'Sistema Redundante',
      icon: icons.server,
      iconColor: '#ef4444',
      benefitIconColor: '#ef4444',
      description: 'Arquitectura N+1 con múltiples instancias operando en paralelo para garantizar continuidad ante fallos.',
      code: `class RedundantDataStore:
    def __init__(self, primary_config, secondary_config):
        self.primary = Redis(**primary_config)
        self.secondary = Redis(**secondary_config)
    
    def retrieve_data(self, key):
        # Intentar leer de instancia primaria
        primary_data = self.primary.get(key)
        
        if primary_data:
            return json.loads(primary_data)
        
        # Si falla, usar secundaria
        secondary_data = self.secondary.get(key)
        
        if secondary_data:
            # Restaurar datos en primaria
            self.primary.set(key, secondary_data)
            return json.loads(secondary_data)
        
        return None`,
      standard: 'ISO 27031 (Continuidad de operaciones)',
      benefit: 'Resiliencia ante fallos de hardware o software'
    },
    {
      id: 'consensus',
      title: 'Mecanismo de Consenso',
      icon: icons.clock,
      iconColor: '#6366f1',
      benefitIconColor: '#6366f1',
      description: 'Garantiza consistencia entre nodos mediante verificación por mayoría. Al menos 2 de 3 nodos deben coincidir.',
      code: `async def validate_data(self, data_key):
    results = []
    
    # Consultar a todos los nodos
    for node in self.nodes:
        try:
            response = await http_client.get(
                f"{node}/api/data/{data_key}")
            if response.status_code == 200:
                results.append(response.json())
        except Exception as e:
            logger.error(f"Node {node} error: {e}")
    
    # Verificar mayoría
    if len(results) < 2:
        return None, "Insufficient responses"
    
    # Encontrar el valor mayoritario
    consensus_data = get_majority_value(results)
    
    if count_occurrences(results, consensus_data) > len(results) / 2:
        return consensus_data, "Consensus achieved"
    else:
        return None, "No consensus reached"`,
      standard: 'IEC 61850 (Protocolos de comunicación industrial)',
      benefit: 'Verificación cruzada entre múltiples nodos'
    }
  ];
  
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Componentes Clave del Sistema de Integridad</h2>
      
      {/* Tabs */}
      <div style={styles.tabContainer}>
        {components.map(component => (
          <button
            key={component.id}
            style={{
              ...styles.tabButton,
              ...(activeTab === component.id ? styles.activeTabButton : styles.inactiveTabButton)
            }}
            onClick={() => setActiveTab(component.id)}
          >
            <span style={styles.iconMargin}>{component.icon(24, activeTab === component.id ? 'white' : component.iconColor)}</span>
            <span>{component.title}</span>
          </button>
        ))}
      </div>
      
      {/* Content */}
      <div style={styles.contentContainer}>
        {components.map(component => (
          <div 
            key={component.id}
            style={{
              ...styles.componentBlock,
              ...(activeTab === component.id ? styles.visible : styles.hidden)
            }}
          >
            <div style={styles.componentHeader}>
              <div style={{...styles.iconContainer, color: component.iconColor}}>
                {component.icon(24, component.iconColor)}
              </div>
              <h3 style={styles.componentTitle}>{component.title}</h3>
            </div>
            
            <p style={styles.description}>{component.description}</p>
            
            <div style={styles.codeBlock}>
              <pre>{component.code}</pre>
            </div>
            
            <div style={styles.standardBox}>
              <h4 style={styles.standardTitle}>Estándar aplicado:</h4>
              <div style={styles.standardContent}>
                <span style={styles.standardIcon}>{icons.lock(20, '#3b82f6')}</span>
                <span>{component.standard}</span>
              </div>
            </div>
            
            <div style={styles.benefitBox}>
              <div style={styles.benefitIconContainer}>
                {component.icon(32, component.benefitIconColor)}
              </div>
              <div style={styles.benefitContent}>
                <h4 style={styles.benefitTitle}>Beneficio clave</h4>
                <p style={styles.benefitDescription}>{component.benefit}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div style={styles.footerBox}>
        <h4 style={styles.footerTitle}>Implementación en Ecopolis</h4>
        <p style={styles.footerContent}>
          Todos estos componentes trabajan en conjunto para garantizar la integridad de datos en la plataforma
          de monitoreo industrial, protegiendo infraestructuras críticas como la red eléctrica, tratamiento de agua
          y plantas químicas de la ciudad.
        </p>
      </div>
    </div>
  );
};

export default SistemaIntegridad;