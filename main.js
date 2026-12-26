import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
const $=s=>document.querySelector(s), V=T.Vector3, scene=new T.Scene(), camera=new T.PerspectiveCamera(40,1,.45,5500)
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(renderer.domElement)
const canvas=renderer.domElement,controls=new OrbitControls(camera,canvas)
controls.maxPolarAngle=1.54;controls.minDistance=9;controls.maxDistance=2400
scene.background=new T.Color(0xdcecf2);scene.fog=new T.FogExp2(0xdcecf2,.00039)
const sun=new T.DirectionalLight(0xffedd6,2.15)
sun.position.set(930,660,810);sun.target.position.set(600,0,350)
Object.assign(sun.shadow.camera,{left:-760,right:760,top:570,bottom:-570,far:2000})
sun.shadow.mapSize.set(4096,4096);sun.shadow.normalBias=.28;sun.castShadow=true
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
scene.add(sun,sun.target,new T.HemisphereLight(0xfffaff,0xbad1d5,1.9))
const campus=new T.Group();scene.add(campus)
const brick=0xa94b36,cream=0xf5e8cc,glass=0x385e72,roof=0x839399,water=0x58a5b6,road=0xe3dfcd
let parts=[]
function add(g,x,y,z,c,angle=0){
 g.rotateY(-angle*Math.PI/180).translate(x,y,z)
 const colors=new Float32Array(g.attributes.position.count*3),co=new T.Color(c)
 for(let i=0;i<colors.length;i+=3)co.toArray(colors,i)
 g.setAttribute('color',new T.BufferAttribute(colors,3));g.deleteAttribute('uv')
 parts.push(g.index?g.toNonIndexed():g)
}
function box(x,y,z,w,h,d,c,a=0){add(new T.BoxGeometry(w,h,d),x,y+h/2,z,c,a)}
function cyl(x,y,z,r,h,c,n=24,rt=r){add(new T.CylinderGeometry(rt,r,h,n),x,y+h/2,z,c)}
function finish(name,x=0,z=0,a=0){
 const m=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.86}))
 parts=[];m.position.set(x,0,z);m.rotation.y=-a*Math.PI/180;m.name=name;m.castShadow=m.receiveShadow=true;campus.add(m);return m
}
function path(p,w,c,y=.1){
 for(let i=1;i<p.length;i++){
 const [x,z]=p[i-1],[u,v]=p[i]
 box((x+u)/2,y-.12,(z+v)/2,Math.hypot(u-x,v-z)+.3,.12,w,c,Math.atan2(v-z,u-x)*180/Math.PI)
 if(i>1)cyl(x,y-.13,z,w/2,.128,c,16)
 }}
