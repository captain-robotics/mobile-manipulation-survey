/* R1 Pro v2: paper URDF kinematics, adapted manufacturer exterior. */
export async function initR1(T,data){
 const panel=document.getElementById('appendixBR1Atlas');panel.dataset.modelText='';
 panel.innerHTML=`<div class="g1-heading"><h3>Galaxea R1 Pro v2 · MobileRUA</h3><p class="model-color-key"></p></div><p class="wm-embodiment-intro" data-copy="intro"></p><div class="model-direct-controls"><p class="g1-help" data-copy="help"></p><button data-r1-reset data-copy="reset"></button></div><div class="g1-layout"><div class="g1-stage r1-stage"><canvas tabindex="0"></canvas><svg class="wm-leader" aria-hidden="true"><path/><circle r="4"/></svg><div class="r1-controls"></div></div><div class="g1-info"><strong data-copy="total"></strong><p data-copy="equation"></p><div class="g1-parts"></div><p class="g1-detail r1-detail"></p><p class="r1-status" aria-live="polite"></p><p class="g1-credit" data-copy="credit"></p><p class="g1-credit"><a href="https://arxiv.org/html/2612.14377v2#A1" target="_blank" rel="noopener" data-copy="paperLink">MobileRUA · Appendix A ↗</a> · <a href="https://github.com/kaname-madoka18/MobileRUA/tree/main/mobilerua/robots/r1_pro" target="_blank" rel="noopener" data-copy="codeLink">URDF / controllers ↗</a> · <a href="https://github.com/userguide-galaxea/robot_descriptions/tree/galaxea/main/r1pro_description" target="_blank" rel="noopener" data-copy="cadLink">Galaxea CAD ↗</a></p></div></div>`;
 const copy={
 equation:['手臂 8×2 + 躯干 4 + 底盘 3 + 手指力 2×2 = 27','Arms 8×2 + Torso 4 + Base 3 + Finger forces 2×2 = 27'],
 paperLink:['MobileRUA · 附录 A ↗','MobileRUA · Appendix A ↗'],codeLink:['URDF / 控制器 ↗','URDF / controllers ↗'],cadLink:['Galaxea CAD 模型 ↗','Galaxea CAD ↗'],
 intro:['四关节躯干将双臂与全向底盘连接起来，可通过串联俯仰改变上身高度与前伸距离，并绕竖轴转动。本例采用 MobileRUA 的 R1 Pro v2 仿真配置；双侧操作仅显示机器人自身左侧。','A four-joint torso connects the dual arms to an omnidirectional base. Its serial pitch joints change upper-body height and reach, while a vertical joint turns the upper body. This example uses MobileRUA’s R1 Pro v2 simulation configuration; bilateral controls show only the robot’s left side.'],
 help:['切换部位查看特写 · 拖动旋转 · 点击标签演示','Switch parts for a close-up · Drag to rotate · Select a label to animate'],reset:['复位','Reset'],total:['动作接口 · 27 维','Action interface · 27 dimensions'],
 credit:['关节位置、转轴与限位来自论文代码。白模外形参考厂家 R1 Pro CAD，并按仿真连杆尺寸调整；不是该仿真版本的原始外观网格。','Joint origins, axes and limits follow the paper’s code. The white exterior adapts manufacturer R1 Pro CAD to the simulation link lengths; it is not the original simulation mesh.'],
 torso:['躯干 · 4','Torso · 4'],arms:['双臂 · 8×2','Arms · 8×2'],base:['全向底盘 · 3','Holonomic base · 3'],hand:['夹爪指力 · 2×2','Finger forces · 2×2'],
 torsoNote:['T1–T3 是三个串联俯仰关节，T4 是躯干偏航；四者均接收绝对关节角目标。演示逐个转轴及其随动部件。论文标准末端操作工具将 T4 保持为零；此处可单独检查该控制通道。','T1–T3 are serial pitch joints; T4 is torso yaw. All four receive absolute joint-angle targets. Each demonstration highlights its axis and downstream links. The paper’s standard end-effector tools hold T4 at zero; it remains inspectable here as an action channel.'],
 armsNote:['每臂 8 个绝对关节角目标，双臂为 8×2。J8 是仿真配置增加的末端转轴；论文标准末端操作工具将其保持为零。这里的单关节摆动用于读图，不复现论文策略。','Eight absolute joint-angle targets per arm, totaling 8×2. J8 is the additional distal axis in this simulation configuration; standard end-effector tools hold it at zero. Individual sweeps explain the interface rather than reproduce the policy.'],
 baseNote:['底盘接收前向速度、横向速度和偏航角速度。三个舵轮先对齐滚动方向，再滚动示意移动；转向时各轮沿自身圆周切线滚动。轮子的转向与滚动不是额外的策略控制量。','The base receives forward velocity, lateral velocity and yaw rate. Three steerable wheels align before rolling; during a turn they follow their local tangents. Wheel steering and spin are not additional policy controls.'],
 handNote:['每个夹爪的两根手指独立接收 −20 至 20 N 的力命令，双夹爪共 2×2。箭头随合拢与回张切换方向，手指位移仅辅助示意，不表示力与开合位置的一一对应，也不模拟接触。','Each gripper has two independently commanded finger forces from −20 to 20 N, totaling 2×2. Arrows reverse between closing and reopening; finger displacement is illustrative, not a force-to-position mapping or a contact simulation.'],
 idle:['选择图中标签，观察转轴及随动部件。','Select a label to see its axis and moving links.'],moving:['橙色：选中转轴；青色：随动部件。','Orange: selected axis; cyan: moving links.'],force:['橙色箭头：所选手指的用力方向。','Orange arrow: force direction of the selected finger.'],velocity:['青色：参与运动的舵轮。','Cyan: moving steerable wheels.'],
 T1:['T1 · 下段俯仰','T1 · Lower pitch'],T2:['T2 · 中段俯仰','T2 · Middle pitch'],T3:['T3 · 上段俯仰','T3 · Upper pitch'],T4:['T4 · 躯干偏航','T4 · Torso yaw'],
 J1:['J1 · 肩俯仰','J1 · Shoulder pitch'],J2:['J2 · 肩侧摆','J2 · Shoulder roll'],J3:['J3 · 上臂旋转','J3 · Upper-arm twist'],J4:['J4 · 肘俯仰','J4 · Elbow pitch'],J5:['J5 · 前臂旋转','J5 · Forearm twist'],J6:['J6 · 腕俯仰','J6 · Wrist pitch'],J7:['J7 · 腕侧摆','J7 · Wrist roll'],J8:['J8 · 末端旋转','J8 · Distal twist'],F1:['F1 · 手指 1','F1 · Finger 1'],F2:['F2 · 手指 2','F2 · Finger 2'],vx:['vₓ · 前向速度','vₓ · Forward velocity'],vy:['vᵧ · 横向速度','vᵧ · Lateral velocity'],w:['ω · 转向速度','ω · Yaw rate']};
 let lang=()=>((window.MM_I18N_GET?.().lang||document.documentElement.lang||'en').startsWith('zh')?0:1);
 const text=k=>copy[k]?.[lang()]||k,canvas=panel.querySelector('canvas'),stage=canvas.parentElement;
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.toneMapping=T.ACESFilmicToneMapping;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.01,50);scene.add(new T.HemisphereLight(0xffffff,0x8796aa,2.5));
 for(const pos of [[3,4,4],[-3,2,-2]]){const l=new T.DirectionalLight(0xffffff,2.4);l.position.fromArray(pos);scene.add(l);}
 const world=new T.Group();world.rotation.x=-Math.PI/2;scene.add(world);const robot=new T.Group();world.add(robot);
 const grid=new T.GridHelper(3,20,0x8a99ac,0xc5cbd3);grid.position.y=-.003;grid.material.transparent=true;grid.material.opacity=.4;scene.add(grid);
 const nodes={},joints={};const node=n=>nodes[n]||(nodes[n]=new T.Group());
 const mesh=(parent,geometry,color=0xe9ecee)=>{const m=new T.Mesh(geometry,new T.MeshStandardMaterial({color,roughness:.65,metalness:.12}));m.userData.baseColor=new T.Color(color);parent.add(m);return m;};
 for(const l of data.links){const n=node(l.name);n.name=l.name;const s=data.meshes[l.name.startsWith('right_gripper_finger')?l.name.replace('right_','left_'):l.name];if(s){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(s.positions,3));g.setAttribute('normal',new T.Float32BufferAttribute(s.normals,3));g.setIndex(s.indices);const visual=mesh(n,g,/wheel_motor/.test(l.name)?0x59616b:/finger/.test(l.name)?0x89949e:0xe9ecee);if(/gripper/.test(l.name))visual.rotation.y=Math.PI/2;}}
 const children=new Set();
 for(const j of data.joints){const o=new T.Group();o.position.fromArray(j.xyz);o.rotation.set(...j.rpy,'ZYX');node(j.parent).add(o);const n=node(j.child);o.add(n);children.add(j.child);joints[j.name]={...j,node:n,axisV:new T.Vector3(...j.axis),value:0};}
 for(const [name,n]of Object.entries(nodes))if(!children.has(name))robot.add(n);
 // Stereo head and wrist camera housings are exterior references, not action channels.
 const head=mesh(nodes.torso_link4,new T.BoxGeometry(.09,.24,.055),0x647583);head.position.set(.065,0,.476);
 for(const y of [-.084,.084]){const lens=mesh(nodes.torso_link4,new T.CylinderGeometry(.016,.016,.015,24),0x273744);lens.rotation.z=Math.PI/2;lens.position.set(.118,y,.476);}
 const ring=new T.Mesh(new T.TorusGeometry(.063,.004,8,48),new T.MeshBasicMaterial({color:0xd28a2c,depthTest:false}));ring.renderOrder=5;world.add(ring);
 const axisLine=new T.ArrowHelper(new T.Vector3(0,0,1),new T.Vector3(),.16,0xd28a2c,.025,.014);axisLine.line.material.depthTest=false;axisLine.cone.material.depthTest=false;world.add(axisLine);
 const rest={torso_joint1:.28,torso_joint2:-.52,torso_joint3:-.24,torso_joint4:0};
 for(const side of ['left','right']){[-.45,side==='left'?.22:-.22,0,-.75,0,.12,0,0].forEach((v,i)=>rest[`${side}_arm_joint${i+1}`]=v);for(let i=1;i<=2;i++)rest[`${side}_gripper_finger_joint${i}`]=.03;}
 function set(j,a){a=T.MathUtils.clamp(a,...j.limits);j.value=a;if(j.type==='prismatic')j.node.position.copy(j.axisV).multiplyScalar(a);else j.node.quaternion.setFromAxisAngle(j.axisV,a);}
 function resetPose(){robot.position.set(0,0,0);robot.rotation.set(0,0,0);for(const j of Object.values(joints))if(j.type!=='fixed')set(j,rest[j.name]||0);}
 let part='torso',selected='T2',yaw=.78,pitch=.16,distance=4.35,frame=0,forceDirection=-1;
 const focus=new T.Vector3(0,.8,0);let viewFrame=0;
 const sets={torso:['T1','T2','T3','T4'],arms:Array.from({length:8},(_,i)=>'J'+(i+1)),hand:['F1','F2'],base:['vx','vy','w']};
 const jointFor=id=>joints[id[0]==='T'?`torso_joint${id.slice(1)}`:id[0]==='J'?`left_arm_joint${id.slice(1)}`:id[0]==='F'?`left_gripper_finger_joint${id.slice(1)}`:''];
 const controls=panel.querySelector('.r1-controls'),status=panel.querySelector('.r1-status');
 function highlight(){robot.traverse(o=>{if(o.isMesh)o.material.color.copy(o.userData.baseColor);});const j=jointFor(selected);if(j)j.node.traverse(o=>{if(o.isMesh)o.material.color.set(o.parent===j.node?0xe0a14e:0x77bbc7);});else robot.traverse(o=>{if(o.isMesh&&/wheel|steer/.test(o.parent.name))o.material.color.set(0x77bbc7);});}
 function localize(){panel.querySelectorAll('[data-copy]').forEach(e=>e.textContent=text(e.dataset.copy));canvas.title=lang()?'Drag or use arrow keys to rotate':'拖动或使用方向键旋转';canvas.setAttribute('aria-label',lang()?'Interactive R1 Pro v2 model':'可旋转的 R1 Pro v2 三维模型');panel.querySelectorAll('[data-r1-part]').forEach(b=>{const [name,count]=text(b.dataset.r1Part).split(' · ');b.replaceChildren(document.createTextNode(name));const n=document.createElement('b');n.textContent=count;b.append(n);});panel.querySelectorAll('[data-r1-control]').forEach(b=>b.textContent=text(b.dataset.r1Control));panel.querySelector('.r1-detail').textContent=text(part+'Note');panel.querySelector('.model-color-key').textContent=text(part==='hand'?'force':part==='base'?'velocity':'moving');status.textContent='';render();}
 for(const k of Object.keys(sets)){const b=document.createElement('button');b.type='button';b.dataset.r1Part=k;b.addEventListener('click',()=>choosePart(k,true));panel.querySelector('.g1-parts').append(b);}
 function choosePart(p,closeup=false){cancelView();stop();resetPose();forceDirection=-1;part=p;selected=sets[p][0];controls.replaceChildren();for(const id of sets[p]){const b=document.createElement('button');b.type='button';b.dataset.r1Control=id;b.addEventListener('click',()=>animate(id));controls.append(b);}panel.querySelectorAll('[data-r1-part]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r1Part===p));updateSelection();localize();if(closeup)focusPart(p);}

 function cancelView(){cancelAnimationFrame(viewFrame);viewFrame=0;}
 function focusPart(p){
  scene.updateMatrixWorld(true);
  const bounds=new T.Box3();
  for(const [name,n] of Object.entries(nodes)){
   const include=p==='torso'?/^torso_link[1-3]$/.test(name):p==='arms'?/^left_(arm|gripper)/.test(name):p==='hand'?/^left_(gripper|realsense)/.test(name)||name==='left_arm_link7':/^(base_link|steer_motor|wheel_motor)/.test(name);
   if(include)for(const child of n.children)if(child.isMesh)bounds.expandByObject(child);
  }
  if(p==='torso')bounds.expandByPoint(nodes.torso_link4.getWorldPosition(new T.Vector3()).add(new T.Vector3(0,.12,0)));
  const target=bounds.getCenter(new T.Vector3()),angle={torso:.6,arms:1.1,hand:1.05,base:.85}[p],elevation={torso:.12,arms:.14,hand:.3,base:.42}[p];
  const direction=new T.Vector3(Math.sin(angle)*Math.cos(elevation),Math.sin(elevation),Math.cos(angle)*Math.cos(elevation));
  const right=new T.Vector3().crossVectors(new T.Vector3(0,1,0),direction).normalize(),up=new T.Vector3().crossVectors(direction,right);
  const usableWidth=Math.max(140,stage.clientWidth-controls.offsetWidth-48),aspect=usableWidth/stage.clientHeight,tan=Math.tan(T.MathUtils.degToRad(camera.fov/2));
  let fitted=.55;
  for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z]){
   const d=new T.Vector3(x,y,z).sub(target),depth=d.dot(direction);
   fitted=Math.max(fitted,depth+Math.abs(d.dot(up))/(tan*.76),depth+Math.abs(d.dot(right))/(tan*aspect*.76));
  }
  // Keep enough context for the joint's full demonstrated excursion.
  fitted*=p==='arms'?1.14:p==='torso'?1.16:1.06;
  const from={focus:focus.clone(),yaw,pitch,distance},endYaw=yaw+Math.atan2(Math.sin(angle-yaw),Math.cos(angle-yaw)),start=performance.now();
  function move(t){const u=T.MathUtils.smoothstep(t,0,1);focus.lerpVectors(from.focus,target,u);yaw=T.MathUtils.lerp(from.yaw,endYaw,u);pitch=T.MathUtils.lerp(from.pitch,elevation,u);distance=T.MathUtils.lerp(from.distance,fitted,u);render();}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){move(1);return;}
  function tick(now){if(panel.hidden){cancelView();return;}const t=Math.min(1,(now-start)/480);move(t);if(t<1)viewFrame=requestAnimationFrame(tick);else viewFrame=0;}
  viewFrame=requestAnimationFrame(tick);
 }
 function updateSelection(){controls.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r1Control===selected));highlight();}
 function stop(){cancelAnimationFrame(frame);}
 function animate(id){stop();const initial=Object.fromEntries(Object.values(joints).map(j=>[j.name,j.value]));const initialPosition=robot.position.clone(),initialYaw=robot.rotation.z;const needsReturn=Object.values(joints).some(j=>Math.abs(j.value-(rest[j.name]||0))>.0001)||initialPosition.lengthSq()>.0001||Math.abs(initialYaw)>.0001;selected=id;forceDirection=-1;updateSelection();localize();const start=performance.now(),settle=needsReturn?180:0,duration=part==='base'?2400:1700;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function pose(t){const s=Math.sin(Math.PI*t)**2,j=jointFor(id);forceDirection=t<=.5?-1:1;
 if(j){let amplitude={T1:.16,T2:-.26,T3:.2,T4:.28,J1:-.24,J2:.25,J3:.3,J4:-.3,J5:.3,J6:.25,J7:.25,J8:.4,F1:-.022,F2:-.022}[id];set(j,(rest[j.name]||0)+s*amplitude);}
 else{const u=T.MathUtils.smoothstep(t,0,.22),travel=T.MathUtils.smoothstep(t,.22,1),turn=id==='w'?.4*travel:0;robot.position.set(id==='vx'?.24*travel:0,id==='vy'?.24*travel:0,0);robot.rotation.z=turn;
 for(let i=1;i<=3;i++){const steer=joints['steer_motor_joint'+i],wheel=joints['wheel_motor_joint'+i];let angle=id==='vy'?Math.PI/2:id==='w'?Math.atan2(steer.xyz[0],-steer.xyz[1]):0;set(steer,angle*u);const d=id==='w'?Math.hypot(steer.xyz[0],steer.xyz[1])*.4:.24;set(wheel,d*travel/.07);}}
 render();}
 if(reduced){resetPose();pose(.5);return;}function tick(now){if(panel.hidden){stop();return;}const elapsed=now-start;if(elapsed<settle){const u=T.MathUtils.smoothstep(elapsed,0,settle);for(const j of Object.values(joints))if(j.type!=='fixed')set(j,T.MathUtils.lerp(initial[j.name],rest[j.name]||0,u));robot.position.copy(initialPosition).multiplyScalar(1-u);robot.rotation.z=initialYaw*(1-u);render();frame=requestAnimationFrame(tick);return;}resetPose();const t=Math.min(1,(elapsed-settle)/duration);pose(t);if(t<1)frame=requestAnimationFrame(tick);}frame=requestAnimationFrame(tick);}
 function render(){if(panel.hidden||!stage.clientWidth)return;stage.style.minHeight=Math.max(390,controls.scrollHeight+24)+'px';const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.setViewOffset(w,h,-controls.offsetWidth*.5-8,0,w,h);camera.position.set(distance*Math.sin(yaw)*Math.cos(pitch),distance*Math.sin(pitch),distance*Math.cos(yaw)*Math.cos(pitch)).add(focus);camera.lookAt(focus);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);scene.updateMatrixWorld(true);
 const j=jointFor(selected),p=j?j.node.getWorldPosition(new T.Vector3()):robot.getWorldPosition(new T.Vector3());const q=world.worldToLocal(p.clone());ring.position.copy(q);axisLine.position.copy(q);ring.visible=!!j&&part!=='hand';axisLine.visible=!!j;
 if(j){const d=j.axisV.clone().transformDirection(j.node.matrixWorld).transformDirection(world.matrixWorld.clone().invert());ring.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d);axisLine.setLength(part==='hand'?.075:.16,part==='hand'?.016:.025,.012);axisLine.setDirection(part==='hand'?d.multiplyScalar(forceDirection):d);}
 const pp=p.clone().project(camera),px=(pp.x*.5+.5)*w,py=(-pp.y*.5+.5)*h;
 const b=controls.querySelector('[aria-pressed=true]'),svg=stage.querySelector('svg');if(b){const br=b.getBoundingClientRect(),sr=stage.getBoundingClientRect(),x=br.right-sr.left,y=br.top-sr.top+br.height/2;svg.querySelector('path').setAttribute('d',`M ${x} ${y} L ${px} ${py}`);svg.querySelector('circle').setAttribute('cx',px);svg.querySelector('circle').setAttribute('cy',py);}
 renderer.render(scene,camera);}
 let drag=null;canvas.addEventListener('pointerdown',e=>{cancelView();drag={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);});canvas.addEventListener('pointermove',e=>{if(!drag)return;yaw-=(e.clientX-drag.x)*.008;pitch=T.MathUtils.clamp(pitch+(e.clientY-drag.y)*.006,-.12,.9);drag={x:e.clientX,y:e.clientY};render();});for(const e of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(e,()=>drag=null);
 canvas.addEventListener('wheel',e=>{e.preventDefault();cancelView();distance=T.MathUtils.clamp(distance+e.deltaY*.002,.45,6);render();},{passive:false});canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();cancelView();if(e.key==='ArrowLeft')yaw-=.12;if(e.key==='ArrowRight')yaw+=.12;if(e.key==='ArrowUp')pitch=Math.min(.9,pitch+.08);if(e.key==='ArrowDown')pitch=Math.max(-.12,pitch-.08);render();});
 panel.querySelector('[data-r1-reset]').addEventListener('click',()=>{stop();cancelView();resetPose();focus.set(0,.8,0);forceDirection=-1;yaw=.78;pitch=.16;distance=4.35;render();});window.addEventListener('resize',render);window.addEventListener('mm:langchange',localize);window.addEventListener('mm:textscale',render);document.addEventListener('mm-embodiment-change',()=>{stop();cancelView();});new ResizeObserver(render).observe(stage);resetPose();choosePart('torso');return {render};
}
