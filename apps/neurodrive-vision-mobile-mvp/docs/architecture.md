# Arquitectura — NeuroDrive Vision Mobile

## Posicionamiento técnico

NeuroDrive Vision Mobile valida la primera capa de OpenDrive Platform: antes de automatizar
un vehículo, el sistema debe poder **ver, interpretar y señalar** objetos del entorno. El
MVP demuestra visión computacional accesible desde móvil, desplegada en web y lista para
evolucionar hacia un kit de percepción vehicular.

## Decisión arquitectónica clave

**La IA corre en el navegador del teléfono, no en el backend.** Esto permite: menor
latencia, menor costo, menos complejidad, privacidad, mejor demo móvil, deploy más simple y
no enviar video al servidor.

```text
Mobile Browser
    ↓
Phone Camera
    ↓
Video Stream
    ↓
TensorFlow.js Object Detection
    ↓
Canvas Overlay
    ↓
Bounding Boxes + Labels + FPS
```

Backend mínimo:

```text
FastAPI
    ├── /api/health
    └── sirve frontend compilado (SPA con fallback de rutas)
```

## Flujo de usuario

```text
Usuario abre la URL en móvil
    ↓
Ve landing NeuroDrive Vision Mobile
    ↓
Presiona "Start Camera"
    ↓
El navegador pide permiso de cámara
    ↓
Aparece el video en pantalla
    ↓
Carga el modelo de IA
    ↓
El sistema detecta objetos
    ↓
Dibuja recuadros sobre el video
    ↓
Muestra labels, confianza y FPS
```

## Frontend — mapa de módulos

| Módulo | Responsabilidad |
|---|---|
| `app/App.tsx` | Orquesta estado (started/paused/debug), cablea refs de video/canvas y los hooks. |
| `components/LandingHero.tsx` | Pantalla inicial, CTA "Start Camera", nota de privacidad. |
| `components/CameraView.tsx` | Renderiza el `<video>`; el stream lo asigna `useCamera`. |
| `components/DetectionOverlay.tsx` | `<canvas>` superpuesto; dibuja boxes/labels por frame. |
| `components/DetectionControls.tsx` | Pausar/reanudar, cambiar cámara, debug, detener. |
| `components/StatusPanel.tsx` | Estado de modelo/cámara, FPS, objetos, errores, debug. |
| `hooks/useCamera.ts` | `getUserMedia`, `facingMode`, permisos, detener tracks. |
| `hooks/useObjectDetection.ts` | Carga del modelo + loop de inferencia (una a la vez). |
| `hooks/useFPS.ts` | FPS por ventana deslizante de timestamps. |
| `lib/camera.ts` | Constraints, `stopStream`, mensajes de error legibles. |
| `lib/detection.ts` | Carga cacheada de COCO-SSD y wrapper de `detect`. |
| `lib/draw.ts` | Funciones puras de dibujo sobre canvas. |

### Alineación video ↔ canvas

El canvas usa como resolución interna el tamaño intrínseco del video
(`videoWidth × videoHeight`), por lo que las coordenadas de COCO-SSD se dibujan sin escalar.
El video se renderiza con `width: 100%; height: auto` (conserva su aspect ratio) y el canvas
se estira por CSS de forma uniforme encima → alineación 1:1 sin cálculos de letterbox.

## Lógica de detección

```text
Load model (lazy, primera vez que se habilita)
    ↓
requestAnimationFrame loop
    ↓
si !running: model.detect(video)
    ↓
filtrar por confianza (>= 0.55)
    ↓
setDetections + onFrame(tick FPS, contar objetos)
```

Solo hay una inferencia en vuelo a la vez (`runningRef`), evitando saturar el hilo. Al
pausar, el último frame de detecciones queda congelado en pantalla.

## Backend mínimo

`GET /api/health`:

```json
{
  "status": "ok",
  "service": "neurodrive-vision-mobile-mvp",
  "product": "NeuroDrive Vision Mobile",
  "platform": "OpenDrive Platform",
  "version": "0.1.0"
}
```

El backend también sirve el build de React. Resolución del directorio estático (en orden):
`STATIC_DIR` → `backend/app/static` (imagen Docker) → `frontend/dist` (local). Las rutas
`/api/*` desconocidas devuelven `404`; el resto cae al `index.html` (routing client-side).

## Modelo de detección

TensorFlow.js + COCO-SSD (`lite_mobilenet_v2`). Clases comunes: person, car, bicycle,
motorcycle, bus, truck, traffic light, stop sign, dog, cat, bottle, chair, laptop, phone.
Umbral inicial `confidence >= 0.55` (configurable a futuro desde UI).

## Variables de entorno

```text
APP_NAME=NeuroDrive Vision Mobile
APP_ENV=development
APP_VERSION=0.1.0
LOG_LEVEL=info
```

El MVP no requiere base de datos.
