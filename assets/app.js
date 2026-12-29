
const P=window.PROJECT, $=s=>document.querySelector(s);
const fmt=(x,n=2)=>Number.isFinite(x)?x.toLocaleString(undefined,{maximumFractionDigits:n,minimumFractionDigits:n}):"—";
const defs=P.inputs;

function buildInputs(){
 const box=$("#fields"); box.innerHTML="";
 defs.forEach(d=>{
  const [key,label,unit,val,min,max,step]=d;
  const f=document.createElement("div");f.className="field";
  if(key==="module"){
   f.innerHTML=`<label><span>${label}</span><b>SELECT</b></label><select id="${key}"><option value="0">Strength of materials</option><option value="1">Shaft torsion</option><option value="2">Pipe flow</option><option value="3">Carnot cycle</option><option value="4">Gear train</option></select>`;
  }else{
   f.innerHTML=`<label for="${key}"><span>${label} <small>(${unit})</small></span><b id="${key}v">${val}</b></label><input id="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"><div class="hint">Range ${min} – ${max} ${unit}</div>`;
  }
  box.appendChild(f);
 });
 defs.forEach(d=>{const el=$("#"+d[0]);if(el){el.addEventListener("input",()=>{const v=$("#"+d[0]+"v");if(v)v.textContent=el.value;run();});el.addEventListener("change",run);}});
}

function vals(){let v={};defs.forEach(d=>{let e=$("#"+d[0]);v[d[0]]=e?(e.tagName==="SELECT"?Number(e.value):Number(e.value)):d[3];});return v;}

