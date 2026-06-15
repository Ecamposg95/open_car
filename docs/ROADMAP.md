# Open Car — Roadmap

This roadmap describes the intended evolution of Open Car. Every item is labeled by
maturity: **✅ Current State**, **🟡 Planned**, or **🔬 Experimental**. The project is
currently in its **foundational stage**; the only Current State artifacts are the
foundational documents in this repository.

---

## Phase Overview

```
Phase 1          Phase 2            Phase 3            Phase 4              Phase 5
─────────────────────────────────────────────────────────────────────────────────────
Open Car     →   Connected      →  Open Car       →   Open Car        →   Open Mobility
Platform         Mobility          Framework          Autonomy            Ecosystem
─────────────────────────────────────────────────────────────────────────────────────
Vehicle &        Connectivity      Open middleware    Autonomous          Global open
maintenance      and telemetry     and SDKs           research stack      community
digitization
🟡 Planned       🟡 Planned         🟡 Planned          🔬 Experimental      🟡 Planned
```

---

## Short-Term Goals (Foundational)

> **Status: ✅ Current State / in progress**

- ✅ Establish project vision, mission, and philosophy.
- ✅ Publish foundational documentation suite (`README`, `docs/`).
- 🟡 Define governance model and Code of Conduct.
- 🟡 Specify the Vehicle Passport data model (Phase 1 cornerstone).
- 🟡 Stand up repository structure, CI, and contribution workflow.
- 🟡 Define open API and data-format conventions.

## Mid-Term Goals

> **Status: 🟡 Planned**

- Phase 1 reference implementation: Vehicle Passport, Vehicle History, Workshop OS core.
- Phase 2 connectivity prototypes: OBD-II and CAN Bus ingestion on the Level 1 dev kit.
- Reference telemetry pipeline and remote diagnostics prototype.
- SDK alpha and plugin system design (Phase 3 groundwork).

## Long-Term Goals

> **Status: 🟡 Planned / 🔬 Experimental**

- Phase 3 Open Car Framework: stable middleware, Vehicle APIs, service discovery.
- Phase 4 Open Car Autonomy: perception, localization, planning, control, validated in
  simulation first.
- Phase 5 Open Mobility Ecosystem: federation with universities, labs, and partners.
- Candidacy for stewardship under a neutral open-source foundation.

---

## Phase 1 — Open Car Platform  🟡 Planned

**Objective:** Digitize and standardize the operational layer of vehicle ownership and
maintenance.

**Modules:** Vehicle Passport · Vehicle History · Workshop OS · Maintenance Records ·
Diagnostics Tracking · Service Orders · Parts Traceability · Warranty Tracking · Fleet
Management · Customer Portal.

**Primary users:** independent workshops, service centers, fleet operators, vehicle
owners.

**Key milestones**
- M1.1 — Vehicle Passport schema specified and documented.
- M1.2 — Workshop OS core (service orders + maintenance records) reference implementation.
- M1.3 — Parts traceability and warranty tracking.
- M1.4 — Fleet management and customer portal.

## Phase 2 — Connected Mobility  🟡 Planned

**Objective:** Enable vehicle connectivity and telemetry.

**Capabilities:** OBD-II integration · CAN Bus monitoring · GPS integration · vehicle
telemetry · driver behavior analysis · remote diagnostics · real-time alerts.

**Key milestones**
- M2.1 — OBD-II ingestion on Level 1 dev kit.
- M2.2 — CAN Bus monitoring and decoding.
- M2.3 — Telemetry pipeline with GPS and real-time alerts.
- M2.4 — Remote diagnostics and driver behavior analysis.

## Phase 3 — Open Car Framework  🟡 Planned

**Objective:** Create an open middleware layer for automotive applications.

**Capabilities:** event-driven architecture · Vehicle APIs · SDKs · plugin system ·
service discovery · modular applications.

**Key milestones**
- M3.1 — Event-driven middleware design and reference implementation.
- M3.2 — Vehicle API specification and SDK alpha.
- M3.3 — Plugin system and service discovery.

## Phase 4 — Open Car Autonomy  🔬 Experimental

**Objective:** Develop an open research platform for autonomous systems. **Validated in
simulation first; physical use only in controlled environments.**

**Modules:** Perception · Localization · Planning · Control · Simulation · Machine
Learning. See [`AUTONOMY.md`](AUTONOMY.md) for the detailed stack.

**Key milestones**
- M4.1 — Simulation integration (CARLA, Gazebo) and testing pipelines.
- M4.2 — Perception baseline (object/lane detection, sensor fusion).
- M4.3 — Localization baseline (SLAM, GNSS/RTK, odometry).
- M4.4 — Planning and control baselines, exercised end-to-end in simulation.

## Phase 5 — Open Mobility Ecosystem  🟡 Planned

**Objective:** Foster a global community around open mobility.

**Participants:** universities · research laboratories · developers · automotive startups
· makers · government institutions · industry partners.

**Key milestones**
- M5.1 — Open governance model and contributor federation.
- M5.2 — Partner and university program.
- M5.3 — Shared open datasets and benchmarks.

---

## Dependencies

Phases are incremental and build on one another:

```
Phase 1  ──►  Phase 2  ──►  Phase 3  ──►  Phase 4  ──►  Phase 5
(data &       (live          (middleware    (autonomy      (ecosystem
 records)      vehicle        & SDKs that     consumes       built on the
               data)          unify them)     the framework) open platform)
```

- **Phase 2** depends on the data models and standards established in **Phase 1**.
- **Phase 3** unifies Phases 1–2 behind a stable middleware and APIs.
- **Phase 4** is built as modular applications on top of the **Phase 3** framework and
  relies on the simulation tooling defined early in the phase.
- **Phase 5** depends on a stable framework, open governance, and shared datasets.

> Timelines are intentionally omitted at this stage. Milestones are ordered by dependency,
> not by date, and will be scheduled as the community and contributor base grow.
