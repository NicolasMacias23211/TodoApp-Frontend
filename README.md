# TodoApp Frontend - Vue.js + TypeScript

Frontend de la aplicación de tareas pendientes desarrollado con Vue.js 3, TypeScript, Pinia y Tailwind CSS.

## Características

- ✅ **Autenticación completa**: Login y registro de usuarios
- ✅ **Gestión de tareas**: CRUD completo (crear, leer, actualizar, eliminar)
- ✅ **Estados de tareas**: Pendientes y completadas
- ✅ **Interfaz responsive**: Diseño adaptable a móviles y desktop
- ✅ **TypeScript**: Tipado fuerte para mejor desarrollo
- ✅ **Estado global**: Gestión con Pinia

## Tecnologías

- **Vue.js 3** - Framework principal
- **TypeScript** - Tipado estático
- **Pinia** - Gestión de estado
- **Vue Router** - Enrutamiento
- **Axios** - Cliente HTTP
- **Tailwind CSS** - Estilos
- **Vite** - Build tool

## Instalación y configuración

### 1. Instalar dependencias

\`\`\`bash
npm install
\`\`\`

### 2. Configurar variables de entorno

Crea el archivo `.env` y agrega lo siguiente:

# API Configuration

VITE_API_BASE_URL=http://127.0.0.1:8000/api/
Cambiala la URL segun tu puerto

### 3. Ejecutar en desarrollo

\`\`\`bash
npm run dev
\`\`\`

La aplicación estará disponible en `http://localhost:3000`

### 4. Build para producción

\`\`\`bash
npm run build
\`\`\`

## Configuración de la API

El frontend está configurado para consumir una API REST en `http://127.0.0.1:8000/api`.

### Endpoints utilizados:

**Usuarios:**

- `POST /api/users/` - Registro e inicio de sesión

**Tareas:**

- `GET /api/tasks/` - Obtener todas las tareas
- `POST /api/tasks/` - Crear nueva tarea
- `PUT /api/tasks/{id}/` - Actualizar tarea
- `DELETE /api/tasks/{id}/` - Eliminar tarea

## Scripts disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build de producción
- `npm run preview` - Preview del build
