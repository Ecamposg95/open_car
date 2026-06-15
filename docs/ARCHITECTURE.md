# Open Car — Architecture

> **Status:** This document describes the **target architecture**. It is a design
> reference (🟡 Planned / 🔬 Experimental), not a description of implemented code. The
> repository is currently in its foundational stage.

## Design Goals

The architecture is shaped by the project philosophy:

- **Modular** — every subsystem is decoupled and replaceable.
- **Interoperable** — subsystems communicate through well-defined, open interfaces.
- **Layered** — higher layers depend on lower ones through stable contracts only.
- **Incrementally adoptable** — each layer is useful on its own.
- **Safety-aware** — safety-critical paths are isolated and validated independently.

## High-Level Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│  L5  APPLICATIONS & SDK                                            │
│      Workshop apps · Fleet dashboards · Research tools · 3rd party │
├──────────────────────────────────────────────────────────────────┤
│  L4  AUTONOMY STACK  🔬                                            │
│      Perception → Localization → Planning → Control                │
│      (+ Simulation · Machine Learning)                             │
├──────────────────────────────────────────────────────────────────┤
│  L3  OPEN CAR FRAMEWORK  🟡                                        │
│      Event bus · Vehicle APIs · Service discovery · Plugin system  │
├──────────────────────────────────────────────────────────────────┤
│  L2  CONNECTED MOBILITY LAYER  🟡                                  │
│      Telemetry · OBD-II · CAN Bus · GPS/GNSS · IoT sensors · V2X   │
├──────────────────────────────────────────────────────────────────┤
│  L1  VEHICLE CORE / HARDWARE ABSTRACTION                           │
│      Sensor drivers · Actuator interfaces · ECU & bus access       │
└──────────────────────────────────────────────────────────────────┘
```

## Major Subsystems

### L1 — Vehicle Core / Hardware Abstraction
Provides a uniform abstraction over physical interfaces: sensor drivers, actuator
interfaces, ECU access, and bus connectivity. Insulates higher layers from
hardware-specific detail and underpins the hardware tiers in
[`HARDWARE.md`](HARDWARE.md).

### L2 — Connected Mobility Layer  🟡 Planned
Acquires, normalizes, and transmits vehicle data: OBD-II, CAN Bus monitoring, GPS/GNSS,
IoT sensors, and V2X. Produces the telemetry streams consumed by diagnostics, alerts, and
analytics.

### L3 — Open Car Framework  🟡 Planned
The middleware that unifies everything above L2: an event-driven bus, Vehicle APIs,
service discovery, and a plugin system. This is the integration backbone — applications
and the autonomy stack are built as modular services on top of it.

### L4 — Autonomy Stack  🔬 Experimental
A research stack composed of Perception, Localization, Planning, and Control, supported by
Simulation and Machine Learning. Detailed in [`AUTONOMY.md`](AUTONOMY.md). Consumes
framework services and runs **simulation-first**.

### L5 — Applications & SDK
End-user and developer surface: Workshop OS applications, fleet dashboards, research
tooling, the customer portal, and third-party applications built via the SDK.

## Data Flow

A representative end-to-end flow (target design):

```
   Sensors / ECUs / Buses
            │  (raw signals)
            ▼
   L1  Hardware Abstraction ──► normalized device data
            │
            ▼
   L2  Connected Mobility ────► telemetry, diagnostics, location streams
            │
            ▼
   L3  Open Car Framework ────► events published on the bus; services subscribe
            │                         │
            │                         └──► L5 Applications (dashboards, Workshop OS)
            ▼
   L4  Autonomy Stack (sim-first)
        Perception ─► Localization ─► Planning ─► Control
            │
            ▼
   Actuator commands ──► (controlled environments only) ──► L1 actuator interfaces
```

- **Upward flow:** physical signals are normalized at L1, enriched into telemetry at L2,
  and published as events at L3 for any subscriber.
- **Downward flow:** control decisions descend to actuator interfaces — gated by safety
  policy and permitted only in controlled environments.

## Integration Points

- **Vehicle APIs (L3):** the primary contract for applications and third-party plugins.
- **Event bus (L3):** asynchronous, event-driven integration between services.
- **SDK (L5):** language bindings and client libraries over the Vehicle APIs.
- **Simulation interfaces (L4):** CARLA and Gazebo integration for testing pipelines.
- **External systems:** connectors (`integrations/`) bridge to third-party platforms.

## Module Responsibilities

| Module (proposed) | Layer | Responsibility |
| --- | --- | --- |
| `vehicle-core/` | L1 | Hardware abstraction, sensor/actuator interfaces, ECU & bus access. |
| `telemetry/` | L2 | Connectivity, telemetry capture, diagnostics, alerts. |
| `workshop-os/` | L5 | Workshop operations: diagnostics, service orders, parts. |
| `autonomy/` | L4 | Perception, localization, planning, control, simulation. |
| `ai/` | L4 | Training, inference, MLOps. |
| `datasets/` | L4 | Open datasets, labeling and curation tooling. |
| `sdk/` | L5 | Client libraries and language bindings over Vehicle APIs. |
| `integrations/` | L3/L5 | Connectors to external platforms. |
| `infrastructure/` | cross-cutting | Deployment, orchestration, CI/CD. |
| `examples/` | cross-cutting | Reproducible reference projects. |

## Safety Architecture

Safety-critical control paths (L4 → L1 actuation) are designed to be **isolated** from
non-critical paths, support **graceful degradation**, and remain **disabled by default**
outside controlled environments. See the safety considerations in
[`AUTONOMY.md`](AUTONOMY.md) and the Safety Notice in the [README](../README.md).
