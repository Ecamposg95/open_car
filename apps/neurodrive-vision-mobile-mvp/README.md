# NeuroDrive Vision Mobile

> Use your phone as a real-time perception sensor.

**NeuroDrive Vision Mobile** es un MVP de visión computacional en navegador que permite
usar un teléfono móvil como sensor visual en tiempo real, detectar objetos y marcarlos con
recuadros sobre el video. Es el primer MVP funcional de **NeuroDrive**, construido sobre
**OpenDrive Platform**.

> NeuroDrive Vision Mobile is a browser-based computer vision MVP for OpenDrive Platform.
> It allows a mobile phone to act as a real-time perception sensor by using the camera,
> running object detection in the browser, and drawing bounding boxes over detected objects.

> **Before a vehicle can move intelligently, it must learn to see.**

**Este MVP es únicamente de visión.** No controla vehículos. Ver [safety-notes](docs/safety-notes.md).

## Qué es NeuroDrive / OpenDrive Platform

- **OpenDrive Platform** — ecosistema modular open source para automatización vehicular,
  teleoperación, visión por computadora y movilidad autónoma.
- **NeuroDrive** — primer kit modular sobre la plataforma para convertir vehículos
  existentes en plataformas teleoperables, asistidas y autónomas.

Contexto completo en [`docs/opendrive-platform.md`](../../docs/opendrive-platform.md) y en
[`docs/product-vision.md`](docs/product-vision.md).

## Objetivo del MVP

Una app web mobile-first, desplegada en Railway con URL pública, que permite:

1. Abrir la app desde el navegador del teléfono.
2. Activar la cámara del móvil (frontal por defecto, con opción a trasera).
3. Ver video en tiempo real.
4. Analizar la imagen con IA **en el navegador**.
5. Detectar objetos y dibujar bounding boxes con label y confianza.
6. Mostrar FPS aproximado, con pausa/reanudar.

## Stack

| Capa | Tecnologías |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, TensorFlow.js, COCO-SSD, Canvas API, MediaDevices API |
| Backend | FastAPI, Python 3.11, Uvicorn (sirve `/api/health` + la SPA) |
| Deploy | Railway (un solo servicio, dominio público HTTPS) |

## Arquitectura

```text
Mobile Browser → Phone Camera → Video Stream
    → TensorFlow.js Object Detection → Canvas Overlay
    → Bounding Boxes + Labels + FPS
```

La IA corre en el navegador del teléfono, no en el backend: menor latencia, menor costo,
más privacidad y sin enviar video al servidor. Detalle en [`docs/architecture.md`](docs/architecture.md).

## Estructura

```text
apps/neurodrive-vision-mobile-mvp/
├── frontend/
│   ├── src/
│   │   ├── app/App.tsx
│   │   ├── components/   # LandingHero, CameraView, DetectionOverlay, DetectionControls, StatusPanel
│   │   ├── hooks/        # useCamera, useObjectDetection, useFPS
│   │   ├── lib/          # camera.ts, detection.ts, draw.ts
│   │   ├── styles/globals.css
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.ts
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/health.py
│   │   └── core/config.py
│   ├── requirements.txt
│   └── README.md
├── docs/
├── Dockerfile
├── railway.json
├── .env.example
└── README.md
```

## Instalación y ejecución local

Frontend (desarrollo con hot reload):

```bash
cd apps/neurodrive-vision-mobile-mvp/frontend
npm install
npm run dev
```

Backend (API + sirve el frontend compilado):

```bash
cd apps/neurodrive-vision-mobile-mvp/backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Build del frontend (necesario para que el backend lo sirva):

```bash
cd apps/neurodrive-vision-mobile-mvp/frontend
npm run build   # genera frontend/dist, detectado automáticamente por el backend
```

> Nota: `getUserMedia` requiere **HTTPS o localhost**. En el teléfono, prueba desde la URL
> pública de Railway (HTTPS) o desde `localhost` con port-forwarding.

## Deploy en Railway

Un solo servicio: FastAPI sirve la SPA. Comando de arranque:

```bash
uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}
```

Pasos completos en [`docs/railway-deploy.md`](docs/railway-deploy.md).

## Modelo de detección

TensorFlow.js + COCO-SSD (`lite_mobilenet_v2`). Detecta clases comunes: person, car,
bicycle, motorcycle, bus, truck, traffic light, stop sign, dog, cat, etc. Umbral inicial de
confianza: `0.55`.

## Roadmap

Milestones del MVP y roadmap posterior (v0.2 capturas → v0.6 Vision Kit) en
[`docs/roadmap.md`](docs/roadmap.md).

## Limitaciones conocidas

- Solo percepción visual; sin control de vehículo.
- Sin base de datos ni persistencia; el video no se envía al backend.
- El rendimiento depende del dispositivo móvil.
- El bundle de TensorFlow.js es grande (~2 MB); la primera carga del modelo tarda unos
  segundos.

## Próximos módulos

NeuroDrive Vision → captura/dataset → cámara trasera vehicular → NeuroDrive Vision Kit
(hardware edge). Ver [`docs/roadmap.md`](docs/roadmap.md).

## Notas de seguridad

MVP de visión y demostración únicamente. No conectar a dirección, frenos, acelerador ni
sistemas de control vehicular. Ver [`docs/safety-notes.md`](docs/safety-notes.md).
