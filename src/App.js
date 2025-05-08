// src/App.js
import React from 'react';
import './App.css';
import PortadaEcopolis from './components/portada';

import IntegrityFlow from './components/IntegrityFlow';

import ComponentesIntegridad from './components/ComponentesIntegridad';
import SistemaIntegridad from './components/SistemaIntegridad';
import EcopolisCuidado from './components/cuidado';
import EcopolisConfiabilidad from './components/confiabilidad';
import EcopolisCumplimiento from './components/cumplimiento';

function App() {
  return (
    <div className="App">
      <header className="App-header" style={{minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5'}}>
        <div style={{width: '100%', maxWidth: '900px', margin: '20px auto'}}>
          <PortadaEcopolis />
        </div>
        <h1>Simulador de Integridad de Datos</h1>

        <div style={{width: '100%', maxWidth: '900px', margin: '20px auto'}}>
          <IntegrityFlow />
        </div>
        <div style={{width: '100%', maxWidth: '900px', margin: '20px auto'}}>
          <ComponentesIntegridad />
        </div>
        <div style={{width: '100%', maxWidth: '900px', margin: '20px auto'}}>
          <SistemaIntegridad />
        </div>
        <div style={{width: '100%', maxWidth: '900px', margin: '20px auto'}}>
          <EcopolisCuidado />
        </div>
        <div style={{width: '100%', maxWidth: '900px', margin: '20px auto'}}>
          <EcopolisConfiabilidad />
        </div>
        <div style={{width: '100%', maxWidth: '900px', margin: '20px auto'}}>
          <EcopolisCumplimiento />
        </div>
      </header>
    </div>
  );
}

export default App;