box(600,-6,280,3800,6,2700,0xa5be90)
box(600,0,850,3800,.05,460,water)
const bank=[[-500,590],[150,588],[335,547],[437,547],[575,585],[829,597],[962,610],[1112,601],[1300,566],[2000,560]]
path(bank.map(([x,z])=>[x,z+120]),250,water,.09)
path(bank.map(([x,z])=>[x,z-28]),14,road,.21)
for(const p of [
[[-10,532],[192,515],[329,493],[487,501],[539,492],[565,462],[575,375],[577,300],[140,-1000]],
[[567,305],[610,317],[668,262],[705,273],[847,166],[1760,-1123]],
[[574,372],[602,388],[747,393],[786,405],[793,431],[786,488],[770,514],[725,517],[615,499],[577,481]],
[[633,377],[670,299],[701,292],[750,378]]
])path(p,18,water,.16)
for(const p of [
[[0,351],[520,228],[686,197],[738,216],[787,284],[802,354],[793,533]],
[[34,337],[65,493],[235,481],[478,448],[521,420],[551,251],[525,225]],
[[305,284],[357,461]],[[152,318],[213,491],[245,551]],
[[795,290],[877,245],[1730,-1125]],[[838,106],[1023,254],[1046,320],[1283,294]],
[[805,398],[1059,399]],[[819,291],[1043,293],[1067,507],[985,526],[795,519]],
[[1067,508],[1270,458]],[[892,298],[887,522]],[[970,296],[973,521]],[[1050,392],[1260,347]],
[[44,416],[340,364]],[[345,365],[516,330]],[[614,399],[607,478],[756,503],[774,416],[614,399]]
])path(p,10,road,.38)
path([[520,337],[591,353],[647,355],[681,344],[706,353],[742,357],[806,363]],14,0xe1b887,1.1)
path([[0,317],[234,268],[425,212],[521,161],[1868,-1006]],24,0xc2c9bc,.4)
box(215,.42,475,8,.1,110,water,-15)
finish('甬江与校园路网').castShadow=false
// 运动场
for(const [r,y,c] of [[43,.45,0xc4684c],[35,.55,0x75a558]]){
 box(0,y,0,r*2,.1,47,c);for(const z of [-23,23])cyl(0,y,z,r,.1,c,48)
}
for(const x of [-27,27])box(x,.66,0,.7,.1,86,cream)
for(const z of [-43,0,43])box(0,.66,z,54,.1,.7,cream)
add(new T.RingGeometry(9,9.7,36).rotateX(-Math.PI/2),0,.81,0,cream)
for(let i=0;i<3;i++)box(i*22-22,.6,82,20,.2,27,0x678fac)
finish('运动场',1103,388,-12)
let seed=42;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
function tree(x,z){
 const h=4+rand()*5
 cyl(x,0,z,.6,h,0x725741,5);add(new T.DodecahedronGeometry(h*.56).scale(1,1.32,1),x,h,z,[0x528451,0x749846,0x387567,0x97a745][Math.floor(rand()*4)])
}
for(const [x,z,u,v,n] of [[30,358,492,246,44],[82,487,490,449,44],[274,533,546,530,40],[542,548,1250,530,71],[596,227,701,222,28],[578,269,644,250,22],[743,218,850,125,24],[816,308,804,506,20],[850,277,995,273,20],[120,331,150,389,9],[217,426,245,510,8],[347,353,457,338,13],[13,355,46,488,14],[1138,320,1163,444,12],[20,565,180,549,20]])
 for(let i=0;i<n;i++)tree(x+(u-x)*i/n+rand()*9,z+(v-z)*i/n+rand()*13)
