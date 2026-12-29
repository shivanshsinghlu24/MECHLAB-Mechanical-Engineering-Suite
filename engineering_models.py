
"""MECHLAB reference equations. SI units unless function docstring says otherwise."""
import math

def ev_powertrain(mass_kg, speed_kmh, cd, area_m2, crr, motor_kw, battery_kwh, efficiency, rho=1.225):
    v=speed_kmh/3.6
    f_drag=0.5*rho*cd*area_m2*v*v
    f_roll=crr*mass_kg*9.81
    p_kw=(f_drag+f_roll)*v/(efficiency/100)/1000
    wh_km=p_kw*1000/speed_kmh if speed_kmh>0 else 0
    return {"road_load_power_kw":p_kw,"energy_wh_km":wh_km,"range_km":battery_kwh*1000/wh_km if wh_km else math.inf,"power_margin_kw":motor_kw-p_kw}

def otto_engine(bore_mm, stroke_mm, compression_ratio, rpm, gamma=1.4, heat_added_kj_kg=900, mechanical_efficiency=85):
    b=bore_mm/1000; s=stroke_mm/1000
    vd=math.pi*b*b*s/4
    eta=1-1/(compression_ratio**(gamma-1))
    t1=300; t2=t1*compression_ratio**(gamma-1); cv=718
    t3=t2+heat_added_kj_kg*1000/cv; t4=t3/compression_ratio**(gamma-1)
    work=cv*((t3-t2)-(t4-t1))
    imep=work*100000*compression_ratio/(287*t1*(compression_ratio-1))
    ip_kw=imep*vd*rpm/120/1000
    bp_kw=ip_kw*mechanical_efficiency/100
    torque=bp_kw*1000/(2*math.pi*rpm/60) if rpm else 0
    return {"displacement_cc":vd*1e6,"otto_efficiency_pct":eta*100,"imep_pa":imep,"brake_power_kw":bp_kw,"brake_torque_nm":torque}

def planar_2r(l1_m,l2_m,theta1_deg,theta2_deg):
    a=math.radians(theta1_deg); b=math.radians(theta2_deg)
    x=l1_m*math.cos(a)+l2_m*math.cos(a+b)
    y=l1_m*math.sin(a)+l2_m*math.sin(a+b)
    return {"x_m":x,"y_m":y,"reach_m":math.hypot(x,y),"jacobian_det_m2":l1_m*l2_m*math.sin(b)}

def scissor_lift(payload_kg,moving_mass_kg,height_m,arm_length_m,cylinder_bore_mm,efficiency_pct,load_factor=1.5):
    if not 0 < height_m < arm_length_m: raise ValueError("height must be between zero and arm length")
    theta=math.asin(height_m/arm_length_m)
    weight=(payload_kg+moving_mass_kg)*9.81
    force=weight/(2*math.tan(theta))*load_factor/(efficiency_pct/100)
    area=math.pi*(cylinder_bore_mm/1000)**2/4
    return {"link_angle_deg":math.degrees(theta),"actuator_force_n":force,"hydraulic_pressure_pa":force/area}

def wind_turbine(wind_ms,diameter_m,cp,efficiency_pct,tsr,rated_kw,capacity_factor_pct,rho=1.225):
    area=math.pi*diameter_m**2/4
    p_wind=0.5*rho*area*wind_ms**3/1000
    p_elec=min(p_wind*cp*efficiency_pct/100,rated_kw)
    omega=tsr*wind_ms/(diameter_m/2)
    rpm=omega*60/(2*math.pi)
    return {"available_wind_kw":p_wind,"electrical_kw":p_elec,"rotor_rpm":rpm,"annual_energy_mwh":p_elec*8760*capacity_factor_pct/100/1000}

def solid_shaft_torsion(torque_nm,diameter_mm):
    d=diameter_mm
    j=math.pi*d**4/32
    tau=torque_nm*1000*(d/2)/j
    return {"polar_moment_mm4":j,"shear_stress_mpa":tau}
