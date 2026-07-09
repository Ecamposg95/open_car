# Deploy en Railway — NeuroDrive Vision MVP

## Estrategia recomendada

Un solo servicio: FastAPI sirve el build de React como SPA.

1. Construir el frontend con Vite.
2. Copiar el build al directorio de estáticos del backend.
3. FastAPI sirve React como SPA (con fallback de rutas).
4. Railway despliega un único servicio.
5. Generar dominio público.
6. Probar desde móvil usando **HTTPS** (obligatorio para permisos de cámara).

## Comando de arranque

```bash
uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}
```

Railway inyecta la variable `PORT`; el backend debe respetarla.

## Deploy config

- Opción A: `railway.json` con el start command.
- Opción B: `Dockerfile` que construya frontend + backend y arranque Uvicorn.

Railway soporta despliegue de apps FastAPI desde GitHub, CLI o Dockerfile.

## Checklist de validación

- [ ] `railway.json` o `Dockerfile` creado.
- [ ] Repo conectado a Railway.
- [ ] Start command configurado.
- [ ] Dominio público generado.
- [ ] `GET /api/health` responde `{"status":"ok", ...}`.
- [ ] La app abre desde un teléfono móvil.
- [ ] El permiso de cámara funciona bajo HTTPS.
- [ ] La cámara frontal se usa por defecto.
- [ ] Se ven bounding boxes con label, confianza y FPS.

## Variables de entorno

`.env.example`:

```text
APP_NAME=NeuroDrive Vision MVP
APP_ENV=development
APP_VERSION=0.1.0
LOG_LEVEL=info
```

El MVP no requiere base de datos.

## Nota sobre contexto seguro

`getUserMedia()` solo funciona en HTTPS o `localhost`. En Railway el dominio público ya es
HTTPS, así que los permisos de cámara funcionarán desde el móvil sin configuración extra.
