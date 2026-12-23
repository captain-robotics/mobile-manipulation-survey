(async () => {
 const root=document.getElementById('appendixBG1Atlas'),T=window.MM_THREE;if(!root||!T)return;
 root.innerHTML='<div class="g1-heading"><div><h3>Unitree G1 <span class="g1-policy-name">· BSP</span></h3></div></div><p class="wm-embodiment-intro">BSP 与 Ψ₀ 使用相同的 G1 关节配置：BSP 提供 43 个全身关节目标；Ψ₀ 输出 28 个手臂与手部关节目标，以及 8 个身体命令，由 AMO 转换为腰部 3＋双腿 12 个关节角。两者最终驱动相同的 43 个关节，区别在于策略直接指定哪些运动。双侧关节标签仅展示机器人自身左侧，×2 仍计入两侧。</p><div class="model-direct-controls"><p class="g1-help">拖动旋转 · 滚轮缩放 · 点击标签演示</p><button type="button" data-model-reset title="恢复初始姿态、视角和缩放">复位</button></div><div class="g1-layout"><div class="g1-stage"><canvas aria-label="可旋转的 Unitree G1 三维模型" tabindex="0" title="也可使用键盘方向键旋转"></canvas><svg class="g1-leaders" aria-hidden="true"><path/><circle r="4"/></svg><div class="g1-labels"></div></div><div class="g1-info"><strong class="g1-total">43 个关节控制量</strong><p class="g1-equation">手臂 7×2 + 手部 7×2 + 腰部 3 + 腿部 6×2</p><div class="g1-parts"></div><div class="wm-control-mode g1-interface-mode" role="group" aria-label="动作接口"><span>动作接口</span><button type="button" data-g1-interface="bsp" aria-pressed="true">BSP · 43</button><button type="button" data-g1-interface="psi" aria-pressed="false">Ψ₀ · 36</button></div><p class="g1-interface-summary"></p><p class="g1-detail" aria-live="polite"></p><p class="g1-credit"><a href="https://github.com/unitreerobotics/unitree_ros/tree/master/robots/g1_description" target="_blank" rel="noopener">Unitree 官方模型 ↗</a> · <a href="https://arxiv.org/html/2611.22713" target="_blank" rel="noopener">BSP 论文 ↗</a> · <a href="https://arxiv.org/html/2603.12263v1#S3" target="_blank" rel="noopener">Ψ₀ 接口定义 ↗</a></p></div></div>';
 const parts=[['arms','双臂','7×2','每侧 7 个关节控制量；手指单独计数。','left_elbow_link'],['hand','双手','7×2','Dex3-1：每只手 7 个关节控制量。','left_hand_palm_link'],['torso','腰部','3','腰部 3 个关节：偏航（Yaw）、侧倾（Roll）、俯仰（Pitch）。','waist_roll_link'],['legs','双腿','6×2','每侧 6 个关节控制量。','left_knee_link']];
 root.querySelector('.g1-parts').innerHTML=parts.map(([id,name,n])=>`<button data-part="${id}">${name}<b>${n}</b></button>`).join('');
 const raw=Uint8Array.from(atob(window.MM_G1_PACKED),c=>c.charCodeAt(0));const data=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
 const canvas=root.querySelector('canvas'),stage=canvas.parentElement;let renderer;
 try{renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});}catch(e){root.querySelector('.g1-detail').textContent='此浏览器无法启动 WebGL，请使用支持 WebGL 的浏览器。';return;}
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setClearColor(0xffffff,0);const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.01,50);scene.add(new T.HemisphereLight(0xffffff,0x718092,1.6));for(const [x,y,z,p] of [[3,4,3,2],[-3,2,-2,1.4]]){const l=new T.DirectionalLight(0xffffff,p);l.position.set(x,y,z);scene.add(l);}
 const model=new T.Group();model.rotation.x=-Math.PI/2;scene.add(model);const links={},meshes=[];const nums=s=>s.split(/\s+/).map(Number);const apply=(o,v)=>{o.position.fromArray(nums(v.xyz));const [r,p,y]=nums(v.rpy);o.rotation.set(r,p,y,'ZYX');};
 for(const l of data.links){const node=new T.Group();node.name=l.name;links[l.name]=node;for(const v of l.visuals){const g=data.meshes[v.mesh],geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(g.positions,3));geo.setIndex(g.indices);geo.computeVertexNormals();const rgb=nums(v.color),mat=new T.MeshStandardMaterial({color:new T.Color(0xf0eeea),metalness:.04,roughness:.82});const mesh=new T.Mesh(geo,mat);apply(mesh,v);mesh.userData.base=mat.color.clone();mesh.userData.link=l.name;node.add(mesh);meshes.push(mesh);}}
 const children=new Set();for(const j of data.joints){apply(links[j.child],j);links[j.parent].add(links[j.child]);children.add(j.child);}for(const [name,node] of Object.entries(links))if(!children.has(name))model.add(node);
 model.updateMatrixWorld(true);let box=new T.Box3().setFromObject(model),center=box.getCenter(new T.Vector3());model.position.sub(center);const size=box.getSize(new T.Vector3());let distance=Math.max(size.y,size.x)*2.1,angle=2.05,elevation=.12;const target=new T.Vector3();let selected='arms',interfaceMode='bsp';
 function category(n){if(n==='torso_link')return 'torso';return /hand|thumb|middle|index/.test(n)?'hand':/shoulder|elbow|wrist/.test(n)?'arms':/hip|knee|ankle/.test(n)?'legs':/^waist_/.test(n)?'torso':'';}
 const labels=root.querySelector('.g1-labels');labels.innerHTML=parts.map(([id,name,n])=>`<span data-label="${id}"><small>动作分组</small>${name}<b>${n} 个控制量</b></span>`).join('');
 const controlJoints=[{"code":"L1","side":"left","group":"arms","link":"left_shoulder_pitch_link","zh":"肩俯仰","en":"shoulder pitch","axis":[0.0,1.0,0.0],"index":0,"min":-25,"max":25},{"code":"L2","side":"left","group":"arms","link":"left_shoulder_roll_link","zh":"肩侧摆","en":"shoulder roll","axis":[1.0,0.0,0.0],"index":1,"min":-25,"max":25},{"code":"L3","side":"left","group":"arms","link":"left_shoulder_yaw_link","zh":"肩旋转","en":"shoulder yaw","axis":[0.0,0.0,1.0],"index":2,"min":-25,"max":25},{"code":"L4","side":"left","group":"arms","link":"left_elbow_link","zh":"肘屈伸","en":"elbow","axis":[0.0,1.0,0.0],"index":3,"min":-25,"max":25},{"code":"L5","side":"left","group":"arms","link":"left_wrist_roll_link","zh":"腕滚转","en":"wrist roll","axis":[1.0,0.0,0.0],"index":4,"min":-25,"max":25},{"code":"L6","side":"left","group":"arms","link":"left_wrist_pitch_link","zh":"腕俯仰","en":"wrist pitch","axis":[0.0,1.0,0.0],"index":5,"min":-25,"max":25},{"code":"L7","side":"left","group":"arms","link":"left_wrist_yaw_link","zh":"腕偏航","en":"wrist yaw","axis":[0.0,0.0,1.0],"index":6,"min":-25,"max":25},{"code":"R1","side":"right","group":"arms","link":"right_shoulder_pitch_link","zh":"肩俯仰","en":"shoulder pitch","axis":[0.0,1.0,0.0],"index":0,"min":-25,"max":25},{"code":"R2","side":"right","group":"arms","link":"right_shoulder_roll_link","zh":"肩侧摆","en":"shoulder roll","axis":[1.0,0.0,0.0],"index":1,"min":-25,"max":25},{"code":"R3","side":"right","group":"arms","link":"right_shoulder_yaw_link","zh":"肩旋转","en":"shoulder yaw","axis":[0.0,0.0,1.0],"index":2,"min":-25,"max":25},{"code":"R4","side":"right","group":"arms","link":"right_elbow_link","zh":"肘屈伸","en":"elbow","axis":[0.0,1.0,0.0],"index":3,"min":-25,"max":25},{"code":"R5","side":"right","group":"arms","link":"right_wrist_roll_link","zh":"腕滚转","en":"wrist roll","axis":[1.0,0.0,0.0],"index":4,"min":-25,"max":25},{"code":"R6","side":"right","group":"arms","link":"right_wrist_pitch_link","zh":"腕俯仰","en":"wrist pitch","axis":[0.0,1.0,0.0],"index":5,"min":-25,"max":25},{"code":"R7","side":"right","group":"arms","link":"right_wrist_yaw_link","zh":"腕偏航","en":"wrist yaw","axis":[0.0,0.0,1.0],"index":6,"min":-25,"max":25},{"code":"LH1","side":"left","group":"hand","link":"left_hand_thumb_0_link","zh":"拇指根部","en":"hand thumb 0","axis":[0.0,1.0,0.0],"index":0,"min":-25,"max":25},{"code":"LH2","side":"left","group":"hand","link":"left_hand_thumb_1_link","zh":"拇指近端","en":"hand thumb 1","axis":[0.0,0.0,1.0],"index":1,"min":-25,"max":25},{"code":"LH3","side":"left","group":"hand","link":"left_hand_thumb_2_link","zh":"拇指远端","en":"hand thumb 2","axis":[0.0,0.0,1.0],"index":2,"min":0.0,"max":25},{"code":"LH4","side":"left","group":"hand","link":"left_hand_index_0_link","zh":"食指近端","en":"hand index 0","axis":[0.0,0.0,1.0],"index":3,"min":-25,"max":0.0},{"code":"LH5","side":"left","group":"hand","link":"left_hand_index_1_link","zh":"食指远端","en":"hand index 1","axis":[0.0,0.0,1.0],"index":4,"min":-25,"max":0.0},{"code":"LH6","side":"left","group":"hand","link":"left_hand_middle_0_link","zh":"中指近端","en":"hand middle 0","axis":[0.0,0.0,1.0],"index":5,"min":-25,"max":0.0},{"code":"LH7","side":"left","group":"hand","link":"left_hand_middle_1_link","zh":"中指远端","en":"hand middle 1","axis":[0.0,0.0,1.0],"index":6,"min":-25,"max":0.0},{"code":"RH1","side":"right","group":"hand","link":"right_hand_thumb_0_link","zh":"拇指根部","en":"hand thumb 0","axis":[0.0,1.0,0.0],"index":0,"min":-25,"max":25},{"code":"RH2","side":"right","group":"hand","link":"right_hand_thumb_1_link","zh":"拇指近端","en":"hand thumb 1","axis":[0.0,0.0,1.0],"index":1,"min":-25,"max":25},{"code":"RH3","side":"right","group":"hand","link":"right_hand_thumb_2_link","zh":"拇指远端","en":"hand thumb 2","axis":[0.0,0.0,1.0],"index":2,"min":-25,"max":0.0},{"code":"RH4","side":"right","group":"hand","link":"right_hand_index_0_link","zh":"食指近端","en":"hand index 0","axis":[0.0,0.0,1.0],"index":3,"min":0.0,"max":25},{"code":"RH5","side":"right","group":"hand","link":"right_hand_index_1_link","zh":"食指远端","en":"hand index 1","axis":[0.0,0.0,1.0],"index":4,"min":0.0,"max":25},{"code":"RH6","side":"right","group":"hand","link":"right_hand_middle_0_link","zh":"中指近端","en":"hand middle 0","axis":[0.0,0.0,1.0],"index":5,"min":0.0,"max":25},{"code":"RH7","side":"right","group":"hand","link":"right_hand_middle_1_link","zh":"中指远端","en":"hand middle 1","axis":[0.0,0.0,1.0],"index":6,"min":0.0,"max":25},{"code":"LL1","side":"left","group":"legs","link":"left_hip_pitch_link","zh":"髋俯仰","en":"hip pitch","axis":[0.0,1.0,0.0],"index":0,"min":-25,"max":25},{"code":"LL2","side":"left","group":"legs","link":"left_hip_roll_link","zh":"髋侧摆","en":"hip roll","axis":[1.0,0.0,0.0],"index":1,"min":-25,"max":25},{"code":"LL3","side":"left","group":"legs","link":"left_hip_yaw_link","zh":"髋旋转","en":"hip yaw","axis":[0.0,0.0,1.0],"index":2,"min":-25,"max":25},{"code":"LL4","side":"left","group":"legs","link":"left_knee_link","zh":"膝屈伸","en":"knee","axis":[0.0,1.0,0.0],"index":3,"min":-5.0,"max":25},{"code":"LL5","side":"left","group":"legs","link":"left_ankle_pitch_link","zh":"踝俯仰","en":"ankle pitch","axis":[0.0,1.0,0.0],"index":4,"min":-25,"max":25},{"code":"LL6","side":"left","group":"legs","link":"left_ankle_roll_link","zh":"踝侧倾","en":"ankle roll","axis":[1.0,0.0,0.0],"index":5,"min":-15.0,"max":15.0},{"code":"RL1","side":"right","group":"legs","link":"right_hip_pitch_link","zh":"髋俯仰","en":"hip pitch","axis":[0.0,1.0,0.0],"index":0,"min":-25,"max":25},{"code":"RL2","side":"right","group":"legs","link":"right_hip_roll_link","zh":"髋侧摆","en":"hip roll","axis":[1.0,0.0,0.0],"index":1,"min":-25,"max":25},{"code":"RL3","side":"right","group":"legs","link":"right_hip_yaw_link","zh":"髋旋转","en":"hip yaw","axis":[0.0,0.0,1.0],"index":2,"min":-25,"max":25},{"code":"RL4","side":"right","group":"legs","link":"right_knee_link","zh":"膝屈伸","en":"knee","axis":[0.0,1.0,0.0],"index":3,"min":-5.0,"max":25},{"code":"RL5","side":"right","group":"legs","link":"right_ankle_pitch_link","zh":"踝俯仰","en":"ankle pitch","axis":[0.0,1.0,0.0],"index":4,"min":-25,"max":25},{"code":"RL6","side":"right","group":"legs","link":"right_ankle_roll_link","zh":"踝侧倾","en":"ankle roll","axis":[1.0,0.0,0.0],"index":5,"min":-15.0,"max":15.0},{"code":"W1","side":"center","group":"torso","link":"waist_yaw_link","zh":"腰偏航","en":"waist yaw","axis":[0.0,0.0,1.0],"index":0,"min":-25,"max":25},{"code":"W2","side":"center","group":"torso","link":"waist_roll_link","zh":"腰侧倾","en":"waist roll","axis":[1.0,0.0,0.0],"index":1,"min":-25,"max":25},{"code":"W3","side":"center","group":"torso","link":"torso_link","zh":"腰俯仰","en":"waist pitch","axis":[0.0,1.0,0.0],"index":2,"min":-25,"max":25}];
 const restPose=new Map(controlJoints.map(j=>[j.code,links[j.link].quaternion.clone()]));
 const restPosition=model.position.clone(),restRotation=model.quaternion.clone();
 let commandPhase=0;
 let activeJoint='L1',activeCommand='roll',motionFrame=0;
 const jointOverlay=document.createElement('div');jointOverlay.className='g1-joint-overlay';stage.append(jointOverlay);
 jointOverlay.innerHTML='<svg aria-hidden="true"></svg>'+controlJoints.map(j=>`<button type="button" data-joint="${j.code}" aria-label="${j.code} ${j.zh}">${j.code}<span>${j.zh}</span></button>`).join('');
 const commands=[
  {id:'roll',group:'posture',symbol:'r',name:'躯干侧倾目标',kind:'rotation',axis:[1,0,0]},
  {id:'pitch',group:'posture',symbol:'p',name:'躯干俯仰目标',kind:'rotation',axis:[0,0,-1]},
  {id:'yaw',group:'posture',symbol:'y',name:'躯干偏航目标',kind:'rotation',axis:[0,1,0]},
  {id:'height',group:'posture',symbol:'h',name:'身体高度',kind:'translation',axis:[0,-1,0]},
  {id:'vx',group:'navigation',symbol:'vₓ',name:'前后速度',kind:'translation',axis:[1,0,0]},
  {id:'vy',group:'navigation',symbol:'vᵧ',name:'侧向速度',kind:'translation',axis:[0,0,-1]},
  {id:'yawRate',group:'navigation',symbol:'ω',name:'偏航角速度',kind:'rotation',axis:[0,1,0]},
  {id:'heading',group:'navigation',symbol:'ψ',name:'目标朝向',kind:'heading',axis:[0,1,0]}
 ];
 const commandOverlay=document.createElement('div');commandOverlay.className='g1-command-overlay';commandOverlay.hidden=true;stage.append(commandOverlay);
 commandOverlay.innerHTML='<span class="g1-command-caption">身体运动命令</span>'+commands.map(c=>`<button type="button" data-body-command="${c.id}"><b>${c.symbol}</b><span>${c.name}</span></button>`).join('')+'<span class="g1-controller-tag">8 维命令 → AMO → 腰 3＋腿 12 个关节</span>';
 const commandLabel=document.createElement('span');commandLabel.className='g1-command-label';commandLabel.hidden=true;stage.append(commandLabel);
 const guide=document.createElement('div');guide.className='g1-arm-guide';root.querySelector('.g1-detail').after(guide);
 guide.innerHTML='<p></p><div class="g1-joint-selected" aria-live="polite"></div><p class="g1-command-note" hidden>蓝色图形表示命令目标；机器人联动展示一种可能的身体运动。动画为人工编排的运动学示意，不是 AMO 输出，不代表唯一的关节解或真实平衡步态。</p>';
 const axisRing=new T.Mesh(new T.TorusGeometry(.04,.002,8,48),new T.MeshBasicMaterial({color:0xe68a28,depthTest:false}));axisRing.renderOrder=10;
 const cyan=0x168eab,commandVisual=new T.Group();scene.add(commandVisual);
 const directionArrow=new T.ArrowHelper(new T.Vector3(1,0,0),new T.Vector3(),.35,cyan,.07,.035);commandVisual.add(directionArrow);
 const rotationRing=new T.Mesh(new T.TorusGeometry(.20,.006,8,64,Math.PI*1.6),new T.MeshBasicMaterial({color:cyan,depthTest:false}));rotationRing.renderOrder=11;commandVisual.add(rotationRing);
 const tip=new T.Mesh(new T.ConeGeometry(.025,.07,12),new T.MeshBasicMaterial({color:cyan,depthTest:false}));tip.position.set(.20,0,0);rotationRing.add(tip);
 const headingReference=new T.ArrowHelper(new T.Vector3(1,0,0),new T.Vector3(),.38,0x8997a6,.05,.025);commandVisual.add(headingReference);
 const targetFrame=new T.Group(),referenceFrame=new T.Group();commandVisual.add(referenceFrame,targetFrame);
 for(const axis of [[1,0,0],[0,1,0],[0,0,1]]){
  referenceFrame.add(new T.ArrowHelper(new T.Vector3(...axis),new T.Vector3(),.25,0x8997a6,.04,.02));
  targetFrame.add(new T.ArrowHelper(new T.Vector3(...axis),new T.Vector3(),.30,cyan,.05,.025));
 }
 const descriptions={
  arms:'每侧手臂包含肩部 3、肘部 1、腕部 3 个关节控制量，双臂合计 7×2；手指另计。',
  hand:'每只 Dex3-1 手包含拇指 3、食指 2、中指 2 个关节控制量，双手合计 7×2。选择标签可分别查看各指节的运动。',
  torso:'BSP：腰部 3 个关节分别接收目标角度；橙色圆环标出当前关节转轴。',
  legs:'BSP：每侧髋 3、膝 1、踝 2 个关节，共 6×2。这里只展示左侧；每个标签对应一个关节目标。',
  posture:'Ψ₀：躯干姿态指令 RPY（3）＋身体高度（1）。蓝色坐标架表示姿态目标，灰色坐标架仅作示意参考；它们不是腰部三个电机的目标角，也不规定论文未说明的参考坐标系。',
  navigation:'Ψ₀：前后速度、侧向速度、偏航角速度和目标朝向共 4 个命令。AMO 将身体与移动命令转为下肢和躯干关节动作。'
 };
 function bodyMode(){return interfaceMode==='psi'&&['posture','navigation'].includes(selected);}
 function currentJoint(){return controlJoints.find(j=>j.code===activeJoint);}
 function currentCommand(){return commands.find(c=>c.id===activeCommand);}
 function stopMotion(){cancelAnimationFrame(motionFrame);motionFrame=0;}
 function restorePose(){for(const j of controlJoints)links[j.link].quaternion.copy(restPose.get(j.code));model.position.copy(restPosition);model.quaternion.copy(restRotation);}
 function resetMotion(){stopMotion();commandPhase=0;restorePose();}
 function jointOffset(code,radians){const j=controlJoints.find(j=>j.code===code);links[j.link].quaternion.copy(restPose.get(code)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(...j.axis),radians));}
 // The highlighted set describes this illustration, not AMO's learned activation pattern.
 function commandJoints(){
  const sets={roll:['W2','LL2','RL2','LL6','RL6'],pitch:['W3','LL1','RL1','LL4','RL4','LL5','RL5'],yaw:['W1','LL3','RL3'],height:['LL1','RL1','LL4','RL4','LL5','RL5']};
  return sets[activeCommand]||['W1','W2',...controlJoints.filter(j=>j.group==='legs').map(j=>j.code)];
 }
 const participatingNote=document.createElement('p');participatingNote.className='g1-participating-note';guide.append(participatingNote);
 function highlight(){
  const c=currentCommand(),j=currentJoint();
  for(const m of meshes){
   let color=m.userData.base;
   if(bodyMode()){
    const participating=commandJoints().some(code=>controlJoints.find(j=>j.code===code).link===m.userData.link);
    if(participating)color=new T.Color(0x28a9c5);
    else if(['torso','legs'].includes(category(m.userData.link)))color=new T.Color(0xd9e8eb);
   }else if(m.userData.link===j.link)color=new T.Color(0xe69a45);
   else if(category(m.userData.link)===selected&&(j.side==='center'||m.userData.link.startsWith('left_')))color=new T.Color(0xd9dde1);
   m.material.color.copy(color);
  }
 }
 function syncSelection(){
  const body=bodyMode();root.dataset.interface=interfaceMode;
  root.querySelectorAll('[data-part]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.part===selected)));
  jointOverlay.querySelectorAll('[data-joint]').forEach(b=>b.setAttribute('aria-pressed',String(!body&&b.dataset.joint===activeJoint)));
  commandOverlay.querySelectorAll('[data-body-command]').forEach(b=>{const c=commands.find(x=>x.id===b.dataset.bodyCommand);b.hidden=c.group!==selected;b.setAttribute('aria-pressed',String(body&&c.id===activeCommand));});
  guide.querySelector('p').textContent=descriptions[selected];
  guide.querySelector('.g1-command-note').hidden=!body;guide.querySelector('.g1-command-note').textContent=body&&activeCommand==='heading'?'灰色为参考朝向，蓝色为目标朝向；与指定转向速度的 ω 命令不同。':body&&activeCommand==='yawRate'?'ω 指定转向速度，ψ 指定目标朝向。动画仅示意方向，不复现 AMO 控制。':'蓝色图形表示命令目标；机器人联动展示一种可能的身体运动。动画为人工编排的运动学示意，不是 AMO 输出，不代表唯一的关节解或真实平衡步态。';
  guide.querySelector('.g1-joint-selected').textContent=body?`${currentCommand().symbol} · ${currentCommand().name} · 身体运动命令`:`${activeJoint} · ${currentJoint().side==='center'?'腰部':'左侧'} ${currentJoint().zh}`;
  if(!body){const j=currentJoint();links[j.link].add(axisRing);axisRing.position.set(0,0,0);axisRing.scale.setScalar(selected==='hand'?.23:1);axisRing.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(...j.axis));}
  participatingNote.hidden=!body;participatingNote.textContent='蓝色高亮：本示意中参与联动的部位。一次身体命令可带动多个关节，不增加策略控制量。';
  highlight();render();
 }
 function chooseJoint(code,preview=false){
  let j=controlJoints.find(x=>x.code===code);if(j.side==='right')j=controlJoints.find(x=>x.group===j.group&&x.index===j.index&&x.side==='left');
  if(interfaceMode==='psi'&&['legs','torso'].includes(j.group)){select(j.group==='legs'?'navigation':'posture');return;}
  resetMotion();activeJoint=j.code;selected=j.group;syncSelection();if(preview&&!matchMedia('(prefers-reduced-motion: reduce)').matches)playJoint();
 }
 function select(id){resetMotion();selected=id;if(bodyMode())activeCommand=commands.find(c=>c.group===id).id;else activeJoint=controlJoints.find(j=>j.group===id&&j.side!=='right').code;syncSelection();}
 function setInterface(next){
  if(next===interfaceMode)return;
  // Freeze ongoing motion; retain every joint, root transform and camera parameter.
  stopMotion();interfaceMode=next;
  if(next==='psi'){
   if(selected==='torso'){selected='posture';activeCommand={W1:'yaw',W2:'roll',W3:'pitch'}[activeJoint]||'roll';}
   else if(selected==='legs'){selected='navigation';activeCommand='vx';}
  }else{
   if(selected==='posture'){selected='torso';activeJoint={roll:'W2',pitch:'W3',yaw:'W1',height:'W3'}[activeCommand];}
   else if(selected==='navigation'){selected='legs';activeJoint='LL1';}
  }
  updateInterface();syncSelection();
 }
 function updateInterface(){
  const psi=interfaceMode==='psi';
  root.querySelector('.g1-policy-name').textContent=psi?'· Ψ₀':'· BSP';
  root.querySelector('.g1-total').textContent=psi?'36 个策略控制量':'43 个关节控制量';
  root.querySelector('.g1-equation').textContent=psi?'手臂 7×2 + 手部 7×2 + 姿态与高度 4 + 移动与朝向 4':'手臂 7×2 + 手部 7×2 + 腰部 3 + 腿部 6×2';
  const groups=psi?[['arms','双臂','7×2'],['hand','双手','7×2'],['posture','姿态与高度','4'],['navigation','移动与朝向','4']]:parts;
  root.querySelector('.g1-parts').innerHTML=groups.map(([id,name,n])=>`<button type="button" data-part="${id}">${name}<b>${n}</b></button>`).join('');
  root.querySelectorAll('[data-g1-interface]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.g1Interface===interfaceMode)));
  root.querySelector('.g1-interface-summary').textContent=psi?"当前展示 Ψ₀：蓝色标记身体目标及示意中参与联动的部位。8 维命令 → AMO → 腰腿 15 个关节角。依据：原论文 §III–III-A。":"当前展示 BSP：橙色标记单个关节目标。切换 Ψ₀，可在保持模型姿态和视角的同时比较身体命令。";
 }
 function playJoint(){
  resetMotion();const start=performance.now(),j=currentJoint();
  const step=now=>{if(root.hidden||document.hidden){stopMotion();return;}const t=Math.min(1,(now-start)/2600);jointOffset(j.code,(t<.5?j.max:j.min)*(1-Math.cos(4*Math.PI*t))/2*Math.PI/180);render();if(t<1)motionFrame=requestAnimationFrame(step);else{stopMotion();jointOffset(j.code,0);render();}};
  motionFrame=requestAnimationFrame(step);
 }
 // Contact-aware kinematic illustration: fixed world-space support-foot poses.
 // This IK visualization does not simulate AMO, balance, forces or friction.
 model.updateMatrixWorld(true);
 const footRest=['left','right'].map(side=>({p:links[side+'_ankle_roll_link'].getWorldPosition(new T.Vector3()),q:links[side+'_ankle_roll_link'].getWorldQuaternion(new T.Quaternion())}));
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*x*(10+x*(-15+6*x));};
 const legAngles=[[0,0,0,0,0,0],[0,0,0,0,0,0]];
 function solveFoot(i,goal){
  const codes=Array.from({length:6},(_,k)=>(i?'R':'L')+'L'+(k+1));
  const foot=links[(i?'right':'left')+'_ankle_roll_link'],q=legAngles[i];
  const update=()=>{codes.forEach((code,k)=>jointOffset(code,q[k]));model.updateMatrixWorld(true);};
  const error=()=>{const p=foot.getWorldPosition(new T.Vector3()),r=goal.q.clone().multiply(foot.getWorldQuaternion(new T.Quaternion()).invert());if(r.w<0)r.set(-r.x,-r.y,-r.z,-r.w);return [goal.p.x-p.x,goal.p.y-p.y,goal.p.z-p.z,r.x*.6,r.y*.6,r.z*.6];};
  update();
  for(let iter=0;iter<30;iter++){
   const e=error();if(Math.hypot(...e)<.00008)break;
   const cols=q.map((v,k)=>{q[k]=v+.0001;update();const ep=error();q[k]=v;return ep.map((x,j)=>(e[j]-x)/.0001);});update();
   const a=cols.map((col,j)=>cols.map((other,k)=>col.reduce((sum,x,r)=>sum+x*other[r],0)+(j===k?.00006:0)).concat(col.reduce((sum,x,r)=>sum+x*e[r],0)));
   for(let j=0;j<6;j++){let pivot=j;for(let k=j+1;k<6;k++)if(Math.abs(a[k][j])>Math.abs(a[pivot][j]))pivot=k;[a[j],a[pivot]]=[a[pivot],a[j]];const d=a[j][j];for(let k=j;k<7;k++)a[j][k]/=d;for(let r=0;r<6;r++)if(r!==j){const f=a[r][j];for(let k=j;k<7;k++)a[r][k]-=f*a[j][k];}}
   for(let k=0;k<6;k++)q[k]=Math.max(k===3?0:-1.2,Math.min(k===3?1.6:1.2,q[k]+Math.max(-.16,Math.min(.16,a[k][6]))));update();
  }
 }
 function walkIllustration(progress){
  progress=Math.max(0,Math.min(1,progress));
  const turn=['yawRate','heading'].includes(activeCommand),sideways=activeCommand==='vy';
  const displacement=new T.Vector3(turn?0:sideways?0:.14,0,sideways?-.10:0),yaw=turn?.28:0;
  const rotation=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),yaw);
  const pivot=footRest[0].p.clone().add(footRest[1].p).multiplyScalar(.5);
  const destination=footRest.map(f=>({p:f.p.clone().sub(pivot).applyQuaternion(rotation).add(pivot).add(displacement),q:rotation.clone().multiply(f.q)}));
  const step=Math.min(1,Math.floor(progress*2)),u=progress*2-step,travel=smooth((u-.18)/.64);
  const goals=footRest.map((f,i)=>i<step?destination[i]:i>step?f:{p:f.p.clone().lerp(destination[i].p,travel),q:f.q.clone().slerp(destination[i].q,travel)});
  const lift=(u>.18&&u<.82)?.075*Math.pow(Math.sin(Math.PI*(u-.18)/.64),2):0;
  goals[step]={p:goals[step].p.clone(),q:goals[step].q.clone()};goals[step].p.y+=lift;
  const body=(step+smooth(u))/2,settle=Math.pow(Math.sin(Math.PI*progress),2);
  const bodyRotation=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),yaw*body);
  model.position.copy(restPosition).sub(pivot).applyQuaternion(bodyRotation).add(pivot).addScaledVector(displacement,body);model.position.y-=.065*settle;
  model.position.z+=(step===0?.024:-.024)*Math.pow(Math.sin(Math.PI*u),2);
  model.quaternion.copy(restRotation).premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),yaw*body));
  jointOffset('W1',turn?-.12*Math.sin(Math.PI*progress):.07*Math.sin(2*Math.PI*progress));
  jointOffset('W2',(step===0?.07:-.07)*Math.pow(Math.sin(Math.PI*u),2));
  for(let i=0;i<2;i++)solveFoot(i,goals[i]);
 }
 function applyCommand(t,progress=0){
  // Authored kinematic illustration, NOT an AMO rollout or controller mapping.
  restorePose();commandPhase=t;
  const id=activeCommand;
  const ankleY=()=>{model.updateMatrixWorld(true);return (links.left_ankle_roll_link.getWorldPosition(new T.Vector3()).y+links.right_ankle_roll_link.getWorldPosition(new T.Vector3()).y)/2;};
  const floorY=ankleY();
  if(id==='roll'){
   jointOffset('W2',t*.30);
   for(const side of ['L','R']){jointOffset(side+'L2',-t*.18);jointOffset(side+'L6',t*.18);}
  }else if(id==='pitch'){
   jointOffset('W3',t*.34);
   for(const side of ['L','R']){jointOffset(side+'L1',-t*.22);jointOffset(side+'L4',Math.abs(t)*.30);jointOffset(side+'L5',t*.22-Math.abs(t)*.30);}
  }else if(id==='yaw'){
   jointOffset('W1',t*.38);
   for(const side of ['L','R'])jointOffset(side+'L3',-t*.18);
  }else if(id==='height'){
   const bend=1.0*Math.abs(t);
   for(const side of ['L','R']){jointOffset(side+'L1',-bend/2);jointOffset(side+'L4',bend);jointOffset(side+'L5',-bend/2);}
  }else{
   walkIllustration(progress);render();return;
  }
  model.position.y+=floorY-ankleY();
  render();
 }
 function chooseCommand(id,preview=true){resetMotion();legAngles.forEach(q=>q.splice(0,6,-.15,0,0,.30,-.15,0));activeCommand=id;selected=currentCommand().group;syncSelection();if(!preview||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const start=performance.now();const step=now=>{if(root.hidden||document.hidden){stopMotion();return;}const t=Math.min(1,(now-start)/(selected==='navigation'?5200:3600));applyCommand(['height','heading'].includes(activeCommand)?Math.pow(Math.sin(Math.PI*t),2):Math.sin(2*Math.PI*t),t);if(t<1)motionFrame=requestAnimationFrame(step);else{stopMotion();commandPhase=0;if(selected!=='navigation')restorePose();render();}};motionFrame=requestAnimationFrame(step);
 }
 function renderJointControls(w,h){
  jointOverlay.hidden=bodyMode();if(jointOverlay.hidden)return;
  const svg=jointOverlay.querySelector('svg');svg.setAttribute('viewBox',`0 0 ${w} ${h}`);let paths='';
  const leftX=links.left_shoulder_pitch_link.getWorldPosition(new T.Vector3()).project(camera).x,rightX=links.right_shoulder_pitch_link.getWorldPosition(new T.Vector3()).project(camera).x;
  for(const j of controlJoints){
   const b=jointOverlay.querySelector(`[data-joint="${j.code}"]`);b.hidden=j.group!==selected||j.side!==currentJoint().side;if(b.hidden)continue;
   const v=links[j.link].getWorldPosition(new T.Vector3()).project(camera),x=(v.x+1)*w/2,y=(1-v.y)*h/2;
   const onLeft=j.side==='center'||leftX<=rightX,english=root.closest('[data-model-lang]')?.dataset.modelLang==='en',bw=english?(w<420?96:124):(w<420?62:88),lx=onLeft?10:w-bw-10,ly=70+j.index*43;
   Object.assign(b.style,{left:lx+'px',top:ly+'px',width:bw+'px'});
   if(v.z<-1||v.z>1||x<0||x>w||y<0||y>h||j.code!==activeJoint)continue;
   const ex=onLeft?lx+bw:lx,ey=ly+14;paths+=`<path class="active" d="M ${ex} ${ey} L ${onLeft?ex+14:ex-14} ${ey} L ${x} ${y}"/><circle class="active" cx="${x}" cy="${y}" r="4"/>`;
  }
  svg.innerHTML=paths;
 }
 function renderCommand(){
  const c=currentCommand(),pelvis=links.pelvis.getWorldPosition(new T.Vector3()),torso=links.torso_link.getWorldPosition(new T.Vector3());
  commandVisual.position.copy(selected==='posture'&&c.id!=='height'?torso:pelvis);
  const postureRotation=c.group==='posture'&&c.kind==='rotation';
  targetFrame.visible=referenceFrame.visible=postureRotation;
  targetFrame.quaternion.setFromAxisAngle(new T.Vector3(...c.axis),.35+commandPhase*.35);
  rotationRing.visible=c.kind==='rotation'&&!postureRotation;directionArrow.visible=c.kind!=='rotation';headingReference.visible=c.kind==='heading';
  if(rotationRing.visible){rotationRing.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(...c.axis));rotationRing.rotateZ(commandPhase*.5);}
  directionArrow.setLength(.35+Math.abs(commandPhase)*.16,.07,.035);
  directionArrow.setDirection(c.kind==='heading'?new T.Vector3(1,0,0).applyQuaternion(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),.28)):new T.Vector3(...c.axis));
  commandLabel.textContent=c.symbol+' · '+c.name;
  const p=commandVisual.position.clone().project(camera),w=stage.clientWidth,h=stage.clientHeight;
  const x=(p.x+1)*w/2,y=(1-p.y)*h/2;
  commandLabel.hidden=p.z<-1||p.z>1||x<0||x>w||y<0||y>h;
  commandLabel.style.left=Math.max(8,Math.min(w-165,x+20))+'px';commandLabel.style.top=Math.max(12,Math.min(h-80,y+32))+'px';
 }
 function render(){
  const w=stage.clientWidth,h=stage.clientHeight;if(root.hidden||!w||!h)return;
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.set(Math.sin(angle)*distance,Math.sin(elevation)*distance,Math.cos(angle)*distance).add(target);camera.lookAt(target);camera.updateProjectionMatrix();model.updateMatrixWorld(true);
  axisRing.visible=!bodyMode();commandVisual.visible=bodyMode();commandOverlay.hidden=!bodyMode();commandLabel.hidden=!bodyMode();
  if(bodyMode())renderCommand();renderer.render(scene,camera);root.querySelector('.g1-leaders').style.display='none';labels.hidden=true;renderJointControls(w,h);
 }
 root.addEventListener('click',e=>{
  const mode=e.target.closest('[data-g1-interface]'),part=e.target.closest('[data-part]'),joint=e.target.closest('[data-joint]'),command=e.target.closest('[data-body-command]');
  if(mode)setInterface(mode.dataset.g1Interface);else if(part)select(part.dataset.part);else if(joint)chooseJoint(joint.dataset.joint,true);else if(command)chooseCommand(command.dataset.bodyCommand);
  if(e.target.closest('[data-model-reset]')){resetMotion();target.set(0,0,0);distance=Math.max(size.y,size.x)*2.1;angle=2.05;elevation=.12;syncSelection();}
 });
 document.addEventListener('mm-embodiment-change',stopMotion);document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMotion();});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-embodiment]');if(b&&['BSP','Ψ₀'].includes(b.dataset.embodiment)){setInterface(b.dataset.embodiment==='BSP'?'bsp':'psi');root.scrollIntoView({block:'center'});}});
 let drag,press;
 canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];press=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;angle-=(e.clientX-drag[0])*.008;elevation=Math.max(-.55,Math.min(.65,elevation+(e.clientY-drag[1])*.005));drag=[e.clientX,e.clientY];render();});
 canvas.addEventListener('pointerup',e=>{if(!press||Math.hypot(e.clientX-press[0],e.clientY-press[1])>5)return;const rect=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2),camera);const hit=ray.intersectObjects(meshes)[0];if(!hit)return;for(let node=hit.object.parent;node;node=node.parent){const j=controlJoints.find(j=>j.link===node.name);if(j){chooseJoint(j.code,true);return;}}});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>drag=null);
 canvas.addEventListener('wheel',e=>{e.preventDefault();distance=Math.max(.25,Math.min(size.y*5,distance*Math.exp(e.deltaY*.001)));render();},{passive:false});
 canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')angle-=.15;if(e.key==='ArrowRight')angle+=.15;if(e.key==='ArrowUp')elevation=Math.min(.65,elevation+.1);if(e.key==='ArrowDown')elevation=Math.max(-.55,elevation-.1);render();});
 window.addEventListener('resize',render);new ResizeObserver(render).observe(stage);updateInterface();syncSelection();
})().catch(e=>{console.error(e);const el=document.querySelector('#appendixBG1Atlas .g1-detail');if(el)el.textContent='模型加载失败，请刷新页面。';});
