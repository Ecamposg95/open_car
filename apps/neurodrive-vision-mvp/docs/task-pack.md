# Task Pack Técnico — NeuroDrive Vision MVP

> Documento canónico. Las demás páginas de `docs/` derivan de éste. Si hay conflicto,
> este documento manda.

## OpenDrive Platform / NeuroDrive

## 1. Contexto fundador

Estamos creando **NeuroDrive**, el primer producto construido sobre **OpenDrive Platform**.

La visión de largo plazo es desarrollar un kit modular para convertir vehículos existentes
en plataformas inteligentes: primero teleoperables, después asistidas por visión
computacional y finalmente preparadas para autonomía supervisada.

Este MVP no controlará físicamente ningún vehículo. Será una primera prueba funcional del
módulo de visión: usar un teléfono móvil como cámara, capturar video en tiempo real desde
el navegador, detectar objetos visibles y dibujar recuadros sobre ellos.

Este MVP será la primera base técnica para:

- NeuroDrive Vision
- NeuroDrive Remote
- OpenDrive Perception Stack
- futuros módulos de ADAS
- datasets propios
- telemetría visual
- edge AI en navegador y posteriormente en hardware dedicado

## 2. Objetivo del MVP

Construir una aplicación web desplegada en Railway que permita:

1. Abrir la app desde un teléfono móvil.
2. Solicitar permiso para usar la cámara.
3. Usar preferentemente la cámara frontal del dispositivo.
4. Mostrar video en tiempo real.
5. Ejecutar detección de objetos en tiempo real.
6. Dibujar recuadros/bounding boxes sobre los objetos detectados.
7. Mostrar nombre de clase y nivel de confianza.
8. Medir FPS aproximado.
9. Preparar la base para cambiar después a cámara trasera, grabación, telemetría, streaming
   o integración con vehículos.

## 3. Nombre del repo

Opción recomendada y final:

```text
opendrive-platform
```

Primer módulo dentro del repo:

```text
apps/neurodrive-vision-mvp
```

Alternativa si queremos un repo más pequeño y enfocado: `neurodrive-vision-mvp`. Se elige
`opendrive-platform` porque desde el inicio permite crecer hacia SDK, hardware,
teleoperación, simulación, visión y autonomía.

## 4. Posicionamiento técnico

**NeuroDrive Vision MVP** es una prueba inicial del módulo de percepción de OpenDrive
Platform. No busca resolver autonomía todavía. Busca validar tres capacidades
fundacionales:

- Captura visual desde dispositivo móvil.
- Inferencia de visión computacional en tiempo real.
- Visualización clara de objetos detectados mediante bounding boxes.

Frase técnica:

```text
NeuroDrive Vision MVP is a browser-based real-time object detection prototype for
OpenDrive Platform, designed to validate mobile camera perception as the first layer of an
intelligent vehicle automation stack.
```

## 5. Stack recomendado

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- TensorFlow.js
- COCO-SSD o modelo equivalente
- Canvas API
- Browser MediaDevices API

### Backend
- FastAPI
- Python 3.11
- Uvicorn
- Static file serving para servir el build de React
- Endpoint `/api/health`
- Futuro endpoint `/api/sessions`
- Futuro endpoint `/api/detections`

### Deploy
- Railway
- GitHub repo conectado a Railway
- Un solo servicio
- FastAPI sirve el frontend compilado
- Dominio público generado desde Railway

## 6. Decisión arquitectónica del MVP

```text
Mobile Browser
    │
    │ getUserMedia()
    ▼
Phone Camera Video Stream
    │
    │ TensorFlow.js / COCO-SSD
    ▼
Client-side Object Detection
    │
    │ Canvas Overlay
    ▼
Bounding Boxes + Labels + FPS
    │
    │ optional API calls
    ▼
FastAPI Backend on Railway
```

La detección se ejecuta en el navegador, no en el servidor. Esto permite: menor latencia,
menos costo en Railway, menor complejidad, mayor privacidad, demo más rápido,
compatibilidad inmediata con móvil y base futura para edge AI.

## 7. Referencias técnicas clave

El navegador debe usar `navigator.mediaDevices.getUserMedia()` para solicitar cámara. Esta
API pide permiso al usuario y devuelve un `MediaStream` con video/audio según los
constraints configurados. Requiere HTTPS o contexto seguro, punto importante para el
deploy público.

Para elegir cámara frontal se usa `facingMode: "user"`. La cámara trasera normalmente
corresponde a `facingMode: "environment"`.