finish('沿岸与行道树')
const models=sites.map(([name,x,z,w,d,h,a,blocks],index)=>{
 const id=index+1
 if(footprints[id]){
 for(const f of footprints[id]){
 const shape=new T.Shape(f.outline.map(([u,v])=>new T.Vector2(u-x,z-v)))
 add(new T.ExtrudeGeometry(shape,{depth:f.height,bevelEnabled:false}).rotateX(-Math.PI/2),0,0,0,brick)
 }a=0
 }else if(id===8){
 box(0,0,0,22,4,22,cream);box(0,4,0,14,57,14,brick)
 for(let s of [-1,1])for(let t of [-1,1])box(s*6.6,4,t*6.6,1,58,1,0xc98260)
 box(0,61,0,16,2,16,cream);box(0,63,0,13,10,13,cream)
 for(let i=0;i<4;i++){
 const b=i*Math.PI/2
 add(new T.CylinderGeometry(3,3,.4,32).rotateX(Math.PI/2).rotateY(b),6.6*Math.sin(b),68,6.6*Math.cos(b),glass)
 for(let k=0;k<14;k++){
 const t=k<12?k*Math.PI/6:k===12?1.05:-.94, length=k<12?.45:k===12?1.5:2.15
 const radius=k<12?2.5:length/2,offset=Math.sin(t)*radius
 add(new T.BoxGeometry(.17,length,.15).rotateZ(-t).rotateY(b),6.88*Math.sin(b)+offset*Math.cos(b),68+Math.cos(t)*radius,6.88*Math.cos(b)-offset*Math.sin(b),cream)
 }
 }
 box(0,73,0,16,1,16,cream)
 for(let i=0;i<8;i++)cyl(6*Math.cos(i*Math.PI/4),74,6*Math.sin(i*Math.PI/4),.72,6,cream,8)
 cyl(0,80,0,9,9,0x354654,8,0);cyl(0,89,0,.22,4,roof,8)
 }else if(id===1){
 box(0,0,0,59,6,54,cream)
 for(const [y,r,n] of [[6,29,8],[16,24,8],[26,18,32]]){
 cyl(0,y,0,r,10,brick,n);cyl(0,y+9,0,r+.8,1,cream,n)
 for(let j=0;j<2;j++)cyl(0,y+1.4+j*4,0,r+.13,2.65,glass,n)
 for(let i=0;i<32;i++)cyl(r*Math.sin(i*.19635),y,r*Math.cos(i*.19635),.56,9,brick,6)
 }
 cyl(0,36,0,18,4,roof,32,5);cyl(0,40,0,5,.4,glass)
 for(let i=0;i<7;i++)box(0,i*.7,33-i,34,.75,2,cream)
 }else if(id===12||id===22){
 for(let j=-1;j<=1;j++)for(let i=0;i<3;i++){
 let r=d*.46-i*.7
 cyl(j*w*.24,i*h/3,j*j*4,r,h/3,glass,36);cyl(j*w*.24,(i+1)*h/3-1,j*j*4,r+1,1.2,cream,36)
 }
 }else for(const [u,v,b=w,l=d] of blocks||[[0,0]]){
 const wall=[10,11,23,24].includes(id)?0xe2d9c8:brick
 box(u,0,v,b,h,l,wall)
 for(let j=2;j<h-1;j+=4){
 box(u,j,v,b+.2,2.15,l+.2,glass)
 box(u,j-.5,v,b+.5,.44,l+.5,cream)
 }
 for(let s of [-1,1]){
 for(let j=1;j<b;j+=5)box(u+j-b/2,.5,v+s*l/2,1.25,h,1,wall)
 for(let j=1;j<l;j+=5)box(u+s*b/2,.5,v+j-l/2,1,h,1.25,wall)
 }
 box(u,h,v,b+1.3,1,l+1.3,cream);box(u,h+1,v,b-1,.4,l-1,roof)
 box(u,h+1.4,v,b*.33,1.5,l*.33,0xc8c9bc)
 if(id===5||id===11)for(let i=0;i<5;i++)box(u,h+3,v+(i-2)*5,b*.75,.4,4,glass)
 }
 const mesh=finish(name,x,z,a);mesh.userData={id};return mesh
})

