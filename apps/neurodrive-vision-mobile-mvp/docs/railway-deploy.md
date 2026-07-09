# Deploy en Railway — NeuroDrive Vision Mobile

## Objetivo

Desplegar un solo servicio en Railway que construya el frontend, instale el backend y sirva
la SPA desde FastAPI, con URL pública HTTPS abrible desde el teléfono.

## Pipeline

```text
GitHub repo
    ↓
Railway service (Dockerfile)
    ↓
Build frontend (Vite)
    ↓
Install backend (pip)
    ↓
FastAPI serves frontend + /api/health
    ↓
Public HTTPS URL
    ↓
Open from mobile phone
```

## Cómo desplegar

1. En Railway: **New Project → Deploy from GitHub repo** y elige `opendrive-platform`.
2. En el servicio, **Settings → Root Directory** = `apps/neurodrive-vision-mobile-mvp`.
   (El `Dockerfile` y `railway.json` viven ahí y esperan ese contexto de build.)
3. Railway detecta el `Dockerfile` (build multi-stage: Node para el frontend, Python para
   el backend). No requiere configuración extra.
4. **Generate Domain** para obtener la URL pública HTTPS.
5. Abre la URL desde un teléfono y prueba la cámara.

## Build

El `Dockerfile` hace todo en dos etapas:

- **Stage 1 (node:20):** `npm install` + `npm run build` → `frontend/dist`.
- **Stage 2 (python:3.11-slim):** instala `requirements.txt`, copia el backend y copia el
  build del frontend a `backend/app/static` (donde `config.static_dir` lo busca).

## Comando de arranque

```bash
uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}
```

Railway inyecta `PORT`; el comando lo respeta.

## Checklist de validación

- [ ] Root Directory = `apps/neurodrive-vision-mobile-mvp`.
- [ ] Build del Dockerfile en verde.
- [ ] Dominio público generado.
- [ ] `GET /api/health` responde `{"status":"ok", ...}`.
- [ ] La app abre desde un teléfono móvil.
- [ ] El permiso de cámara funciona bajo HTTPS.
- [ ] La cámara frontal se usa por defecto; el botón "Switch Camera" alterna a trasera.
- [ ] Se ven bounding boxes con label, confianza y FPS.

## Nota sobre contexto seguro

`getUserMedia()` solo funciona en **HTTPS** o `localhost`. El dominio de Railway ya es
HTTPS, así que los permisos de cámara funcionan desde el móvil sin configuración extra.

## Variables de entorno

```text
APP_NAME=NeuroDrive Vision Mobile
APP_ENV=development
APP_VERSION=0.1.0
LOG_LEVEL=info
```

El MVP no requiere base de datos.
