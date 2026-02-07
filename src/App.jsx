import { useState } from 'react'
import Inicio from './components/Inicio'
import Sumadora from './components/Sumadora'
import TablaMultiplicar from './components/TablaMultiplicar'
import NumeroALetras from './components/NumeroALetras'
import Experiencia from './components/Experiencia'


function App() {
  const [pagina, setPagina] = useState('inicio')

  const renderPagina = () => {
    switch (pagina) {
      case 'inicio':
        return <Inicio />

      case 'sumadora':
        return <Sumadora />

      case 'letras':
        return <NumeroALetras />

      case 'tabla':
        return <TablaMultiplicar />

      case 'experiencia':
        return <Experiencia />

      default:
        return <Inicio />
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0066ff 0%, #0099ff 100%)',
      padding: '0'
    }}>
      {/* Header */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
        padding: '30px 20px',
        textAlign: 'center',
        borderBottom: '3px solid #667eea'
      }}>
        <h1 style={{ color: '#667eea', marginBottom: '10px' }}>Mi Aplicación</h1>
        <p style={{ color: '#666', margin: '0', fontSize: '0.95em' }}>Panel de control interactivo</p>
      </div>

      {/* Navigation */}
      <nav style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '12px',
        flexWrap: 'wrap',
        padding: '25px 20px',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)'
      }}>
        {[
          { id: 'inicio', label: 'Inicio' },
          { id: 'sumadora', label: 'Sumadora' },
          { id: 'letras', label: 'Número a Letras' },
          { id: 'tabla', label: 'Tabla de Multiplicar' },
          { id: 'experiencia', label: 'Experiencia' }
        ].map(item => (
          <button
            key={item.id}
            onClick={() => setPagina(item.id)}
            style={{
              background: pagina === item.id
                ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                : 'rgba(255, 255, 255, 0.9)',
              color: pagina === item.id ? 'white' : '#667eea',
              border: '2px solid ' + (pagina === item.id ? '#667eea' : '#ddd'),
              fontWeight: '600',
              transform: pagina === item.id ? 'scale(1.05)' : 'scale(1)',
              transition: 'all 0.3s ease'
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        margin: '20px',
        padding: '40px 30px',
        borderRadius: '16px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
        maxWidth: '1000px',
        marginLeft: 'auto',
        marginRight: 'auto',
        minHeight: '400px'
      }}>
        {renderPagina()}
      </div>

      {/* Footer */}
      <div style={{
        textAlign: 'center',
        padding: '20px',
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: '0.9em',
        marginTop: '20px'
      }}>
        <p>© 2026 Mi Aplicación | Desarrollado con React</p>
      </div>
    </div>
  )
}

export default App
