<div align="center">

# 🚗 Open Car

### The open operating layer for the future of mobility

**_"Democratize intelligent mobility through open, modular, and interoperable technologies."_**

---

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Status: Foundational](https://img.shields.io/badge/status-foundational-orange.svg)](#-current-state)
[![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)](docs/CONTRIBUTING.md)
[![Safety: Experimental](https://img.shields.io/badge/safety-experimental-red.svg)](#-safety-notice)

</div>

---

## 📍 Current State

Open Car is in its **foundational stage**. This repository currently contains the
**vision, architecture, and documentation** that will guide implementation — not yet
production code. Throughout this project, capabilities are labeled honestly:

| Label | Meaning |
| --- | --- |
| ✅ **Current State** | Exists in the repository today. |
| 🟡 **Planned** | Designed and on the roadmap, not yet implemented. |
| 🔬 **Experimental** | Research initiative; correctness and stability are not guaranteed. |

> **Current State:** foundational documentation (this README and the `docs/` suite).
> Everything described under the roadmap below is **Planned** or **Experimental**.

---

## 🌍 Vision

Open Car aims to become **the open operating layer for the future of mobility**: open
infrastructure for the automotive ecosystem that empowers developers, workshops,
researchers, universities, startups, and future autonomous vehicle systems.

The project draws conceptual inspiration from **Linux, ROS 2, Autoware, Android
Automotive, Apollo, Kubernetes, and Ubuntu**, while staying anchored in practical,
real-world applications. _We claim no official affiliation with these projects._

## 🎯 Mission

> Democratize intelligent mobility through open, modular, interoperable technologies
> that empower developers, workshops, researchers, universities, startups, and future
> autonomous vehicle systems.

## 🧭 Philosophy

Open Car is governed by ten principles:

1. **Open First** — Open APIs, formats, and protocols by default.
2. **Safety by Design** — Functional safety is a first-class concern, not an afterthought.
3. **Modularity** — Decoupled, replaceable, reusable components.
4. **Interoperability** — Well-defined interfaces between every subsystem.
5. **Research-Oriented Development** — Reproducible, auditable, scientifically rigorous.
6. **Developer Experience** — Low friction from idea to prototype.
7. **Community-Driven Innovation** — Open governance and transparent decisions.
8. **Incremental Adoption** — Useful at every maturity stage, not all-or-nothing.
9. **Real-World Applicability** — Grounded in genuine problems of mobility and maintenance.
10. **Educational Accessibility** — A platform to learn how intelligent mobility works.

---

## 🔭 Project Overview

Open Car spans the full lifecycle of mobility software, from the digital record of a
single vehicle to a complete autonomous research stack. It is organized as a layered,
modular platform connected by an open middleware.

```
┌──────────────────────────────────────────────────────────────────┐
│                        APPLICATIONS & SDK                          │
│      Workshops · Fleets · Research · Third-party applications      │
├──────────────────────────────────────────────────────────────────┤
│                       AUTONOMY STACK  🔬                           │
│   Perception → Localization → Planning → Control                   │
│                    (+ Simulation · ML)                             │
├──────────────────────────────────────────────────────────────────┤
│                 OPEN CAR FRAMEWORK  🟡                             │
│      Middleware · Events · Distributed services · Vehicle APIs     │
├──────────────────────────────────────────────────────────────────┤
│                    CONNECTED MOBILITY LAYER  🟡                    │
│         Telemetry · OBD-II · CAN Bus · GPS · IoT · V2X             │
├──────────────────────────────────────────────────────────────────┤
│                     VEHICLE CORE / HARDWARE                        │
│           Sensors · Actuators · ECUs · Physical interfaces         │
└──────────────────────────────────────────────────────────────────┘
```

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full architecture.

---

## 🗺️ Roadmap

Open Car evolves through five major phases. Full detail lives in
[`docs/ROADMAP.md`](docs/ROADMAP.md).

| Phase | Name | Objective | Status |
| --- | --- | --- | --- |
| **1** | Open Car Platform | Digitize and standardize vehicle ownership and maintenance. | 🟡 Planned |
| **2** | Connected Mobility | Enable vehicle connectivity and telemetry. | 🟡 Planned |
| **3** | Open Car Framework | Open middleware layer for automotive applications. | 🟡 Planned |
| **4** | Open Car Autonomy | Open research platform for autonomous systems. | 🔬 Experimental |
| **5** | Open Mobility Ecosystem | A global community around open mobility. | 🟡 Planned |

- **Phase 1 — Open Car Platform:** Vehicle Passport, Vehicle History, Workshop OS,
  maintenance records, diagnostics tracking, service orders, parts traceability,
  warranty tracking, fleet management, customer portal.
- **Phase 2 — Connected Mobility:** OBD-II, CAN Bus monitoring, GPS, telemetry,
  driver behavior analysis, remote diagnostics, real-time alerts.
- **Phase 3 — Open Car Framework:** event-driven architecture, Vehicle APIs, SDKs,
  plugin system, service discovery, modular applications.
- **Phase 4 — Open Car Autonomy:** perception, localization, planning, control,
  simulation, and machine learning — see [`docs/AUTONOMY.md`](docs/AUTONOMY.md).
- **Phase 5 — Open Mobility Ecosystem:** universities, labs, developers, startups,
  makers, governments, and industry partners.

---

## 🛠️ Hardware Strategy

Open Car defines reference hardware architectures across four tiers. Full bill of
materials and rationale in [`docs/HARDWARE.md`](docs/HARDWARE.md).

| Tier | Name | Compute | Sensors (reference) |
| --- | --- | --- | --- |
| **Level 1** | Development Kit | Raspberry Pi 5 | OBD-II adapter, GPS, IMU, camera |
| **Level 2** | Advanced Development Kit | NVIDIA Jetson Orin Nano | Multiple cameras, CAN interface, extra sensors |
| **Level 3** | Research Vehicle | NVIDIA Jetson AGX Orin | LiDAR, radar, GNSS RTK, high-precision IMU |
| **Level 4** | University Kit | Educational package for teaching intelligent mobility |

> All hardware tiers are **Planned reference designs**. Open Car ships no hardware.

---

## ⚠️ Safety Notice

> **Open Car is an experimental initiative.** Read before any physical deployment.

- 🧪 **Research environments are preferred.** Use the platform for research, education,
  and experimentation.
- 🎮 **Simulators should be used extensively.** Validate in simulation (CARLA, Gazebo)
  before any physical test.
- 🚫 **Never use autonomous functionality on public roads** without proper validation,
  certification, legal authorization, and regulatory compliance.
- 🛡️ **Safety is mandatory.** Physical actuation over steering, braking, or acceleration
  must occur only in controlled, closed, supervised environments.
- 🧍 **Contributors are responsible for their implementations.** The project, its
  maintainers, and its contributors assume no liability for physical deployments.

See [`docs/AUTONOMY.md`](docs/AUTONOMY.md) for detailed safety considerations.

---

## 🤝 Contribution Guide

Open Car is **community-driven** — code, documentation, datasets, ideas, and reviews are
all welcome. Start with [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md):

1. Read the documentation in `docs/` and learn the architecture.
2. Browse open issues — look for `good first issue`.
3. Open an RFC for significant changes before implementing them.
4. Fork, branch with a descriptive name, and open a Pull Request.
5. Follow the coding and documentation standards; keep tests green.
6. Respect the Code of Conduct.

---

## 📚 Documentation

| Document | Purpose |
| --- | --- |
| [`docs/PROJECT_MANIFESTO.md`](docs/PROJECT_MANIFESTO.md) | Why Open Car exists and where it aspires to go. |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Short-, mid-, and long-term goals, milestones, dependencies. |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | High-level architecture, subsystems, data flow. |
| [`docs/HARDWARE.md`](docs/HARDWARE.md) | Hardware tiers, sensors, development kits. |
| [`docs/AUTONOMY.md`](docs/AUTONOMY.md) | Autonomous research stack and safety. |
| [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md) | Branching, PRs, coding and docs standards. |
| [`docs/GLOSSARY.md`](docs/GLOSSARY.md) | Key terms and concepts. |

---

## 📄 License

Open Car is distributed under the **Apache License 2.0**, chosen for its balance of
openness, patent protection, and compatibility with enterprise and research ecosystems.

---

## 📣 Community Invitation

> The future of mobility should not be closed.

If you believe vehicular intelligence should be an open, auditable common good — whether
you are a developer, researcher, mechanic, student, founder, or simply curious about the
future of transport — **this project is yours too.**

**Join. Build. Share.**

<div align="center">

### 🚗 Open Car — _The open operating layer for the future of mobility._

</div>
