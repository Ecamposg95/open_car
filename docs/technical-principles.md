# Principios técnicos — OpenDrive Platform

## Filosofía de arquitectura

- **Modularidad primero.** Cada capacidad (percepción, control remoto, safety, simulación)
  es un módulo con límites claros. El monorepo `opendrive-platform` permite crecer hacia
  SDK, hardware, teleoperación, simulación, visión y autonomía sin acoplar todo.
- **Edge AI cuando sea posible.** La inferencia se ejecuta lo más cerca posible del
  dispositivo (navegador hoy, hardware dedicado mañana). Esto reduce latencia, costo y
  mejora la privacidad.
- **Separación estricta.** Frontend, backend y documentación viven separados dentro de
  cada app/módulo.
- **Documentación como entregable.** Ninguna fase se considera terminada sin documentación
  suficiente para continuar el proyecto con IA o un equipo técnico.

## Decisión arquitectónica del primer MVP

La detección de objetos se ejecuta **en el navegador**, no en el servidor:

```text
Mobile Browser → getUserMedia() → Phone Camera Video Stream
    → TensorFlow.js / COCO-SSD → Client-side Object Detection
    → Canvas Overlay → Bounding Boxes + Labels + FPS
    → (opcional) FastAPI Backend on Railway
```

Ventajas: menor latencia, menos costo en Railway, menor complejidad, mayor privacidad,
demo más rápido, compatibilidad inmediata con móvil y base futura para edge AI.

## Definition of Done

Una tarea se considera terminada si:

- compila sin errores
- corre localmente
- está documentada
- tiene manejo básico de errores
- funciona en desktop y móvil
- no rompe el deploy
- mantiene separación entre frontend, backend y docs
- incluye notas de seguridad cuando aplica

## Principio de seguridad (resumen)

La fase actual del proyecto es **percepción visual, no autonomía vehicular**. Ningún
módulo de esta etapa debe controlar dirección, aceleración, frenado ni actuadores físicos.
Cualquier integración futura con vehículos debe validarse primero en simulador, banco de
pruebas o entornos privados controlados. Ver las
[notas de seguridad del MVP](../apps/neurodrive-vision-mobile-mvp/docs/safety-notes.md).
