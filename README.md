# Vue Frontend - Prueba Técnica

Frontend application built with **Vue 3**, **Vite**, and **Tailwind CSS**.

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalados los siguientes requisitos:

- **Node.js** (versión 14.0.0 o superior)
- **npm** (versión 6.0.0 o superior) o **yarn**
- **Git**
- (Opcional) **Docker** y **Docker Compose** para ejecutar la aplicación en contenedores

Verificar instalación:
```sh
node --version
npm --version
```

## 🚀 Levantamiento del Entorno

### 1. Instalación de Dependencias

```sh
npm install
```

### 2. Configuración de Variables de Entorno

Crear archivo `.env` en la raíz del proyecto (usar `.env.example` como referencia):

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_NAME=Prueba Tecnica
```

### 3. Desarrollo Local (Hot-Reload)

```sh
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173`

### 4. Build para Producción

```sh
npm run build
```

### 5. Preview Build de Producción

```sh
npm run preview
```

## 📍 URLs Base

| Entorno | URL | Descripción |
|---------|-----|-------------|
| Desarrollo | `http://localhost:5173` | Local development |
| Producción | `http://localhost:8080` | Production build |
| API (Dev) | `http://localhost:3000/api` | API development |
| API (Prod) | `https://api.example.com` | API production |

## 📁 Estructura del Proyecto

```
vue-frontend/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Header.vue
│   │   ├── Footer.vue
│   │   └── ...
│   ├── views/               # Páginas/vistas principales
│   │   ├── Home.vue
│   │   ├── Dashboard.vue
│   │   └── ...
│   ├── stores/              # Pinia stores (estado global)
│   │   ├── user.js
│   │   ├── app.js
│   │   └── ...
│   ├── router/              # Vue Router configuración
│   │   └── index.js
│   ├── services/            # Servicios HTTP y lógica
│   │   ├── api.js
│   │   ├── userService.js
│   │   └── ...
│   ├── utils/               # Funciones utilitarias
│   │   ├── helpers.js
│   │   ├── validators.js
│   │   └── ...
│   ├── styles/              # Estilos globales
│   │   └── main.css
│   ├── App.vue              # Componente raíz
│   └── main.js              # Punto de entrada
├── public/                  # Archivos estáticos
├── index.html               # Archivo HTML principal
├── vite.config.js           # Configuración Vite
├── tailwind.config.js       # Configuración Tailwind CSS
├── jsconfig.json            # Configuración JavaScript
├── package.json             # Dependencias del proyecto
├── .env                     # Variables de entorno (no versionar)
├── .env.example             # Ejemplo de variables de entorno
├── .gitignore               # Archivos a ignorar en Git
├── docker-compose.yml       # Configuración Docker Compose
├── Dockerfile               # Configuración Docker
└── README.md                # Este archivo
```

## 🔧 Manejo de Errores

### Errores Comunes y Soluciones

#### 1. Puerto 5173 ya en uso
```sh
# Liberar puerto o usar puerto diferente
npm run dev -- --port 3333
```

#### 2. Dependencias no instaladas
```sh
# Limpiar cache de npm
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

#### 3. Error de CORS en API calls
- Verificar URL base en `.env` (variable `VITE_API_BASE_URL`)
- Asegurar que el servidor backend tenga CORS configurado correctamente
- Revisar headers en el servicio API (`src/services/api.js`)

#### 4. Build fallido
```sh
# Verificar sintaxis y tipos
npm run lint
npm run type-check

# Limpiar y reinstalar
npm install
npm run build
```

### Logging y Debugging

Los errores HTTP se registran en la consola del navegador. Para debugging avanzado:

```javascript
// En src/services/api.js
console.error('API Error:', error.response?.status, error.message);
```

### Error Boundaries

Implementar manejo de errores en componentes Vue:

```vue
<script setup>
import { ref } from 'vue'

const error = ref(null)

try {
  // Lógica que puede fallar
} catch (err) {
  error.value = err.message
}
</script>

<template>
  <div v-if="error" class="alert alert-error">
    {{ error }}
  </div>
</template>
```

## 🐋 Comandos Docker

### Build imagen
```sh
docker build -t vue-frontend:latest .
```

### Ejecutar contenedor
```sh
docker run -p 8080:80 -d vue-frontend:latest
```

### Ver logs
```sh
docker logs <container-id>
```

### Acceder a contenedor
```sh
docker exec -it <container-id> sh
```

## 📦 Scripts Disponibles

```sh
npm run dev         # Iniciar servidor de desarrollo
npm run build       # Crear build de producción
npm run preview     # Vista previa del build
npm run lint        # Ejecutar linter (si está configurado)
npm run type-check  # Verificar tipos (si está configurado)
```

## 🤝 Contribuciones

1. Crear rama feature: `git checkout -b feature/AmazingFeature`
2. Commit cambios: `git commit -m 'Add some AmazingFeature'`
3. Push a rama: `git push origin feature/AmazingFeature`
4. Abrir Pull Request

## 📝 Licencia

Este proyecto está bajo la licencia MIT. Ver archivo `LICENSE` para más detalles.

## 📞 Soporte

Para reportar bugs o solicitar features, abrir un issue en el repositorio.
