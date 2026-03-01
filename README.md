# BANCO PRODUCTOS

Sistema de gestión de productos financieros desarrollado con [Angular CLI](https://github.com/angular/angular-cli) version 21.2.0.

## 📋 Requisitos previos

- Node.js 18.x o superior
- npm 10.x o superior
- Angular CLI 21.2.0

## 🚀 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/Milton-Cava/banco-productos.git
   cd banco-productos
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

## 💻 Levantar la aplicación

### Servidor de desarrollo

Para iniciar el servidor de desarrollo local:

```bash
npm start
```

O directamente con Angular CLI:

```bash
ng serve
```

La aplicación estará disponible en `http://localhost:4200/`. Los cambios en el código se reflejan automáticamente en el navegador.

### Variables de entorno

El proyecto usa variables de entorno configuradas en:
- `src/environments/environments.ts` - Desarrollo

Asegúrate de configurar la URL del backend en `apiUrl`.

## 🏗️ Build de producción

Para compilar el proyecto para producción:

```bash
npm run build
```

Los archivos optimizados se generarán en el directorio `dist/`.

## 🧪 Pruebas unitarias

El proyecto usa **Jest** como runner de pruebas unitarias.

### Ejecutar todas las pruebas

```bash
npm test
```

### Modo watch (desarrollo)

```bash
npm run test:watch
```

### Generar reporte de cobertura

```bash
npm run test:coverage
```

El reporte se generará en la carpeta `coverage/`.

## 📁 Estructura del proyecto

```
src/
├── app/
│   ├── components/        # Componentes reutilizables
│   ├── global/           # Servicios y actions globales
│   ├── interfaces/       # Tipos e interfaces TypeScript
│   ├── producto/         # Módulo de productos
│   ├── router/           # Configuración de rutas
│   └── services/         # Servicios HTTP
├── environments/         # Configuración de entornos
└── styles.scss          # Estilos globales
```

## 🛠️ Tecnologías principales

- **Angular 21** - Framework principal
- **TypeScript 5.9** - Lenguaje
- **RxJS 7.8** - Programación reactiva
- **Jest 30** - Testing unitario
- **Signals** - State management
- **Standalone Components** - Arquitectura moderna

## 📱 Características

- ✅ CRUD completo de productos
- ✅ Validación de formularios
- ✅ Modal de confirmación
- ✅ Sistema de alertas
- ✅ Diseño responsive (móvil/tablet/desktop)
- ✅ Paginación y búsqueda
- ✅ Pruebas unitarias con Jest

## 📚 Recursos adicionales

Para más información sobre Angular CLI, visita la [documentación oficial](https://angular.dev/tools/cli).

