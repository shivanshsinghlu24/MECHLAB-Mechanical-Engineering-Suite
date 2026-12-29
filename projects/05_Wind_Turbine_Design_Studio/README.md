# Project 05 — Wind Turbine Design Studio

## Overview
Estimate rotor power and speed across wind conditions and compare a simple aerodynamic operating point.

## Features
- Responsive graphite / industrial-orange engineering dashboard.
- Live parameter controls and recalculated results.
- Engineering schematic / visualization panel.
- Results summary, governing equations and assumptions.
- CSV export and browser print-to-PDF.
- Runs locally in a modern browser; no installation or internet required.

## Model scope
Actuator-disc power estimate with a user-selected Cp, drivetrain efficiency and rated-power cap. Rotor speed follows selected tip-speed ratio. Annual energy uses an assumed capacity factor, not a site-specific wind distribution.

## Governing relation
`Pwind=½ρAv³; Pelec=min(Cp·η·Pwind, Prated); RPM=TSR·v/R·60/(2π).`

## Run
Open `index.html` in a modern browser. For best results, extract the full suite folder first so the shared `assets/` directory remains available. You can also serve the suite folder with any static file server.

## Verification checklist
1. Confirm all input values are in the stated units.
2. Change one input at a time and confirm the output trend is physically plausible.
3. Check limiting cases (zero load / low speed / near singular configuration as applicable).
4. Compare a selected case against a hand calculation or trusted reference.
5. Record model assumptions and version with any result you publish.

## Limitations
Actuator-disc power estimate with a user-selected Cp, drivetrain efficiency and rated-power cap. Rotor speed follows selected tip-speed ratio. Annual energy uses an assumed capacity factor, not a site-specific wind distribution. This tool is an educational/preliminary model, not a certified design package. Validate with appropriate standards, detailed analysis and professional review before real-world use.
