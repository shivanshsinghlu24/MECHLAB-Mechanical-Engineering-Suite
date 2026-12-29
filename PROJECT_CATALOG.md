# MECHLAB Project Catalog

## 01. EV Powertrain Design Studio
Estimate road-load demand, acceleration capability, gradeability and energy use for a configurable electric vehicle.

**Model:** EV: Fdrag=0.5ρCdAv²; Froll=Crr·mg; Pwheel=(Fdrag+Froll)v; Pelectrical=Pwheel/η. Range=usable battery/Wh per km. This is a steady-speed estimate, not a drive-cycle prediction.

## 02. IC Engine Digital Twin
Explore piston motion and ideal Otto-cycle performance using a configurable single-cylinder engine.

**Model:** Single-cylinder, four-stroke, air-standard Otto cycle. Slider-crank displacement uses exact geometric kinematics. Indicated work is estimated from the ideal cycle and converted to power at the selected speed.

## 03. Robotic Arm Analysis Lab
Analyse a planar 2-link manipulator, end-effector position, reachability, singularity proximity and approximate joint torque.

**Model:** Planar 2R arm with rigid links. The Jacobian determinant indicates singularity proximity. Static gravity torques use lumped link centre-of-mass assumptions and a point payload at the end effector.

## 04. Hydraulic Scissor Lift Designer
Perform a preliminary single-stage scissor-lift sizing study and inspect the actuator force sensitivity to lift angle.

**Model:** Preliminary one-stage idealized scissor geometry. The actuator force uses a simplified symmetric linkage relation F≈W/(2tanθ), then applies design load factor and efficiency. Buckling/stability are only screening estimates and require detailed geometry and code-based design.

## 05. Wind Turbine Design Studio
Estimate rotor power and speed across wind conditions and compare a simple aerodynamic operating point.

**Model:** Actuator-disc power estimate with a user-selected Cp, drivetrain efficiency and rated-power cap. Rotor speed follows selected tip-speed ratio. Annual energy uses an assumed capacity factor, not a site-specific wind distribution.

## 06. Mechanical Engineering Toolkit
A multi-domain calculator workspace for common preliminary mechanical engineering checks.

**Model:** Five selectable educational calculators: axial stress/elongation, solid shaft torsion, pipe flow, Carnot efficiency and simple gear ratio. Units and assumptions are shown in each mode.
