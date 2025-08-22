# Frontend - Proyecto Final Diplomado

Frontend desarrollado con Angular 17 para el proyecto final del diplomado.

## Características

- ✅ Angular 17 con componentes standalone
- ✅ Enrutamiento dinámico con RouterModule
- ✅ Formularios reactivos con validaciones
- ✅ Autenticación JWT con localStorage
- ✅ Guard de autenticación para rutas protegidas
- ✅ Interceptor HTTP para tokens
- ✅ Servicios para comunicación con API
- ✅ Diseño responsivo con Bootstrap 5
- ✅ Iconos con Font Awesome

## Instalación

1. Instalar Angular CLI globalmente:
\`\`\`bash
npm install -g @angular/cli
\`\`\`

2. Instalar dependencias:
\`\`\`bash
npm install
\`\`\`

3. Ejecutar en modo desarrollo:
\`\`\`bash
npm start
# o
ng serve
\`\`\`

4. Abrir en el navegador: `http://localhost:4200`

## Estructura del Proyecto

\`\`\`
frontend/
├── src/
│   ├── app/
│   │   ├── components/          # Componentes de la aplicación
│   │   │   ├── auth/           # Componentes de autenticación
│   │   │   ├── dashboard/      # Dashboard principal
│   │   │   ├── home/           # Página de inicio
│   │   │   ├── navbar/         # Barra de navegación
│   │   │   ├── footer/         # Pie de página
│   │   │   ├── profile/        # Perfil de usuario
│   │   │   └── posts/          # Gestión de posts
│   │   ├── services/           # Servicios para API
│   │   ├── guards/             # Guards de autenticación
│   │   ├── interceptors/       # Interceptores HTTP
│   │   ├── app.component.ts    # Componente principal
│   │   └── app.routes.ts       # Configuración de rutas
│   ├── assets/                 # Recursos estáticos
│   ├── styles.css              # Estilos globales
│   └── index.html              # Página principal
├── angular.json                # Configuración de Angular
├── package.json                # Dependencias
└── tsconfig.json              # Configuración TypeScript
\`\`\`

## Rutas de la Aplicación

- `/` - Página de inicio
- `/login` - Iniciar sesión
- `/register` - Registro de usuario
- `/dashboard` - Dashboard (requiere autenticación)
- `/profile` - Perfil de usuario (requiere autenticación)
- `/posts` - Gestión de posts (requiere autenticación)

## Funcionalidades

### Autenticación
- Registro de usuarios con validaciones
- Inicio de sesión con JWT
- Almacenamiento seguro en localStorage
- Guard para proteger rutas
- Interceptor para agregar tokens automáticamente

### Dashboard
- Estadísticas del usuario
- Posts recientes
- Acciones rápidas
- Información de la cuenta

### Gestión de Posts
- Crear nuevos posts
- Editar posts existentes
- Eliminar posts
- Ver todos los posts
- Filtrar por "Mis Posts"

### Perfil de Usuario
- Actualizar información personal
- Validaciones de formulario
- Información de la cuenta

## Comandos Útiles

\`\`\`bash
# Desarrollo
npm start                    # Ejecutar en modo desarrollo
npm run build               # Construir para producción
npm test                    # Ejecutar pruebas

# Angular CLI
ng generate component nombre    # Crear componente
ng generate service nombre     # Crear servicio
ng build --prod               # Build de producción
\`\`\`

## Despliegue

### Netlify
1. Construir el proyecto: `npm run build`
2. Subir la carpeta `dist/frontend-diplomado` a Netlify

### Firebase Hosting
1. Instalar Firebase CLI: `npm install -g firebase-tools`
2. Inicializar: `firebase init`
3. Construir: `npm run build`
4. Desplegar: `firebase deploy`

### GitHub Pages
1. Instalar angular-cli-ghpages: `npm install -g angular-cli-ghpages`
2. Construir y desplegar: `ng deploy --base-href=/nombre-repo/`
