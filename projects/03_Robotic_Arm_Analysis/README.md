# Project 03 — Robotic Arm Analysis Lab

## Overview
Analyse a planar 2-link manipulator, end-effector position, reachability, singularity proximity and approximate joint torque.

## Features
- Responsive graphite / industrial-orange engineering dashboard.
- Live parameter controls and recalculated results.
- Engineering schematic / visualization panel.
- Results summary, governing equations and assumptions.
- CSV export and browser print-to-PDF.
- Runs locally in a modern browser; no installation or internet required.

## Model scope
Planar 2R arm with rigid links. The Jacobian determinant indicates singularity proximity. Static gravity torques use lumped link centre-of-mass assumptions and a point payload at the end effector.

## Governing relation
`x=L1cosθ1+L2cos(θ1+θ2); y=L1sinθ1+L2sin(θ1+θ2); det(J)=L1L2sinθ2.`

## Run
Open `index.html` in a modern browser. For best results, extract the full suite folder first so the shared `assets/` directory remains available. You can also serve the suite folder with any static file server.

## Verification checklist
1. Confirm all input values are in the stated units.
2. Change one input at a time and confirm the output trend is physically plausible.
3. Check limiting cases (zero load / low speed / near singular configuration as applicable).
4. Compare a selected case against a hand calculation or trusted reference.
5. Record model assumptions and version with any result you publish.

## Limitations
Planar 2R arm with rigid links. The Jacobian determinant indicates singularity proximity. Static gravity torques use lumped link centre-of-mass assumptions and a point payload at the end effector. This tool is an educational/preliminary model, not a certified design package. Validate with appropriate standards, detailed analysis and professional review before real-world use.
