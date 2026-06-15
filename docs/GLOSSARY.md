# Open Car — Glossary

Key terms and concepts used across Open Car documentation. Terms are listed
alphabetically.

### CAN Bus (Controller Area Network)
A robust vehicle bus standard that lets electronic control units (ECUs) communicate with
each other without a host computer. In Open Car, CAN Bus monitoring (🟡 Planned, Phase 2)
provides direct access to in-vehicle signals for telemetry and diagnostics.

### HD Maps (High-Definition Maps)
Highly detailed, centimeter-accurate maps that include lane geometry, road markings,
signs, and other features used by autonomous systems for localization and planning. Used
in the Localization subsystem (🔬 Experimental, Phase 4).

### LiDAR (Light Detection and Ranging)
A sensor that measures distance by illuminating a target with laser light and measuring
the reflection, producing precise 3D point clouds. Used in Perception and mapping
(🔬 Experimental, Phase 4; introduced at hardware Level 3).

### OBD-II (On-Board Diagnostics, version II)
A standardized interface present in most modern vehicles that exposes diagnostic data and
trouble codes. Open Car uses OBD-II ingestion (🟡 Planned, Phase 2) for diagnostics and
basic vehicle data, starting at hardware Level 1.

### ROS 2 (Robot Operating System 2)
An open-source middleware framework for building robotic and autonomous systems, providing
messaging, tooling, and conventions. A **conceptual inspiration** for Open Car's
middleware and autonomy design — Open Car claims no affiliation with ROS.

### Sensor Fusion
The process of combining data from multiple sensors (e.g., cameras, LiDAR, radar, IMU) to
produce a more accurate and reliable understanding of the environment than any single
sensor alone. Part of the Perception subsystem (🔬 Experimental, Phase 4).

### SLAM (Simultaneous Localization and Mapping)
A technique by which a system builds a map of an unknown environment while simultaneously
tracking its own location within it. Part of the Localization subsystem (🔬 Experimental,
Phase 4).

### Telemetry
The automated collection and transmission of measurements (location, speed, diagnostics,
sensor readings) from a vehicle to a remote system for monitoring and analysis. Central to
the Connected Mobility layer (🟡 Planned, Phase 2).

### Vehicle Passport
A portable, verifiable digital record of a vehicle's identity and history — maintenance,
diagnostics, service orders, parts, and warranty. The cornerstone deliverable of the
Open Car Platform (🟡 Planned, Phase 1).

### Workshop OS
The set of Open Car applications for independent workshops and service centers, covering
diagnostics tracking, service orders, maintenance records, and parts traceability. Part of
the Open Car Platform (🟡 Planned, Phase 1).

---

## Additional Terms

### ECU (Electronic Control Unit)
An embedded system that controls one or more electrical subsystems in a vehicle. ECUs
communicate over buses such as CAN.

### GNSS / RTK (Global Navigation Satellite System / Real-Time Kinematic)
GNSS provides satellite-based positioning; RTK is a correction technique that improves
accuracy to the centimeter level. Used in Localization (🔬 Experimental) and introduced at
hardware Level 3.

### IMU (Inertial Measurement Unit)
A sensor measuring acceleration and angular velocity, used for motion estimation and
odometry.

### SOTIF (Safety Of The Intended Functionality, ISO 21448)
A safety standard addressing hazards that arise from the intended functionality or its
performance limitations (as opposed to system faults). A **conceptual reference** for
Open Car's Safety by Design principle.

### ISO 26262
An international standard for functional safety of electrical and electronic systems in
production road vehicles. A **conceptual reference** for Open Car's safety approach.

### V2X (Vehicle-to-Everything)
Communication between a vehicle and any entity that may affect it — other vehicles (V2V),
infrastructure (V2I), pedestrians (V2P), and networks (V2N). Relevant to Connected Mobility
and the Open Mobility Ecosystem (🟡 Planned).

### MLOps (Machine Learning Operations)
Practices and tooling for reliably building, deploying, and maintaining machine learning
models. Part of the Machine Learning subsystem (🔬 Experimental, Phase 4).
