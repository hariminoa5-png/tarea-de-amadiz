function Experiencia() {
  return (
    <div>
      <h2>Experiencia Personal</h2>
      <p>Video explicando la experiencia al realizar esta tarea:</p>
      
      <div style={{ position: 'relative', width: '100%', maxWidth: '640px', marginTop: '20px' }}>
        <iframe
          width="100%"
          height="360"
          src="https://www.youtube.com/embed/MMlcvuZ7fco"
          title="Experiencia Personal"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ borderRadius: '8px' }}
        ></iframe>
      </div>
      
      <p style={{ marginTop: '15px', fontSize: '14px', color: '#666' }}>
        <strong>Nota:</strong> Este es el video de la experiencia.
      </p>
    </div>
  );
}

export default Experiencia;
