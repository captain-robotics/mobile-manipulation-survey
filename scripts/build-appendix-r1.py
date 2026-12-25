#!/usr/bin/env python3
"""Rebuild adapted R1 white model; run from repo root. Requires numpy, trimesh, fast-simplification. See assets/appendix-b/r1/SOURCES.md."""
from pathlib import Path
import xml.etree.ElementTree as E,json,gzip,urllib.request,concurrent.futures,subprocess,hashlib
import numpy as np,trimesh
root=Path('assets/appendix-b/r1');root.mkdir(parents=True,exist_ok=True)
cache=Path('/tmp/r1-mesh-cache');cache.mkdir(exist_ok=True)
urdf=cache/'paper-model.urdf'
if not urdf.exists():urdf.write_bytes(urllib.request.urlopen('https://raw.githubusercontent.com/kaname-madoka18/MobileRUA/51f9829fd2f0aecaf625bd6d7e07fbb5ac2b9fb8/mobilerua/robots/r1_pro/assets/robot_config/model.urdf').read())
r=E.parse(urdf).getroot()
out={'links':[],'joints':[],'meshes':{},'sources':{}}
base='https://raw.githubusercontent.com/userguide-galaxea/robot_descriptions/a19269bcff8c7924dbdf205184f2934f835d60b8/r1pro_description/r1pro_g1z_2026_description/meshes/'
g='https://raw.githubusercontent.com/OpenGalaxea/GalaxeaManipSim/abe7f5161eeaa150e6eaffdf443af5df7f23f356/galaxea_sim/assets/r1/meshes/'
def vec(e,key,default):return list(map(float,e.get(key,default).split()))
def origin(e):
 o=e.find('origin');return dict(xyz=vec(o,'xyz','0 0 0'),rpy=vec(o,'rpy','0 0 0')) if o is not None else dict(xyz=[0,0,0],rpy=[0,0,0])
for j in r.findall('joint'):
 a=j.find('axis');lim=j.find('limit')
 out['joints'].append(dict(name=j.get('name'),type=j.get('type'),parent=j.find('parent').get('link'),child=j.find('child').get('link'),axis=vec(a,'xyz','0 0 1') if a is not None else [0,0,1],limits=[float(lim.get('lower','-6.283')),float(lim.get('upper','6.283'))] if lim is not None else [-6.283,6.283],**origin(j)))
def fetch(l):
 n=l.get('name');isgrip='gripper' in n or 'realsense' in n
 if n=='zed_link':return n,None,None
 url=(g if isgrip else base)+n+'.STL';p=cache/(n+'.STL')
 if not p.exists():
  p.write_bytes(urllib.request.urlopen(url,timeout=80).read())
 m=trimesh.load(p,force='mesh');m.merge_vertices()
 assert len(m.faces)>0, 'Empty mesh: '+n
 if len(m.faces)>9000:m=m.simplify_quadric_decimation(face_count=9000)
 # Manufacturer exterior adapted to the paper's link lengths; kinematics always from paper URDF.
 if n=='torso_link1':m.vertices[:,2]*=.4/.35
 if n=='torso_link2':m.vertices[:,2]*=.3/.35
 if n=='torso_link3':m.vertices[:,2]*=.09962/.075322
 return n,{'positions':np.round(m.vertices,6).reshape(-1).tolist(),'normals':np.round(m.vertex_normals,5).reshape(-1).tolist(),'indices':m.faces.reshape(-1).tolist()},{'url':url,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()}
with concurrent.futures.ThreadPoolExecutor(max_workers=1) as pool:
 for n,m,s in pool.map(fetch,r.findall('link')):
  out['links'].append({'name':n})
  if m:out['meshes'][n]=m;out['sources'][n]=s
  print(n,flush=True)
(root/'model.json.gz').write_bytes(gzip.compress(json.dumps(out,separators=(',',':')).encode()))
(root/'kinematics.json').write_text(json.dumps(out['joints'],indent=2)+'\n')
(root/'mesh-sources.json').write_text(json.dumps(out['sources'],indent=2)+'\n')
print('bytes',(root/'model.json.gz').stat().st_size)
