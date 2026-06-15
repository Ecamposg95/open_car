<div align="center">

# 🚗 Open Car

### La plataforma abierta que impulsa la próxima generación de movilidad inteligente

**_"Democratizar la inteligencia vehicular mediante una infraestructura abierta, modular e interoperable."_**

---

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Status: Foundational](https://img.shields.io/badge/status-foundational-orange.svg)](#-estado-del-proyecto)
[![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)](#-cómo-contribuir)
[![Safety: Experimental](https://img.shields.io/badge/safety-experimental-red.svg)](#-declaración-de-seguridad)

</div>

---

## 📜 Manifiesto

El automóvil fue una de las máquinas más transformadoras del siglo XX. Sin embargo, su inteligencia —el software que lo opera, lo diagnostica, lo conecta y, eventualmente, lo conducirá— permanece cerrada, fragmentada y controlada por un puñado de actores.

**Open Car existe para cambiar eso.**

Creemos que la próxima revolución de la movilidad no debe ser propiedad exclusiva de unos cuantos fabricantes. Debe ser un bien común, construido de forma abierta, auditado de forma transparente y mejorado de forma colaborativa — del mismo modo en que Linux transformó los servidores, ROS transformó la robótica y Kubernetes transformó la infraestructura en la nube.

Open Car aspira a ser el **"Linux para la movilidad"**: una base abierta, modular e interoperable sobre la cual cualquier persona —desde un taller independiente hasta un laboratorio universitario o una startup de conducción autónoma— pueda construir el futuro del transporte.

No competimos con los fabricantes establecidos. **Aceleramos la investigación y democratizamos el acceso a tecnologías avanzadas de movilidad.**

> Esto no es solo software. Es infraestructura para una nueva generación de inteligencia vehicular.

---

## 🌍 Visión

Open Car busca convertirse en **la plataforma abierta que impulse la próxima generación de movilidad inteligente**: un sistema capaz de conectar a todos los actores del ecosistema en una sola infraestructura común e interoperable.

```
                          ┌─────────────────────────┐
                          │       OPEN CAR          │
                          │  Infraestructura Abierta │
                          └────────────┬─────────────┘
                                       │
        ┌──────────────┬───────────────┼───────────────┬──────────────┐
        │              │               │               │              │
   🚙 Vehículos   🔧 Talleres     🚛 Flotillas    🏭 Fabricantes   🏙️ Ciudades
   particulares   independientes                  y proveedores    inteligentes
        │              │               │               │              │
        └──────────────┴───────────────┼───────────────┴──────────────┘
                                       │
        ┌──────────────┬───────────────┼───────────────┬──────────────┐
        │              │               │               │              │
   🔬 Investigadores 🚀 Startups   🎓 Universidades  👩‍💻 Devs de    🤖 Sistemas
                                                     autonomía       robóticos
```

Una sola plataforma que une a vehículos particulares, talleres independientes, flotillas, fabricantes, proveedores, ciudades inteligentes, investigadores, startups, universidades y desarrolladores de sistemas autónomos.

---

## 🎯 Propósito

El objetivo de Open Car es desarrollar un ecosistema abierto que permita construir aplicaciones para todo el ciclo de vida de la movilidad:

| Dominio | Descripción |
| --- | --- |
| 🛠️ **Operación vehicular** | Software para el funcionamiento y la gestión diaria del vehículo. |
| 🔧 **Mantenimiento** | Diagnóstico, servicio, refacciones y trazabilidad. |
| 📡 **Telemetría** | Captura, transmisión y análisis de datos del vehículo. |
| 🧠 **Inteligencia artificial** | Modelos, entrenamiento e inferencia aplicados a movilidad. |
| 🚦 **Conducción autónoma** | Percepción, planeación, localización y control. |
| 👁️ **Visión computacional** | Procesamiento e interpretación de datos visuales. |
| 🎮 **Simulación** | Entornos virtuales para pruebas seguras y reproducibles. |
| 🤖 **Robótica móvil** | Plataformas autónomas terrestres y experimentales. |
| 📈 **Análisis predictivo** | Mantenimiento predictivo y optimización de operaciones. |
| 🛰️ **Infraestructura V2X** | Comunicación vehículo-a-todo (Vehicle-to-Everything). |

---

## 🧭 Principios Fundamentales

Open Car se rige por cinco principios que gobiernan cada decisión técnica y de comunidad.

### 1. 🔓 Open First
Todo componente debe diseñarse bajo principios de apertura e interoperabilidad. Las APIs, los formatos de datos y los protocolos son abiertos por defecto. La transparencia no es una característica: es el cimiento.

### 2. 🛡️ Safety by Design
La seguridad funcional es prioritaria, no un añadido posterior. Nos inspiramos en estándares y conceptos de la industria:
- **ISO 26262** — Seguridad funcional en sistemas eléctricos/electrónicos automotrices.
- **SOTIF (ISO 21448)** — Safety Of The Intended Functionality.
- **Redundancia** — Sistemas críticos con respaldo y degradación elegante.
- **Validación continua** — Pruebas automatizadas en cada etapa del ciclo de vida.

### 3. 🧩 Modularity
Cada componente debe ser desacoplado, sustituible y reutilizable. Los módulos se comunican mediante interfaces bien definidas, permitiendo evolución independiente y composición flexible.

### 4. 💻 Developer Experience
Debe ser sencillo experimentar, investigar y desplegar. Documentación clara, ejemplos reproducibles, SDKs ergonómicos y herramientas que reducen la fricción entre la idea y el prototipo.

### 5. 🤝 Community Driven
La comunidad es el motor de la evolución del proyecto. Las decisiones se toman de forma abierta, la gobernanza es transparente y cada contribución cuenta.

---

## 🗺️ Roadmap — Visión a Largo Plazo

Open Car evoluciona en cinco fases, desde el expediente digital del vehículo hasta un ecosistema global de movilidad autónoma.

```
Fase 1          Fase 2            Fase 3            Fase 4              Fase 5
─────────────────────────────────────────────────────────────────────────────────
Vehicle    →   Connected    →   Vehicle      →   Autonomous     →   Open Mobility
Intelligence   Mobility         Operating        Mobility           Ecosystem
Platform                        Framework        Stack
─────────────────────────────────────────────────────────────────────────────────
Expediente     Conectividad     Middleware       Percepción +       Red global de
digital del    y telemetría     y servicios      Planeación +       innovación
vehículo                        distribuidos     Control + ML       abierta
```

### Fase 1 — Vehicle Intelligence Platform
**Construcción del expediente digital del vehículo.**
- Historial vehicular completo y verificable.
- Gestión de mantenimiento y servicios.
- Diagnósticos estructurados.
- Órdenes de servicio digitales.
- Catálogo y trazabilidad de refacciones.
- Trazabilidad de extremo a extremo del ciclo de vida.

### Fase 2 — Connected Mobility
**Capacidades de conectividad.**
- Telemetría en tiempo real.
- Integración con OBD-II.
- Lectura y decodificación de CAN Bus.
- Posicionamiento GPS/GNSS.
- Sensores IoT.
- Monitoreo remoto de flotillas y vehículos.

### Fase 3 — Vehicle Operating Framework
**Framework abierto para software automotriz.**
- Middleware de comunicación entre módulos.
- Servicios distribuidos.
- APIs estandarizadas.
- Arquitectura orientada a eventos.
- Comunicación segura y de baja latencia entre componentes.

### Fase 4 — Autonomous Mobility Stack
**Desarrollo de capacidades autónomas**, organizado en seis subsistemas:

#### 👁️ Percepción
- Cámaras (mono/estéreo).
- LiDAR.
- Radar.
- Ultrasonido.
- Fusión sensorial multimodal.

#### 📍 Localización
- SLAM (Simultaneous Localization and Mapping).
- GNSS de alta precisión.
- Mapas HD.
- Odometría.

#### 🧭 Planeación
- Generación de trayectorias.
- Evasión de obstáculos (*collision avoidance*).
- Navegación global y local.

#### 🎛️ Control
- Dirección (*steering*).
- Acelerador (*throttle*).
- Freno (*brake*).
- Interfaz con actuadores.

#### 🎮 Simulación
- Integración con CARLA.
- Integración con Gazebo.
- Generación de escenarios sintéticos.
- Pruebas automatizadas y reproducibles.

#### 🤖 Machine Learning
- Entrenamiento de modelos.
- Inferencia optimizada (*edge* y nube).
- Gestión de datasets.
- Flujos de MLOps.

### Fase 5 — Open Mobility Ecosystem
**Construcción de una red global de innovación**, integrando a:
- Universidades.
- Makers.
- Laboratorios.
- Startups.
- Investigadores.
- Gobiernos y ciudades inteligentes.

---

## 🧠 Filosofía de Conducción Autónoma

> **Open Car NO pretende competir directamente con fabricantes establecidos.**

Nuestra misión es **acelerar la investigación y democratizar el acceso a tecnologías avanzadas de movilidad.** El enfoque del proyecto en el dominio autónomo es:

- 📚 **Educativo** — Una plataforma para aprender cómo funcionan los sistemas autónomos.
- 🔬 **Experimental** — Un banco de pruebas para nuevas ideas y arquitecturas.
- 🧪 **Científico** — Resultados reproducibles, datos abiertos y método riguroso.
- 🌐 **Colaborativo** — Construido por y para una comunidad global.

No buscamos vender vehículos autónomos. Buscamos que cualquier persona con curiosidad, talento o una buena idea pueda participar en su desarrollo.

---

## ⚠️ Declaración de Seguridad

> **AVISO IMPORTANTE — LÉASE ANTES DE CUALQUIER IMPLEMENTACIÓN FÍSICA.**

- 🧪 **El software es experimental.** Open Car se encuentra en desarrollo activo y debe considerarse software de investigación y experimentación.
- 🚫 **No debe utilizarse en vías públicas sin validaciones adecuadas.** Ningún componente está certificado para operación en entornos reales no controlados.
- 📋 **Cualquier despliegue real requiere certificaciones regulatorias.** El cumplimiento de normativas locales, nacionales e internacionales (incluyendo seguridad funcional, homologación y permisos) es responsabilidad exclusiva del implementador.
- 🧍 **Los usuarios asumen toda la responsabilidad sobre implementaciones físicas.** El proyecto, sus mantenedores y sus contribuyentes no se hacen responsables de daños, lesiones o pérdidas derivados del uso de este software en hardware o vehículos reales.

El uso de Open Car en contextos físicos —especialmente aquellos que involucren actuación sobre dirección, aceleración o frenado— debe realizarse únicamente en entornos controlados, cerrados y supervisados por personal calificado.

---

## 🏗️ Arquitectura Conceptual

Open Car está estructurado en capas que van desde el hardware del vehículo hasta las aplicaciones de alto nivel, comunicadas a través de un middleware abierto.

```
┌──────────────────────────────────────────────────────────────────┐
│                        APLICACIONES Y SDK                          │
│      Talleres · Flotillas · Investigación · Apps de terceros       │
├──────────────────────────────────────────────────────────────────┤
│                       AUTONOMY STACK                               │
│   Percepción → Localización → Planeación → Control                 │
│                    (+ Simulación · ML)                             │
├──────────────────────────────────────────────────────────────────┤
│                 VEHICLE OPERATING FRAMEWORK                        │
│      Middleware · Eventos · Servicios distribuidos · APIs          │
├──────────────────────────────────────────────────────────────────┤
│                    CONNECTED MOBILITY LAYER                        │
│         Telemetría · OBD-II · CAN Bus · GPS · IoT · V2X            │
├──────────────────────────────────────────────────────────────────┤
│                     VEHICLE CORE / HARDWARE                        │
│           Sensores · Actuadores · ECUs · Interfaces físicas        │
└──────────────────────────────────────────────────────────────────┘
```

---

## 📁 Estructura Propuesta del Repositorio

```
open-car/
├── docs/             # Documentación, especificaciones, arquitectura y guías
├── vehicle-core/     # Núcleo: abstracción de hardware, ECUs e interfaces físicas
├── workshop-os/      # Sistema operativo para talleres: diagnóstico, servicios, refacciones
├── telemetry/        # Telemetría: OBD-II, CAN Bus, GPS, IoT, monitoreo remoto
├── autonomy/         # Stack de conducción autónoma
│   ├── perception/   #   Cámaras, LiDAR, radar, ultrasonido, fusión sensorial
│   ├── localization/ #   SLAM, GNSS, mapas HD, odometría
│   ├── planning/     #   Trayectorias, evasión, navegación
│   ├── control/      #   Steering, throttle, brake, actuadores
│   └── simulation/   #   CARLA, Gazebo, escenarios sintéticos, pruebas
├── ai/               # Modelos, entrenamiento, inferencia y MLOps
├── datasets/         # Datasets abiertos, herramientas de etiquetado y curaduría
├── sdk/              # Kits de desarrollo, librerías cliente y bindings
├── integrations/     # Conectores con sistemas externos y plataformas de terceros
├── infrastructure/   # Despliegue, orquestación, CI/CD y entornos en la nube
├── examples/         # Ejemplos reproducibles y proyectos de referencia
└── community/        # Gobernanza, RFCs, código de conducta y recursos
```

| Módulo | Propósito |
| --- | --- |
| `docs/` | Fuente de verdad documental: arquitectura, especificaciones y tutoriales. |
| `vehicle-core/` | Capa de abstracción del vehículo y sus interfaces físicas. |
| `workshop-os/` | Software operativo para talleres independientes y servicios. |
| `telemetry/` | Captura y transmisión de datos de conectividad y sensores. |
| `autonomy/` | El stack completo de conducción autónoma, dividido por subsistema. |
| `ai/` | Infraestructura de inteligencia artificial y aprendizaje automático. |
| `datasets/` | Datos abiertos para entrenamiento, validación y benchmarking. |
| `sdk/` | Herramientas para que los desarrolladores construyan sobre Open Car. |
| `integrations/` | Puentes hacia el ecosistema externo. |
| `infrastructure/` | Todo lo necesario para desplegar y operar Open Car. |
| `examples/` | Punto de entrada práctico para nuevos usuarios. |
| `community/` | El corazón social y de gobernanza del proyecto. |

---

## 💡 Casos de Uso

- 🔧 **Talleres independientes** que necesitan herramientas de diagnóstico y gestión abiertas, sin depender de soluciones propietarias costosas.
- 🚛 **Operadores de flotillas** que requieren telemetría y mantenimiento predictivo unificados.
- 🎓 **Universidades y laboratorios** que enseñan e investigan sistemas autónomos sobre una base reproducible.
- 🚀 **Startups** que prototipan productos de movilidad sin reinventar la infraestructura base.
- 🔬 **Investigadores** que necesitan datasets abiertos, simuladores y un stack auditable.
- 🏙️ **Ciudades inteligentes** que exploran infraestructura V2X e integración de movilidad.
- 👩‍💻 **Desarrolladores** que quieren experimentar con percepción, planeación y control en simulación.

---

## 🛠️ Tecnologías de Referencia

Open Car se inspira conceptualmente en proyectos que han redefinido sus respectivos dominios. _No afirmamos afiliación oficial con ninguno de ellos._

| Inspiración | Aporte conceptual |
| --- | --- |
| 🐧 **Linux** | Modelo de desarrollo abierto y kernel modular. |
| 🤖 **ROS 2** | Middleware para sistemas robóticos distribuidos. |
| 🚗 **Autoware** | Stack de conducción autónoma de código abierto. |
| 🌐 **Apollo (Baidu)** | Arquitectura modular para autonomía. |
| 🎮 **CARLA** | Simulación realista para conducción autónoma. |
| 🧠 **TensorFlow / PyTorch** | Frameworks de aprendizaje automático. |
| ☸️ **Kubernetes** | Orquestación y despliegue distribuido. |
| 🟠 **Ubuntu** | Distribución accesible y orientada a la comunidad. |
| 📱 **Android Automotive** | Plataforma de software embebido para vehículos. |

---

## 🤝 Cómo Contribuir

Open Car es un proyecto **community-driven**. Toda contribución —código, documentación, datasets, ideas o revisión— es bienvenida.

1. **Lee la documentación** en `docs/` y familiarízate con la arquitectura.
2. **Revisa los issues abiertos** y busca la etiqueta `good first issue`.
3. **Abre un RFC** en `community/` para cambios significativos antes de implementarlos.
4. **Haz un fork**, crea una rama descriptiva y envía un Pull Request.
5. **Sigue las guías de estilo** y asegúrate de que las pruebas pasen.
6. **Respeta el Código de Conducta** del proyecto.

> Cada gran proyecto de infraestructura abierta —Linux, Kubernetes, ROS— comenzó con una comunidad de personas que creyeron en una visión compartida. **Tú puedes ser parte de la nuestra.**

---

## 📊 Estado del Proyecto

Open Car se encuentra en su **fase fundacional**. Este documento define la visión, los principios y la arquitectura conceptual que guiarán su desarrollo. Las contribuciones tempranas tienen un impacto desproporcionado en la dirección del proyecto.

---

## 📄 Licencia

Open Car se distribuye bajo la **Licencia Apache 2.0**, elegida por su equilibrio entre apertura, protección de patentes y compatibilidad con el ecosistema empresarial y de investigación.

```
Copyright 2026 The Open Car Project Contributors

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
```

---

## 📣 Llamado a la Comunidad

> El futuro de la movilidad no debería estar cerrado.

Estamos construyendo la infraestructura abierta sobre la cual la próxima generación de vehículos inteligentes —desde el expediente digital de un auto hasta un stack autónomo completo— podrá ser construida por cualquier persona, en cualquier lugar.

Si crees que la inteligencia vehicular debe ser un bien común, abierto y auditable; si eres desarrollador, investigador, mecánico, estudiante, fundador o simplemente alguien con curiosidad por el futuro del transporte — **este proyecto es tuyo también.**

**Únete. Construye. Comparte.**

<div align="center">

### 🚗 Open Car — _Linux para la movilidad._

**Democratizando la inteligencia vehicular, un módulo abierto a la vez.**

</div>
