# Arquitectura — NeuroDrive Vision MVP

## Posicionamiento técnico

NeuroDrive Vision MVP es una prueba inicial del módulo de percepción de OpenDrive Platform.
No busca resolver autonomía todavía; valida tres capacidades fundacionales:

- Captura visual desde dispositivo móvil.
- Inferencia de visión computacional en tiempo real.
- Visualización clara de objetos detectados mediante bounding boxes.

## Arquitectura elegida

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

**La detección se ejecuta en el navegador, no en el servidor.** Esto permite: menor
latencia, menos costo en Railway, menor complejidad, mayor privacidad, demo más rápido,
compatibilidad inmediata con móvil y una base futura para edge AI.

## Flujo visual esperado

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

## Referencias técnicas clave

- **Captura de cámara.** El navegador usa `navigator.mediaDevices.getUserMedia()` para
  solicitar cámara. Devuelve un `MediaStream` según los constraints configurados y
  **requiere HTTPS / contexto seguro** (importante para el deploy público).
- **Selección de cámara.** Cámara frontal = `facingMode: "user"`; cámara trasera =
  `facingMode: "environment"`.
- **Modelo.** TensorFlow.js permite usar modelos preentrenados en navegador; COCO-SSD
  localiza e identifica múltiples objetos en una imagen.
- **Deploy.** Railway soporta apps FastAPI desde GitHub, CLI o Dockerfile y genera un
  dominio público.
- **Evolución.** FastAPI puede usar WebSockets para enviar frames, telemetría o eventos en
  tiempo real. No es obligatorio en el MVP, pero queda documentado como siguiente paso.

## Backend mínimo

`GET /api/health` responde:

```json
{
  "status": "ok",
  "service": "neurodrive-vision-mvp",
  "platform": "opendrive-platform",
  "version": "0.1.0"
}
```

Endpoints futuros (no en MVP):

```text
POST /api/detections/session
POST /api/detections/frame
GET  /api/sessions/{id}
WS   /ws/telemetry
```

## Lógica de detección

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

Umbral inicial: `confidence >= 0.55` (ajustable desde UI más adelante).

## Configuración de cámara

Frontal (default del MVP):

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

El MVP inicia con cámara frontal pero deja preparado el cambio a trasera, porque para
contexto vehicular será más útil una cámara trasera o externa apuntando al camino.

## Alcance funcional

**Incluido:** landing técnica, botón "Start Camera", permiso de cámara, cámara frontal
preferente, video en pantalla, overlay canvas, detección en tiempo real, recuadros,
etiqueta + score, FPS, pausa/reanudar, cambio de cámara, `/api/health`, deploy en Railway.

**No incluido:** control físico de vehículo, teleoperación, frenado/aceleración/dirección,
CAN Bus, OBD-II, autonomía real, WebRTC, login, persistencia en BD, entrenamiento de
modelo propio, detección de carriles, SLAM, mapas, planeación de ruta.

## Variables de entorno

`.env.example`:

```text
APP_NAME=NeuroDrive Vision MVP
APP_ENV=development
APP_VERSION=0.1.0
LOG_LEVEL=info
```

El MVP no requiere base de datos.