TensorFlow.js permite usar modelos preentrenados en navegador; incluye detección de objetos
con COCO-SSD, que localiza e identifica múltiples objetos en una imagen.

Railway soporta despliegue de apps FastAPI desde GitHub, CLI o Dockerfile, y permite
generar un dominio público.

FastAPI puede usar WebSockets si más adelante queremos enviar frames, telemetría o eventos
en tiempo real. Para este MVP no será obligatorio, pero queda documentado como siguiente
evolución.

## 8. Alcance funcional del MVP

### Incluido
- Landing técnica básica.
- Botón "Start Camera".
- Solicitud de permiso de cámara.
- Uso preferente de cámara frontal.
- Video en pantalla completa o semi completa.
- Overlay con canvas.
- Detección de objetos en tiempo real.
- Recuadros sobre objetos.
- Etiqueta con nombre de objeto.
- Score/confianza.
- FPS aproximado.
- Botón para pausar/reanudar detección.
- Botón para cambiar cámara frontal/trasera si el dispositivo lo permite.
- Endpoint backend `/api/health`.
- Deploy funcional en Railway.

### No incluido en MVP
- Control físico de vehículo.
- Teleoperación.
- Frenado/aceleración/dirección.
- CAN Bus.
- OBD-II.
- Autonomía real.
- WebRTC.
- Login.
- Persistencia en base de datos.
- Entrenamiento de modelo propio.
- Detección especializada de carriles.
- SLAM.
- Mapas.
- Planeación de ruta.

## 9. User story principal

Como fundador técnico de NeuroDrive, quiero abrir una web app desde mi teléfono, activar la
cámara frontal y ver cómo el sistema detecta objetos en tiempo real con recuadros visuales,
para validar la primera capa de percepción visual de OpenDrive Platform.

## 10. Criterios de aceptación

El MVP se considera exitoso si:

1. La app abre correctamente desde un teléfono móvil.
2. El usuario puede conceder permiso de cámara.
3. Se muestra video en tiempo real.
4. La cámara frontal se intenta usar por defecto.
5. El sistema detecta objetos visibles.
6. Los objetos aparecen marcados con recuadros.
7. Cada recuadro muestra clase y confianza.
8. La app no requiere instalar una app nativa.
9. La app corre desde una URL pública de Railway.
10. El backend responde en `/api/health`.
11. El frontend está integrado en el mismo servicio FastAPI.
12. El README explica instalación local, deploy y roadmap.

## 11. Estructura de carpetas recomendada

```text
opendrive-platform/
│
├── apps/
│   └── neurodrive-vision-mvp/
│       ├── backend/
│       │   ├── app/
│       │   │   ├── main.py
│       │   │   ├── api/
│       │   │   │   └── health.py
│       │   │   └── core/
│       │   │       └── config.py
│       │   ├── requirements.txt
│       │   └── README.md
│       │
│       ├── frontend/
│       │   ├── src/
│       │   │   ├── app/
│       │   │   │   └── App.tsx
│       │   │   ├── components/
│       │   │   │   ├── CameraView.tsx
│       │   │   │   ├── DetectionOverlay.tsx
│       │   │   │   ├── DetectionControls.tsx
│       │   │   │   └── StatusPanel.tsx
│       │   │   ├── hooks/
│       │   │   │   ├── useCamera.ts
│       │   │   │   ├── useObjectDetection.ts
│       │   │   │   └── useFPS.ts
│       │   │   ├── lib/
│       │   │   │   ├── camera.ts
│       │   │   │   ├── detection.ts
│       │   │   │   └── draw.ts
│       │   │   └── main.tsx
│       │   ├── package.json
│       │   ├── vite.config.ts
│       │   └── index.html
│       │
│       ├── docs/
│       │   ├── architecture.md
│       │   ├── roadmap.md
│       │   ├── safety-notes.md
│       │   └── railway-deploy.md
│       │
│       ├── railway.json
│       ├── Dockerfile
│       ├── README.md
│       └── .env.example
│
├── docs/
│   ├── opendrive-platform.md
│   ├── neurodrive-product-vision.md
│   └── technical-principles.md
│
└── README.md
```

## 12. Flujo visual esperado

```text
[Open App]
    ↓
[Tap Start Camera]
    ↓
[Browser asks permission]
    ↓
[Camera stream appears]
    ↓
[Model loads]
    ↓
[Detection loop starts]
    ↓
[Objects detected]
    ↓
[Canvas draws boxes]
    ↓
[Labels + confidence + FPS displayed]
```