let flight,selected,timer,down,prev=0,dirty=true
const sel=$('select'),keys=new Set()
sites.forEach(([name],i)=>sel.add(new Option(String(i+1).padStart(2,'0')+'  '+name,i+1)))
function fit(){
 renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(1.6,devicePixelRatio))
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();dirty=true
}
fit();window.onresize=fit
function go(id,top=false,instant=false){
 if(selected)selected.material.emissive.setHex(0)
 selected=models[id-1];sel.value=id
 $('aside').style.display=id?'flex':'none'
 let to=new V(627,0,340),from=new V(),scale=Math.max(1,1.9/camera.aspect)
 if(id){
 selected.material.emissive.setHex(0x391600)
 const bounds=new T.Box3().setFromObject(selected);bounds.getCenter(to)
 const dist=bounds.getSize(new V()).length()*1.42*Math.max(1,.95/camera.aspect)
 from.copy(to).add(new V(.36,.53,1).multiplyScalar(dist))
 $('#idx').textContent='EIT  /  '+String(id).padStart(2,'0')
 $('strong').textContent=selected.name
 $('#desc').textContent=({1:'教学区南北轴线 · 方形基座与圆形上层',8:'理工大道旁 · 滨水钟塔',9:'生活区北侧 · 六栋学生公寓',10:'生活区南侧 · 六栋教师公寓',11:'东侧运动区 · 田径场旁',12:'跨水步道东段',22:'跨水步道西段',24:'风华路沿线 · 校外交通'})[id]|| (to.x<560?'西区':to.x<800?'中部水系周边':'东区')
 }else from.copy(to).add((top?new V(0,1000,1):new V(55,676,760)).multiplyScalar(scale))
 flight={start:performance.now(),a:camera.position.clone(),b:controls.target.clone(),from,to}
 if(instant){camera.position.copy(from);controls.target.copy(to);flight=null;controls.update()}
 dirty=true
}
function stop(){clearInterval(timer);timer=null;$('#tour').textContent='开始导览';flight=null}
sel.onchange=()=>{stop();go(+sel.value)}
$('#home').onclick=()=>{stop();go(0)}
$('#top').onclick=()=>{stop();go(0,true)}
$('#tour').onclick=()=>{
 if(timer)return stop()
 let j=0;const route=[1,13,8,22,12,9,11,0]
 function step(){go(route[j++]);if(j===route.length){clearInterval(timer);timer=null;$('#tour').textContent='开始导览'}}
 step();timer=setInterval(step,4500);$('#tour').textContent='停止导览'
}
controls.addEventListener('start',stop);controls.addEventListener('change',()=>dirty=true)
canvas.onpointerdown=e=>down=[e.clientX,e.clientY]
canvas.onpointerup=e=>{
 if(!down||e.button||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return
 const ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera)
 const hit=ray.intersectObjects(models)[0];if(hit)go(hit.object.userData.id)
}
window.onkeydown=e=>{
 if(e.code==='Escape'){stop();go(0)}
 if(/^Key[WASDQE]$/.test(e.code)){stop();keys.add(e.code)}
}
window.onkeyup=e=>keys.delete(e.code);window.onblur=()=>keys.clear()
const pins=[1,8,12,9,11,23].map(id=>{
 const el=document.createElement('button');el.className='pin';el.textContent=sites[id-1][0]
 el.onclick=()=>{stop();go(id)};document.body.append(el)
 const bounds=new T.Box3().setFromObject(models[id-1]),v=bounds.getCenter(new V());v.y=bounds.max.y+6
 return {v,el}
})
function positionPins(){
 let last=[]
 for(const {v,el} of pins){
 const point=v.clone().project(camera),x=(point.x+1)*innerWidth/2,y=(1-point.y)*innerHeight/2
 const show=!selected&&camera.position.y>265&&point.z<1&&x>60&&x<innerWidth-60&&y>145&&y<innerHeight-75&&!last.some(([u,w])=>Math.abs(x-u)<120&&Math.abs(y-w)<47)
 el.hidden=!show
 if(show){el.style.left=x+'px';el.style.top=y+'px';last.push([x,y])}
 }
}
function tick(t){
 const dt=Math.min(.05,(t-prev)/1000);prev=t
 if(flight){
 const f=flight,k=T.MathUtils.smoothstep(t-f.start,0,1250)
 camera.position.lerpVectors(f.a,f.from,k);controls.target.lerpVectors(f.b,f.to,k)
 if(k===1)flight=null
 dirty=true
 }
 if(keys.size){
 const dir=camera.getWorldDirection(new V());dir.y=0;dir.normalize()
 const val=(p,n)=>Number(keys.has('Key'+p))-Number(keys.has('Key'+n))
 const v=new V(-dir.z,0,dir.x).multiplyScalar(val('D','A')).addScaledVector(dir,val('W','S'))
 v.y=val('E','Q');v.multiplyScalar(dt*Math.max(32,camera.position.y*.72));v.y=Math.max(2-camera.position.y,v.y)
 camera.position.add(v);controls.target.add(v);dirty=true
 }
 if(dirty){controls.update();renderer.render(scene,camera);positionPins();dirty=false}
 requestAnimationFrame(tick)
}
$('#save').onclick=async()=>{
 const button=$('#save');button.disabled=true
 try{
 const copy=campus.clone()
 for(const m of copy.children){m.material=m.material.clone();m.material.emissive.setHex(0)}
 const data=await new GLTFExporter().parseAsync(copy,{binary:true})
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data]));a.download='EIT-campus.glb';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }finally{button.disabled=false}
}
go(0,false,true);requestAnimationFrame(tick)
