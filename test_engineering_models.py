
import unittest, math
from engineering_models import *
class TestModels(unittest.TestCase):
 def test_ev(self):
  r=ev_powertrain(1500,80,.29,2.2,.012,100,45,92)
  self.assertGreater(r["road_load_power_kw"],0); self.assertGreater(r["range_km"],0)
 def test_otto(self):
  r=otto_engine(86,86,10,3000)
  self.assertAlmostEqual(r["displacement_cc"],499.56,places=1)
  self.assertGreater(r["brake_power_kw"],0)
 def test_robot(self):
  r=planar_2r(.45,.35,0,0)
  self.assertAlmostEqual(r["x_m"],.8,places=6); self.assertAlmostEqual(r["y_m"],0,places=6)
 def test_scissor(self):
  r=scissor_lift(500,150,1.5,1.8,50,85)
  self.assertGreater(r["actuator_force_n"],0); self.assertGreater(r["hydraulic_pressure_pa"],0)
 def test_wind(self):
  r=wind_turbine(8,6,.35,90,6,5,25)
  self.assertGreater(r["electrical_kw"],0); self.assertGreater(r["rotor_rpm"],0)
 def test_shaft(self):
  r=solid_shaft_torsion(100,30)
  self.assertGreater(r["shear_stress_mpa"],0)
if __name__=="__main__": unittest.main()
