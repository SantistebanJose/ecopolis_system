// src/App.js
import React from 'react';
import './App.css';
import IntegrityFlow from './components/IntegrityFlow';
import PortadaEcopolis from './components/portada';
import ComponentesIntegridad from './components/ComponentesIntegridad';
import SistemaIntegridad from './components/SistemaIntegridad';
import PortadaEcopolis from './components/portada';

function App() {
  return (
    <div className="App">
      <header className="App-header" style={{minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5'}}>
        <h1>Simulador de Integridad de Datos</h1>
        <div style={{width: '100%', maxWidth: '900px', margin: '20px auto'}}>
          <PortadaEcopolis />
        </div>
        <div style={{width: '100%', maxWidth: '900px', margin: '20px auto'}}>
          <IntegrityFlow />
        </div>
        <div style={{width: '100%', maxWidth: '900px', margin: '20px auto'}}>
          <ComponentesIntegridad />
        </div>
        <div style={{width: '100%', maxWidth: '900px', margin: '20px auto'}}>
          <SistemaIntegridad />
        </div>
      </header>
    </div>
  );
}

export default App;
