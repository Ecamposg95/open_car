# Task Pack MVP — NeuroDrive Vision Mobile

> Documento canónico. Las demás páginas de `docs/` derivan de éste.
> **OpenDrive Platform / NeuroDrive.**

## 1. Visión corta del MVP

NeuroDrive Vision Mobile será el primer MVP funcional de NeuroDrive: una aplicación web que
permite usar un teléfono móvil como cámara inteligente para analizar el entorno en tiempo
real, detectar objetos y marcarlos visualmente con recuadros.

Este MVP valida la primera capa de OpenDrive Platform: antes de automatizar un vehículo,
primero necesitamos que el sistema pueda ver, interpretar y señalar objetos del entorno.

El objetivo no es controlar un vehículo todavía. El objetivo es demostrar visión
computacional accesible desde móvil, desplegada en web y lista para evolucionar hacia un kit
de percepción vehicular.

## 2. Objetivo del producto

App web mobile-first que permita: abrir la app desde el navegador del teléfono, activar la
cámara, ver video en tiempo real, analizar la imagen con IA en el navegador, detectar
objetos, dibujar recuadros sobre cada objeto, mostrar nombre del objeto y porcentaje de
confianza, mostrar FPS aproximado y desplegar en Railway con URL pública.

## 3. Nombre del MVP

```text
Producto:    NeuroDrive Vision Mobile
Módulo:      neurodrive-vision-mobile-mvp
Repositorio: opendrive-platform
Ruta:        apps/neurodrive-vision-mobile-mvp
```

## 4. Descripción corta para README

```text
NeuroDrive Vision Mobile is a browser-based computer vision MVP for OpenDrive Platform. It
allows a mobile phone to act as a real-time perception sensor by using the camera, running
object detection in the browser, and drawing bounding boxes over detected objects.
```

Español:

```text
NeuroDrive Vision Mobile es un MVP de visión computacional en navegador que permite usar un
teléfono móvil como sensor visual en tiempo real, detectar objetos y marcarlos con recuadros
sobre el video.
```

## 5. Alcance del MVP

**Incluido:** app web responsive, acceso a cámara móvil, cámara frontal por defecto, opción
a cámara trasera, video en tiempo real, detección con modelo preentrenado, bounding boxes,
labels, confidence score, FPS aproximado, botón iniciar cámara, botón pausar detección,
botón cambiar cámara, panel de estado, deploy en Railway, README técnico, documento de
arquitectura, roadmap corto.

**No incluido:** control de vehículo, teleoperación real, CAN Bus, OBD-II,
frenado/aceleración/dirección, autonomía, login, base de datos, streaming remoto, WebRTC,
entrenamiento de modelo propio, detección de carriles avanzada, SLAM, mapas.

## 6. Stack técnico

**Frontend:** React 18, TypeScript, Vite, Tailwind CSS, TensorFlow.js, COCO-SSD o
equivalente, Canvas API, MediaDevices API.

**Backend:** FastAPI, Python 3.11, Uvicorn, static files para servir el build de React.

**Deploy:** Railway, GitHub, un solo servicio, FastAPI sirve frontend + API health.

## 7. Decisión arquitectónica clave

La IA correrá en el navegador del teléfono, no en el backend. Permite: menor latencia,
menor costo, menos complejidad, privacidad, mejor demo móvil, deploy más simple, no enviar
video al servidor.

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
    └── sirve frontend compilado
```

## 8. Estructura del proyecto

```text
opendrive-platform/
│
├── apps/
│   └── neurodrive-vision-mobile-mvp/
│       ├── frontend/
│       │   ├── src/
│       │   │   ├── app/App.tsx
│       │   │   ├── components/
│       │   │   │   ├── CameraView.tsx
│       │   │   │   ├── DetectionOverlay.tsx
│       │   │   │   ├── DetectionControls.tsx
│       │   │   │   ├── StatusPanel.tsx
│       │   │   │   └── LandingHero.tsx
│       │   │   ├── hooks/
│       │   │   │   ├── useCamera.ts
│       │   │   │   ├── useObjectDetection.ts
│       │   │   │   └── useFPS.ts
│       │   │   ├── lib/
│       │   │   │   ├── camera.ts
│       │   │   │   ├── detection.ts
│       │   │   │   └── draw.ts
│       │   │   ├── styles/globals.css
│       │   │   └── main.tsx
│       │   ├── index.html
│       │   ├── package.json
│       │   ├── vite.config.ts
│       │   └── tailwind.config.ts
│       │
│       ├── backend/
│       │   ├── app/
│       │   │   ├── main.py
│       │   │   ├── api/health.py
│       │   │   └── core/config.py
│       │   ├── requirements.txt
│       │   └── README.md
│       │
│       ├── docs/
│       │   ├── architecture.md
│       │   ├── product-vision.md
│       │   ├── railway-deploy.md
│       │   ├── safety-notes.md
│       │   └── roadmap.md
│       │
│       ├── Dockerfile
│       ├── railway.json
│       ├── .env.example
│       └── README.md
│
└── README.md
```

## 9. Experiencia de usuario

```text
Usuario abre la URL en móvil
    ↓ Ve landing NeuroDrive Vision Mobile
    ↓ Presiona "Start Camera"
    ↓ El navegador pide permiso de cámara
    ↓ Aparece el video en pantalla
    ↓ Carga el modelo de IA
    ↓ El sistema detecta objetos
    ↓ Dibuja recuadros sobre el video
    ↓ Muestra labels, confianza y FPS
