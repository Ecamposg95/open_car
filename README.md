# OpenDrive Platform

> NeuroDrive, powered by OpenDrive Platform.

**OpenDrive Platform** es un ecosistema modular y open source para automatización
vehicular, teleoperación, visión por computadora y desarrollo de movilidad autónoma.

**NeuroDrive** es el primer producto de referencia construido sobre esta plataforma: un
kit modular que convierte vehículos existentes en plataformas controladas de forma remota,
asistidas y, eventualmente, autónomas.

## Arquitectura del ecosistema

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

## Estructura del monorepo

```text
opendrive-platform/
│
├── apps/
│   └── neurodrive-vision-mvp/   # Primer módulo: percepción visual en navegador
│
├── docs/                        # Documentación a nivel plataforma
│   ├── opendrive-platform.md
│   ├── neurodrive-product-vision.md
│   └── technical-principles.md
│
└── README.md
```

## Documentación

### Plataforma
- [Visión de OpenDrive Platform](docs/opendrive-platform.md)
- [Visión de producto NeuroDrive](docs/neurodrive-product-vision.md)
- [Principios técnicos](docs/technical-principles.md)

### Primer módulo — NeuroDrive Vision MVP
- [README del MVP](apps/neurodrive-vision-mvp/README.md)
- [Task Pack técnico (canónico)](apps/neurodrive-vision-mvp/docs/task-pack.md)
- [Arquitectura](apps/neurodrive-vision-mvp/docs/architecture.md)
- [Roadmap y milestones](apps/neurodrive-vision-mvp/docs/roadmap.md)
- [Especificación de frontend](apps/neurodrive-vision-mvp/docs/frontend-spec.md)
- [Deploy en Railway](apps/neurodrive-vision-mvp/docs/railway-deploy.md)
- [Notas de seguridad](apps/neurodrive-vision-mvp/docs/safety-notes.md)

## Tesis del proyecto

OpenDrive Platform busca crear una infraestructura abierta para que cualquier vehículo
existente pueda evolucionar de una máquina mecánica tradicional a una plataforma
inteligente, teleoperable y preparada para autonomía. NeuroDrive es el primer kit modular
construido sobre esta plataforma.
