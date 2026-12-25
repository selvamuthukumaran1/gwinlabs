(() => {
'use strict';
const systems = {
 nervous:{title:'Nervous system',gene:'HTT',condition:'Huntington disease',description:'The brain and nervous system coordinate movement, sensation and cognition. Some inherited conditions affect nerve cells over time.',note:'HTT repeat expansions require a dedicated assay. Standard WES may not reliably detect them.'},
 cardiovascular:{title:'Cardiovascular system',gene:'LDLR',condition:'Familial hypercholesterolemia',description:'The heart and blood vessels circulate blood throughout the body. Certain LDLR variants can affect how LDL cholesterol is cleared.',note:'A variant alone cannot establish a diagnosis. Lipid measurements, family history and clinical review matter.'},
 respiratory:{title:'Respiratory system',gene:'CFTR',condition:'Cystic fibrosis',description:'The lungs exchange oxygen and carbon dioxide. CFTR-related disease can affect the lungs and other organs.',note:'Interpretation depends on the specific variants, inheritance and clinical findings.'},
 metabolic:{title:'Metabolic system',gene:'GCK',condition:'GCK-related monogenic diabetes',description:'Metabolism includes the regulation of blood glucose. Certain GCK variants can change the glucose threshold for insulin release.',note:'Glucose results, personal history and specialist evaluation are needed for interpretation.'},
 hepatic:{title:'Hepatic system',gene:'HFE',condition:'HFE-related hereditary hemochromatosis',description:'The liver helps regulate metabolism and iron storage. Some HFE variants are associated with increased iron absorption.',note:'Penetrance varies. Iron studies and clinical context are important.'},
 renal:{title:'Renal system',gene:'PKD1',condition:'Autosomal dominant polycystic kidney disease',description:'The kidneys filter blood and regulate fluid balance. Certain PKD1 variants are associated with inherited kidney cysts.',note:'Imaging, family history and validated genetic testing may be needed.'}
};
const classes = {
 'Pathogenic':'Evidence supports a disease-causing role for this variant in the specified gene–disease context. Clinical correlation remains essential.',
 'Likely pathogenic':'Evidence strongly supports a disease-causing role, with some remaining uncertainty.',
 'Uncertain significance':'Available evidence is insufficient or conflicting. A VUS should not be used on its own to guide clinical decisions.',
 'Likely benign':'Evidence strongly supports a benign interpretation for the specified disease context.',
 'Benign':'Evidence supports a benign interpretation for the specified disease context.'
};
const canvas=document.querySelector('#anatomy-canvas'),ctx=canvas.getContext('2d');
if(!ctx)return;
let selected='cardiovascular',angle=.18,manual=false,frame=0,w=0,h=0,drag=null;
const body=[],organs=[];
function mesh(rows,color,target,detail=2,segments=20){
 // Rows contain y, center x, center z, horizontal radius and depth radius.
 const rings=[];
 function cat(a,b,c,d,t){return .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);}
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<detail;j++){
  let t=j/detail, a=rows[Math.max(0,i-1)],b=rows[i],c=rows[i+1],d=rows[Math.min(rows.length-1,i+2)];
  rings.push(b.map((_,k)=>cat(a[k],b[k],c[k],d[k],t)));
 }
 rings.push(rows[rows.length-1]);
 let points=rings.map(([y,x,z,rx,rz])=>Array.from({length:segments},(_,j)=>{
  let a=j*2*Math.PI/segments;return [x+Math.max(.001,rx)*Math.cos(a),y,z+Math.max(.001,rz)*Math.sin(a)];
 }));
 let faces=[];
 for(let i=0;i<points.length-1;i++)for(let j=0;j<segments;j++){
  let k=(j+1)%segments;faces.push([points[i][j],points[i+1][j],points[i+1][k],points[i][k]]);
 }
 target.push({faces,color});
}
function ell(x,y,z,rx,ry,rz,color,target){
 const rows=[];
 for(let j=0;j<=10;j++){let a=Math.PI*j/10;rows.push([y-ry*Math.cos(a),x,z,rx*Math.sin(a),rz*Math.sin(a)]);}
 mesh(rows,color,target,1,18);
}
mesh([
 [.12,0,0,.02,.02],[.17,0,0,.23,.23],[.34,0,0,.32,.29],[.58,0,0,.34,.31],
 [.82,0,.015,.31,.28],[1.03,0,.035,.26,.25],[1.17,0,.035,.17,.19],
 [1.30,0,0,.15,.15],[1.47,0,0,.17,.17],[1.58,0,0,.45,.22],
 [1.72,0,0,.76,.25],[1.89,0,0,.81,.29],[2.08,0,0,.70,.30],
 [2.35,0,0,.66,.31],[2.62,0,0,.60,.29],[2.91,0,0,.51,.25],
 [3.16,0,0,.47,.23],[3.42,0,0,.54,.25],[3.64,0,0,.62,.28],
 [3.83,0,0,.59,.27],[4.04,0,0,.39,.20],[4.12,0,0,.07,.06]
],[132,168,94],body,2,28);
for(let side of [-1,1]){
 const s=side;
 mesh([[1.65,s*.70,0,.13,.15],[1.78,s*.81,0,.21,.23],[1.98,s*.89,0,.19,.20],
 [2.25,s*.96,0,.17,.18],[2.54,s*1.02,0,.14,.15],[2.74,s*1.07,0,.13,.14],
 [2.98,s*1.12,0,.15,.16],[3.23,s*1.17,0,.13,.13],[3.48,s*1.21,0,.095,.10],
 [3.61,s*1.22,0,.11,.09],[3.79,s*1.22,.01,.105,.075],[3.88,s*1.22,.01,.06,.045]
 ],[132,168,94],body);
 for(let f=0;f<4;f++){
  let x=s*(1.15+f*.047),end=4.03-Math.abs(f-1)*.035;
  mesh([[3.77,x,.015,.025,.038],[3.90,x+s*.015,.02,.023,.03],[end,x+s*.018,.03,.012,.017]],[132,168,94],body,2,10);
 }
 ell(s*1.10,3.76,.03,.045,.13,.05,[132,168,94],body);
 mesh([[3.67,s*.33,0,.23,.24],[3.91,s*.35,0,.29,.28],[4.18,s*.36,0,.29,.27],
 [4.52,s*.36,0,.27,.25],[4.88,s*.36,0,.22,.22],[5.20,s*.36,0,.17,.18],
 [5.43,s*.36,.015,.17,.17],[5.64,s*.37,0,.19,.19],[5.95,s*.38,-.015,.19,.20],
 [6.25,s*.39,-.01,.16,.17],[6.58,s*.40,0,.12,.13],[6.88,s*.40,0,.095,.10],
 [7.04,s*.40,.01,.10,.12],[7.13,s*.40,.13,.12,.24],[7.21,s*.40,.16,.12,.27],[7.25,s*.40,.16,.06,.17]
 ],[132,168,94],body);
 ell(s*.325,.69,0,.065,.13,.08,[132,168,94],body);
}
ell(0,.77,.28,.075,.14,.09,[132,168,94],body);
const organ=(key,x,y,z,rx,ry,rz,c)=>{let group=[];ell(x,y,z,rx,ry,rz,c,group);organs.push({key,meshes:group});};
organ('nervous',-.13,.45,.015,.19,.23,.23,[149,161,89]);
organ('nervous',.13,.45,.015,.19,.23,.23,[149,161,89]);
for(let s of [-1,1])organ('respiratory',s*.36,2.29,.04,.23,.46,.21,[142,169,91]);
organ('cardiovascular',.12,2.42,.21,.18,.23,.17,[214,150,69]);
organ('hepatic',-.22,2.82,.11,.34,.18,.21,[171,143,65]);
organ('metabolic',.06,2.99,.10,.29,.09,.13,[186,170,77]);
for(let s of [-1,1])organ('renal',s*.32,3.11,-.12,.13,.22,.13,[168,143,73]);
let cosAngle=1,sinAngle=0;
function rotate(p){
 let c=cosAngle,s=sinAngle;
 return [p[0]*c+p[2]*s,p[1],-p[0]*s+p[2]*c];
}
function screen(p){
 let scale=Math.min(h/7.85,w/3.3),pers=1/(1-p[2]*.025);
 return [w/2+p[0]*scale*pers,h/2+(p[1]-3.67)*scale*pers];
}
function sub(a,b){return a.map((v,i)=>v-b[i]);}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function drawMeshes(list,isOrgan,active){
 let faces=[];
 for(let obj of list)for(let f of obj.faces){
  let p=f.map(rotate),n=cross(sub(p[1],p[0]),sub(p[3],p[0])),len=Math.hypot(...n);
  if(len<1e-8)continue;
  n=n.map(v=>v/len);
  if(n[2]<-.04)continue;
  let z=p.reduce((a,v)=>a+v[2],0)/4;
  let light=Math.max(.18,Math.min(1,.30+.60*Math.max(0,-.4*n[0]-.5*n[1]+.76*n[2])));
  faces.push({p,z,light,color:obj.color});
 }
 faces.sort((a,b)=>a.z-b.z);
 for(let f of faces){
  let pts=f.p.map(screen),c=f.color.map(v=>Math.round(v*f.light+(isOrgan?16:13)));
  ctx.beginPath();ctx.moveTo(...pts[0]);for(let j=1;j<4;j++)ctx.lineTo(...pts[j]);ctx.closePath();
  ctx.fillStyle='rgba('+c.join(',')+','+(isOrgan?(active?.97:.40):.91)+')';ctx.fill();
  ctx.strokeStyle=isOrgan?(active?'rgba(231,220,145,.28)':'rgba(163,183,114,.10)'):'rgba(168,197,131,.13)';
  ctx.lineWidth=isOrgan?.6:.48;ctx.stroke();
 }
}
function line3(points,color,width){
 ctx.beginPath();points.map(p=>screen(rotate(p))).forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));
 ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
}
function render(){
 frame=0;if(!w||!h)return;
 cosAngle=Math.cos(angle);sinAngle=Math.sin(angle);
 ctx.clearRect(0,0,w,h);
 let base=screen(rotate([0,7.28,0]));
 ctx.beginPath();ctx.ellipse(w/2,base[1]+5,Math.min(w*.22,h*.11),7,0,0,2*Math.PI);
 ctx.fillStyle='rgba(10,22,10,.38)';ctx.fill();
 drawMeshes(body,false,false);
 // Fine anatomical landmarks remain visible on the surface.
 for(let s of [-1,1]){
  for(let k=0;k<6;k++){
   let y=1.92+k*.115,pts=[];
   for(let j=0;j<=16;j++){let t=j/16;pts.push([s*(.05+.53*t),y+.12*Math.sin(t*Math.PI),.30*Math.cos(t*Math.PI/2)]);}
   line3(pts,'rgba(176,201,135,.28)',.85);
  }
 }
 for(let y=1.48;y<3.65;y+=.12)line3([[-.035,y,-.20],[.035,y,-.20]],'rgba(178,196,125,.45)',1.8);
 for(let o of organs)if(o.key!==selected)drawMeshes(o.meshes,true,false);
 ctx.save();ctx.shadowColor='#c4d96b';ctx.shadowBlur=11;
 for(let o of organs)if(o.key===selected)drawMeshes(o.meshes,true,true);
 ctx.restore();
 const deg=((angle*180/Math.PI)%360+360)%360;
 document.querySelector('#angle-readout').textContent=(deg<25||deg>335?'FRONT VIEW':deg>155&&deg<205?'BACK VIEW':'ROTATION '+Math.round(deg)+'°');
}
function request(){if(!frame)frame=requestAnimationFrame(render);}
function resize(){
 let r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
 w=r.width;h=r.height;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);request();
}
function select(key){
 selected=key;let v=systems[key];
 for(let b of document.querySelectorAll('[data-system]'))b.setAttribute('aria-pressed',String(b.dataset.system===key));
 for(let [id,txt] of Object.entries({'system-title':v.title,'system-description':v.description,'system-gene':v.gene,'system-condition':v.condition,'system-note':v.note}))document.getElementById(id).textContent=txt;
 request();
}
document.querySelectorAll('[data-system]').forEach(b=>b.addEventListener('click',()=>select(b.dataset.system)));
function turn(delta){manual=true;angle+=delta;request();}
document.querySelector('#rotate-left').addEventListener('click',()=>turn(-Math.PI/6));
document.querySelector('#rotate-right').addEventListener('click',()=>turn(Math.PI/6));
document.querySelector('#rotate-reset').addEventListener('click',()=>{manual=false;angle=.18;request();});
canvas.addEventListener('pointerdown',e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(drag===null)return;turn((e.clientX-drag)*.012);drag=e.clientX;});
for(let ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>drag=null);
canvas.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turn(e.key==='ArrowLeft'?-Math.PI/8:Math.PI/8);}});
const scrollArea=document.querySelector('.anatomy-scroll');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
window.addEventListener('scroll',()=>{
 if(manual||motion.matches)return;
 let r=scrollArea.getBoundingClientRect();
 if(r.bottom<0||r.top>innerHeight)return;
 let range=Math.max(1,r.height-innerHeight+100);
 let progress=innerWidth>850?Math.max(0,Math.min(1,(100-r.top)/range)):Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));
 angle=.18+progress*2*Math.PI;request();
},{passive:true});
const classSelect=document.querySelector('#class-select');
function updateClass(){document.querySelector('#class-description').textContent=classes[classSelect.value];}
classSelect.addEventListener('change',updateClass);updateClass();
new ResizeObserver(resize).observe(canvas);
select(selected);resize();
})();