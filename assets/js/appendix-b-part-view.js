/* Shared, interruptible part framing. Callers own the robot and orbit state. */
export function createPartView(T,{camera,stage,target,get,set,render,hidden}){
 let frame=0;
 function cancel(){cancelAnimationFrame(frame);frame=0;}
 function fit(bounds,yaw,pitch,{margin=1.12,labelWidth=128,minDistance=.42,fov=camera.fov}={}){
  cancel();if(bounds.isEmpty())return;
  const center=bounds.getCenter(new T.Vector3()),direction=new T.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
  const right=new T.Vector3().crossVectors(new T.Vector3(0,1,0),direction).normalize(),up=new T.Vector3().crossVectors(direction,right);
  const aspect=Math.max(140,stage.clientWidth-labelWidth-42)/stage.clientHeight,tan=Math.tan(T.MathUtils.degToRad(fov/2));let distance=minDistance;
  for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z]){
   const p=new T.Vector3(x,y,z).sub(center),depth=p.dot(direction);distance=Math.max(distance,depth+Math.abs(p.dot(up))/(tan*.78),depth+Math.abs(p.dot(right))/(tan*aspect*.78));
  }
  distance*=margin;const from={...get(),fov:camera.fov,target:target.clone()},endYaw=from.yaw+Math.atan2(Math.sin(yaw-from.yaw),Math.cos(yaw-from.yaw)),start=performance.now();
  function move(t){const u=T.MathUtils.smoothstep(t,0,1);target.lerpVectors(from.target,center,u);camera.fov=T.MathUtils.lerp(from.fov,fov,u);set({yaw:T.MathUtils.lerp(from.yaw,endYaw,u),pitch:T.MathUtils.lerp(from.pitch,pitch,u),distance:T.MathUtils.lerp(from.distance,distance,u)});render();}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){move(1);return;}
  function tick(now){if(hidden()){cancel();return;}const t=Math.min(1,(now-start)/480);move(t);if(t<1)frame=requestAnimationFrame(tick);else frame=0;}
  frame=requestAnimationFrame(tick);
 }
 return {fit,cancel};
}
