# Base Proyecto React - Chat

Este proyecto es una base para una aplicación de chat desarrollada con React, pensada para prácticas y aprendizaje de desarrollo frontend moderno. Permite simular conversaciones entre usuarios, gestionar mensajes y personalizar la apariencia del chat de manera sencilla.

## Características

- Lista de usuarios simulados con estado en línea/desconectado.
- Visualización de mensajes por usuario.
- Envío de nuevos mensajes.
- Ventana emergente (popup) de configuración con opciones interactivas:
- Cambiar el tema (claro/oscuro) de toda la aplicación.
- Navegación entre páginas usando React Router.
- Contexto global para gestión de usuarios y mensajes.

## Instalación

1. Clona el repositorio:
   ```
   git clone <URL-del-repositorio>
   ```
2. Instala las dependencias:
   ```
   npm install
   ```
3. Inicia la aplicación:
   ```
   npm run dev
   ```

## Estructura principal

- `/src/components` - Componentes React reutilizables (Chat, UserList, etc.).
- `/src/context` - Contexto global para el chat y usuarios.
- `/src/views` - Vistas principales de la aplicación (por ejemplo, Help).
- `/src/index.css` - Archivos CSS para los estilos globales y específicos.
- `App.jsx` - Componente principal que organiza las rutas y vistas.
- `main.jsx` - Punto de entrada de la aplicación.

## Personalización

Puedes modificar los componentes, el contexto y los estilos para agregar nuevas funcionalidades, cambiar el diseño, mejorar la experiencia de usuario o integrar servicios externos (como bases de datos o autenticación).

## Tecnologías utilizadas

- **React** para la construcción de la interfaz.
- **React Router DOM** para la navegación entre páginas.
- **Context API** para la gestión global del estado.
- **CSS** para los estilos visuales.

## Posibles mejoras futuras

- Integrar usuarios reales y autenticación.
- Persistencia de mensajes en una base de datos.
- Notificaciones en tiempo real.
- Soporte para envío de archivos e imágenes.
- Mejoras en la interfaz y experiencia de usuario.

## Requisitos

- Node.js y npm instalados.
- Navegador web moderno.




