# Project 02 — IC Engine Digital Twin

## Overview
Explore piston motion and ideal Otto-cycle performance using a configurable single-cylinder engine.

## Features
- Responsive graphite / industrial-orange engineering dashboard.
- Live parameter controls and recalculated results.
- Engineering schematic / visualization panel.
- Results summary, governing equations and assumptions.
- CSV export and browser print-to-PDF.
- Runs locally in a modern browser; no installation or internet required.

## Model scope
Single-cylinder, four-stroke, air-standard Otto cycle. Slider-crank displacement uses exact geometric kinematics. Indicated work is estimated from the ideal cycle and converted to power at the selected speed.

## Governing relation
`ηOtto = 1 − 1/r^(γ−1); Vd = πB²S/4; cycle rate = RPM/120 (four-stroke).`

## Run
Open `index.html` in a modern browser. For best results, extract the full suite folder first so the shared `assets/` directory remains available. You can also serve the suite folder with any static file server.

## Verification checklist
1. Confirm all input values are in the stated units.
2. Change one input at a time and confirm the output trend is physically plausible.
3. Check limiting cases (zero load / low speed / near singular configuration as applicable).
4. Compare a selected case against a hand calculation or trusted reference.
5. Record model assumptions and version with any result you publish.

## Limitations
Single-cylinder, four-stroke, air-standard Otto cycle. Slider-crank displacement uses exact geometric kinematics. Indicated work is estimated from the ideal cycle and converted to power at the selected speed. This tool is an educational/preliminary model, not a certified design package. Validate with appropriate standards, detailed analysis and professional review before real-world use.
