# OpenDrive Platform

> NeuroDrive, powered by OpenDrive Platform.

**OpenDrive Platform** es un ecosistema modular y open source para automatización
vehicular, teleoperación, visión por computadora y desarrollo de movilidad autónoma.

**NeuroDrive** es el primer kit de referencia construido sobre esta plataforma: un kit
modular que convierte vehículos existentes en plataformas controladas de forma remota,
asistidas y, eventualmente, autónomas.

## Arquitectura

```
OpenDrive Platform
│
├── NeuroDrive Kit
│   ├── Remote Control Module
│   ├── Vision Module
│   ├── Vehicle Control Unit
│   ├── Sensor Stack
│   └── Safety Layer
│
├── OpenDrive SDK
├── OpenDrive Simulator
├── OpenDrive Cloud
├── OpenDrive Docs
└── OpenDrive Vehicle Adapters
```

## Roadmap de producto

### Fase 1 — NeuroDrive Remote
Convertir un vehículo en una unidad controlable remotamente: control remoto por
joystick/volante, cámara frontal y trasera, streaming de baja latencia, GPS y telemetría,
lectura CAN/OBD-II, paro de emergencia, dashboard de control y registro de datos.

### Fase 2 — NeuroDrive Assist
Agregar inteligencia, visión y automatización parcial: detección de carriles, peatones y
obstáculos, alertas inteligentes, frenado asistido, asistencia de estacionamiento, control
de velocidad y visión 360 opcional.

### Fase 3 — NeuroDrive Autonomy
Autonomía supervisada en entornos controlados: navegación punto A → B, SLAM/localización,
planeación de ruta, evasión de obstáculos y operación en campus, bodegas, parques
industriales o zonas privadas.

## Tesis del proyecto

OpenDrive Platform busca crear una infraestructura abierta para que cualquier vehículo
existente pueda evolucionar de una máquina mecánica tradicional a una plataforma
inteligente, teleoperable y preparada para autonomía. NeuroDrive es el primer kit modular
construido sobre esta plataforma.
