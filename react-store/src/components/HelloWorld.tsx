function HelloWorld() {
  const nombreSitio = 'ReactStore'
  const descripcion = 'Tu tienda de productos favorita'
  const fechaActual = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  
  // Variable para el renderizado condicional
  const estaAutenticado = false

  return (
    <>
      <header style={{ background: '#1a1a1a', color: 'white', padding: '1rem', textAlign: 'center' }}>
        <h1>{nombreSitio}</h1>
      </header>
      <main style={{ padding: '2rem', textAlign: 'center' }}>
        <p>{descripcion}</p>
        <p style={{ color: '#888', fontSize: '0.9rem' }}>
          {fechaActual}
        </p>
        {/* Renderizado condicional con ternario */}
        <p style={{ marginTop: '1rem', color: estaAutenticado ? 'green' : '#555' }}>
          {estaAutenticado ? 'Bienvenido de nuevo' : 'Inicia sesion para continuar'}
        </p>
      </main>
    </>
  )
}

export default HelloWorld