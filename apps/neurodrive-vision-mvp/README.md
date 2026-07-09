# NeuroDrive Vision MVP

> Mobile real-time object detection for OpenDrive Platform.

Prueba funcional del módulo de percepción de **OpenDrive Platform**. Usa el teléfono como
cámara, captura video en tiempo real desde el navegador, detecta objetos visibles y dibuja
recuadros sobre ellos con etiqueta, confianza y FPS.

> NeuroDrive Vision MVP is a browser-based real-time object detection prototype for
> OpenDrive Platform, designed to validate mobile camera perception as the first layer of
> an intelligent vehicle automation stack.

**Este MVP no controla físicamente ningún vehículo.** Ver [safety-notes.md](docs/safety-notes.md).

## Qué es NeuroDrive / OpenDrive Platform

- **OpenDrive Platform** — ecosistema modular open source para automatización vehicular,
  teleoperación, visión por computadora y movilidad autónoma.
- **NeuroDrive** — primer kit modular construido sobre la plataforma para convertir
  vehículos existentes en plataformas teleoperables, asistidas y autónomas.

Contexto completo en [`docs/opendrive-platform.md`](../../docs/opendrive-platform.md).

## Objetivo del MVP

Una app web desplegada en Railway que permita:

1. Abrir la app desde un teléfono móvil.
2. Solicitar permiso para usar la cámara.
3. Usar preferentemente la cámara frontal.
4. Mostrar video en tiempo real.
5. Ejecutar detección de objetos en tiempo real.
6. Dibujar bounding boxes sobre los objetos.
7. Mostrar nombre de clase y nivel de confianza.
8. Medir FPS aproximado.
9. Preparar la base para cámara trasera, grabación, telemetría, streaming e integración
   con vehículos.

## Stack

| Capa | Tecnologías |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, TensorFlow.js, COCO-SSD, Canvas API, MediaDevices API |
| Backend | FastAPI, Python 3.11, Uvicorn (sirve la SPA + `/api/health`) |
| Deploy | Railway (un solo servicio, dominio público, HTTPS) |

## Arquitectura

```text
Mobile Browser → getUserMedia() → Phone Camera Video Stream
    → TensorFlow.js / COCO-SSD → Client-side Object Detection
    → Canvas Overlay → Bounding Boxes + Labels + FPS
    → (opcional) FastAPI Backend on Railway
```

La detección corre en el navegador, no en el servidor. Detalle en
[`docs/architecture.md`](docs/architecture.md).

## Estructura

```text
apps/neurodrive-vision-mvp/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/health.py
│   │   └── core/config.py
│   ├── requirements.txt
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── app/App.tsx
│   │   ├── components/   # CameraView, DetectionOverlay, DetectionControls, StatusPanel
│   │   ├── hooks/        # useCamera, useObjectDetection, useFPS
│   │   ├── lib/          # camera.ts, detection.ts, draw.ts
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   └── index.html
├── docs/
│   ├── task-pack.md
│   ├── architecture.md
│   ├── roadmap.md
│   ├── frontend-spec.md
│   ├── safety-notes.md
│   └── railway-deploy.md
├── railway.json
├── Dockerfile
├── README.md
└── .env.example
```

## Instalación local

Frontend:

```bash
cd apps/neurodrive-vision-mvp/frontend
npm install
npm run dev
```

Backend:

```bash
cd apps/neurodrive-vision-mvp/backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Build del frontend:

```bash
cd apps/neurodrive-vision-mvp/frontend
npm run build
```

## Deploy en Railway

FastAPI sirve el build de React como SPA en un solo servicio. Comando de arranque:

```bash
uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}
```

Pasos completos en [`docs/railway-deploy.md`](docs/railway-deploy.md).

## Roadmap

Milestones del MVP (repo base → frontend → cámara → modelo → bounding boxes →
performance → backend → deploy → docs) y roadmap posterior en
[`docs/roadmap.md`](docs/roadmap.md).

## Limitaciones conocidas

- Solo percepción visual; sin control de vehículo.
- Sin base de datos ni persistencia.
- El video no se envía al backend en esta versión.
- El rendimiento depende del dispositivo móvil y del modelo cargado.

## Próximos módulos

NeuroDrive Vision → NeuroDrive Remote → NeuroDrive Assist → OpenDrive Perception Stack.
Ver [`docs/roadmap.md`](docs/roadmap.md).

## Notas de seguridad

MVP de visión y demostración únicamente. No usar para controlar dirección, aceleración,
frenado ni actuadores físicos. Ver [`docs/safety-notes.md`](docs/safety-notes.md).
