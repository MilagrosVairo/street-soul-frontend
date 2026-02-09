# Street Soul - Frontend

> Aplicación web moderna para hamburguesería artesanal con panel de administración completo.

![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=flat&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=flat&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

## Descripción

Street Soul es un proyecto personal desarrollado con el objetivo de aplicar y consolidar conceptos de arquitectura frontend moderna, manejo de estado, autenticación y comunicación en tiempo real, simulando un sistema real de pedidos y administración para una hamburguesería.

## Aprendizajes clave

- Diseño de arquitectura frontend escalable con React y TypeScript.
- Manejo de estado global para autenticación y carrito de compras.
- Integración de WebSockets para actualizaciones en tiempo real.
- Separación de vistas, permisos y lógica según roles (cliente / administrador).
- Consumo de APIs REST y manejo de errores.
- Organización de un proyecto frontend con enfoque en mantenibilidad.

## Características

### Para Clientes
- Catálogo interactivo de hamburguesas.
- Carrito de compras con actualización en tiempo real.
- Seguimiento de pedidos.
- Notificaciones instantáneas vía WebSocket.
- Sistema de autenticación (tradicional y Google OAuth).

### Para Administradores
- Dashboard con estadísticas y gráficos.
- Gestión completa de productos (CRUD).
- Administración de pedidos.
- Papelera para productos y pedidos eliminados.
- Reportes y análisis de ventas.
- Actualizaciones en tiempo real.

> Google OAuth es opcional y puede habilitarse o deshabilitarse sin afectar el funcionamiento general del sistema, el cual opera completamente con autenticación tradicional.

## Tecnologías

- **React 19** - Biblioteca de interfaz de usuario.
- **TypeScript** - Tipado estático.
- **Vite** - Build tool y dev server.
- **TailwindCSS** - Framework de estilos.
- **React Router** - Navegación.
- **Axios** - Cliente HTTP.
- **Recharts** - Gráficos y visualizaciones.
- **STOMP/WebSocket** - Comunicación en tiempo real.
- **Lucide React** - Iconos.

## Requisitos Previos

- Node.js 16.x o superior.
- npm o yarn.
- Backend de Street Soul corriendo (ver repositorio backend).

## Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/street-soul-frontend.git
cd street-soul-frontend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
```

Edita el archivo `.env` con tus configuraciones:
```env
VITE_API_URL=http://localhost:8080/api
VITE_GOOGLE_CLIENT_ID=tu_client_id_aqui  # Opcional
```

4. **Iniciar el servidor de desarrollo**
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`.

## Scripts Disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Genera build de producción
npm run preview  # Preview del build de producción
```

## Estructura del Proyecto

```
street-soul-frontend/
├── components/        # Componentes reutilizables
├── context/           # Contextos de React (Auth, Cart)
├── pages/             # Páginas principales
├── services/          # Servicios de API y WebSocket
├── lib/               # Utilidades y helpers
├── images/            # Assets e imágenes
└── public/            # Archivos estáticos
```

## Credenciales de Prueba

Para probar el panel de administración, puedes usar:
- **Usuario admin**: Consultar documentación del backend.
- O crear tu propio usuario desde el frontend.

## Licencia

Este proyecto está bajo la licencia especificada en el archivo [LICENSE](LICENSE)

## Contacto

Para más información o reportar problemas, por favor abre un issue en este repositorio.

---

Este proyecto forma parte de mi portfolio personal y refleja mi interés por desarrollar aplicaciones web modernas, funcionales y orientadas a una buena experiencia de usuario.