function calc(v){
 if(P.id==="01"){
  let speed=v.speed/3.6, fdrag=.5*v.rho*v.cd*v.area*speed*speed, froll=v.crr*v.mass*9.81, p=(fdrag+froll)*speed/(v.eff/100)/1000;
  let whkm=p*1000/v.speed, range=v.battery*1000/whkm, margin=v.motor-p;
  return {metrics:[[p,"kW","Road-load power"],[whkm,"Wh/km","Energy use"],[range,"km","Estimated range"],[margin,"kW","Power margin"]],rows:[["Aerodynamic drag",fmt(fdrag)+" N"],["Rolling resistance",fmt(froll)+" N"],["Total road load",fmt(fdrag+froll)+" N"],["Electrical demand",fmt(p)+" kW"]],formula:"Fdrag = ½ρCdAv²; Froll = Crr·mg; P = (Fdrag + Froll)v / η",notes:"Steady-speed estimate on level road. Does not include transient acceleration, auxiliaries, temperature effects or battery ageing."};
 }

 if(P.id==="02"){
  let B=v.bore/1000,S=v.stroke/1000,Vd=Math.PI*B*B/4*S, r=v.cr, gamma=v.gamma, eta=1-1/Math.pow(r,gamma-1);
  let T1=300,T2=T1*Math.pow(r,gamma-1),cv=718,q=v.qin*1000,T3=T2+q/cv,T4=T3/Math.pow(r,gamma-1);
  let w=cv*((T3-T2)-(T4-T1)), imep=w*(Vd/(r-1))/Vd, ip=imep*Vd*v.rpm/120/1000, bp=ip*v.mech/100, torque=bp*1000/(2*Math.PI*v.rpm/60);
  return {metrics:[[Vd*1e6,"cc","Displacement"],[eta*100,"%","Otto efficiency"],[bp,"kW","Brake power"],[torque,"Nm","Brake torque"]],rows:[["Clearance volume",fmt(Vd/(r-1)*1e6)+" cc"],["Mean piston speed",fmt(2*(v.stroke/1000)*v.rpm/60)+" m/s"],["Indicated power",fmt(ip)+" kW"],["Ideal-cycle IMEP",fmt(imep/1000)+" kPa"]],formula:"ηOtto = 1 − 1/r^(γ−1); Vd = πB²S/4; four-stroke cycles/s = RPM/120",notes:"Air-standard ideal cycle with simplified intake state and constant specific heats. Not a calibrated real-engine or dynamometer prediction."};
 }

 if(P.id==="03"){
  let a=v.t1*Math.PI/180,b=v.t2*Math.PI/180,L1=v.l1,L2=v.l2;
  let x=L1*Math.cos(a)+L2*Math.cos(a+b),y=L1*Math.sin(a)+L2*Math.sin(a+b),reach=Math.hypot(x,y),det=L1*L2*Math.sin(b);
  let tau2=v.g*(v.payload*L2*Math.cos(a+b)+v.m2*(L2/2)*Math.cos(a+b));
  let tau1=v.g*((v.payload*L2+v.m2*L2/2)*Math.cos(a+b)+v.m1*(L1/2)*Math.cos(a));
  return {metrics:[[x,"m","End-effector X"],[y,"m","End-effector Y"],[reach,"m","Reach radius"],[Math.abs(det),"m²","Singularity index"]],rows:[["Joint 1 gravity torque",fmt(tau1)+" Nm"],["Joint 2 gravity torque",fmt(tau2)+" Nm"],["Maximum reach",fmt(L1+L2)+" m"],["Minimum reach",fmt(Math.abs(L1-L2))+" m"]],formula:"x=L1cosθ1+L2cos(θ1+θ2); y=L1sinθ1+L2sin(θ1+θ2); det(J)=L1L2sinθ2",notes:"Static planar 2R model. Link masses are lumped at their centres; no inertia, friction, motor dynamics or collision model.",robot:{L1,L2,a,b,x,y}};
 }

 if(P.id==="04"){
  let h=Math.min(v.height,v.arm*.999),theta=Math.asin(h/v.arm),W=(v.load+v.platform)*9.81,eff=v.eff/100,fac=v.safety;
  let force=W/(2*Math.tan(theta))*fac/eff,area=Math.PI*Math.pow(v.bore/1000,2)/4,pressure=force/area/1e6;
  let A=.0004, I=Math.pow(.04,4)/12, E=200e9, Le=v.arm, Pcr=Math.PI**2*E*I/(Le*Le), fos=Pcr/(W*fac/2);
  return {metrics:[[theta*180/Math.PI,"deg","Link angle"],[force/1000,"kN","Actuator force"],[pressure,"MPa","Hydraulic pressure"],[fos,"—","Buckling screen FoS"]],rows:[["Moving weight",fmt(W/1000)+" kN"],["Cylinder area",fmt(area*1e4)+" cm²"],["Ideal horizontal span",fmt(Math.sqrt(v.arm*v.arm-h*h))+" m"],["Applied load factor",fmt(fac)+" ×"]],formula:"θ=sin⁻¹(h/L); Fact≈W/(2tanθ)×load factor/η; p=F/A",notes:"Preliminary idealized one-stage linkage. Buckling screen assumes a notional 40×40 mm solid square steel link and pinned ends; replace with actual section, pin, weld, base and stability design."};
 }

 if(P.id==="05"){
  let A=Math.PI*v.diameter*v.diameter/4,Pw=.5*v.rho*A*Math.pow(v.wind,3)/1000,Pe=Math.min(Pw*v.cp*v.eta/100,v.rated),omega=v.tsr*v.wind/(v.diameter/2),rpm=omega*60/(2*Math.PI),torque=Pe*1000/omega,annual=Pe*1000*8760*v.cf/100;
  return {metrics:[[Pw,"kW","Available wind power"],[Pe,"kW","Electrical output"],[rpm,"rpm","Rotor speed"],[annual/1000,"MWh/yr","Annual energy"]],rows:[["Swept area",fmt(A)+" m²"],["Rotor torque",fmt(torque)+" Nm"],["Power coefficient",fmt(v.cp*100)+" %"],["Rated power cap",fmt(v.rated)+" kW"]],formula:"Pwind=½ρAv³; Pelec=min(Cp·η·Pwind, Prated); RPM=TSR·v/R·60/(2π)",notes:"Annual energy uses a user-entered capacity factor. Cp is user-selected and capped by Betz limit in the input range; no site wind distribution or BEM blade model is included."};
 }

 if(P.id==="06"){
  let module=v.module,A=v.a,B=v.b,C=v.c,D=v.d,metrics,rows,formula,notes;
  if(module===0){let stress=A/B,elong=A*C/(B*D*1000);metrics=[[stress,"MPa","Axial stress"],[elong,"mm","Elongation"],[D,"mm²","Area input"],[stress>250?"Review":"Within sample limit","—","250 MPa screen"]];rows=[["Force",fmt(A)+" N"],["Area",fmt(B)+" mm²"],["Length",fmt(C)+" m"],["Young's modulus",fmt(D)+" GPa (enter GPa)"]];formula:"σ=F/A; δ=FL/(AE) (unit conversion required)";notes="For elongation, inputs: A=force N, B=area mm², C=length mm, D=E MPa. Stress result is N/mm² = MPa.";}
  if(module===1){let torque=A,diam=B,J=Math.PI*Math.pow(diam,4)/32,tau=torque*1000*(diam/2)/J;metrics=[[tau,"MPa","Torsional shear"],[J,"mm⁴","Polar moment"],[torque,"Nm","Input torque"],[diam,"mm","Shaft diameter"]];rows=[["Torque",fmt(torque)+" Nm"],["Diameter",fmt(diam)+" mm"],["Polar moment",fmt(J)+" mm⁴"],["Outer radius",fmt(diam/2)+" mm"]];formula:"τ=Tr/J; J=πd⁴/32";notes="Solid circular shaft, pure torsion; excludes stress concentrations, fatigue, keyways and combined loading.";}
  if(module===2){let dia=B/1000,area=Math.PI*dia*dia/4,vel=A/area,Re=vel*dia/(D*1e-6),f=.3164/Math.pow(Re,.25),dp=f*(C/dia)*1000*vel*vel/2;metrics=[[vel,"m/s","Mean velocity"],[Re,"—","Reynolds number"],[dp/1000,"kPa","Pressure drop"],[f,"—","Darcy friction factor"]];rows=[["Flow rate",fmt(A)+" m³/s"],["Pipe diameter",fmt(B)+" mm"],["Pipe length",fmt(C)+" m"],["Fluid kinematic viscosity",fmt(D)+" ×10⁻⁶ m²/s"]];formula:"V=Q/A; Re=VD/ν; Δp=f(L/D)(ρV²/2)";notes:"Water-like density 1000 kg/m³ and Blasius friction estimate; turbulent smooth-pipe approximation only. Q in m³/s, diameter mm, length m, ν in 10⁻⁶ m²/s.";}
  if(module===3){let eta=1-B/A;metrics=[[eta*100,"%","Carnot efficiency"],[A,"K","Hot reservoir"],[B,"K","Cold reservoir"],[1-eta,"—","Rejected heat fraction"]];rows=[["Hot temperature",fmt(A)+" K"],["Cold temperature",fmt(B)+" K"],["Temperature difference",fmt(A-B)+" K"],["Ideal limit",fmt(eta*100)+" %"]];formula:"ηCarnot=1−Tc/Th (absolute temperatures in kelvin)";notes="Reversible upper-bound efficiency; real cycle efficiency is lower.";}
  if(module===4){let ratio=C/B,out=A/ratio;metrics=[[ratio,"—","Gear ratio"],[out,"rpm","Output speed"],[D*ratio,"Nm","Output torque"],[A,"rpm","Input speed"]];rows=[["Input speed",fmt(A)+" rpm"],["Driver teeth",fmt(B)],["Driven teeth",fmt(C)],["Input torque",fmt(D)+" Nm"]];formula:"i=Zdriven/Zdriver; nout=nin/i";notes="Simple external gear pair; neglects losses, backlash, tooth strength and geometry checks.";}
  return {metrics,rows,formula,notes};
 }
}