## 13. Componentes frontend

Ver detalle en [`frontend-spec.md`](frontend-spec.md).

- **`CameraView.tsx`** — render `<video>`, permisos de cámara, asignar stream, exponer ref,
  manejar errores, alternar frontal/trasera.
- **`DetectionOverlay.tsx`** — render `<canvas>`, sincronizar tamaño con video, dibujar
  boxes y labels, limpiar por frame, soportar orientación móvil.
- **`DetectionControls.tsx`** — iniciar cámara, pausar/reanudar, cambiar cámara, modo
  debug, mostrar estado del modelo.
- **`StatusPanel.tsx`** — estado de cámara, estado del modelo, FPS, objetos detectados,
  cámara activa, errores.
- **`useCamera.ts`** — pedir stream, detener tracks, cambiar `facingMode`, permisos.
- **`useObjectDetection.ts`** — cargar modelo, inferencia recurrente, filtrar por confianza,
  devolver detecciones.
- **`draw.ts`** — limpiar canvas, escalar coordenadas, dibujar cajas y labels, estilo.

## 14. Configuración de cámara

Frontal:

```ts
const constraints = {
  video: {
    facingMode: "user",
    width: { ideal: 1280 },
    height: { ideal: 720 }
  },
  audio: false
};
```

Trasera:

```ts
const constraints = {
  video: {
    facingMode: "environment",
    width: { ideal: 1280 },
    height: { ideal: 720 }
  },
  audio: false
};
```

El MVP inicia con cámara frontal, pero deja preparado el cambio a trasera porque para
contexto vehicular será más útil la cámara trasera o una externa apuntando al camino.

## 15. Lógica de detección

```text
Load model
    ↓
Wait for video metadata
    ↓
Start requestAnimationFrame loop
    ↓
Run model.detect(video)
    ↓
Filter predictions by confidence
    ↓
Draw boxes on canvas
    ↓
Update FPS and status
```

Umbral inicial: `confidence >= 0.55`. Después ajustable desde UI.

## 16. Diseño UI del MVP

Estética: fondo oscuro, look tipo cockpit/diagnóstico, tarjetas minimalistas, header con
marca NeuroDrive, tagline "Real-time Mobile Perception MVP", overlay visual claro, panel
inferior con FPS/objetos/estado, botones grandes para móvil.

Copy inicial:

```text
NeuroDrive Vision MVP
Mobile real-time object detection for OpenDrive Platform.

Use your phone camera to validate the first perception layer of the NeuroDrive vehicle
intelligence stack.
```

Botones: `Start Camera`, `Pause Detection`, `Switch Camera`, `Debug Mode`.

## 17. Backend mínimo

```text
GET /api/health
```

Respuesta:

```json
{
  "status": "ok",
  "service": "neurodrive-vision-mvp",
  "platform": "opendrive-platform",
  "version": "0.1.0"
}
```

Más adelante:

```text
POST /api/detections/session
POST /api/detections/frame
GET  /api/sessions/{id}
WS   /ws/telemetry
```

## 18. Deploy en Railway

1. Construir frontend con Vite.
2. Copiar build a backend static directory.
3. FastAPI sirve React como SPA.
4. Railway despliega un solo servicio.
5. Generar dominio público.
6. Probar desde móvil usando HTTPS.

Comando backend:

```bash
uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}
```

## 19. Variables de entorno

`.env.example`:

```text
APP_NAME=NeuroDrive Vision MVP
APP_ENV=development
APP_VERSION=0.1.0
LOG_LEVEL=info
```

El MVP no requiere base de datos.

## 20. README mínimo requerido

El README debe incluir: qué es NeuroDrive, qué es OpenDrive Platform, objetivo del MVP,
stack, arquitectura, instalación local, comandos frontend, comandos backend, deploy en
Railway, roadmap, safety notes, limitaciones conocidas y próximos módulos.

## 21. Comandos locales sugeridos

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

Build:

```bash
cd apps/neurodrive-vision-mvp/frontend
npm run build
```

## 22. Definition of Done

Una tarea se considera terminada si: compila sin errores, corre localmente, está
documentada, tiene manejo básico de errores, funciona en desktop y móvil, no rompe el
deploy, mantiene separación entre frontend/backend/docs, e incluye notas de seguridad
cuando aplica.

## 23. Milestones

