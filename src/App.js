import React from 'react';
import TinyllamaDebug from './TInyllamaDebug';

function App() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f5f5f5', 
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>
        🚀 React App is Running!
      </h1>
      <TinyllamaDebug />
    </div>
  );
}

export default App;

