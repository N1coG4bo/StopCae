# Guía de Infraestructura Docker - Barbería Gallery

Esta guía proporciona instrucciones completas para ejecutar la aplicación de galería de barbería usando Docker Compose en entornos locales y en la nube.

## Descripción General de la Arquitectura

La aplicación se compone de tres servicios principales orquestados mediante Docker Compose:

| Servicio | Tecnología | Puerto | Descripción |
| :--- | :--- | :--- | :--- |
| **Redis** | Redis 7 Alpine | 6379 | Base de datos en caché para almacenar el feed de Instagram |
| **Backend** | FastAPI + Python 3.11 | 8000 | Microservicio que consulta Instagram y sirve el feed |
| **Frontend** | Next.js + Node.js 22 | 3000 | Aplicación web que muestra la galería Masonry |

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Docker**: Versión 20.10 o superior. [Descarga aquí](https://www.docker.com/products/docker-desktop)
- **Docker Compose**: Versión 2.0 o superior (incluido en Docker Desktop)
- **Git**: Para clonar el repositorio
- **Token de Instagram**: Necesario para acceder a la Instagram Graph API

## Instalación y Configuración

### Paso 1: Clonar el Repositorio

```bash
git clone https://github.com/N1coG4bo/StopCae.git
cd StopCae
```

### Paso 2: Configurar Variables de Entorno

Copia el archivo `.env.example` a `.env` y reemplaza los valores con tus credenciales:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus valores:

```env
# Backend
BACKEND_PORT=8000
INSTAGRAM_ACCESS_TOKEN=your_instagram_token_here

# Redis
REDIS_PORT=6379
REDIS_PASSWORD=your_secure_password_here

# Frontend
FRONTEND_PORT=3000
```

### Paso 3: Construir y Ejecutar los Contenedores

Para construir las imágenes y ejecutar los servicios:

```bash
docker-compose up --build
```

Para ejecutar en modo desatendido (background):

```bash
docker-compose up -d --build
```

La aplicación estará disponible en:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **Redis**: localhost:6379

## Gestión de Contenedores

### Ver el estado de los servicios:

```bash
docker-compose ps
```

### Ver los logs de un servicio específico:

```bash
# Ver logs del backend
docker-compose logs backend

# Ver logs del frontend
docker-compose logs frontend

# Ver logs de Redis
docker-compose logs redis

# Ver logs en tiempo real
docker-compose logs -f backend
```

### Detener los servicios:

```bash
docker-compose down
```

### Detener y eliminar volúmenes (datos persistentes):

```bash
docker-compose down -v
```

### Reiniciar un servicio específico:

```bash
docker-compose restart backend
```

## Optimizaciones para Arquitectura ARM

Los Dockerfiles incluyen optimizaciones específicas para arquitectura ARM (como en Raspberry Pi o Apple Silicon):

- **Backend**: Usa `python:3.11-slim` con multi-stage build para reducir el tamaño final
- **Frontend**: Usa `node:22-alpine` para minimizar la huella de memoria
- **Redis**: Usa `redis:7-alpine` (la imagen más ligera disponible)

Estas optimizaciones garantizan que la aplicación funcione eficientemente incluso en dispositivos con recursos limitados.

## Estructura de Archivos

```
StopCae/
├── docker-compose.yml          # Orquestación de servicios
├── .env.example               # Plantilla de variables de entorno
├── DOCKER_SETUP.md            # Esta guía
├── backend/
│   ├── Dockerfile             # Imagen del backend
│   ├── requirements.txt        # Dependencias de Python
│   ├── .env.example           # Variables del backend
│   └── app/
│       ├── main.py            # Aplicación FastAPI
│       ├── config.py          # Configuración
│       ├── scheduler.py       # Tarea programada
│       ├── instagram_client.py # Cliente de Instagram
│       └── redis_client.py    # Cliente de Redis
└── ../barber_gallery_frontend/
    ├── Dockerfile             # Imagen del frontend
    ├── package.json          # Dependencias de Node.js
    └── client/
        ├── src/
        │   ├── pages/        # Páginas React
        │   ├── components/   # Componentes reutilizables
        │   └── index.css     # Estilos globales
        └── public/           # Archivos estáticos
```

## Flujo de Comunicación entre Servicios

El flujo de datos funciona de la siguiente manera:

1. **Scheduler del Backend**: Cada 5 minutos, el scheduler ejecuta una tarea que consulta la Instagram Graph API
2. **Almacenamiento en Redis**: La respuesta JSON se almacena en Redis con una clave `ig_barber_feed` y TTL de 10 minutos
3. **Endpoint del Backend**: El endpoint `/api/feed` lee directamente desde Redis y devuelve el JSON
4. **Frontend**: El componente `GalleryMasonry` hace fetch a `http://backend:8000/api/feed` y renderiza las imágenes

## Health Checks

Cada servicio incluye health checks automáticos que verifican su disponibilidad:

- **Redis**: Ejecuta `redis-cli ping` cada 10 segundos
- **Backend**: Realiza un GET a `/health` cada 30 segundos
- **Frontend**: Realiza un GET a `/` cada 30 segundos

Si un servicio falla el health check, Docker Compose lo reiniciará automáticamente.

## Troubleshooting

### El backend no puede conectarse a Redis

Verifica que Redis esté corriendo:

```bash
docker-compose logs redis
```

Asegúrate de que la contraseña en `.env` coincida con la configurada en `docker-compose.yml`.

### El frontend no puede conectarse al backend

Verifica que el backend esté corriendo:

```bash
docker-compose logs backend
```

Asegúrate de que la variable `VITE_API_URL` en `docker-compose.yml` sea correcta: `http://backend:8000`

### Las imágenes no se cargan en la galería

Verifica que el token de Instagram sea válido:

```bash
docker-compose logs backend
```

Busca mensajes de error relacionados con la Instagram Graph API.

### Problemas de memoria en ARM

Si experimentas problemas de memoria en dispositivos ARM:

1. Aumenta el swap disponible en el sistema
2. Reduce el número de workers de Uvicorn editando `docker-compose.yml`
3. Considera usar un servidor más potente

## Despliegue en Producción

Para desplegar en un servidor de producción:

1. **Usa un reverse proxy** (Nginx, Traefik) para manejar HTTPS
2. **Configura variables de entorno seguras** usando secretos de Docker o variables del sistema
3. **Usa volúmenes persistentes** para Redis para no perder datos
4. **Implementa backups** de los datos de Redis
5. **Monitorea los logs** usando herramientas como ELK Stack o Datadog

Ejemplo de configuración con Nginx:

```nginx
upstream backend {
    server backend:8000;
}

upstream frontend {
    server frontend:3000;
}

server {
    listen 80;
    server_name your-domain.com;

    location /api {
        proxy_pass http://backend;
        proxy_set_header Host $host;
    }

    location / {
        proxy_pass http://frontend;
        proxy_set_header Host $host;
    }
}
```

## Recursos Adicionales

- [Documentación de Docker](https://docs.docker.com/)
- [Documentación de Docker Compose](https://docs.docker.com/compose/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Redis Documentation](https://redis.io/docs/)

## Soporte

Si encuentras problemas, consulta los logs de los servicios:

```bash
docker-compose logs --all --follow
```

Para reportar problemas, crea un issue en el repositorio de GitHub.