Detalle en [`roadmap.md`](roadmap.md).

1. **Repo Base** — estructura inicial → Repo inicial limpio y documentado.
2. **Frontend Base** — UI inicial → UI funcional sin cámara.
3. **Cámara Móvil** — `useCamera` + `getUserMedia` → Video en tiempo real desde móvil.
4. **Modelo de Detección** — TF.js + COCO-SSD → La app detecta objetos.
5. **Bounding Boxes** — canvas overlay → Objetos marcados en tiempo real.
6. **Performance + UX** — FPS, pausa, debug → MVP usable desde teléfono.
7. **Backend FastAPI** — `/api/health` + SPA → Backend sirve API y frontend.
8. **Railway Deploy** — dominio público → URL pública funcionando.
9. **Documentación Técnica** — docs completos → Suficiente para continuar con IA o equipo.

## 24. Issues sugeridos

Ver tabla en [`roadmap.md`](roadmap.md). Issues 001–012, desde "Create repository
structure" hasta "Write technical docs".

## 25. Roadmap posterior al MVP

- **Fase 1.1 — Captura y dataset:** snapshots, export de metadata, sesiones, etiquetado.
- **Fase 1.2 — Cámara trasera / modo carretera:** `facingMode: environment`, UI dashcam.
- **Fase 1.3 — Detección especializada:** carriles, señales, autos, personas, bicicletas,
  motocicletas, obstáculos, semáforos.
- **Fase 1.4 — Telemetría:** FPS, latencia, objetos/seg, geolocalización, timestamp,
  device info, session ID.
- **Fase 1.5 — NeuroDrive Remote:** streaming, WebRTC, joystick, panel operador,
  telemetría, kill switch, simulador.
- **Fase 2 — NeuroDrive Assist:** alertas de colisión, detección de carril, advertencia de
  peatón, asistente visual, scoring de riesgo, modo copiloto.
- **Fase 3 — Hardware Kit:** Jetson / Raspberry Pi, cámara externa, GPS, IMU, CAN/OBD-II,
  módulo de energía, carcasa prototipo.

## 26. Safety notes

Este MVP es únicamente de visión computacional y demostración. No debe usarse para
controlar dirección, aceleración, frenado ni ningún actuador físico.

Cualquier integración futura con vehículos debe probarse primero en simulador, banco de
pruebas o entornos privados controlados. No debe conectarse a vehículos en vía pública ni
usarse para conducción real sin validación formal, redundancias, paro de emergencia
físico, supervisión humana y cumplimiento normativo.

La fase actual es percepción visual, no autonomía vehicular. Ver
[`safety-notes.md`](safety-notes.md).

## 27. Prompt para IA de desarrollo

> Actúa como un Staff Software Engineer y founding engineer trabajando en OpenDrive
> Platform. Vamos a construir el primer MVP llamado NeuroDrive Vision MVP.
>
> Objetivo: crear una aplicación web desplegable en Railway que se abra desde un teléfono
> móvil, use la cámara frontal con `getUserMedia`, muestre video en tiempo real, ejecute
> detección de objetos en navegador con TensorFlow.js/COCO-SSD o alternativa ligera, y
> dibuje bounding boxes con labels y confidence scores sobre el video.
>
> Restricciones:
> - No construir control físico de vehículo.
> - No usar base de datos en MVP.
> - No enviar video al backend en esta versión.
> - Priorizar arquitectura limpia, mobile-first y documentada.
> - Frontend: React 18 + TypeScript + Vite + Tailwind.
> - Backend: FastAPI + Python 3.11, que sirve la SPA compilada.
> - Debe existir endpoint `/api/health`.
> - Debe estar listo para deploy en Railway.
> - Debe incluir README, architecture.md, roadmap.md y safety-notes.md.
>
> Estructura: monorepo `opendrive-platform`, app principal en `apps/neurodrive-vision-mvp`,
> separando `frontend`, `backend` y `docs`.
>
> Criterios de aceptación: app funciona en navegador móvil; solicita permiso de cámara;
> usa cámara frontal por defecto; muestra video en tiempo real; detecta objetos; dibuja
> recuadros; muestra label y confidence; muestra FPS; tiene botón de pausa; tiene botón
> para cambiar cámara si es posible; despliega en Railway con dominio público; README
> explica instalación local y deploy.
>
> Orden de implementación: estructura del proyecto → frontend de cámara → detección →
> backend FastAPI → deploy config → documentación.
