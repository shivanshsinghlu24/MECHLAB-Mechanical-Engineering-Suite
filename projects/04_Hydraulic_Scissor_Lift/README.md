# Project 04 — Hydraulic Scissor Lift Designer

## Overview
Perform a preliminary single-stage scissor-lift sizing study and inspect the actuator force sensitivity to lift angle.

## Features
- Responsive graphite / industrial-orange engineering dashboard.
- Live parameter controls and recalculated results.
- Engineering schematic / visualization panel.
- Results summary, governing equations and assumptions.
- CSV export and browser print-to-PDF.
- Runs locally in a modern browser; no installation or internet required.

## Model scope
Preliminary one-stage idealized scissor geometry. The actuator force uses a simplified symmetric linkage relation F≈W/(2tanθ), then applies design load factor and efficiency. Buckling/stability are only screening estimates and require detailed geometry and code-based design.

## Governing relation
`θ=sin⁻¹(h/L); Fact≈W/(2tanθ)×load factor/η; p=F/A.`

## Run
Open `index.html` in a modern browser. For best results, extract the full suite folder first so the shared `assets/` directory remains available. You can also serve the suite folder with any static file server.

## Verification checklist
1. Confirm all input values are in the stated units.
2. Change one input at a time and confirm the output trend is physically plausible.
3. Check limiting cases (zero load / low speed / near singular configuration as applicable).
4. Compare a selected case against a hand calculation or trusted reference.
5. Record model assumptions and version with any result you publish.

## Limitations
Preliminary one-stage idealized scissor geometry. The actuator force uses a simplified symmetric linkage relation F≈W/(2tanθ), then applies design load factor and efficiency. Buckling/stability are only screening estimates and require detailed geometry and code-based design. This tool is an educational/preliminary model, not a certified design package. Validate with appropriate standards, detailed analysis and professional review before real-world use.
