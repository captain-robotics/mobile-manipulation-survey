#!/usr/bin/env python3
"""Repack sourced robot visual meshes for the offline Appendix B viewer.
Run from the repository root. Dependencies: numpy, trimesh, scipy, pycollada,
fast-simplification. Downloads are cached outside the repository.
"""
from pathlib import Path
import xml.etree.ElementTree as E, urllib.request, concurrent.futures, json, gzip, base64, numpy as np, trimesh, math, ast, operator, os, hashlib
cache=Path(os.environ.get('MM_WHITE_ASSET_CACHE', '/tmp/mm-white-source-assets'));cache.mkdir(exist_ok=True)
G='https://raw.githubusercontent.com/simpler-env/ManiSkill2_real2sim/main/mani_skill2_real2sim/assets/descriptions/googlerobot_description/'
V='https://raw.githubusercontent.com/Interbotix/interbotix_ros_manipulators/main/interbotix_ros_xsarms/interbotix_xsarm_descriptions/'
A='https://raw.githubusercontent.com/agilexrobotics/tracer_ros/master/tracer_description/'
def source(name,url):
 p=cache/name
 if not p.exists():p.write_bytes(urllib.request.urlopen(url,timeout=50).read())
 return p
google=E.parse(source('google.urdf',G+'google_robot_meta_sim_fix_fingertip.urdf')).getroot()
viper=E.parse(source('vx300s.xacro',V+'urdf/vx300s.urdf.xacro')).getroot();jobs={}
def origin(e):
 o=e.find('origin');return dict(xyz=list(map(float,o.get('xyz','0 0 0').split())),rpy=list(map(float,o.get('rpy','0 0 0').split()))) if o is not None else dict(xyz=[0,0,0],rpy=[0,0,0])
def val(x):
 if not x.startswith('${'): return float(x)
 def arithmetic(n):
  if isinstance(n,ast.Constant) and isinstance(n.value,(int,float)):return n.value
  if isinstance(n,ast.Name):return {'pi':math.pi,'pi_offset':.00001}[n.id]
  if isinstance(n,ast.UnaryOp) and isinstance(n.op,(ast.USub,ast.UAdd)):return (-1 if isinstance(n.op,ast.USub) else 1)*arithmetic(n.operand)
  if isinstance(n,ast.BinOp) and type(n.op) in (ast.Add,ast.Sub,ast.Mult,ast.Div):return {ast.Add:operator.add,ast.Sub:operator.sub,ast.Mult:operator.mul,ast.Div:operator.truediv}[type(n.op)](arithmetic(n.left),arithmetic(n.right))
  if isinstance(n,ast.Call) and isinstance(n.func,ast.Name) and n.func.id=='radians' and len(n.args)==1:return math.radians(arithmetic(n.args[0]))
  raise ValueError('Unsupported Xacro expression')
 return arithmetic(ast.parse(x[2:-1],mode='eval').body)
out={'meshes':{},'google':{'links':[],'joints':[]},'viper':{'links':[],'joints':[]}}
for l in google.findall('link'):
 vs=[]
 for vis in l.findall('visual'):
  m=vis.find('geometry/mesh')
  if m is None:continue
  f=m.get('filename');key='google/'+f;jobs[key]=G+f;vs.append(dict(origin(vis),mesh=key,scale=[1,1,1]))
 if vs:out['google']['links'].append(dict(name=l.get('name'),visuals=vs))
for j in google.findall('joint'):
 out['google']['joints'].append(dict(origin(j),name=j.get('name'),type=j.get('type'),parent=j.find('parent').get('link'),child=j.find('child').get('link'),axis=list(map(float,j.find('axis').get('xyz').split())) if j.find('axis') is not None else [0,0,1]))
# Parse the limited numeric expressions in Xacro visual transforms.
for l in viper.iter('link'):
 vs=[]
 for vis in l.findall('visual'):
  m=vis.find('geometry/mesh')
  if m is None:continue
  f=m.get('filename').split('interbotix_xsarm_descriptions/')[-1];key='viper/'+f;jobs[key]=V+f
  o=vis.find('origin');vs.append(dict(mesh=key,xyz=list(map(float,o.get('xyz','0 0 0').split())),rpy=[val(x) for x in o.get('rpy','0 0 0').split()],scale=list(map(float,m.get('scale','1 1 1').split()))))
 if vs:out['viper']['links'].append(dict(name=l.get('name').split('/')[-1],visuals=vs))
for j in viper.iter('joint'):
 if j.find('parent') is None or j.get('name')=='fixed':continue
 o=j.find('origin');lim=j.find('limit')
 out['viper']['joints'].append(dict(name=j.get('name'),type=j.get('type'),parent=j.find('parent').get('link').split('/')[-1],child=j.find('child').get('link').split('/')[-1],xyz=[val(x) for x in o.get('xyz','0 0 0').split()],rpy=[val(x) for x in o.get('rpy','0 0 0').split()],axis=list(map(float,j.find('axis').get('xyz','0 0 1').split())) if j.find('axis') is not None else [0,0,1]))
for f in ['tracer_base_link_no_wheel.dae','tracer_wheel.dae','castor.dae','castor_joint.dae']:jobs['tracer/'+f]=A+'meshes/'+f

def fetch(kv):
 key,url=kv;p=cache/key;p.parent.mkdir(parents=True,exist_ok=True)
 if not p.exists():p.write_bytes(urllib.request.urlopen(url,timeout=50).read())
 print('fetched',key,flush=True);return key,p
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:files=dict(pool.map(fetch,jobs.items()))
for key,p in files.items():
 loaded=trimesh.load(p,force='scene',process=False,skip_materials=True);m=loaded.to_geometry()
 if len(m.faces)>30000 and not key.startswith('tracer/'):
  m.merge_vertices(merge_tex=True, merge_norm=True)
  m=m.simplify_quadric_decimation(face_count=30000)
 # Store normals so machined facets remain visible rather than averaging all CAD edges.
 out['meshes'][key]={'positions':np.round(m.vertices,6).reshape(-1).tolist(),'normals':np.round(m.vertex_normals,5).reshape(-1).tolist(),'indices':m.faces.reshape(-1).tolist()}
 print(key,len(m.faces),np.round(m.bounds,4).tolist(),flush=True)
body=json.dumps(out,separators=(',',':')).encode();payload=base64.b64encode(gzip.compress(body)).decode()
Path('assets/appendix-b/white-models/detail.js').write_text('window.MM_WHITE_DETAIL_PACKED="'+payload+'";\n')
manifest={k:{'url':jobs[k],'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for k,p in files.items()}
Path('assets/appendix-b/white-models/mesh-sources.json').write_text(json.dumps(manifest,indent=2)+'\n')
print('packed bytes',len(payload))
