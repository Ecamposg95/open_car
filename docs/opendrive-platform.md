# OpenDrive Platform

## Qué es

**OpenDrive Platform** es un ecosistema modular y open source para automatización
vehicular, teleoperación, visión por computadora y desarrollo de movilidad autónoma.
Es el proyecto madre / repositorio raíz sobre el que viven los productos y módulos.

Debe representar:

- framework open source
- SDK
- módulos
- documentación
- simulación
- APIs
- adaptadores vehiculares
- comunidad developer

Frase técnica:

> OpenDrive Platform is an open modular ecosystem for vehicle automation, teleoperation,
> computer vision and autonomous mobility development.

## Relación con NeuroDrive

**NeuroDrive** es el primer producto / kit físico + software embebido construido sobre
OpenDrive Platform. Representa inteligencia vehicular, control remoto, visión por
computadora, asistencia avanzada, autonomía progresiva y edge AI para vehículos reales.

> NeuroDrive is an intelligent vehicle automation kit that upgrades existing vehicles into
> remote-controlled, assisted and eventually autonomous platforms.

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

## Posicionamiento

- **Frase corta:** NeuroDrive, powered by OpenDrive Platform.
- **Frase técnica:** A modular vehicle automation kit powered by an open platform for
  remote driving, computer vision and autonomous mobility.
- **Frase aspiracional:** Transforming existing vehicles into intelligent, connected and
  autonomous-ready machines.

## Jerarquía de marca

| Nivel | Nombre |
|---|---|
| Proyecto madre | OpenDrive Platform |
| Producto principal | NeuroDrive |
| Primer módulo comercial | NeuroDrive Remote |
| Segundo módulo | NeuroDrive Vision |
| Tercer módulo | NeuroDrive Assist |
| Módulo avanzado | NeuroDrive Autonomy |

## Estructura recomendada de la plataforma

```text
opendrive-platform/
│
├── neurodrive-kit/
├── opendrive-sdk/
├── vehicle-abstraction-layer/
├── remote-control/
├── perception/
├── safety/
├── simulation/
├── hardware/
├── docs/
└── examples/
```

> Nota: el primer módulo funcional vive en `apps/neurodrive-vision-mobile-mvp/` (ver
> [Task Pack técnico](../apps/neurodrive-vision-mobile-mvp/docs/task-pack.md)). La estructura de
> arriba es la meta a largo plazo del ecosistema completo.

## Tesis

OpenDrive Platform busca crear una infraestructura abierta para que cualquier vehículo
existente pueda evolucionar de una máquina mecánica tradicional a una plataforma
inteligente, teleoperable y preparada para autonomía. NeuroDrive será el primer kit modular
construido sobre esta plataforma.