function draw(){
 const c=$("#plot"),ctx=c.getContext("2d"),w=c.width=c.clientWidth*devicePixelRatio,h=260*devicePixelRatio;ctx.scale(devicePixelRatio,devicePixelRatio);let W=c.clientWidth,H=260;
 ctx.fillStyle="#0b1520";ctx.fillRect(0,0,W,H);ctx.strokeStyle="#1e3448";ctx.lineWidth=1;
 for(let x=20;x<W;x+=35){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y=20;y<H;y+=35){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
 ctx.fillStyle="#8da5b9";ctx.font="10px sans-serif";ctx.fillText(P.id==="03"?"PLANAR ARM CONFIGURATION":"ENGINEERING MODEL VIEW",14,17);
 if(P.id==="03"){let v=vals(),r=calc(v).robot,scale=Math.min((W-50)/(r.L1+r.L2), (H-50)/(r.L1+r.L2))*0.85,ox=W/2,oy=H*.78,x1=ox+r.L1*Math.cos(r.a)*scale,y1=oy-r.L1*Math.sin(r.a)*scale,x2=ox+r.x*scale,y2=oy-r.y*scale;
 ctx.strokeStyle="#f28b36";ctx.lineWidth=9;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.fillStyle="#48b6e8";[[ox,oy],[x1,y1],[x2,y2]].forEach(p=>{ctx.beginPath();ctx.arc(p[0],p[1],7,0,7);ctx.fill()});ctx.fillStyle="#dce9f4";ctx.fillText("BASE",ox-15,oy+20);ctx.fillText("TCP",x2+8,y2-8);}
 else {ctx.strokeStyle="#48b6e8";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(25,H-28);ctx.lineTo(W-18,H-28);ctx.stroke();ctx.fillStyle="#f28b36";ctx.fillRect(W*.23,H*.36,W*.52,7);ctx.fillStyle="#48b6e8";ctx.beginPath();ctx.arc(W*.5,H*.35,38,0,Math.PI*2);ctx.stroke();ctx.fillStyle="#8da5b9";ctx.font="11px sans-serif";ctx.fillText(P.id==="01"?"EV POWERTRAIN / ROAD-LOAD MODEL":P.id==="02"?"CYLINDER / THERMODYNAMIC MODEL":P.id==="04"?"SCISSOR LINKAGE / ACTUATOR MODEL":P.id==="05"?"ROTOR / AERODYNAMIC MODEL":"MULTI-DOMAIN CALCULATION",W*.23,H*.7);}
}

function run(){
 const r=calc(vals());$("#metrics").innerHTML=r.metrics.map(m=>`<div class="metric"><div class="k">${m[2]}</div><div class="v">${typeof m[0]==="string"?m[0]:fmt(m[0],m[0]>100?1:2)}</div><div class="u">${m[1]}</div></div>`).join("");
 $("#readout").innerHTML=r.rows.map(x=>`<div class="readrow"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("");
 $("#formula").textContent=r.formula;$("#notes").textContent=r.notes;draw();
}

function exportCSV(){let r=calc(vals()),lines=["Metric,Value,Unit",...r.metrics.map(x=>`${x[2]},${x[0]},${x[1]}`),...r.rows.map(x=>`${x[0]},${x[1]}`)];let b=new Blob([lines.join("\n")],{type:"text/csv"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=P.slug+"_results.csv";a.click();URL.revokeObjectURL(a.href);}

function sweep(){
 const c=$("#sweep"),ctx=c.getContext("2d"),w=c.width=c.clientWidth*devicePixelRatio,h=170*devicePixelRatio;
 ctx.scale(devicePixelRatio,devicePixelRatio);let W=c.clientWidth,H=170;
 ctx.fillStyle="#0b1520";ctx.fillRect(0,0,W,H);
 ctx.strokeStyle="#26394b";for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(0,i*H/5);ctx.lineTo(W,i*H/5);ctx.stroke();}
 const d=defs.find(x=>x[0]!=="module"),base=vals(),values=[];
 for(let i=0;i<50;i++){let q={...base};q[d[0]]=d[4]+(d[5]-d[4])*i/49;values.push(Number(calc(q).metrics[0][0]));}
 const lo=Math.min(...values),hi=Math.max(...values),span=(hi-lo)||1;
 ctx.strokeStyle="#f28b36";ctx.lineWidth=2;ctx.beginPath();
 values.forEach((v,i)=>{let x=12+i/49*(W-24),y=H-20-(v-lo)/span*(H-48);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});ctx.stroke();
 ctx.fillStyle="#91a4b8";ctx.font="10px sans-serif";
 ctx.fillText("SENSITIVITY: "+d[1]+" → "+P.outputs[0],10,14);
 ctx.fillText("LOW "+fmt(lo,2),10,H-5);ctx.fillText("HIGH "+fmt(hi,2),W-75,H-5);
}

buildInputs();run();sweep();
$("#export").addEventListener("click",exportCSV);$("#print").addEventListener("click",()=>window.print());window.addEventListener("resize",draw);
