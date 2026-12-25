import {rt1LateralDemo, RT1_BASE_DEMO_MS} from './rt1-base-motion.js?v=12';
import {createPartView} from './appendix-b-part-view.js?v=g1-thumb-view-7';
/* Appendix B: source-based, articulated white models. x forward, y left, z up.
 * Visual/link transforms follow the cited robot descriptions; added framing/sensors are illustrative.
 */
export async function initWheels(T,detail) {
  const root = document.getElementById('appendixBAtlas');
  if (!root || !T) return;

  const panel = root.querySelector('#wm-wheeled');
  panel.innerHTML = `<div class="g1-heading"><div><h3 class="wm-title"></h3></div><p class="model-color-key"></p></div>
    <p class="wm-embodiment-intro"></p><div class="model-direct-controls"><p class="g1-help">切换部位查看特写 · 拖动旋转 · 点击标签演示</p><button type="button" data-model-reset title="恢复初始姿态、视角和缩放">复位</button></div>
    <div class="g1-layout"><div class="g1-stage wm-stage"><canvas tabindex="0" title="也可使用键盘方向键旋转" aria-label="可拖动旋转的机器人三维模型"></canvas><svg class="wm-leader" aria-hidden="true"><path/><circle r="5"/></svg><div class="wm-image-controls"><div class="wm-controls"></div><div class="wm-joint-inspector"></div></div></div>
    <div class="g1-info"><strong class="wm-total"></strong><p class="wm-equation"></p><div class="g1-parts wm-parts"></div><div class="wm-control-mode" role="group" aria-label="查看方式" hidden><span>查看方式</span><button type="button" data-control-mode="joint">实体关节 · 7</button><button type="button" data-control-mode="eef">末端动作 · 6</button></div><p class="g1-detail wm-detail"></p>
    <p class="wm-status" aria-live="polite"></p><p class="g1-credit wm-credit"></p></div></div>`;
  const canvas = panel.querySelector('canvas'), stage = canvas.parentElement;
  let renderer;
  try { renderer = new T.WebGLRenderer({canvas, antialias:true, alpha:true}); }
  catch { panel.innerHTML = '<p>当前浏览器无法启动 WebGL，请使用支持 WebGL 的浏览器查看三维模型。</p>'; return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(35, 1, .01, 50);
  scene.add(new T.HemisphereLight(0xffffff, 0x8a94a3, 2));
  for (const [pos,power] of [[[3,4,4],3], [[-3,2,-2],1.6]]) { const l=new T.DirectionalLight(0xffffff,power); l.position.fromArray(pos); scene.add(l); }
  const world = new T.Group(); world.rotation.x=-Math.PI/2; scene.add(world);
  const grid = new T.GridHelper(3.2,16,0xc5cdd7,0xe0e5eb);grid.position.y=-.025;scene.add(grid);
  const ground = new T.Mesh(new T.CircleGeometry(1.45,64),new T.MeshBasicMaterial({color:0xe8edf2,transparent:true,opacity:.32}));ground.rotation.x=-Math.PI/2;ground.position.y=-.028;scene.add(ground);
  const white=0xf0eeea, pale=0xd9dde1, dark=0x7b838e, orange=0xe69a45;
  const v=a=>new T.Vector3(...a), rigs={}; let inspectJoint=null; let robot='rt1', group='arms', active=0, frame=0, yaw=.95, pitch=.16, distance=3.8;
  const target=new T.Vector3(0,.75,0), status=panel.querySelector('.wm-status');
  function mesh(parent,geo,color=white,part='arms') { const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.78,metalness:.04,side:T.DoubleSide}));m.userData={part,base:new T.Color(color)};parent.add(m);return m; }
  function box(parent,size,pos,color=white,part='arms') {const m=mesh(parent,new T.BoxGeometry(...size),color,part);m.position.fromArray(pos);return m;}
  function capsule(parent,a,b,r,color=white,part='arms') {const d=v(b).sub(v(a)),len=d.length();const m=mesh(parent,new T.CapsuleGeometry(r,Math.max(.001,len-2*r),6,16),color,part);m.position.copy(v(a).add(v(b)).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m;}
  function cylinder(parent,pos,axis,r,len,color=white,part='arms'){const m=mesh(parent,new T.CylinderGeometry(r,r,len,24),color,part);m.position.fromArray(pos);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v(axis).normalize());return m;}
  function shell(parent,size,pos,part='base') { // Rounded rectangular housing, z-up.
    const [w,d,h]=size,r=Math.min(w,d)*.16,s=new T.Shape(),x=-w/2,y=-d/2;
    s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+d-r);s.quadraticCurveTo(x+w,y+d,x+w-r,y+d);s.lineTo(x+r,y+d);s.quadraticCurveTo(x,y+d,x,y+d-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
    const geo=new T.ExtrudeGeometry(s,{depth:h-.02,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.01,bevelThickness:.01,curveSegments:8});geo.translate(0,0,-h/2+.01);const m=mesh(parent,geo,white,part);m.position.fromArray(pos);return m;
  }
  const geometryCache={};
  function detailVisual(parent,visual,part='arms',right=false) {
    const source=detail.meshes[visual.mesh];if(!source)return;
    let geo=geometryCache[visual.mesh];
    if(!geo){geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(source.positions,3));geo.setAttribute('normal',new T.Float32BufferAttribute(source.normals,3));geo.setIndex(source.indices);geometryCache[visual.mesh]=geo;}
    const m=mesh(parent,geo,part==='base'?0xe5e6e7:white,part);m.position.fromArray(visual.xyz);m.rotation.set(...visual.rpy,'ZYX');m.scale.fromArray(visual.scale||[1,1,1]);m.userData.right=right;return m;
  }
  function hierarchy(data,parent,partFor,right=false) {
    const nodes={},jointNodes={};const node=n=>nodes[n]||(nodes[n]=new T.Group());
    data.links.forEach(l=>{const n=node(l.name);n.name=l.name;for(const visual of l.visuals)detailVisual(n,visual,partFor(l.name),right);});
    const children=new Set();
    data.joints.forEach(j=>{const origin=new T.Group();origin.position.fromArray(j.xyz);origin.rotation.set(...j.rpy,'ZYX');node(j.parent).add(origin);origin.add(node(j.child));children.add(j.child);jointNodes[j.name]=node(j.child);jointNodes[j.name].userData.axis=v(j.axis);});
    Object.entries(nodes).forEach(([name,n])=>{if(!children.has(name))parent.add(n);});return {nodes,jointNodes};
  }
  function detailedArm(parent,kind,right=false) {
    const isGoogle=kind==='rt1',description=isGoogle?detail.google:detail.viper;
    const body=hierarchy(description,parent,n=>/finger|gripper|ee_/.test(n)?'hand':isGoogle&&/base|wheel/.test(n)?'base':isGoogle&&/head|camera|imu/.test(n)?'body':'arms',right);
    const config=window.MM_WHITE_KINEMATICS[kind],rest=isGoogle?[0,.9,0,1.2,0,.25,0]:[0,-.28,.25,0,.25,0];
    const joints=config.map((d,i)=>{const n=body.jointNodes[d.name];n.userData.limits=[d.min,d.max];n.userData.rest=rest[i];setAngle(n,rest[i]);return n;});
    const gripNode=body.nodes[isGoogle?'link_gripper':'gripper_link'];
    const fingers=isGoogle?['joint_finger_left','joint_finger_right'].map(n=>body.jointNodes[n]):['left_finger','right_finger'].map(n=>body.jointNodes[n]);
    const grip={node:gripNode,fingers,set(t){t=Math.max(0,Math.min(1,t));if(isGoogle){fingers.forEach(n=>n.quaternion.setFromAxisAngle(n.userData.axis,t*1.05));}else{// Manufacturer vx300s prismatic coordinates: left 0.021–0.057 m, right mirrored.
      fingers[0].position.y=.057-t*.036;fingers[1].position.y=-.057+t*.036;}}};grip.set(0);
    const tcp=body.nodes[isGoogle?'link_gripper_tcp':'ee_gripper_link'];
    return {joints,grip,tcp,nodes:body.nodes,jointNodes:body.jointNodes,reset(){joints.forEach(j=>setAngle(j,j.userData.rest));grip.set(0);}};
  }
  function setAngle(j,a){const [lo,hi]=j.userData.limits;j.userData.value=Math.max(lo,Math.min(hi,a));j.quaternion.setFromAxisAngle(j.userData.axis,j.userData.value);}
  function beam(parent,a,b,size=.032) {
    const start=v(a),end=v(b),d=end.clone().sub(start),len=d.length(),g=new T.Group();g.position.copy(start.clone().add(end).multiplyScalar(.5));g.quaternion.setFromUnitVectors(v([0,0,1]),d.normalize());parent.add(g);
    box(g,[size,size,len],[0,0,0],white,'body');
    // Recessed T-slots on the visible faces of the extrusion.
    for(const sign of [-1,1]){box(g,[.004,.001,len*.97],[0,sign*(size/2+.0005),0],pale,'body');box(g,[.001,.004,len*.97],[sign*(size/2+.0005),0,0],pale,'body');}
    return g;
  }
  function bolt(parent,pos,axis=[0,0,1],r=.004){return cylinder(parent,pos,axis,r,.003,0xa0a6ad,'body');}
  function cable(parent,points,r=.004){const curve=new T.CatmullRomCurve3(points.map(v));return mesh(parent,new T.TubeGeometry(curve,24,r,6,false),0xa1a7af,'body');}
  function makeRig(id) {
    const base=new T.Group();world.add(base);const wheels=[];let arm,second;
    if(id==='rt1') {
      // The research URDF supplies the complete housing, forked arm, fingers and wheels.
      arm=detailedArm(base,'rt1');
      const face=shell(arm.nodes.link_head_tilt,[.012,.175,.065],[.115,0,0],'body');face.material.color.set(0x66717d);face.userData.base.copy(face.material.color);for(const y of [-.047,.047])cylinder(arm.nodes.link_head_tilt,[.126,y,0],[1,0,0],.015,.009,0xbfc7cd,'body');
      for(const [name,node] of Object.entries(arm.nodes))if(/wheel/.test(name))node.traverse(o=>{if(o.isMesh){o.material.color.set(0x7c838a);o.userData.base.copy(o.material.color);}});
      // Source URDF: two main wheels and two smaller rear support wheels.
      // Measure the actual visual meshes instead of assuming a 9.5 cm radius.
      for(const name of ['joint_wheel_left','joint_wheel_right','joint_rear_wheel_left','joint_rear_wheel_right']){
        const w=arm.jointNodes[name],bounds=new T.Box3();
        for(const m of w.children){m.geometry.computeBoundingBox();m.updateMatrix();bounds.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrix));}
        const size=bounds.getSize(new T.Vector3());
        const radius=Math.max(size.x,size.z)/2,main=!name.includes('rear');
        w.userData.radius=radius;w.userData.lateral=w.parent.position.y;w.userData.driveWheel=main;
        w.traverse(o=>{if(o.isMesh)o.userData.tire=true;});
        // Authored witness marks, not manufacturer tread: an asymmetric radial
        // stripe and a tread stripe make wheel rotation visible from either side.
        for(const side of [-1,1]){
          const mark=box(w,[radius*.13,.0015,radius*.65],[0,side*(size.y/2+.0008),radius*.48],main?orange:0xb2bac3,'base');
          mark.userData.wheelMark=true;
        }
        const tread=box(w,[radius*.13,size.y+.001,.0015],[0,0,radius-.0005],main?orange:0xb2bac3,'base');
        tread.userData.wheelMark=true;wheels.push(w);
      }
      const front=wheels[0],rear=wheels[2],z=rear.parent.position.z,x=rear.parent.position.x;
      // A small static pitch places both source wheel sizes on the same ground.
      // Solve r_front + z*cos(pitch) - x*sin(pitch) = r_rear.
      let stance=0;
      for(let i=0;i<5;i++)stance-=(front.userData.radius+z*Math.cos(stance)-x*Math.sin(stance)-rear.userData.radius)/(-z*Math.sin(stance)-x*Math.cos(stance));
      base.position.z=front.userData.radius;base.rotation.order='ZYX';base.rotation.y=stance;
    } else {
      // Manufacturer Tracer shell; installation height follows its wheel radius/offset.
      detailVisual(base,{mesh:'tracer/tracer_base_link_no_wheel.dae',xyz:[0,0,.1425],rpy:[Math.PI/2,0,0]},'base');
      for(const y of [-.17,.17]){
        const w=new T.Group();w.position.set(0,y,.0605);base.add(w);
        detailVisual(w,{mesh:'tracer/tracer_wheel.dae',xyz:[0,0,0],rpy:[y>0?Math.PI:0,0,0]},'base');wheels.push(w);
      }
      // Caster hardware remains a simplified support assembly, clearly separated from drive wheels.
      for(const x of [-.18955,.18955])for(const y of [-.17,.17]){
        cylinder(base,[x,y,.102],[0,0,1],.022,.05,pale,'base');
        box(base,[.045,.045,.018],[x,y,.081],white,'base');
        const tire=cylinder(base,[x+.012,y,.045],[0,1,0],.042,.025,dark,'base');bolt(base,[x+.012,y+.014,.045],[0,1,0],.007);
      }
      // Paired aluminium rails and triangulated frame based on the original assembly reference.
      for(const y of [-.20,.20]){
        beam(base,[-.22,y,.185],[.22,y,.185],.04);beam(base,[-.20,y,.20],[-.20,y,.9],.04);
        beam(base,[-.20,y,.36],[.18,y,.88],.025);beam(base,[-.26,y,.9],[.21,y,.9],.04);
        for(const z of [.32,.86]){box(base,[.06,.006,.055],[-.2,y+.023,z],pale,'body');for(const dz of [-.015,.015])bolt(base,[-.2,y+.028,z+dz],[0,1,0]);}
      }
      for(const x of [-.20,.16])beam(base,[x,-.28,.9],[x,.28,.9],.04);
      for(const y of [-.25,.25]){box(base,[.19,.16,.008],[.04,y,.927],pale,'body');for(const x of [-.02,.10])for(const dy of [-.05,.05])bolt(base,[x,y+dy,.934]);}
      shell(base,[.20,.26,.26],[-.14,0,.44],'body');for(let i=0;i<6;i++)box(base,[.004,.12,.005],[-.035,0,.39+i*.016],pale,'body');
      box(base,[.25,.20,.018],[-.05,0,.77],pale,'body');const screen=box(base,[.21,.012,.14],[-.155,0,.84],white,'body');screen.rotation.y=-.25;
      beam(base,[-.20,0,.91],[-.20,0,1.43],.025);shell(base,[.065,.19,.048],[-.19,0,1.43],'body');box(base,[.006,.15,.029],[-.154,0,1.43],dark,'body');for(const y of [-.052,.052])cylinder(base,[-.15,y,1.43],[1,0,0],.009,.007,0xb9bec5,'body');
      cable(base,[[-.22,0,1.42],[-.24,0,1.2],[-.22,0,.94],[-.22,0,.58]],.004);
      const mounts=[1,-1].map(s=>{const n=new T.Group();n.position.set(.05,s*.25,.935);base.add(n);return n;});
      arm=detailedArm(mounts[0],'aloha');second=detailedArm(mounts[1],'aloha',true);
      for(const a of [arm,second]){
        const wrist=a.nodes.gripper_link;
        box(wrist,[.045,.042,.025],[.005,0,.045],white,'body');box(wrist,[.008,.026,.016],[.03,0,.045],dark,'body');
      }
    }
    const r={base,arm,second,wheels,restPosition:base.position.clone(),restRotation:base.rotation.clone()};base.visible=false;return r;
  }
  rigs.rt1=makeRig('rt1');rigs.aloha=makeRig('aloha');
  const config={
    rt1:{intro:"RT-1 使用 6 维末端位姿动作，而示例机械臂具有 7 个实体关节。切换查看方式，可对照末端运动与关节结构；实体关节模式用于查看本体，不代表论文的另一套策略接口。加上夹爪 1、底盘 3 和模式 1，策略共输出 11 个控制量。",title:'Everyday Robots · RT-1',kind:'01 / 轮式单臂',total:'动作接口 · 11 维',equation:'末端位姿 6 + 夹爪 1 + 底盘 3 + 模式 1',parts:[['arms','末端位姿 EEF','6'],['hand','夹爪','1'],['base','底盘','3'],['mode','控制模式','1']],detail:{arms:'末端位姿由 3 个平移量和 3 个旋转量组成。选择其中一项时，7 个实体关节协调运动，使夹爪位置或朝向发生变化。',hand:'两根手指联动开合，共用 1 个夹爪控制量；手指数目不等于独立控制量数目。',base:'底盘接口包含 x、y 位移和 yaw 转角。Y 示例通过转向、行驶、恢复朝向到达侧方，蓝色箭头表示初始 Y 方向。车轮随运动滚动；动画为差速运动学示意，并非 RT-1 原控制器复现。',mode:'1 个离散模式控制量，用于选择机械臂操作、底盘移动或结束执行。'},controls:{arms:['X · 前后','Y · 左右','Z · 上下','Roll · 滚转','Pitch · 俯仰','Yaw · 偏航'],hand:['G · 开合'],base:['X · 前后位移','Y · 侧向位移命令','Yaw · 转角'],mode:['Arm · 操作','Base · 移动','Terminate · 结束']},credit:'<a href="https://github.com/simpler-env/ManiSkill2_real2sim" target="_blank" rel="noopener">SimplerEnv 模型 ↗</a> · <a href="https://arxiv.org/html/2212.06817#S4" target="_blank" rel="noopener">RT-1 动作定义 ↗</a>'},
    aloha:{intro:"Mobile ALOHA 的每侧机械臂包含 6 个关节控制量和 1 个夹爪控制量，加上底盘的前进与转向 2 个控制量，共计 16 维。图中仅展示机器人自身左侧的关节与夹爪操作。",title:'Mobile ALOHA',kind:'02 / 轮式双臂',total:'动作接口 · 16 维',equation:'手臂 6×2 + 夹爪 1×2 + 底盘 2',parts:[['arms','双臂','6×2'],['hand','双夹爪','1×2'],['base','差速底盘','2']],detail:{arms:'每条机械臂包含 6 个关节控制量，两侧合计 6×2。图中展示左臂各关节；夹爪开合单独计数。',hand:'每侧夹爪的两指联动，共用 1 个开合控制量；两侧合计 1×2。图中仅演示左侧夹爪。',base:'差速底盘：前进速度 v 与转向速度 ω 两个控制量，不含横向平移。'},controls:{arms:['L1 · 肩座旋转','L2 · 肩俯仰','L3 · 肘屈伸','L4 · 前臂旋转','L5 · 腕俯仰','L6 · 腕旋转'],hand:['LG · 左夹爪开合'],base:['v · 前进 / 后退','ω · 左转 / 右转']},credit:'ViperX 300S + Tracer；支架及装配为示意。<br><a href="https://github.com/Interbotix/interbotix_ros_manipulators/tree/main/interbotix_ros_xsarms/interbotix_xsarm_descriptions" target="_blank" rel="noopener">机械臂结构来源 ↗</a> · <a href="https://arxiv.org/html/2401.02117#S2" target="_blank" rel="noopener">原版 Mobile ALOHA ↗</a>'}
  };
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function reset(){stop();const r=rigs[robot];if(!r)return;r.baseTrace=null;r.base.position.copy(r.restPosition);r.base.rotation.copy(r.restRotation);r.arm.reset();r.second?.reset();r.wheels.forEach(w=>w.rotation.setFromQuaternion(w.userData.rest||w.quaternion));}
  Object.values(rigs).forEach(r=>r.wheels.forEach(w=>w.userData.rest=w.quaternion.clone()));
  const googleJointNames=['J1 · 肩座偏航','J2 · 肩俯仰','J3 · 上臂旋转','J4 · 肘屈伸','J5 · 前臂旋转','J6 · 腕俯仰','J7 · 腕旋转'];
  function inside(object,node){for(let p=object;p;p=p.parent)if(p===node)return true;return false;}
  function highlight(){const r=rigs[robot],jointIndex=robot==='aloha'?active:inspectJoint;
    r.base.traverse(o=>{if(!o.isMesh)return;let color=o.userData.base;
      if(group==='arms'&&jointIndex!==null){const node=r.arm.joints[jointIndex];if(inside(o,node))color=o.parent===node?new T.Color(orange):new T.Color(0x77bbc7);}
      else if(group==='arms'){
        const moving=r.arm.joints.filter(j=>Math.abs(j.userData.value-j.userData.rest)>.005);
        if(moving.some(j=>inside(o,j)))color=new T.Color(0x77bbc7);
        if(o.userData.part==='hand')color=new T.Color(orange);
      }else if(group==='hand'&&!o.userData.right){if(inside(o,r.arm.grip.node))color=new T.Color(0x77bbc7);if(r.arm.grip.fingers.some(f=>inside(o,f)))color=new T.Color(orange);}
      else if(group==='base'&&o.userData.part==='base'&&!o.userData.tire&&!o.userData.wheelMark)color=new T.Color(0x77bbc7);
      o.material.color.copy(color);
    });
  }
  function jointInspector(){
    const physical=robot==='rt1'&&group==='arms'&&inspectJoint!==null;
    const el=panel.querySelector('.wm-joint-inspector');el.hidden=!physical;
    panel.querySelector('.wm-controls').hidden=physical;
    const mode=panel.querySelector('.wm-control-mode');mode.hidden=robot!=='rt1'||group!=='arms';
    mode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.controlMode==='joint')===physical)));
    if(!physical){el.innerHTML='';return;}
    const focused=document.activeElement?.dataset.inspectJoint;
    el.innerHTML='<div>'+googleJointNames.map((name,i)=>`<button data-inspect-joint="${i}" aria-pressed="${inspectJoint===i}">${name}</button>`).join('')+'</div>';
    if(focused!==undefined)el.querySelector(`[data-inspect-joint="${focused}"]`)?.focus({preventScroll:true});
  }
  function pose(){const tcp=rigs[robot].arm.tcp;world.updateMatrixWorld(true);return {p:tcp.getWorldPosition(new T.Vector3()),q:tcp.getWorldQuaternion(new T.Quaternion())};}
  function rotationError(want,current){const q=want.clone().multiply(current.clone().invert());if(q.w<0){q.x*=-1;q.y*=-1;q.z*=-1;q.w*=-1;}return new T.Vector3(q.x,q.y,q.z).multiplyScalar(2);}
  function solve(matrix,b){const n=b.length,a=matrix.map((r,i)=>[...r,b[i]]);for(let k=0;k<n;k++){let pivot=k;for(let i=k+1;i<n;i++)if(Math.abs(a[i][k])>Math.abs(a[pivot][k]))pivot=i;[a[k],a[pivot]]=[a[pivot],a[k]];if(Math.abs(a[k][k])<1e-12)return null;const d=a[k][k];for(let j=k;j<=n;j++)a[k][j]/=d;for(let i=0;i<n;i++)if(i!==k){const f=a[i][k];for(let j=k;j<=n;j++)a[i][j]-=f*a[k][j];}}return a.map(r=>r[n]);}
  // Damped least-squares IK: maintain the other five EEF coordinates while varying one.
  function ik(goal){const joints=rigs.rt1.arm.joints;let error=0;
    for(let iter=0;iter<45;iter++){
      const now=pose(),dp=goal.p.clone().sub(now.p),dr=rotationError(goal.q,now.q),e=[...dp.toArray(),...dr.toArray()];error=Math.hypot(...e);if(error<.0004)break;
      const columns=joints.map(j=>{const a=j.userData.value;setAngle(j,a+.0001);const next=pose();setAngle(j,a);return [...next.p.sub(now.p).multiplyScalar(1e4).toArray(),...rotationError(next.q,now.q).multiplyScalar(1e4).toArray()];});
      const M=Array.from({length:6},(_,i)=>Array.from({length:6},(_,k)=>columns.reduce((s,c)=>s+c[i]*c[k],0)+(i===k?.001:0)));const step=solve(M,e);if(!step)break;
      joints.forEach((j,i)=>setAngle(j,j.userData.value+Math.max(-.12,Math.min(.12,columns[i].reduce((s,c,k)=>s+c*step[k],0)))));
    }
    return error;
  }
  let restEEF;
  const axisArrow=new T.ArrowHelper(new T.Vector3(1,0,0),new T.Vector3(),.23,orange,.045,.025);scene.add(axisArrow);
  const ring=new T.Mesh(new T.TorusGeometry(.1,.003,8,64),new T.MeshBasicMaterial({color:orange,depthTest:false}));ring.renderOrder=5;scene.add(ring);
  const shaft=new T.ArrowHelper(v([0,1,0]),new T.Vector3(),.19,orange,.028,.016);scene.add(shaft);
  const arrowTip=new T.Mesh(new T.ConeGeometry(.012,.034,16),new T.MeshBasicMaterial({color:orange}));ring.add(arrowTip);arrowTip.position.set(.1,0,0);
  const commandExtent=.48;
  const baseCommand=new T.ArrowHelper(new T.Vector3(0,0,-1),new T.Vector3(),.34,0x328abd,.07,.045);baseCommand.line.material.depthTest=false;baseCommand.cone.material.depthTest=false;baseCommand.line.renderOrder=8;baseCommand.cone.renderOrder=8;scene.add(baseCommand);
  function moveBase(control,t,progress=0,announce=true){
    const r=rigs[robot];
      const turning=control===(robot==='rt1'?2:1),lateralDemo=robot==='rt1'&&control===1;
      r.base.position.copy(r.restPosition);r.base.rotation.z=0;
      let heading=turning?t*.4:0,travel=turning?0:t*.22;
      if(lateralDemo){
        const demo=rt1LateralDemo(progress);
        heading=demo.heading;travel=demo.travel;r.base.position.y+=demo.y;
        const phases={turn:'运动学示意：原地转向。非 RT-1 原控制器复现。',drive:'运动学示意：沿轮子方向行驶，不直接侧滑。',align:'运动学示意：恢复朝向，到达侧方。',return:'运动学示意：沿原路径返回演示起点。'};
        if(announce)window.MM_MODEL_I18N.setText(status,progress===0||progress===1?'运动学示意，非 RT-1 原控制器复现。':phases[demo.phase]);
      }else{if(!turning)r.base.position.x+=travel;if(announce)window.MM_MODEL_I18N.setText(status,robot==='rt1'?'运动学示意，非 RT-1 原控制器复现。':'动画仅示意速度命令的运动方向。');}
      r.base.rotation.z=heading;
      world.updateMatrixWorld(true);
      r.wheels.forEach(w=>{const lateral=robot==='rt1'?w.userData.lateral:r.base.worldToLocal(w.getWorldPosition(new T.Vector3())).y,radius=robot==='rt1'?w.userData.radius:.0605;
        w.quaternion.copy(w.userData.rest).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),(travel-heading*lateral)/radius));});

    if(robot==='rt1')r.baseTrace={control,progress};
  }
  function value(t,progress=0){const r=rigs[robot];if(!r)return;let label='';
    if(group==='arms'&&(robot==='aloha'||inspectJoint!==null)){const j=r.arm.joints[inspectJoint!==null?inspectJoint:active];setAngle(j,j.userData.rest+t*.35);label=`${(t*.35*180/Math.PI).toFixed(1)}°`;}
    if(group==='arms'&&robot==='rt1'&&inspectJoint===null){
      const goal={p:restEEF.p.clone(),q:restEEF.q.clone()},axis=[new T.Vector3(1,0,0),new T.Vector3(0,0,-1),new T.Vector3(0,1,0)][active%3];
      if(active<3){goal.p.addScaledVector(axis,t*.07);label=`${(t*7).toFixed(1)} cm`;}else{goal.q.premultiply(new T.Quaternion().setFromAxisAngle(axis,t*.22));label=`${(t*.22*180/Math.PI).toFixed(1)}°`;}
      const err=ik(goal);window.MM_MODEL_I18N.setText(status,err>.004?'接近当前姿态可达边界，末端示意存在小幅误差。':'');
    }
    if(group==='hand'){r.arm.grip.set(t);label=`${Math.round(t*100)}% 闭合`;}
    if(group==='base')moveBase(active,t,progress);

    window.MM_MODEL_I18N.setText(panel.querySelector('.model-color-key'),group==='arms'?(robot==='aloha'||inspectJoint!==null?'橙色：选中转轴；青色：随动部件。':'橙色：所选末端动作方向。'):group==='hand'?'橙色：夹爪手指；青色：随动部件。':group==='base'?'高亮：底盘运动部件。':'');
    highlight();render();
  }
  // Return RT-1 along its sampled drive path, including wheel rotation.
  // Other joints use a short pose blend; neither transition reproduces a controller.
  function settle(next){
    stop();const nodes=[];rigs[robot].base.traverse(o=>nodes.push(o));
    const snapshot=()=>nodes.map(o=>({p:o.position.clone(),q:o.quaternion.clone(),value:o.userData.value}));
    const trace=robot==='rt1'?rigs[robot].baseTrace:null;
    const from=snapshot();reset();const to=snapshot();
    const moving=from.some((v,i)=>v.p.distanceToSquared(to[i].p)>1e-12||v.q.angleTo(to[i].q)>1e-6);
    const apply=t=>{nodes.forEach((o,i)=>{o.position.lerpVectors(from[i].p,to[i].p,t);o.quaternion.slerpQuaternions(from[i].q,to[i].q,t);if(typeof from[i].value==='number')o.userData.value=T.MathUtils.lerp(from[i].value,to[i].value,t);});
      if(trace){const p=trace.progress*(1-t),u=p*p*p*(10+p*(-15+6*p));moveBase(trace.control,Math.sin(u*2*Math.PI),p,false);if(t===1)rigs[robot].baseTrace=null;}
    };
    if(!moving||matchMedia('(prefers-reduced-motion: reduce)').matches){next();return;}
    apply(0);render();const start=performance.now(),duration=trace?Math.max(400,Math.min(2200,trace.progress*(trace.control===1?RT1_BASE_DEMO_MS:2800))):400;
    const step=now=>{if(panel.hidden||document.hidden){stop();return;}const t=Math.min(1,(now-start)/duration);apply(t*t*(3-2*t));highlight();render();if(t<1)frame=requestAnimationFrame(step);else{frame=0;next();}};frame=requestAnimationFrame(step);
  }
  function play(){if(frame){stop();return;}if(group==='mode')return;
    const start=performance.now(),duration=robot==='rt1'&&group==='base'&&active===1?RT1_BASE_DEMO_MS:2800;
    const step=now=>{if(panel.hidden||document.hidden){stop();return;}const t=Math.max(0,Math.min(1,(now-start)/duration)),u=t*t*t*(10+t*(-15+6*t));
      value(group==='hand'?(1-Math.cos(u*2*Math.PI))/2:Math.sin(u*2*Math.PI),t);
      if(t<1)frame=requestAnimationFrame(step);else{stop();value(0);}};frame=requestAnimationFrame(step);
  }
  function choose(i,animate=false,physical=false){
    inspectJoint=physical?i:null;active=physical?active:i;
    panel.querySelectorAll('[data-control]').forEach(b=>b.setAttribute('aria-pressed',String(!physical&&+b.dataset.control===i)));
    window.MM_MODEL_I18N.setText(status,group==='mode'?['Arm：策略选择机械臂操作。','Base：策略选择底盘移动。','Terminate：结束当前执行。'][i]:'');
    panel.querySelector('.wm-detail').textContent=physical?'机械臂有 7 个实体关节，但 RT-1 的策略控制末端位姿，而非逐个关节。表 B.1 因此计为 6 个末端控制量；切换“末端动作”可查看两者的区别。':config[robot].detail[group];jointInspector();
    settle(()=>{world.updateMatrixWorld(true);restEEF=pose();value(0);if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)play();});
  }
  const partView=createPartView(T,{camera,stage,target,get:()=>({yaw,pitch,distance}),set:v=>{yaw=v.yaw;pitch=v.pitch;distance=v.distance;},render,hidden:()=>panel.hidden});
  function focusGroup(id){world.updateMatrixWorld(true);const bounds=new T.Box3(),r=rigs[robot];
    r.base.traverse(m=>{if(!m.isMesh||m.userData.right)return;const part=m.userData.part;if(id==='mode'||part===id||(id==='arms'&&part==='hand'))bounds.expandByObject(m);});
    if(robot==='rt1'&&id==='base'){const origin=r.base.getWorldPosition(new T.Vector3());bounds.max.y=Math.min(bounds.max.y,origin.y+.30);bounds.expandByPoint(r.base.localToWorld(new T.Vector3(0,.49,.14)));}
    partView.fit(bounds,robot==='rt1'&&id==='base'?-.65:id==='hand'?1.1:.95,id==='base'?(robot==='rt1'?.28:.4):id==='hand'?.25:.15,{margin:id==='base'?(robot==='rt1'?1.08:1.28):id==='arms'?1.17:1.08,labelWidth:panel.querySelector('.wm-image-controls').offsetWidth||128});
  }
  function selectGroup(id,closeup=false){partView.cancel();group=id;inspectJoint=null;const c=config[robot];panel.querySelector('.wm-detail').textContent=c.detail[id];panel.querySelector('.wm-controls').innerHTML=c.controls[id].map((s,i)=>`<button data-control="${i}" type="button">${s}</button>`).join('');panel.querySelectorAll('[data-wm-part]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.wmPart===id)));choose(0,false,false);render();if(closeup)focusGroup(id);}
  function setRobot(id){partView.cancel();stop();document.dispatchEvent(new Event('mm-embodiment-change'));robot=id;root.querySelectorAll('[data-robot]').forEach(b=>{const on=b.dataset.robot===id;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});panel.hidden=id==='g1';root.querySelector('#appendixBG1Atlas').hidden=id!=='g1';Object.entries(rigs).forEach(([k,r])=>r.base.visible=k===id);if(id==='g1'){window.dispatchEvent(new Event('resize'));return;}
    panel.setAttribute('aria-labelledby','wm-tab-'+id);const c=config[id];panel.querySelector('.wm-embodiment-intro').textContent=c.intro;panel.querySelector('.wm-title').textContent=c.title;panel.querySelector('.wm-total').textContent=c.total;panel.querySelector('.wm-equation').textContent=c.equation;panel.querySelector('.wm-credit').innerHTML=c.credit;
    panel.querySelector('.wm-parts').innerHTML=c.parts.map(([key,label,n])=>`<button data-wm-part="${key}">${label}<b>${n}</b></button>`).join('');canvas.setAttribute('aria-label',c.title+' 可旋转三维模型');yaw=.95;pitch=.16;distance=id==='aloha'?3.4:3.1;target.set(0,id==='aloha'?.82:.72,0);selectGroup('arms');}
  function render(){if(panel.hidden)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.setViewOffset(w,h,-(panel.querySelector(".wm-image-controls").offsetWidth||128)*.5-8,0,w,h);camera.position.set(Math.sin(yaw)*Math.cos(pitch)*distance,Math.sin(pitch)*distance,Math.cos(yaw)*Math.cos(pitch)*distance).add(target);camera.lookAt(target);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);world.updateMatrixWorld(true);
    const r=rigs[robot];let anchor=group==='arms'?(inspectJoint!==null?r.arm.joints[inspectJoint]:robot==='aloha'?r.arm.joints[active]:r.arm.tcp):group==='hand'?r.arm.grip.node:r.base;const pos=anchor.getWorldPosition(new T.Vector3());if(group==='base'||group==='mode')pos.y+=.18;
    baseCommand.visible=robot==='rt1'&&group==='base'&&active===1;
    if(baseCommand.visible){baseCommand.position.copy(world.localToWorld(r.restPosition.clone().add(new T.Vector3(0,.08,.14))));baseCommand.setDirection(new T.Vector3(0,1,0).transformDirection(world.matrixWorld));baseCommand.setLength(commandExtent,.07,.045);}
    axisArrow.visible=group==='arms'&&robot==='rt1'&&inspectJoint===null&&active<3;ring.visible=group==='arms'&&(robot==='aloha'||inspectJoint!==null||active>=3);
    if(axisArrow.visible){axisArrow.position.copy(pos);axisArrow.setDirection([v([1,0,0]),v([0,0,-1]),v([0,1,0])][active]);}
    if(ring.visible){const dir=robot==='aloha'||inspectJoint!==null?r.arm.joints[inspectJoint!==null?inspectJoint:active].userData.axis.clone().applyQuaternion(anchor.getWorldQuaternion(new T.Quaternion())):[v([1,0,0]),v([0,0,-1]),v([0,1,0])][active-3];ring.position.copy(pos);ring.quaternion.setFromUnitVectors(v([0,0,1]),dir);ring.scale.setScalar(robot==='aloha'?.65:1);}
    shaft.visible=ring.visible;if(shaft.visible){const dir=v([0,0,1]).applyQuaternion(ring.quaternion);shaft.position.copy(ring.position).addScaledVector(dir,-.095);shaft.setDirection(dir);}
    grid.position.y=robot==='rt1'?-.001:-.025;ground.position.y=grid.position.y-.003;
    ground.material.color.set(getComputedStyle(root).getPropertyValue('--model-ground').trim()||'#e8edf2');renderer.render(scene,camera);const projected=pos.project(camera),x=(projected.x+1)*w/2,y=(1-projected.y)*h/2;const visible=projected.z<1&&projected.z>-1&&x>0&&x<w&&y>0&&y<h;const svg=panel.querySelector('.wm-leader');svg.style.display=visible&&group==='arms'?'':'none';svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.querySelector('circle').setAttribute('cx',x);svg.querySelector('circle').setAttribute('cy',y);svg.querySelector('path').setAttribute('d','');
  }
  panel.addEventListener('click',e=>{const mode=e.target.closest('[data-control-mode]');if(mode){choose(0,false,mode.dataset.controlMode==='joint');return;}const joint=e.target.closest('[data-inspect-joint]');if(joint){choose(+joint.dataset.inspectJoint,true,true);return;}const p=e.target.closest('[data-wm-part]'),c=e.target.closest('[data-control]');if(p)selectGroup(p.dataset.wmPart,true);if(c)choose(+c.dataset.control,true);if(e.target.closest('[data-model-reset]')){partView.cancel();if(inspectJoint!==null)choose(inspectJoint,false,true);else choose(active);yaw=.95;pitch=.16;distance=robot==='aloha'?3.4:3.1;target.set(0,robot==='aloha'?.82:.72,0);render();}});
  let drag,press;
  canvas.addEventListener('pointerdown',e=>{partView.cancel();press=drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{if(!drag)return;yaw-=(e.clientX-drag[0])*.008;pitch=Math.max(-.5,Math.min(.8,pitch+(e.clientY-drag[1])*.005));drag=[e.clientX,e.clientY];render();});
  canvas.addEventListener('pointerup',e=>{drag=null;if(!press||Math.hypot(e.clientX-press[0],e.clientY-press[1])>5)return;const rect=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2),camera);const hits=ray.intersectObject(rigs[robot].base,true).filter(h=>h.object.isMesh);if(!hits.length)return;const hit=hits[0].object,part=hit.userData.part;if(!config[robot].controls[part])return;const physical=robot==='rt1'&&group==='arms'&&inspectJoint!==null;const previous=part===group?active:0;if(part!==group)selectGroup(part,true);if(part==='arms'&&robot==='rt1'&&!physical){choose(previous,true,false);return;}if(part==='arms'){let node=hit;while(node){let i=rigs[robot].arm.joints.indexOf(node);if(i<0&&rigs[robot].second)i=rigs[robot].second.joints.indexOf(node);if(i>=0){choose(i,true,robot==='rt1');return;}node=node.parent;}}else choose(0,true);});
  for(const ev of ['pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>drag=null);
  canvas.addEventListener('wheel',e=>{e.preventDefault();partView.cancel();distance=Math.max(.35,Math.min(7,distance*Math.exp(e.deltaY*.001)));render();},{passive:false});
  canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();partView.cancel();if(e.key==='ArrowLeft')yaw-=.15;if(e.key==='ArrowRight')yaw+=.15;if(e.key==='ArrowUp')pitch=Math.min(.8,pitch+.1);if(e.key==='ArrowDown')pitch=Math.max(-.5,pitch-.1);render();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  document.addEventListener('mm-embodiment-change',()=>{stop();partView.cancel();});
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','class','style']});
  new ResizeObserver(render).observe(stage);
  return {setRobot};
}
