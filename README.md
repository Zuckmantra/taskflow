# Proyecto Final del Diplomado - Full Stack

Aplicación web full stack desarrollada con **Angular** (frontend) y **Node.js/Express/MongoDB** (backend) como proyecto final del diplomado en desarrollo web.

## 🚀 Características Principales

### Backend (Node.js + Express + MongoDB)
- ✅ API RESTful completa
- ✅ Autenticación JWT
- ✅ Base de datos MongoDB con Mongoose
- ✅ Validación de datos con express-validator
- ✅ Encriptación de contraseñas con bcryptjs
- ✅ CORS configurado para Angular
- ✅ Middleware de autenticación
- ✅ Manejo de errores centralizado

### Frontend (Angular 17)
- ✅ Componentes standalone modernos
- ✅ Enrutamiento dinámico con RouterModule
- ✅ Formularios reactivos con validaciones
- ✅ Autenticación con localStorage
- ✅ Guards para proteger rutas
- ✅ Interceptor HTTP para tokens
- ✅ Diseño responsivo con Bootstrap 5
- ✅ Iconos con Font Awesome

## 📁 Estructura del Proyecto

\`\`\`
proyecto-diplomado/
├── backend/                 # Servidor Node.js + Express + MongoDB
│   ├── models/             # Modelos de MongoDB (User, Post)
│   ├── routes/             # Rutas de la API (auth, users, posts)
│   ├── middleware/         # Middlewares personalizados
│   ├── .env               # Variables de entorno
│   ├── server.js          # Archivo principal del servidor
│   └── package.json       # Dependencias del backend
│
└── frontend/               # Aplicación Angular
    ├── src/
    │   ├── app/
    │   │   ├── components/    # Componentes de la aplicación
    │   │   ├── services/      # Servicios para comunicación con API
    │   │   ├── guards/        # Guards de autenticación
    │   │   └── interceptors/  # Interceptores HTTP
    │   ├── assets/           # Recursos estáticos
    │   └── styles.css        # Estilos globales
    └── package.json          # Dependencias del frontend
\`\`\`

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js (v16 o superior)
- MongoDB (local o MongoDB Atlas)
- Angular CLI (`npm install -g @angular/cli`)

### Backend
1. Navegar a la carpeta backend:
\`\`\`bash
cd backend
\`\`\`

2. Instalar dependencias:
\`\`\`bash
npm install
\`\`\`

3. Configurar variables de entorno:
\`\`\`bash
cp .env.example .env
# Editar .env con tus configuraciones
\`\`\`

4. Asegurar que MongoDB esté ejecutándose

5. Ejecutar el servidor:
\`\`\`bash
# Desarrollo
npm run dev

# Producción
npm start
\`\`\`

El backend estará disponible en `http://localhost:3000`

### Frontend
1. Navegar a la carpeta frontend:
\`\`\`bash
cd frontend
\`\`\`

2. Instalar dependencias:
\`\`\`bash
npm install
\`\`\`

3. Ejecutar la aplicación:
\`\`\`bash
npm start
# o
ng serve
\`\`\`

La aplicación estará disponible en `http://localhost:4200`

## 📋 Funcionalidades

### Autenticación
- **Registro de usuarios** con validaciones completas
- **Inicio de sesión** con JWT
- **Protección de rutas** con AuthGuard
- **Almacenamiento seguro** en localStorage

### Dashboard
- **Estadísticas personalizadas** del usuario
- **Posts recientes** de la comunidad
- **Acciones rápidas** para navegación
- **Información de la cuenta**

### Gestión de Posts
- **Crear posts** con título y contenido
- **Editar posts existentes**
- **Eliminar posts** con confirmación
- **Ver todos los posts** de la comunidad
- **Filtrar "Mis Posts"**

### Perfil de Usuario
- **Actualizar información personal**
- **Validaciones de formulario**
- **Información de la cuenta**

## 🌐 API Endpoints

### Autenticación
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión

### Usuarios
- `GET /api/users/profile` - Obtener perfil (requiere auth)
- `PUT /api/users/profile` - Actualizar perfil (requiere auth)
- `GET /api/users` - Obtener todos los usuarios (requiere auth)

### Posts
- `GET /api/posts` - Obtener todos los posts
- `POST /api/posts` - Crear post (requiere auth)
- `GET /api/posts/mis-posts` - Obtener posts del usuario (requiere auth)
- `PUT /api/posts/:id` - Actualizar post (requiere auth)
- `DELETE /api/posts/:id` - Eliminar post (requiere auth)

## 🚀 Despliegue

### Backend (Render/Railway/Vercel)
1. Crear cuenta en la plataforma elegida
2. Conectar repositorio
3. Configurar variables de entorno
4. Desplegar

### Frontend (Netlify/Firebase/GitHub Pages)
1. Construir el proyecto: `npm run build`
2. Subir la carpeta `dist/` a la plataforma elegida

## 🛡️ Seguridad

- **Contraseñas encriptadas** con bcryptjs
- **Tokens JWT** para autenticación
- **Validación de datos** en backend y frontend
- **CORS configurado** correctamente
- **Variables de entorno** para datos sensibles

## 🎨 Tecnologías Utilizadas

### Backend
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación
- **bcryptjs** - Encriptación de contraseñas

### Frontend
- **Angular 17** - Framework frontend
- **TypeScript** - Lenguaje tipado
- **Bootstrap 5** - Framework CSS
- **Font Awesome** - Iconos
- **RxJS** - Programación reactiva

## 👨‍💻 Autor

**Maximiliano** - Proyecto Final del Diplomado en Desarrollo Full Stack

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

---

¡Gracias por revisar mi proyecto final del diplomado! 🎓✨
