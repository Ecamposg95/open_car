# Backend — NeuroDrive Vision Mobile

FastAPI mínimo que:

- expone `GET /api/health`, y
- sirve el build de React (SPA) como un solo servicio.

## Desarrollo local

```bash
cd apps/neurodrive-vision-mobile-mvp/backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Para servir también el frontend en local, primero construye el frontend:

```bash
cd ../frontend
npm install
npm run build
```

El backend detecta automáticamente el build en `../frontend/dist` (o en
`app/static` dentro de la imagen Docker, o en `STATIC_DIR` si se define).

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | Estado del servicio (JSON). |
| GET | `/` y `/{path}` | Sirve la SPA con fallback de rutas client-side. |

`/api/*` desconocido responde `404` (no devuelve la SPA).
