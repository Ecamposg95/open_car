# Open Car — Autonomy

> **Status: 🔬 Experimental.** The autonomy stack is a research platform. Nothing here is
> certified for use on public roads. Everything described is a design target, validated
> **simulation-first**.

## Research Objectives

Open Car Autonomy is **Phase 4** of the roadmap. Its purpose is to **accelerate research
and democratize access to advanced mobility technologies** — not to compete with
established manufacturers. The approach is deliberately:

- **Educational** — a platform to learn how autonomous systems work.
- **Experimental** — a testbed for new ideas and architectures.
- **Scientific** — reproducible results, open data, rigorous method.
- **Collaborative** — built by and for a global community.

## Autonomous Stack Architecture

The stack follows the classic sense–plan–act pipeline, supported by simulation and
machine learning, and built as modular services on the Open Car Framework (see
[`ARCHITECTURE.md`](ARCHITECTURE.md)).

```
   ┌───────────────┐   ┌───────────────┐   ┌───────────────┐   ┌───────────────┐
   │  PERCEPTION   │──►│ LOCALIZATION  │──►│   PLANNING    │──►│    CONTROL    │
   └───────────────┘   └───────────────┘   └───────────────┘   └───────────────┘
          ▲                                                            │
          │                                                            ▼
   ┌───────────────┐                                          ┌───────────────┐
   │   SENSORS     │                                          │   ACTUATORS   │
   └───────────────┘                                          │ (controlled   │
                                                              │  envs only)   │
          ▲                                                   └───────────────┘
          │
   ┌───────────────────────────────────────────────────────────────────────────┐
   │   SIMULATION (CARLA · Gazebo)   +   MACHINE LEARNING (training · inference) │
   └───────────────────────────────────────────────────────────────────────────┘
```

### Perception  🔬
- Camera processing
- Object detection
- Lane detection
- Traffic sign recognition
- Sensor fusion
- LiDAR processing
- Radar processing

### Localization  🔬
- SLAM (Simultaneous Localization and Mapping)
- GNSS integration
- HD Maps
- RTK positioning
- Odometry

### Planning  🔬
- Route planning
- Motion planning
- Obstacle avoidance
- Behavioral planning

### Control  🔬
- Steering control
- Braking control
- Acceleration control
- Trajectory tracking

### Simulation  🔬
- CARLA integration
- Gazebo integration
- Synthetic scenarios
- Testing pipelines

### Machine Learning  🔬
- Training pipelines
- Dataset management
- MLOps
- Inference pipelines

## Recommended Simulation Environments

Simulation is the **primary** development and validation environment for the autonomy
stack:

- **CARLA** — high-fidelity urban driving simulation for perception, planning, and
  end-to-end scenario testing.
- **Gazebo** — robotics simulation for sensor models, dynamics, and control loops.
- **Synthetic scenarios & testing pipelines** — reproducible, automated scenario suites
  run in CI before any physical experiment.

## Safety Considerations

> Safety is mandatory. Read alongside the [Safety Notice](../README.md#-safety-notice).

- **Simulation-first.** Validate extensively in simulation before any physical test.
- **Research environments preferred.** Physical testing only in controlled, closed,
  supervised environments with qualified personnel.
- **Never on public roads** without proper validation, certification, legal
  authorization, and regulatory compliance.
- **Inspired by industry safety practice** — including the goals of **ISO 26262**
  (functional safety) and **SOTIF / ISO 21448** (safety of the intended functionality),
  with **redundancy** and **continuous validation** as design considerations.
- **Isolated safety-critical paths.** Control → actuation paths are isolated, support
  graceful degradation, and are disabled by default outside controlled environments.
- **Contributor responsibility.** Contributors are responsible for their own physical
  implementations; the project assumes no liability.

> The goal of this stack is knowledge, reproducibility, and access — not deployment.
