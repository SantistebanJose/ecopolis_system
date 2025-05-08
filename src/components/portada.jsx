import React from 'react';

const PortadaEcopolis = () => {
  // Estilos
  const styles = {
    container: {
      backgroundColor: '#2563eb', 
      borderRadius: '0.5rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      padding: '3rem 2rem',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      color: 'white',
      textAlign: 'center',
    },
    title: {
      fontSize: '3rem',
      fontWeight: 'bold',
      marginBottom: '1.5rem',
      animation: 'fadeIn 1.5s',
    },
    subtitle: {
      fontSize: '1.4rem',
      marginBottom: '3rem',
      maxWidth: '80%',
      opacity: 0,
      animation: 'slideUp 1.5s forwards',
      animationDelay: '0.5s',
    },
    integrantesTitulo: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      marginTop: '2rem',
      marginBottom: '1rem',
      opacity: 0,
      animation: 'fadeIn 1.5s forwards',
      animationDelay: '1s',
    },
    integrantesList: {
      textAlign: 'left',
      fontSize: '1.2rem',
      opacity: 0,
      animation: 'fadeIn 1.5s forwards',
      animationDelay: '1.2s',
    },
    integrante: {
      marginBottom: '0.5rem',
      display: 'flex',
    },
    dot: {
      marginRight: '1rem',
      fontSize: '1.2rem',
    },
    '@keyframes fadeIn': {
      from: { opacity: 0 },
      to: { opacity: 1 },
    },
    '@keyframes slideUp': {
      from: { opacity: 0, transform: 'translateY(20px)' },
      to: { opacity: 1, transform: 'translateY(0)' },
    },
    borderContainer: {
      border: '2px solid white',
      borderRadius: '1rem',
      padding: '3rem 2rem',
      width: '90%',
      maxWidth: '800px',
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.borderContainer}>
        <h1 style={styles.title}>Caso Ecópolis</h1>
        <h2 style={styles.subtitle}>
          Implementación del Cuidado en Ecópolis: Protección de Datos en el Software de Monitoreo Industrial
        </h2>
        
        <h3 style={styles.integrantesTitulo}>Integrantes</h3>
        <div style={styles.integrantesList}>
          <div style={styles.integrante}>
            <span style={styles.dot}>•</span>
            <span>Jose Santisteban Casusol</span>
          </div>
          <div style={styles.integrante}>
            <span style={styles.dot}>•</span>
            <span>Franco Valdivieso Figueroa</span>
          </div>
          <div style={styles.integrante}>
            <span style={styles.dot}>•</span>
            <span>Jorge Cabanillas Castro</span>
          </div>
          <div style={styles.integrante}>
            <span style={styles.dot}>•</span>
            <span>Juan Cajan Polo</span>
          </div>
          <div style={styles.integrante}>
            <span style={styles.dot}>•</span>
            <span>Aldair Diaz Cruz</span>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default PortadaEcopolis;
