import foto from '../assets/foto.jpg.jpeg'

function Inicio() {
  return (
    <div>
      <img
        src={foto}
        alt="Foto 2x2"
        style={{ width: '120px', borderRadius: '8px', marginBottom: '10px' }}
      />

      <p><strong>Nombre:</strong> Harim</p>
      <p><strong>Apellido:</strong> Inoa López</p>
      <p><strong>Correo:</strong> hariminoa@gmail.com</p>
    </div>
  )
}

export default Inicio
