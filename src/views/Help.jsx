import { Link } from "react-router-dom"

const Help = () => {
  const theme = localStorage.getItem("theme") || "light"

  return (
    <main className={`help-main theme-${theme}`}>
      <h1 className="help-title">Ayuda y Documentación del Chat</h1>

      <section className="help-section">
        <h2 className="help-subtitle">Funcionamiento general</h2>
        <p className="help-text">
          Esta aplicación simula un chat entre usuarios. Puedes seleccionar un usuario, ver sus mensajes y enviar nuevos mensajes.
          Además, puedes personalizar la apariencia del chat mediante el botón de configuración, cambiando el tema claro/oscuro.
        </p>
      </section>

      <section className="help-section">
        <h2 className="help-subtitle">Tecnologías utilizadas</h2>
        <ul className="help-list">
          <li>React</li>
          <li>React Router DOM</li>
          <li>Context API</li>
          <li>CSS</li>
        </ul>
      </section>

      <section className="help-section">
        <h2 className="help-subtitle">Posibles mejoras futuras</h2>
        <ul className="help-list">
          <li>Agregar usuarios reales.</li>
          <li>Persistencia de mensajes en una base de datos.</li>
          <li>Notificaciones en tiempo real.</li>
          <li>Soporte para envío de archivos e imágenes.</li>
          <li>Mejoras en la interfaz y experiencia de usuario.</li>
        </ul>
      </section>
      <p className="help-info">Ir a <Link to="/chat">Chat</Link></p>
    </main>
  )
}

export { Help }