```

## 10. Pantallas del MVP

**Pantalla 1 — Landing técnica:** logo/nombre NeuroDrive, subtítulo "Mobile Vision MVP",
descripción corta, botón "Start Camera", nota de privacidad ("El video se procesa
localmente en tu navegador.").

**Pantalla 2 — Cámara activa:** video en tiempo real, canvas encima, recuadros, labels,
confianza, panel inferior con estado:

```text
Model: Ready
Camera: Front
FPS: 18
Objects: 4
Mode: Detection Active
```

**Pantalla 3 — Controles:** `Start Camera`, `Pause Detection`, `Resume Detection`,
`Switch Camera`, `Debug Mode`.

## 11. Componentes principales

- **`CameraView.tsx`** — renderizar video, solicitar permisos, activar/cambiar/detener
  cámara, pasar referencia del video.
- **`DetectionOverlay.tsx`** — renderizar canvas, ajustarlo al tamaño del video, dibujar
  boxes y labels, limpiar por frame.
- **`DetectionControls.tsx`** — iniciar cámara, pausar/reanudar detección, cambiar cámara,
  activar modo debug.
- **`StatusPanel.tsx`** — estado de cámara y modelo, FPS, número de objetos, cámara activa,
  errores.
- **`useCamera.ts`** — encapsular `getUserMedia`, `facingMode`, permisos, errores, detener
  tracks al salir.
- **`useObjectDetection.ts`** — cargar modelo, ejecutar inferencia, filtrar resultados,
  retornar detecciones, controlar pausa/reanudación.
- **`useFPS.ts`** — medir frames procesados, calcular FPS, exponer métrica.

## 12. Modelo de detección

TensorFlow.js + COCO-SSD. Objetos comunes: person, car, bicycle, motorcycle, bus, truck,
traffic light, stop sign, dog, cat, bottle, chair, laptop, phone. Umbral inicial:
`confidence >= 0.55` (configurable a futuro desde UI).

## 13. Backend mínimo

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

El backend también sirve la app React compilada.

## 14. Railway deploy

Desplegar un solo servicio en Railway.

```text
GitHub repo → Railway service → Build frontend → Install backend
    → FastAPI serves frontend → Public HTTPS URL → Open from mobile phone
