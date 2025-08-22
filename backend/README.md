# Backend - Proyecto Final Diplomado

Backend desarrollado con Node.js, Express y MongoDB para el proyecto final del diplomado.

## Características

- ✅ API RESTful con Express.js
- ✅ Base de datos MongoDB con Mongoose
- ✅ Autenticación JWT
- ✅ Validación de datos
- ✅ Encriptación de contraseñas
- ✅ CORS configurado para Angular
- ✅ Middleware de autenticación
- ✅ Manejo de errores

## Instalación

1. Instalar dependencias:
\`\`\`bash
npm install
\`\`\`

2. Configurar variables de entorno:
\`\`\`bash
cp .env.example .env
# Editar .env con tus configuraciones
\`\`\`

3. Asegurar que MongoDB esté ejecutándose

4. Ejecutar en modo desarrollo:
\`\`\`bash
npm run dev
\`\`\`

5. Ejecutar en producción:
\`\`\`bash
npm start
\`\`\`

## Endpoints API

### Autenticación
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Login de usuario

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

## Estructura del Proyecto

\`\`\`
backend/
├── models/          # Modelos de MongoDB
├── routes/          # Rutas de la API
├── middleware/      # Middlewares personalizados
├── .env            # Variables de entorno
├── server.js       # Archivo principal
└── package.json    # Dependencias
