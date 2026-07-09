# Roadmap y Milestones — NeuroDrive Vision Mobile

## Criterios de aceptación del MVP

El MVP está terminado cuando:

1. La app abre desde una URL pública.
2. La URL funciona en teléfono móvil.
3. El navegador solicita permiso de cámara.
4. Se muestra video en tiempo real.
5. El sistema carga el modelo de IA.
6. Se detectan objetos visibles.
7. Los objetos aparecen con recuadros.
8. Cada recuadro muestra label y confianza.
9. Se muestra FPS aproximado.
10. Se puede pausar/reanudar detección.
11. Se puede intentar cambiar cámara.
12. `/api/health` responde correctamente.
13. El proyecto tiene README y documentación mínima.
14. El deploy en Railway queda documentado.

## Milestones

| # | Milestone | Entregable |
|---|---|---|
| 1 | Repo base | Repositorio inicial listo para desarrollo. |
| 2 | Frontend base | App visual base funcionando localmente. |
| 3 | Cámara móvil | Video en tiempo real visible desde navegador móvil. |
| 4 | Modelo de visión | El sistema detecta objetos del video. |
| 5 | Recuadros visuales | Objetos marcados visualmente sobre el video. |
| 6 | UX móvil y performance | MVP usable desde móvil con performance aceptable. |
| 7 | Backend FastAPI | Backend funcional que sirve API y frontend. |
| 8 | Deploy Railway | NeuroDrive Vision Mobile desplegado y usable desde teléfono. |
| 9 | Documentación | Documentación técnica y de producto completa. |

Detalle de tareas por milestone en el [Task Pack](task-pack.md) (sección 15).

## Issues sugeridos para GitHub

| # | Título |
|---|---|
| 001 | Create OpenDrive Platform repo structure |
| 002 | Initialize React frontend |
| 003 | Build mobile-first landing |
| 004 | Implement camera access |
| 005 | Add camera switching |
| 006 | Load object detection model |
| 007 | Run real-time detection loop |
| 008 | Draw bounding boxes |
| 009 | Add status panel |
| 010 | Add pause/resume detection |
| 011 | Create FastAPI backend |
| 012 | Serve frontend from backend |
| 013 | Configure Railway deploy |
| 014 | Write documentation |

## Estado actual

El scaffold del MVP (frontend + backend + Docker/Railway + docs) ya está implementado en el
repo. Milestones 1–7 y 9 cubiertos a nivel código y documentación; el **Milestone 8 (deploy
en Railway)** queda pendiente de ejecutar en la cuenta de Railway del proyecto.

## Roadmap inmediato después del MVP

### v0.2 — Captura de imágenes
Botón para snapshot, descargar imagen con bounding boxes, guardar metadata local, historial
básico de capturas.

### v0.3 — Sesiones de análisis
Session ID, timestamps, conteo de objetos detectados, exportar JSON, endpoint backend para
eventos.

### v0.4 — Cámara trasera vehicular
Optimizar para cámara trasera, UI horizontal tipo dashcam, modo carretera, detección
prioritaria de autos, personas, motos y señales.

### v0.5 — Dataset inicial
Guardar capturas, clasificar escenas, crear dataset propio, preparar etiquetado.

### v0.6 — NeuroDrive Vision Kit
Probar con cámara externa, en laptop/mini PC, preparar hardware edge, diseñar primer kit
físico experimental.