```

Comando de arranque:

```bash
uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}
```

Detalle en [`railway-deploy.md`](railway-deploy.md).

## 15. Milestones

1. **Repo base** — repo `opendrive-platform`, carpeta del módulo, frontend/backend/docs,
   README raíz y del MVP, `.gitignore`, `.env.example`. → *Repositorio inicial listo.*
2. **Frontend base** — Vite + React + TS, Tailwind, layout, landing, header, panel de
   estado, botones. → *App visual base funcionando localmente.*
3. **Cámara móvil** — `useCamera`, permisos, frontal por defecto, video, errores, botones
   detener/cambiar. → *Video en tiempo real desde navegador móvil.*
4. **Modelo de visión** — TF.js + COCO-SSD, `useObjectDetection`, estado de carga,
   detección sobre video. → *El sistema detecta objetos.*
5. **Recuadros visuales** — canvas overlay sincronizado, rectángulos, labels, confidence,
   filtro por confianza, conteo. → *Objetos marcados sobre el video.*
6. **UX móvil y performance** — FPS, pausa/reanudar, optimizar loop, diseño mobile, probar
   orientaciones y cámaras. → *MVP usable desde móvil.*
7. **Backend FastAPI** — app, `/api/health`, servir estáticos + React build, fallback SPA,
   `requirements.txt`. → *Backend sirve API y frontend.*
8. **Deploy Railway** — Dockerfile/config, conectar repo, start command, dominio, probar en
   móvil bajo HTTPS. → *Desplegado y usable desde teléfono.*
9. **Documentación** — product-vision, architecture, railway-deploy, safety-notes, roadmap;
   limitaciones y siguientes fases. → *Documentación completa.*

## 16. Issues sugeridos para GitHub

```text
001 — Create OpenDrive Platform repo structure
002 — Initialize React frontend
003 — Build mobile-first landing
004 — Implement camera access
005 — Add camera switching
006 — Load object detection model
007 — Run real-time detection loop
008 — Draw bounding boxes
009 — Add status panel
010 — Add pause/resume detection
011 — Create FastAPI backend
012 — Serve frontend from backend
013 — Configure Railway deploy
014 — Write documentation
```

## 17. Criterios de aceptación

Abre desde URL pública; funciona en móvil; pide permiso de cámara; muestra video en tiempo
real; carga el modelo; detecta objetos; dibuja recuadros con label y confianza; muestra FPS;
pausa/reanuda; intenta cambiar cámara; `/api/health` responde; hay README y docs; el deploy
en Railway queda documentado.

## 18. Diseño visual sugerido

Estética: dark industrial cockpit, deep tech, automotive AI, computer vision overlay,
acentos azul/cian, dashboard de ingeniería premium.

Paleta: background grafito/negro, primary azul eléctrico, secondary cian, texto
blanco/gris, warning ámbar, critical rojo, success verde/cian. Vibe: laboratorio de
robótica / dashboard automotriz / interfaz de diagnóstico.

## 19. Mensaje de producto en la app

```text
NeuroDrive Vision Mobile

Use your phone as a real-time perception sensor.

This MVP validates the first vision layer of OpenDrive Platform by detecting objects
directly from your mobile camera and drawing real-time bounding boxes on screen.
```

Corto: `Before a vehicle can move intelligently, it must learn to see.`

## 20. Roadmap inmediato después del MVP

- **v0.2 — Captura de imágenes:** snapshot, descargar imagen con boxes, metadata local,
  historial de capturas.
- **v0.3 — Sesiones de análisis:** session ID, timestamps, conteo, exportar JSON, endpoint
  backend para eventos.
- **v0.4 — Cámara trasera vehicular:** optimizar trasera, UI horizontal dashcam, modo
  carretera, detección prioritaria de autos/personas/motos/señales.
- **v0.5 — Dataset inicial:** guardar capturas, clasificar escenas, dataset propio,
  etiquetado.
- **v0.6 — NeuroDrive Vision Kit:** cámara externa, laptop/mini PC, hardware edge, primer
  kit físico experimental.

## 21. Notas de seguridad

Este MVP es únicamente para análisis visual. No debe conectarse a actuadores, dirección,
frenos, acelerador ni sistemas reales de control vehicular. No debe usarse como sistema de
asistencia real a la conducción; es una demo técnica de visión computacional y percepción
móvil. Cualquier evolución hacia teleoperación o autonomía debe validarse primero en
simulador, banco de pruebas y entornos privados controlados. Ver
[`safety-notes.md`](safety-notes.md).

## 22. Prompt maestro para IA de desarrollo

> Actúa como Staff Software Engineer y founding engineer. Vamos a construir el MVP
> `NeuroDrive Vision Mobile` dentro de `OpenDrive Platform`.
>
> Objetivo: app web mobile-first desplegable en Railway que permita abrir la URL desde un
> teléfono, activar la cámara, analizar el video en tiempo real con IA en navegador y
> dibujar bounding boxes sobre los objetos detectados.
>
> Stack: React 18, TypeScript, Vite, Tailwind, TensorFlow.js, COCO-SSD, FastAPI, Python
> 3.11, Railway.
>
> Arquitectura: la detección corre en el navegador; no enviar video al backend; backend
> mínimo con `/api/health`; FastAPI sirve el frontend compilado; deploy en un solo servicio.
>
> Estructura: monorepo `opendrive-platform`, app en `apps/neurodrive-vision-mobile-mvp`,
> separando `frontend`, `backend` y `docs`.
>
> Funcionalidad: landing, `Start Camera`, permiso con `getUserMedia`, cámara frontal por
> defecto, cambio a trasera, video en tiempo real, carga de modelo, bounding boxes en
> canvas, labels, confidence, FPS, pausa/reanudar, panel de estado, deploy en Railway.
>
> Orden de trabajo: (1) estructura del repo, (2) frontend base, (3) cámara, (4) detección,
> (5) bounding boxes, (6) backend, (7) servir frontend desde FastAPI, (8) Railway, (9)
> documentar arquitectura, deploy, roadmap y safety notes.
