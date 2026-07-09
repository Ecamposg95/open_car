# NeuroDrive — Visión de producto

## Concepto

NeuroDrive es un kit modular que convierte vehículos existentes en plataformas
inteligentes: primero teleoperables, después asistidas por visión computacional y
finalmente preparadas para autonomía supervisada.

## Roadmap de producto

### Fase 1 — NeuroDrive Remote
Convertir un vehículo en una unidad controlable remotamente.

- control remoto por joystick/volante
- cámara frontal y trasera
- streaming de baja latencia
- GPS y telemetría
- lectura CAN/OBD-II
- paro de emergencia
- dashboard de control
- registro de datos

### Fase 2 — NeuroDrive Assist
Agregar inteligencia, visión y automatización parcial.

- detección de carriles
- detección de peatones
- detección de obstáculos
- alertas inteligentes
- frenado asistido
- asistencia de estacionamiento
- control de velocidad
- visión 360 opcional

### Fase 3 — NeuroDrive Autonomy
Autonomía supervisada en entornos controlados.

- navegación punto A → B
- SLAM / localización
- planeación de ruta
- evasión de obstáculos
- conducción en circuito cerrado
- operación en campus, bodegas, parques industriales o zonas privadas

## Punto de partida: NeuroDrive Vision MVP

El primer paso concreto es el **NeuroDrive Vision MVP**, una prueba funcional del módulo
de percepción que corre íntegramente en el navegador de un teléfono móvil. No controla
ningún vehículo; valida tres capacidades fundacionales:

1. Captura visual desde dispositivo móvil.
2. Inferencia de visión computacional en tiempo real.
3. Visualización clara de objetos detectados mediante bounding boxes.

Ver el [Task Pack técnico del MVP](../apps/neurodrive-vision-mobile-mvp/docs/task-pack.md).

## Roadmap posterior al MVP

### Fase 1.1 — Captura y dataset
Capturar frames manualmente, guardar snapshots, exportar metadata de detecciones, crear
sesiones de prueba, etiquetar condiciones (interior, exterior, día, noche, movimiento).

### Fase 1.2 — Cámara trasera / modo carretera
Priorizar `facingMode: "environment"`, UI tipo dashcam, detección en orientación
horizontal, soporte para cámara externa.

### Fase 1.3 — Detección especializada
Carriles, señales, autos, personas, bicicletas, motocicletas, obstáculos, semáforos.

### Fase 1.4 — Telemetría
FPS, latencia, objetos por segundo, geolocalización opcional, timestamp, device info,
session ID.

### Fase 1.5 — NeuroDrive Remote
Streaming remoto, WebRTC, control por joystick, panel operador, canal de telemetría,
kill switch digital, simulador antes de hardware real.

### Fase 2 — NeuroDrive Assist
Alertas de colisión, detección de carril, advertencia de peatón, asistente visual,
scoring de riesgo, modo copiloto.

### Fase 3 — Hardware Kit
Jetson / Raspberry Pi, cámara externa, GPS, IMU, lectura CAN/OBD-II, módulo de energía,
carcasa prototipo.
