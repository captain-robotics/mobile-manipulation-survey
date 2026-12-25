/* Appendix B shell is interactive immediately; geometry is fetched on demand. */
import * as THREE from 'three';
const root=document.getElementById('appendixBAtlas');
if(root){
  root.innerHTML = `<div class="wm-intro"><h3>机器人本体与动作接口</h3><p>以下选取轮式单臂、轮式双臂和人形机器人，将表 B.1 中的代表性配置对应到三维本体，展示各控制量对应的部位与运动。</p></div>
    <div class="wm-tabs" role="tablist" aria-label="机器人本体">
      <button role="tab" id="wm-tab-rt1" aria-controls="wm-wheeled" data-robot="rt1">01 <span>轮式单臂<small>RT-1 · 11</small></span></button>
      <button role="tab" id="wm-tab-aloha" aria-controls="wm-wheeled" data-robot="aloha">02 <span>轮式双臂<small>Mobile ALOHA · 16</small></span></button>
      <button role="tab" id="wm-tab-r1" aria-controls="appendixBR1Atlas" data-robot="r1">03 <span>轮式双臂<small>R1 Pro v2 · 27</small></span></button>
      <button role="tab" id="wm-tab-g1" aria-controls="appendixBG1Atlas" data-robot="g1">04 <span>人形<small>G1 · BSP / Ψ₀</small></span></button>
    </div><section id="wm-wheeled" role="tabpanel"></section><section id="appendixBR1Atlas" role="tabpanel" aria-labelledby="wm-tab-r1" hidden></section><section id="appendixBG1Atlas" role="tabpanel" aria-labelledby="wm-tab-g1" hidden></section><p class="model-reading-note">动画为运动学示意，不代表论文策略或 AMO 的实际输出，也不模拟动态平衡；演示幅度不代表真机完整活动范围。计数规则见表 B.1 表注；模型与论文来源见各本体链接。</p>`;
 let selected='rt1',wantedInterface='bsp',ticket=0,wheels,g1,r1;
 const jobs=new Map();
 const jsonGzip=async url=>{for(let attempt=0;attempt<2;attempt++){try{const r=await fetch(url,attempt?{cache:'reload'}:{});if(!r.ok)throw new Error(`Model HTTP ${r.status}`);const bytes=new Uint8Array(await r.arrayBuffer());return await (bytes[0]===31&&bytes[1]===139?new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json():JSON.parse(new TextDecoder().decode(bytes)));}catch(error){if(attempt)throw error;}}};
 function mark(id){selected=id;document.dispatchEvent(new Event('mm-embodiment-change'));root.querySelectorAll('[data-robot]').forEach(b=>{const on=b.dataset.robot===id;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on){const tabs=b.parentElement;tabs.scrollLeft+=b.getBoundingClientRect().left-tabs.getBoundingClientRect().left-(tabs.clientWidth-b.offsetWidth)/2;}});root.querySelector('#wm-wheeled').hidden=id==='g1'||id==='r1';root.querySelector('#appendixBR1Atlas').hidden=id!=='r1';root.querySelector('#appendixBG1Atlas').hidden=id!=='g1';}
 async function show(id){
  mark(id);const current=++ticket,key=['g1','r1'].includes(id)?id:'wheels',panel=root.querySelector(id==='g1'?'#appendixBG1Atlas':id==='r1'?'#appendixBR1Atlas':'#wm-wheeled');
  if(!jobs.has(key)){
   panel.innerHTML='<p class="model-load-state" role="status">正在加载三维模型…</p>';panel.setAttribute('aria-busy','true');
   jobs.set(key,(async()=>{if(key==='r1'){const [m,d]=await Promise.all([import('./appendix-b-r1.js?v=model-labels-17'),jsonGzip('assets/appendix-b/r1/model.json.gz?v=2')]);r1=await m.initR1(THREE,d);}else if(key==='g1'){const [m,d]=await Promise.all([import('./appendix-b-3d.js?v=model-layout-19'),jsonGzip('assets/appendix-b/g1/model.json.gz')]);g1=await m.initG1(THREE,d);}else{const [m,d]=await Promise.all([import('./appendix-b-white-models.js?v=rt1-transition-21'),jsonGzip('assets/appendix-b/white-models/detail.json.gz')]);wheels=await m.initWheels(THREE,d);}})());
  }
  try{await jobs.get(key);panel.removeAttribute('aria-busy');if(current!==ticket)return;mark(id);if(id==='g1'){g1.setInterface(wantedInterface);g1.render();}else if(id==='r1')r1.render();else wheels.setRobot(id);window.dispatchEvent(new Event('resize'));}
  catch(e){console.error(e);jobs.delete(key);panel.removeAttribute('aria-busy');panel.innerHTML='<p role="alert">三维模型加载失败，请重试。</p><button type="button" data-model-retry>重试</button>';}
 }
 root.querySelector('.wm-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-robot]');if(b)show(b.dataset.robot);});
 root.addEventListener('click',e=>{if(e.target.closest('[data-model-retry]'))show(selected);});
 root.querySelector('.wm-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const tabs=[...root.querySelectorAll('[data-robot]')],i=tabs.indexOf(document.activeElement),next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length;tabs[next].focus();show(tabs[next].dataset.robot);});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-embodiment]');if(!b)return;const id={'BSP':'g1','Ψ₀':'g1','RT-1':'rt1','Mobile ALOHA':'aloha','MobileRUA':'r1'}[b.dataset.embodiment];if(!id)return;wantedInterface=b.dataset.embodiment==='Ψ₀'?'psi':'bsp';show(id);root.scrollIntoView({block:'start',behavior:'instant'});});
 mark('rt1');const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();show(selected);}},{rootMargin:'250px'});observer.observe(root);
}
