# Project 01 — EV Powertrain Design Studio

## Overview
Estimate road-load demand, acceleration capability, gradeability and energy use for a configurable electric vehicle.

## Features
- Responsive graphite / industrial-orange engineering dashboard.
- Live parameter controls and recalculated results.
- Engineering schematic / visualization panel.
- Results summary, governing equations and assumptions.
- CSV export and browser print-to-PDF.
- Runs locally in a modern browser; no installation or internet required.

## Model scope
EV: Fdrag=0.5ρCdAv²; Froll=Crr·mg; Pwheel=(Fdrag+Froll)v; Pelectrical=Pwheel/η. Range=usable battery/Wh per km. This is a steady-speed estimate, not a drive-cycle prediction.

## Governing relation
`Fdrag = ½ρCdAv²; Froll = Crr·mg; P = (Fdrag + Froll)v / η; Wh/km = P(kW)×1000 / speed(km/h).`

## Run
Open `index.html` in a modern browser. For best results, extract the full suite folder first so the shared `assets/` directory remains available. You can also serve the suite folder with any static file server.

## Verification checklist
1. Confirm all input values are in the stated units.
2. Change one input at a time and confirm the output trend is physically plausible.
3. Check limiting cases (zero load / low speed / near singular configuration as applicable).
4. Compare a selected case against a hand calculation or trusted reference.
5. Record model assumptions and version with any result you publish.

## Limitations
EV: Fdrag=0.5ρCdAv²; Froll=Crr·mg; Pwheel=(Fdrag+Froll)v; Pelectrical=Pwheel/η. Range=usable battery/Wh per km. This is a steady-speed estimate, not a drive-cycle prediction. This tool is an educational/preliminary model, not a certified design package. Validate with appropriate standards, detailed analysis and professional review before real-world use.
