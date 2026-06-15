# Open Car — Hardware Strategy

> **Status: 🟡 Planned reference designs.** Open Car ships no hardware. These tiers are
> recommended reference architectures to make experimentation reproducible and
> affordable. Specific components are examples, not endorsements or requirements.

## Philosophy

Hardware reference tiers exist so that contributors, students, and researchers can
reproduce results on comparable setups, scaling from an affordable desktop kit to a full
research vehicle. Each tier is a **superset** of the previous one in capability.

## Hardware Tiers

### Level 1 — Development Kit
**Goal:** entry-level experimentation with connectivity and basic perception.

| Component | Reference example | Purpose |
| --- | --- | --- |
| Compute | Raspberry Pi 5 | Runs the dev stack and ingestion pipelines. |
| Vehicle interface | OBD-II adapter | Read diagnostics and basic vehicle data. |
| Positioning | GPS module | Location and basic odometry. |
| Motion | IMU | Acceleration and orientation. |
| Vision | Camera module | Image capture for perception experiments. |

**Targets:** Phase 1 and early Phase 2 work — telemetry ingestion, diagnostics, the
Vehicle Passport, and introductory perception in simulation or on a bench.

### Level 2 — Advanced Development Kit
**Goal:** richer perception and real bus access.

| Component | Reference example | Purpose |
| --- | --- | --- |
| Compute | NVIDIA Jetson Orin Nano | Accelerated inference for perception. |
| Vision | Multiple cameras | Multi-view perception, basic fusion. |
| Vehicle interface | CAN interface | Direct CAN Bus monitoring. |
| Sensors | Additional sensors | Extend perception and telemetry. |

**Targets:** Phase 2 connectivity at scale and Phase 4 perception baselines.

### Level 3 — Research Vehicle
**Goal:** full autonomy research in controlled environments.

| Component | Reference example | Purpose |
| --- | --- | --- |
| Compute | NVIDIA Jetson AGX Orin | High-throughput perception and planning. |
| Ranging | LiDAR | 3D perception and mapping. |
| Detection | Radar | Velocity and all-weather detection. |
| Positioning | GNSS RTK | Centimeter-level localization. |
| Motion | High-precision IMU | Accurate odometry and state estimation. |

**Targets:** Phase 4 localization, planning, and control — exercised in simulation first,
then in controlled, closed, supervised environments only.

### Level 4 — University Kit
**Goal:** an educational package for teaching intelligent mobility concepts.

A curated bundle (typically based on Level 1 or Level 2) packaged with curriculum,
guided labs, and reproducible exercises that map directly to the autonomy stack
subsystems. Designed for classrooms, student teams, and makerspaces.

## Supported Sensors (reference)

| Sensor | Role | Tier introduced |
| --- | --- | --- |
| Camera (mono/stereo) | Vision-based perception | L1 / L2 |
| IMU | Motion and orientation | L1 / L3 (high precision) |
| GPS / GNSS RTK | Positioning and localization | L1 / L3 |
| OBD-II adapter | Vehicle diagnostics | L1 |
| CAN interface | Bus monitoring | L2 |
| LiDAR | 3D ranging and mapping | L3 |
| Radar | Velocity and all-weather detection | L3 |

## Recommended Development Kits

- **Start at Level 1** for connectivity, telemetry, and Phase 1 platform work.
- **Move to Level 2** when accelerated perception or real CAN access is required.
- **Use Level 3** only for autonomy research in controlled environments.
- **Use Level 4** for teaching and structured learning.

## Future Hardware Directions

> **Status: 🟡 Planned / exploratory.**

- Reference designs for redundant, safety-oriented compute (aligned with Safety by Design).
- V2X communication modules for Connected Mobility and smart-city integration.
- Standardized sensor mounting and calibration references for reproducibility.
- Hardware-in-the-loop (HIL) rigs that bridge simulation and physical testing.

> All physical deployments must follow the [Safety Notice](../README.md#-safety-notice)
> and the safety considerations in [`AUTONOMY.md`](AUTONOMY.md).
