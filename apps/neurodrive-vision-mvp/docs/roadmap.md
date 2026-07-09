# Roadmap y Milestones — NeuroDrive Vision MVP

## User story principal

> Como fundador técnico de NeuroDrive, quiero abrir una web app desde mi teléfono, activar
> la cámara frontal y ver cómo el sistema detecta objetos en tiempo real con recuadros
> visuales, para validar la primera capa de percepción visual de OpenDrive Platform.

## Criterios de aceptación del MVP

El MVP es exitoso si:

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

## Milestones

### Milestone 1 — Repo Base
Estructura inicial del proyecto: repo `opendrive-platform`, carpeta
`apps/neurodrive-vision-mvp`, README raíz, README del MVP, estructura
frontend/backend/docs, `.gitignore`, `.env.example`.
**Entregable:** Repo inicial limpio y documentado.

### Milestone 2 — Frontend Base
UI inicial: React + Vite + TypeScript, Tailwind, layout mobile-first, header NeuroDrive,
panel de estado, controles principales, pantalla inicial.
**Entregable:** UI funcional sin cámara todavía.

### Milestone 3 — Cámara Móvil
`useCamera`, permisos con `getUserMedia`, `facingMode: "user"`, render de video, manejo de
errores, botón para detener cámara, botón para cambiar cámara.
**Entregable:** Video en tiempo real visible desde móvil.

### Milestone 4 — Modelo de Detección
TensorFlow.js, modelo COCO-SSD o equivalente, `useObjectDetection`, carga del modelo,
estado loading/ready/error, detección sobre video.
**Entregable:** La app detecta objetos desde el video.

### Milestone 5 — Bounding Boxes
Canvas overlay sincronizado con video, rectángulos, etiquetas, confianza, limpieza por
frame, filtro por confianza, conteo de objetos.
**Entregable:** Objetos marcados con recuadros en tiempo real.

### Milestone 6 — Performance + UX
Medir FPS, reducir inferencia si baja el rendimiento, pausa/reanudar, modo debug, layout
vertical, pruebas en Chrome móvil y Safari iOS, orientación portrait/landscape.
**Entregable:** MVP usable desde teléfono.

### Milestone 7 — Backend FastAPI
App FastAPI, `/api/health`, servir frontend estático, CORS si aplica, fallback SPA,
requirements, comando de arranque.
**Entregable:** Backend sirve API y frontend.

### Milestone 8 — Railway Deploy
`railway.json` o Dockerfile, conectar repo a Railway, start command, dominio público,
probar `/api/health`, probar desde móvil, validar permisos de cámara en HTTPS, documentar.
**Entregable:** URL pública funcionando en Railway.

### Milestone 9 — Documentación Técnica
`docs/architecture.md`, `docs/roadmap.md`, `docs/safety-notes.md`,
`docs/railway-deploy.md`, `docs/future-vehicle-integration.md`, limitaciones, próximos
módulos.
**Entregable:** Documentación suficiente para continuar el proyecto con IA o equipo técnico.

## Issues sugeridos

| # | Título | Descripción |
|---|---|---|
| 001 | Create repository structure | Estructura base del monorepo OpenDrive Platform y el módulo NeuroDrive Vision MVP. |
| 002 | Create frontend app | Inicializar React + Vite + TypeScript + Tailwind. |
| 003 | Implement mobile camera access | Acceso a cámara con `getUserMedia` y `facingMode`. |
| 004 | Render real-time video | Stream de cámara en componente de video responsive. |
| 005 | Load object detection model | Integrar TensorFlow.js y modelo de detección. |
| 006 | Run inference loop | Detección sobre cada frame o intervalo controlado. |
| 007 | Draw bounding boxes | Recuadros, labels y confidence scores sobre canvas. |
| 008 | Add detection controls | Start, pause, resume, switch camera y debug mode. |
| 009 | Add FastAPI backend | Backend mínimo con `/api/health`. |
| 010 | Serve React build from FastAPI | Servir la SPA desde el backend. |
| 011 | Deploy to Railway | Configurar deploy y validar desde móvil. |
| 012 | Write technical docs | Documentación de arquitectura, roadmap y seguridad. |

## Roadmap posterior al MVP

- **Fase 1.1 — Captura y dataset:** snapshots, export de metadata, sesiones, etiquetado de
  condiciones (interior/exterior, día/noche, movimiento).
- **Fase 1.2 — Cámara trasera / modo carretera:** priorizar `facingMode: "environment"`,
  UI dashcam, detección horizontal, soporte de cámara externa.
- **Fase 1.3 — Detección especializada:** carriles, señales, autos, personas, bicicletas,
  motocicletas, obstáculos, semáforos.
- **Fase 1.4 — Telemetría:** FPS, latencia, objetos/seg, geolocalización opcional,
  timestamp, device info, session ID.
- **Fase 1.5 — NeuroDrive Remote:** streaming remoto, WebRTC, control por joystick, panel
  operador, telemetría, kill switch digital, simulador antes de hardware.
- **Fase 2 — NeuroDrive Assist:** alertas de colisión, detección de carril, advertencia de
  peatón, asistente visual, scoring de riesgo, modo copiloto.
- **Fase 3 — Hardware Kit:** Jetson / Raspberry Pi, cámara externa, GPS, IMU, lectura
  CAN/OBD-II, módulo de energía, carcasa prototipo.
