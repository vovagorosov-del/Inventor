const Lab=(()=>{
const R=Physics,ready=R.init().then(()=>true).catch(()=>false)
const worldScene=new T.Scene(),cam4=new T.PerspectiveCamera(35,1,.1,220),gl=new T.WebGLRenderer({antialias:true}),surface=gl.domElement,stage=$('stage4')
stage.prepend(surface)
gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.06;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap
worldScene.environment=studio
const keyLight=sun.clone();keyLight.shadow.mapSize.set(1536,1536);Object.assign(keyLight.shadow.camera,{left:-12,right:12,top:12,bottom:-12});keyLight.shadow.camera.updateProjectionMatrix()
worldScene.add(keyLight,fill.clone(),new T.HemisphereLight(0xeaf3ff,0x8797ac,.92))
const stageGroup=child(worldScene),bench=child(worldScene)
const grid=matMap.clone();grid.repeat.set(1.8,1.26)
block(bench,0,0,-.38,14.1,10.1,.67,dark)
mesh(bench,new T.PlaneGeometry(14,10),new T.MeshStandardMaterial({map:grid,roughness:.72}),0,0,-.04).castShadow=false
for(const k of [-1,1]){
 block(bench,0,4.96*k,-.018,14,.045,.02,orange)
 block(bench,6.96*k,0,-.018,.045,10,.02,orange)
}
let surroundings
function applySky(){
 if(surroundings)worldScene.remove(surroundings)
 surroundings=spaces[environment].clone()
 worldScene.add(surroundings)
 surroundings.scale.set(1.36,1.44,1)
 keyLight.color.copy(sun.color)
}
applySky()
$('logo4').innerHTML=$('brand4').innerHTML=document.querySelector('header .brand').innerHTML
const types={
 beam:['Балка',3,.45,.45],wood:['Брус',2.5,.55,.55],deck:['Платформа',3,2,.32],wheel:['Колесо',1.6,.5,1.6],ball:['Шар',1,1,1],post:['Стойка',.48,.48,2.6],
 battery:['Батарея',1.65,1,1.08],lamp:['Лампа',1,1,1.35],switch:['Выключатель',1.35,1,.6],motor:['Мотор',1.25,1,.94],solar:['Панель',2,1.4,.25],timer:['Таймер',1.25,.95,.54],sensor:['Датчик',1.4,.95,.66]
}
const joints={solid:'Крепление',hinge:'Шарнир',spring:'Пружина',rope:'Трос',piston:'Поршень',chain:'Цепь'}
const electric=t=>Object.keys(types).indexOf(t)>=6
const paint=[orange,steel,materials[4],brass,dark,metal(0x16ab91,.32,.42)]
const tire=metal(0x1d212a,.64,.12),blue=metal(0x124eb7,.27,.45),red=metal(0xeb3323,.31,.25),bone=metal(0xe7eced,.32,.42)
const timber=metal(0xbc7540,.61,.02)
const point=a=>new V(a.x,a.y,a.z)
const orient=p=>new T.Quaternion().setFromEuler(new T.Euler(...p.rot.map(v=>v*Math.PI/180)))
const dim=p=>types[p.t].slice(1).map(d=>d*p.size)
const num=n=>Number(n.toFixed(3))
function piece(t,x,y,z,o={}){
 return {t,x,y,z,rot:[0,0,0],size:1,color:0,mass:t==='wheel'?1.5:2,friction:.86,bounce:.15,fixed:false,value:t==='battery'?9:t==='solar'?6:t==='timer'?2:t==='sensor'?2.5:1,on:true,...o}
}
function blank(){return {parts:[],links:[],wires:[],gravity:9.81,light:100,breakAt:0}}
function example(k){
 let d=blank(),p=d.parts,l=d.links,w=d.wires
 const link=(a,b,t,extra={})=>l.push({a,b,t,...extra})
 if(k===0){
 p.push(piece('deck',0,0,.98,{size:1.49,mass:6}),piece('motor',1.28,0,1.69),piece('battery',-.91,.28,1.76),piece('switch',-.47,-.84,1.52,{size:.82}),piece('lamp',-1.73,-.89,1.63,{size:.6}))
 for(let i=1;i<5;i++)link(0,i,'solid')
 for(const x of [-1.47,1.47])for(const y of [-1.82,1.82]){
 let j=p.length;p.push(piece('wheel',x,y,.92,{size:1.12,friction:1.3,bounce:0}))
 link(x>0?1:0,j,'hinge')
 }
 w.push([4,6],[7,2],[3,5],[7,8],[9,5])
 }else if(k===1){
 p.push(piece('battery',-3,1,.56),piece('switch',-.25,-1.6,.32),piece('lamp',2.7,1,.69))
 w.push([0,2],[3,4],[5,1])
 }else if(k===2){
 p.push(piece('wood',0,0,4.4,{fixed:true}),piece('ball',1.35,0,2.35,{color:2,mass:1}))
 link(0,1,'spring',{len:1.6})
 }else if(k===3){
 p.push(piece('solar',-3,0,.17),piece('timer',0,0,.29),piece('lamp',3,0,.71))
 w.push([0,2],[3,4],[5,1])
 }
 return d
}
const presets=[['Электротележка','Мотор с двумя ведущими колёсами и лампой'],['Простая цепь','Батарея, выключатель и лампа'],['Пружинный маятник','Сравни движение на Земле и на Луне'],['Солнечный маяк','Панель и таймер управляют светом']]
let draft=example(0),parts=[],lines=[],term=[],world=null,bodies=[],constraints=[],damaged=new Set(),amps=[],volts=[],fault='',clock4=0,acc=0,playing=false,view='menu',idx=3,tool=0,first=-1,undoList=[],modified=false,locker=[],focused=false,visibleForces=false,arrows=[],skyId=environment
let yaw=.48,pitch=.75,zoom4=1,center=new V(0,0,.9),moving=null,needs=true,linkedType='solid',runSerial=0
const storageKey='inventor.lab4'
try{locker=JSON.parse(localStorage.getItem(storageKey))||[];let last=JSON.parse(localStorage.getItem(storageKey+'.last'));if(last){draft=last;modified=true;idx=0}}catch{}
function saved(){try{localStorage.setItem(storageKey+'.last',JSON.stringify(draft))}catch{}}
function push(){undoList.push(structuredClone(draft));if(undoList.length>48)undoList.shift();modified=true}
function hint(m){$('hint4').textContent=m}
function drawer(s){for(let id of ['parts4','inspector4'])$(id).classList.toggle('reveal',id===s&&!$(id).classList.contains('reveal'))}
function dispose(g){
 g.traverse(o=>{if(o.userData.owned)o.geometry.dispose();if(o.userData.tint)o.material.dispose()})
 g.removeFromParent()
}
function softBox(g,x,y,z,w,h,d,m){
 const key='sb'+[w,h,d].join(',')
 const geo4=geo(key,()=>{
 const r=Math.min(.085,w*.12,h*.12,d*.22),s=new T.Shape()
 let a=w/2-r*.6,b=h/2-r*.6
 s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b)
 return extrude(s,d-1.2*r,r*.6)
 })
 return mesh(g,geo4,m,x,y,z-d/2+Math.min(.085,w*.12,h*.12,d*.22)*.6)
}
function partMesh(p){
 const g=new T.Group(),t=p.t,m=paint[p.color],B=(...a)=>softBox(g,...a)
 const [,w,h,d]=types[t]
 if(t==='wheel'){
 const hub=child(g);hub.rotation.x=Math.PI/2
 disc(hub,.765,.45,0,tire)
 for(let j=0;j<32;j++){
 let a=j*tau/32
 block(hub,.765*Math.cos(a),.765*Math.sin(a),0,.064,.115,.48,tire).rotation.z=a
 }
 for(let side of [-1,1]){
 rim(hub,.58,.035,side*.23,black);disc(hub,.49,.067,side*.244,m)
 rim(hub,.425,.026,side*.278,chrome);disc(hub,.296,.055,side*.291,dark)
 for(let j=0;j<6;j++)disc(hub,.038,.075,.313*side,chrome,.22*Math.cos(j*tau/6),.22*Math.sin(j*tau/6),6)
 disc(hub,.137,.1,side*.339,brass,0,0,6)
 block(hub,.37,0,side*.285,.078,.05,.023,black)
 }
 }else if(t==='ball'){
 mesh(g,geo('ball4',()=>new T.SphereGeometry(.5,32,22)),m);rim(g,.494,.014,0,steel)
 }else if(t==='deck'||t==='beam'||t==='post'||t==='wood'){
 B(0,0,0,w,h,d,t==='wood'?timber:m)
 if(t==='deck'){
 B(0,0,d*.5,w*.94,h*.92,.024,dark)
 for(let a of [-1,1])for(let i=-5;i<=5;i++)disc(g,.045,.022,d*.5+.02,black,i*.24,a*.81)
 }else if(t==='wood'){
 for(let j=-3;j<=3;j++)block(g,.14*Math.sin(j),j*.065,d*.5,1.75+.3*Math.sin(j),.012,.002,brass)
 }else for(let i=-2;i<=2;i++){
 if(t==='beam')disc(g,.102,.014,.229,dark,i*.56);else roller(g,0,0,i*.47,.093,.5,dark)
 }
 }else{
 B(0,0,-d*.5+.092,w,h,.185,black)
 const base=t==='lamp'?.29:t==='motor'?.31:d
 B(0,0,(base-d)/2,w*.98,h*.98,base,t==='battery'?dark:t==='motor'?m:t==='lamp'?steel:t==='solar'?steel:t==='sensor'?blue:dark)
 let z=base-d*.5
 if(t==='battery'){
 B(0,0,z-.1,w+.02,h+.02,.18,black)
 for(let i=-1;i<=1;i++)B(i*.15,0,z+.01,.104,.35,.027,orange)
 for(const a of [-1,1]){
 for(let x=-3;x<=3;x++)block(g,x*.18,a*.493,-.015,.095,.035,.61,black)
 block(g,-.59,a*.52,.08,.15,.024,.038,orange)
 block(g,-.59,a*.52,.08,.04,.024,.15,orange)
 block(g,.59,a*.52,.08,.15,.024,.038,steel)
 }
 }
 if(t==='motor'){
 const shell=child(g);shell.rotation.x=Math.PI/2
 disc(shell,.406,.91,0,m,0,-.042)
 for(let i=-3;i<=3;i++)rim(shell,.406,.022,i*.096,steel,0,-.042)
 for(let k of [-1,1])disc(shell,.422,.1,k*.425,dark,0,-.042)
 const shaft=child(shell);g.userData.rotor=shaft
 disc(shaft,.16,1.2,0,brass)
 block(shaft,0,0,-.62,.24,.052,.04,chrome)
 }
 if(t==='lamp'){
 disc(g,.34,.22,z+.09,brass)
 const glass=metal(0xdce3eb,.25,.12)
 let bulb=mesh(g,geo('bulb',()=>new T.SphereGeometry(.401,32,20)),glass,0,0,z+.64);bulb.userData.tint=true;g.userData.bulb=bulb
 let lit=new T.PointLight(0xffae39,0,4);lit.position.z=1.04;g.add(lit);g.userData.light=lit
 }
 if(t==='switch'){
 B(0,0,z,.69,.85,.065,black)
 g.userData.rocker=B(0,0,z+.09,.51,.69,.18,p.on?orange:red);g.userData.rocker.rotation.x=p.on?.23:-.23
 }
 if(t==='solar'){
 B(0,0,z,1.91,1.31,.035,blue)
 for(let j=-3;j<=3;j++)block(g,.25*j,0,z+.021,.013,1.28,.01,steel)
 for(let j=-2;j<=2;j++)block(g,0,j*.22,z+.021,1.91,.011,.01,steel)
 }
 if(t==='timer'){disc(g,.32,.11,z+.04,steel);block(g,0,.14,z+.105,.035,.23,.025,black)}
 if(t==='sensor'){for(let i of [-1,1]){disc(g,.21,.14,z+.05,steel,i*.25);disc(g,.152,.025,z+.135,black,i*.25)}}
 g.userData.ends=[-1,1].map(side=>{
 let x=side*w*.38,y=t==='motor'?-.36:0
 const height=t==='motor'?.13:z+.105
 disc(g,.102,.149,height-.065,side===-1?red:blue,x,y);disc(g,.056,.043,height+.021,chrome,x,y)
 return new V(x,y,height+.07)
 })
 }
 g.position.copy(point(p));g.quaternion.copy(orient(p));g.scale.setScalar(p.size)
 return g
}
function pin(j){const o=parts[j>>1];return o.localToWorld(o.userData.ends[j%2].clone())}
function followCam(){
 const w=stage.clientWidth,h=stage.clientHeight
 const start=view==='menu',narrow=innerWidth<=880
 if(!w||!h)return
 cam4.aspect=w/h
 cam4.clearViewOffset()
 const a=start?-.53:yaw,b=start?1.075:pitch
 const distance4=start?(narrow?Math.max(14,10.7/cam4.aspect):Math.max(11,20.8/cam4.aspect)):Math.max(23,27/cam4.aspect)/zoom4
 const ctr=start?new V(0,0,1.08):center
 cam4.position.set(Math.sin(a)*Math.sin(b),-Math.cos(a)*Math.sin(b),Math.cos(b)).multiplyScalar(distance4).add(ctr)
 cam4.up.set(-Math.sin(a)*Math.cos(b),Math.cos(a)*Math.cos(b),Math.sin(b));cam4.lookAt(ctr)
 if(start)cam4.setViewOffset(w,h,narrow?0:-w*.204,narrow?h*.22:0,w,h)
 cam4.updateProjectionMatrix();cam4.updateMatrixWorld();needs=true
}
function resize4(){if(stage.clientWidth){gl.setPixelRatio(Math.min(options.quality,devicePixelRatio));gl.setSize(stage.clientWidth,stage.clientHeight,false);followCam()}}
new ResizeObserver(resize4).observe(stage)
function cam(a){
 if(a<2){zoom4=1;pitch=a===1?0:.75;yaw=a===1?0:.48;center.set(0,0,.9)}
 else zoom4=Math.max(.52,Math.min(3,zoom4*(a===2?.84:1.19)))
 followCam()
}

let chains=[],flow=[],litSwitch=[],prevMoment=[],lastStatus=0
function circuit(){
 const ps=draft.parts,n=2*ps.length
 amps=ps.map(()=>0);volts=ps.map(()=>0);fault='';flow=[];litSwitch=[]
 const resist=[],source=[]
 ps.forEach((p,i)=>{
 const t=p.t
 let near=false
 if(t==='sensor')near=parts.some((o,j)=>j!==i&&o.position.distanceTo(parts[i].position)<p.value)
 const closed=t==='switch'?p.on:t==='timer'?Math.floor(clock4/p.value)%2===0:t==='sensor'?near:true
 litSwitch[i]=closed
 source.push(t==='battery'?p.value:t==='solar'?p.value*draft.light/100:0)
 resist.push(!closed?Infinity:t==='motor'?6:t==='lamp'?12:t==='battery'?.22:t==='solar'?.9:.01)
 })
 // Solve the node voltages. Sources have internal resistance, wires a small finite resistance.
 const mat=Array.from({length:n},(_,i)=>{let row=new Float64Array(n+1);row[i]=1e-8;return row})
 function branch(a,b,r,emf){
 let g=1/r;mat[a][a]+=g;mat[b][b]+=g;mat[a][b]-=g;mat[b][a]-=g;mat[a][n]+=emf*g;mat[b][n]-=emf*g
 }
 draft.wires.forEach(([a,b])=>branch(a,b,.005,0))
 ps.forEach((p,i)=>{if(electric(p.t))branch(2*i,2*i+1,resist[i],source[i])})
 for(let i=0;i<n;i++){
 let r=mat[i]
 for(let j=i+1;j<n;j++){
 let s=mat[j],factor=s[i]/r[i]
 if(!factor)continue
 for(let k=i;k<=n;k++)s[k]-=factor*r[k]
 }
 }
 const u=new Float64Array(n)
 for(let i=n-1;i>=0;i--){
 let sum=mat[i][n]
 for(let j=i+1;j<n;j++)sum-=u[j]*mat[i][j]
 u[i]=sum/mat[i][i]
 }
 ps.forEach((p,i)=>{
 if(!electric(p.t))return
 volts[i]=u[i*2]-u[i*2+1];amps[i]=(volts[i]-source[i])/resist[i]
 if(Math.abs(amps[i])<1e-5)amps[i]=0
 if(source[i]&&Math.abs(amps[i])>5)fault='Перегрузка или короткое замыкание. Проверь провода.'
 })
 flow=draft.wires.map(([a,b])=>(u[a]-u[b])/.005)
 if(fault){amps.fill(0);flow.fill(0);volts.fill(0)}
 parts.forEach((g,i)=>{
 let a=Math.abs(amps[i]),o=g.userData
 if(o.bulb){o.bulb.material.emissive.setHex(0xffb12e);o.bulb.material.emissiveIntensity=Math.min(5,a*7);o.light.intensity=Math.min(7,a*7)}
 if(o.rocker){o.rocker.material=ps[i].on?orange:red;o.rocker.rotation.x=ps[i].on?.23:-.23}
 })
}
function segment(g,a,b,r,mat){
 const d=b.clone().sub(a),len=d.length()
 const o=mesh(g,geo('tube4',()=>new T.CylinderGeometry(1,1,1,10)),mat)
 o.position.copy(a).lerp(b,.5);o.scale.set(r,len,r);o.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());return o
}
const wireM=[metal(0xeb3620,.48,.1),metal(0x1f72ff,.48,.1)],spark4=glowMat(0xfff488)
function makePaths(){
 lines.forEach(dispose);lines=[]
 for(let wire of draft.wires){
 let g=child(stageGroup);lines.push(g)
 for(let i=0;i<20;i++)segment(g,new V(),new V(1,0,0),.03,wireM[wire[0]%2])
 mesh(g,geo('spark4',()=>new T.SphereGeometry(.059,8,6)),spark4)
 }
 draft.links.forEach(l=>{
 let g=child(stageGroup);lines.push(g)
 if(l.t==='spring')for(let i=0;i<64;i++)segment(g,new V(),new V(1,0,0),.038,chrome)
 else if(l.t==='chain')for(let i=0;i<10;i++)rim(g,.08,.024,0,steel)
 else segment(g,new V(),new V(1,0,0),l.t==='rope'?.036:l.t==='piston'?.123:.069,l.t==='rope'?brass:l.t==='piston'?chrome:dark)
 })
}
function align4(o,a,b){
 let d=b.clone().sub(a);o.position.copy(a).lerp(b,.5);o.scale.y=d.length();o.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize())
}
function paths4(){
 draft.wires.forEach(([a,b],i)=>{
 const g=lines[i],start=pin(a),end=pin(b),ctrl=start.clone().lerp(end,.5)
 ctrl.z=Math.max(start.z,end.z)+.25+Math.min(.8,end.distanceTo(start)*.21)
 let curve=new T.QuadraticBezierCurve3(start,ctrl,end)
 for(let j=0;j<20;j++)align4(g.children[j],curve.getPoint(j/20),curve.getPoint((j+1)/20))
 let spark=g.children[20];spark.visible=Math.abs(flow[i])>.001
 if(spark.visible)spark.position.copy(curve.getPoint(((flow[i]<0?-1:1)*clock4*1.25%1+1)%1))
 })
 draft.links.forEach((l,i)=>{
 let g=lines[draft.wires.length+i];g.visible=!damaged.has(i)
 const a=parts[l.a].position,b=parts[l.b].position,d=b.clone().sub(a)
 if(l.t==='spring'||l.t==='chain'){
 let q=new T.Quaternion().setFromUnitVectors(new V(0,0,1),d.clone().normalize())
 let prev=a
 for(let j=0;j<g.children.length;j++){
 let t=(j+1)/g.children.length,v=t*tau*8
 let p=a.clone().lerp(b,t)
 if(l.t==='spring'){
 p.add(new V(.15*Math.sin(v),.15*Math.cos(v),0).applyQuaternion(q));align4(g.children[j],prev,p);prev=p
 }else{
 const pts=chains[i]
 const from=pts?point(pts[j].translation()):a.clone().lerp(b,j/10),to=pts?point(pts[j+1].translation()):p
 let o=g.children[j];o.position.copy(from).lerp(to,.5)
 o.quaternion.setFromUnitVectors(new V(0,0,1),to.clone().sub(from).normalize());o.rotateX(Math.PI/2);o.rotateY(j%2*Math.PI/2);o.scale.y=Math.max(.6,to.distanceTo(from)*7)
 }
 }
 }else align4(g.children[0],a,b)
 })
}
function destroyWorld(){
 playing=false;runSerial++;clock4=0;acc=0;damaged.clear()
 if(world)world.free();world=null;bodies=[];constraints=[];chains=[]
}
function buildPhysics(){
 const zero=new V(),identity=new T.Quaternion()
 world=new R.World(new V(0,0,-draft.gravity));world.timestep=1/90;world.numSolverIterations=10
 world.createCollider(R.ColliderDesc.cuboid(7,5,.12).setTranslation(0,0,-.16).setFriction(1))
 for(let sign of [-1,1]){
 world.createCollider(R.ColliderDesc.cuboid(.1,5,1).setTranslation(sign*7.1,0,.8))
 world.createCollider(R.ColliderDesc.cuboid(7,.1,1).setTranslation(0,sign*5.1,.8))
 }
 bodies=draft.parts.map(p=>{
 const [x,y,z]=dim(p)
 let d=p.fixed?R.RigidBodyDesc.fixed():R.RigidBodyDesc.dynamic()
 let r=world.createRigidBody(d.setTranslation(p.x,p.y,p.z).setRotation(orient(p)).setLinearDamping(.065).setAngularDamping(.075).setCcdEnabled(true))
 let c=p.t==='wheel'?R.ColliderDesc.cylinder(y/2,x/2):p.t==='ball'?R.ColliderDesc.ball(x/2):R.ColliderDesc.cuboid(x/2,y/2,z/2)
 world.createCollider(c.setMass(p.mass).setFriction(p.friction).setRestitution(p.bounce),r);return r
 })
 constraints=draft.links.map(({a,b,t,len},index)=>{
 let pa=draft.parts[a],pb=draft.parts[b],diff=point(pb).sub(point(pa)),qa=orient(pa).invert(),qb=orient(pb).invert()
 const anchor=diff.clone().applyQuaternion(qa),axis=new V(0,1,0)
 let j
 if(t==='solid')j=R.JointData.fixed(anchor,qa,zero,qb)
 if(t==='hinge')j=R.JointData.revolute(anchor,zero,axis)
 if(t==='piston')j=R.JointData.prismatic(anchor,zero,anchor.clone().normalize())
 if(t==='chain'){
 const segmentBodies=[bodies[a]]
 for(let k=1;k<10;k++){
 const v=point(pa).lerp(point(pb),k/10)
 const rb=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(v.x,v.y,v.z).setLinearDamping(.12))
 world.createCollider(R.ColliderDesc.ball(.04).setMass(.045).setCollisionGroups(0x00020001),rb)
 segmentBodies.push(rb)
 }
 segmentBodies.push(bodies[b]);chains[index]=segmentBodies
 let middle
 for(let k=0;k<10;k++){
 const link=world.createImpulseJoint(R.JointData.rope(len/10,zero,zero),segmentBodies[k],segmentBodies[k+1],true)
 link.setContactsEnabled(false)
 if(k===4)middle=link
 }
 return middle
 }
 if(t==='rope')j=R.JointData.rope(len,zero,zero)
 if(t==='spring')j=R.JointData.spring(len,46,2.8,zero,zero)
 const joint=world.createImpulseJoint(j,bodies[a],bodies[b],true)
 if(t!=='spring'&&t!=='rope'&&t!=='chain')joint.setContactsEnabled(false)
 if(t==='piston')joint.setLimits(-.6,.6)
 return joint
 })
}
function integrate(){
 const step=world.timestep
 const before=bodies.map(o=>point(o.linvel()))
 draft.links.forEach((l,i)=>{
 if(damaged.has(i))return
 const j=constraints[i]
 if(l.t==='hinge'&&draft.parts[l.a].t==='motor')j.configureMotorVelocity(amps[l.a]*3.5,Math.abs(amps[l.a])>.001?8:0)
 if(l.t==='piston')j.configureMotorPosition(Math.sin(clock4*3)*.55,140,12)
 })
 world.step()
 prevMoment=bodies.map((o,i)=>draft.parts[i].fixed?0:point(o.linvel()).sub(before[i]).multiplyScalar(1/step).add(new V(0,0,draft.gravity)).length()*draft.parts[i].mass)
 if(draft.breakAt)draft.links.forEach((l,i)=>{
 if(damaged.has(i))return
 if(Math.max(prevMoment[l.a],prevMoment[l.b])>draft.breakAt){damaged.add(i);world.removeImpulseJoint(constraints[i],true)}
 })
 clock4+=step
}
function moveBodies(){
 bodies.forEach((o,i)=>{parts[i].position.copy(o.translation());parts[i].quaternion.copy(o.rotation())})
}
async function run(){
 if(playing){playing=false;syncRun();return}
 if(!draft.parts.length)return hint('Добавь детали на площадку')
 const id=++runSerial
 if(!await ready)return hint('Физика недоступна. Открой файл в браузере с поддержкой WebAssembly.')
 if(id!==runSerial||view!=='build')return
 if(!world)buildPhysics()
 playing=true;syncRun();drawer('');hint('Идёт симуляция. Нажимай на выключатель прямо на сцене.')
}
function syncRun(){
 $('run4').textContent=playing?'Ⅱ Пауза':world?'▶ Далее':'▶ Запуск'
}
function stop(){destroyWorld();rebuild4();hint('Сборка возвращена в исходное положение')}
function pointerLabel(){
 $('pins4').replaceChildren()
 if(tool!==2||view!=='build')return
 draft.parts.forEach((p,i)=>{
 if(!electric(p.t))return
 for(let k=0;k<=1;k++){
 const b=document.createElement('button'),id=i*2+k
 b.textContent=k?'−':'+';b.style.background=k?'#236edb':'#d6402b';b.dataset.pin=id
 b.title=types[p.t][0]+' №'+(i+1)+' '+b.textContent
 b.onclick=()=>pickPin(id);$('pins4').append(b)
 }
 })
}
function placePins(){
 if(tool!==2)return
 for(let b of $('pins4').children){
 let id=+b.dataset.pin,v=pin(id).project(cam4)
 b.style.left=(v.x+1)*50+'%';b.style.top=(1-v.y)*50+'%';b.classList.toggle('hot',id===first)
 }
}
function pickPin(n){
 if(first<0){first=n;hint('Выбери вторую клемму. Повторное соединение удалит провод.');needs=true;return}
 if(n!==first){
 push()
 const j=draft.wires.findIndex(w=>w.includes(n)&&w.includes(first))
 if(j<0)draft.wires.push([first,n]);else draft.wires.splice(j,1)
 destroyWorld()
 }
 first=-1;rebuild4();hint('Соединяй клеммы попарно. Для снятия провода повтори выбор.')
}
function mode(t){
 tool=t;first=-1
 Array.from($('modes4').children).forEach((b,i)=>b.classList.toggle('on',i===t))
 pointerLabel();needs=true
 hint(['Тяни деталь по столу. На свободном месте вращай камеру.','Выбери две детали. Для привода сначала мотор, затем колесо.','Нажми две клеммы. Жёлтая точка показывает направление тока.'][t]);drawer('')
}
function chooseLink(j){
 if(first<0){first=j;idx=j;inspect();hint('Выбрано №'+(j+1)+'. Теперь выбери вторую деталь.');return}
 if(first===j){mode(1);return}
 let a=first,b=j,old=draft.links.findIndex(l=>[l.a,l.b].includes(a)&&[l.a,l.b].includes(b))
 const len=point(draft.parts[a]).distanceTo(point(draft.parts[b]))
 if(len<.02)return hint('Раздвинь детали, чтобы задать направление связи.')
 push();destroyWorld()
 if(old>=0)draft.links.splice(old,1)
 draft.links.push({a,b,t:linkedType,len});first=-1;idx=b;rebuild4()
 hint(joints[linkedType]+' · №'+(a+1)+' и №'+(b+1))
}
function toggleSwitch(i){
 if(!world)push()
 draft.parts[i].on=!draft.parts[i].on;modified=true;saved();circuit();inspect();needs=true
}
function rebuild4(){
 parts.forEach(o=>o.traverse(v=>{if(v.userData.tint)v.material.dispose()}));stageGroup.clear();parts=draft.parts.map(p=>{let o=partMesh(p);stageGroup.add(o);return o})
 if(idx>=parts.length)idx=parts.length-1
 arrows=[]
 draft.parts.forEach((p,i)=>{
 if(!p.fixed){
 const arrow=new T.ArrowHelper(new V(0,0,-1),point(p),1,0xff573d,.18,.11)
 arrow.visible=false;stageGroup.add(arrow);arrows.push([i,arrow])
 }
 })
 circuit();makePaths();paths4();pointerLabel();syncRun();inspect();needs=true
 if(view==='build'&&modified)saved()
}

const toolTitle=t=>types[t][0]

const chosenBox=new T.Box3Helper(new T.Box3(),0xffb16e);worldScene.add(chosenBox)
function measure4(){
 const p=draft.parts[idx]
 const active=idx>=0&&p
 chosenBox.visible=!!active&&view==='build'
 if(chosenBox.visible)chosenBox.box.setFromObject(parts[idx]).expandByScalar(.064)
 arrows.forEach(([i,a])=>{
 a.visible=visibleForces&&draft.gravity>0
 if(a.visible){a.position.copy(parts[i].position);a.setLength(.32+Math.min(3,draft.parts[i].mass*draft.gravity/22),.21,.11)}
 })
 if(view!=='build')return
 const meter=$('meter4')
 if(meter){
 const velocity=world&&active?point(bodies[idx].linvel()).length():0
 meter.innerHTML='<div>Время<b>'+clock4.toFixed(1)+' с</b></div><div>Скорость<b>'+velocity.toFixed(2)+' м/с</b></div>'+(active&&electric(p.t)?'<div>Напряжение<b>'+Math.abs(volts[idx]).toFixed(2)+' В</b></div><div>Ток<b>'+Math.abs(amps[idx]).toFixed(2)+' А</b></div>':'')
 const hasPower=draft.parts.some(x=>['battery','solar'].includes(x.t))
 $('fault4').textContent=fault||(damaged.size?'Связей разрушено — '+damaged.size:amps.some(x=>Math.abs(x)>.001)?'Цепь замкнута · есть ток':hasPower?'Ток не идёт. Проверь питание, выключатель и путь обратно к источнику.':draft.parts.some(x=>electric(x.t))?'Добавь батарею или солнечную панель.':'')
 }
}
function field(s,prop,min,max,step=1){
 return '<label class="field4">'+s+'<input type="number" aria-label="'+s+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+draft.parts[idx][prop]+'" onchange="Lab.set(\''+prop+'\',this)"></label>'
}
function inspect(){
 const p=draft.parts[idx]
 let s='<div class="panel4"><div class="row"><h3>'+(p?toolTitle(p.t)+' №'+(idx+1):'Свойства')+'</h3>'+(p?'<button class="flat" title="Удалить" onclick="Lab.del()">'+icon('trash')+'</button>':'')+'</div>'
 if(p){
 if(p.t==='switch')s+='<button class="wide '+(p.on?'on':'')+'" onclick="Lab.flip()">'+(p.on?'Питание включено':'Питание выключено')+'</button>'
 if(['battery','solar','timer','sensor'].includes(p.t))s+=field(({battery:'Напряжение, В',solar:'Номинал, В',timer:'Интервал, с',sensor:'Радиус, м'})[p.t],'value',.5,p.t==='timer'?30:12,.5)
 s+='<div class="axis4">'+['x','y','z'].map((k,j)=>'<label>'+(j===2?'Высота Z':k.toUpperCase())+'<input type="number" aria-label="'+k+'" value="'+p[k]+'" min="'+(j===2?0:-7)+'" max="'+(j===2?9:7)+'" step=".1" onchange="Lab.set(\''+k+'\',this)"></label>').join('')+'</div>'
 s+='<div class="axis4" style="margin:9px 0">'+p.rot.map((v,i)=>'<button title="Повернуть на 15° вокруг '+('XYZ'[i])+'" onclick="Lab.rotate('+i+')">'+('XYZ'[i])+' '+v+'°</button>').join('')+'</div>'
 s+=field('Масштаб','size',.3,2.5,.1)+field('Масса, кг','mass',.1,50,.1)+field('Трение','friction',0,2,.1)+field('Упругость','bounce',0,1,.05)
 s+='<label class="field4">Закрепить в пространстве<input type="checkbox" '+(p.fixed?'checked':'')+' onchange="Lab.fix()"></label>'
 if(['deck','wheel','post','beam','motor','ball'].includes(p.t))s+='<div class="group4" style="gap:6px">'+paint.map((m,i)=>'<button class="swatch '+(p.color===i?'chosen':'')+'" style="background:#'+m.color.getHexString()+';width:25px;min-height:25px" aria-label="Цвет '+(i+1)+'" onclick="Lab.color('+i+')"></button>').join('')+'</div>'
 }else s+='<p>Добавь деталь из каталога или выбери её на столе.</p>'
 s+='</div><div class="panel4"><h3>Физика</h3><select class="wide" id="gravity4" aria-label="Гравитация" onchange="Lab.gravity(this.value)">'+[[9.81,'Земля · 9,81'],[1.62,'Луна · 1,62'],[3.71,'Марс · 3,71'],[0,'Невесомость']].map(([v,name])=>'<option value="'+v+'" '+(draft.gravity===v?'selected':'')+'>'+name+'</option>').join('')+'</select>'
 s+='<label class="field4">Разрыв, Н · 0 выкл.<input type="number" min="0" max="10000" value="'+draft.breakAt+'" onchange="Lab.force(this.value)"></label>'
 if(draft.parts.some(o=>o.t==='solar'))s+='<label class="field4">Свет, %<input type="number" min="0" max="100" value="'+draft.light+'" onchange="Lab.light(this.value)"></label>'
 s+='<label class="field4">Векторы тяжести<input type="checkbox" '+(visibleForces?'checked':'')+' onchange="Lab.vectors()"></label><div class="metrics" id="meter4"></div><div class="info4 warning" id="fault4"></div></div>'
 if(p){
 s+='<div class="panel4"><h3>Соединения</h3>'
 let count=0
 for(let [kind,items] of [['links',draft.links],['wires',draft.wires]])items.forEach((l,i)=>{
 const pair=kind==='wires'?[l[0]>>1,l[1]>>1]:[l.a,l.b]
 if(!pair.includes(idx))return
 count++
 s+='<div class="joint4">'+(kind==='links'?joints[l.t]:'Провод')+' · '+pair.map(n=>'№'+(n+1)).join(' → ')+'<button aria-label="Удалить связь" onclick="Lab.cut(\''+kind+'\','+i+')">×</button></div>'
 if(['spring','chain','rope'].includes(l.t))s+='<label class="field4">Длина, м<input type="number" min=".1" max="15" step=".1" value="'+num(l.len)+'" onchange="Lab.length('+i+',this.value)"></label>'
 })
 s+=count?'':'<small>Пока без соединений</small>'
 s+='</div>'
 }
 $('inspector4').innerHTML=s
 $('back4').disabled=!undoList.length
 measure4()
}
function edit(fn){
 push();destroyWorld();fn();rebuild4()
}
function del(){
 if(idx<0)return
 edit(()=>{
 draft.parts.splice(idx,1)
 draft.links=draft.links.filter(l=>l.a!==idx&&l.b!==idx).map(l=>({...l,a:l.a>idx?l.a-1:l.a,b:l.b>idx?l.b-1:l.b}))
 draft.wires=draft.wires.filter(w=>!w.some(x=>(x>>1)===idx)).map(w=>w.map(x=>(x>>1)>idx?x-2:x))
 first=-1;idx=draft.parts.length-1
 })
}
function add4(t){
 if(draft.parts.length>=48)return hint('Максимум 48 деталей в одной сборке.')
 let pos=[0,0],floor=types[t][3]/2
 for(let i=0;i<120;i++){
 const x=num(5.5*Math.sin(i*4.7)*Math.min(i*.2,1)),y=num(3.8*Math.cos(i*7.6)*Math.min(i*.2,1))
 if(draft.parts.every(p=>Math.abs(x-p.x)>(dim(p)[0]+types[t][1])*.5+.08||Math.abs(y-p.y)>(dim(p)[1]+types[t][2])*.5+.08)){pos=[x,y];break}
 }
 edit(()=>{idx=draft.parts.push(piece(t,...pos,num(floor)))-1})
 mode(0);hint('Перемещай по столу. Высоту Z и поворот можно изменить в свойствах.')
}
function undo4(){
 if(!undoList.length)return
 destroyWorld();draft=undoList.pop();idx=draft.parts.length-1;modified=true;mode(0);rebuild4()
}
function icons4(){
 let shots={},s=new T.Scene(),c=new T.OrthographicCamera(-1,1,1,-1,.1,40)
 s.environment=studio;s.add(new T.HemisphereLight(0xffffff,0xffddaa,1.2),keyLight.clone())
 c.position.set(3,-6,5);c.up.set(0,0,1);c.lookAt(0,0,0)
 gl.setSize(144,144,false)
 for(let [t,desc] of Object.entries(types)){
 const o=partMesh(piece(t,0,0,0));s.add(o)
 c.zoom=1.6/Math.max(...desc.slice(1));c.updateProjectionMatrix();gl.render(s,c)
 shots[t]=surface.toDataURL();dispose(o)
 }
 const buttons=items=>'<div class="catalog4">'+items.map(t=>'<button onclick="Lab.add(\''+t+'\')"><img draggable="false" alt="" src="'+shots[t]+'">'+toolTitle(t)+'</button>').join('')+'</div>'
 const keys=Object.keys(types)
 $('parts4').innerHTML='<h3>Соединение</h3><select class="wide" id="joint4" aria-label="Тип связи" onchange="Lab.joint(this.value)">'+Object.entries(joints).map(([t,n])=>'<option value="'+t+'">'+n+'</option>').join('')+'</select><p class="info4">Выбери тип связи, затем две детали на столе.</p><h3>Конструкции</h3>'+buttons(keys.slice(0,6))+'<h3>Электричество</h3>'+buttons(keys.slice(6))+'<button class="wide" onclick="Lab.mode(2)">Соединить проводом</button>'
 return shots
}
const thumbs4=icons4()
const ray4=new T.Raycaster()
function pick4(e){
 const rect=surface.getBoundingClientRect()
 ray4.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,1-2*(e.clientY-rect.top)/rect.height),cam4)
 let o=ray4.intersectObjects(parts,true)[0]?.object
 while(o&&o.parent!==stageGroup)o=o.parent
 return parts.indexOf(o)
}
function movePoint(z){return ray4.ray.intersectPlane(new T.Plane(new V(0,0,1),-z),new V())}
surface.oncontextmenu=e=>e.preventDefault()
surface.onpointerdown=e=>{
 if(view!=='build')return
 drawer('')
 let i=pick4(e)
 if(i>=0&&e.button===0&&tool===1)return chooseLink(i)
 if(i>=0&&e.button===0&&tool===0){idx=i;inspect();needs=true}
 surface.setPointerCapture(e.pointerId)
 moving={x:e.clientX,y:e.clientY,i:i>=0&&e.button===0&&tool===0?i:-1,origin:i>=0?movePoint(draft.parts[i].z):null,pan:e.shiftKey,drag:false}
}
surface.onpointermove=e=>{
 if(!moving||view!=='build')return
 let {x,y,i}=moving,dx=e.clientX-x,dy=e.clientY-y
 if(!moving.drag&&Math.hypot(dx,dy)<4)return
 if(i===-1){
 if(moving.pan){center.x-=dx*.02/zoom4;center.y+=dy*.02/zoom4}
 else{yaw-=dx*.009;pitch=T.MathUtils.clamp(pitch+dy*.008,0,1.43)}
 moving.x=e.clientX;moving.y=e.clientY;followCam()
 }else if(!world&&moving.origin){
 pick4(e);let p=draft.parts[i],q=movePoint(p.z);if(!q)return
 if(!moving.drag){push();moving.from=point(p)}
 const v=moving.from.clone().add(q).sub(moving.origin)
 p.x=num(T.MathUtils.clamp(v.x,-6.8,6.8));p.y=num(T.MathUtils.clamp(v.y,-4.8,4.8))
 parts[i].position.copy(point(p));needs=true
 }
 moving.drag=true
}
surface.onpointerup=e=>{
 if(!moving)return
 let {i,drag}=moving;moving=null
 if(i>=0&&draft.parts[i].t==='switch'&&!drag)toggleSwitch(i)
 else if(i>=0&&drag){if(world)hint('Сбрось симуляцию кнопкой ↺ для перемещения.');else{saved();inspect()}}
}
surface.onpointercancel=()=>moving=null
surface.onwheel=e=>{if(view==='build'){e.preventDefault();cam(e.deltaY>0?2:3)}}
function popup(title,html){
 $('heading4').textContent=title;$('content4').innerHTML=html
 if(!$('box4').open)$('box4').showModal()
}
function gallery(){
 popup('Галерея моделей',presets.map(([n,d],i)=>'<button class="preset4" onclick="Lab.start('+i+')"><img src="'+thumbs4[['wheel','lamp','ball','solar'][i]]+'"><div><b>'+n+'</b><small>'+d+'</small></div></button>').join('')+'<h3>Классическая мастерская</h3>'+names.map((n,i)=>'<button class="preset4" onclick="Lab.classic(0,'+i+')">'+icon('box')+n+'</button>').join(''))
}
function help4(){
 popup('Как собирать конструкции','<h3>1. Поставь детали</h3><p>Тяни мышью по плоскости. Меняй высоту Z, поворот и масштаб в свойствах. Размеры и высота заданы в метрах. Не накладывай детали друг на друга перед запуском.</p><h3>2. Выбери связь</h3><p>В режиме «Связь» нажми на две детали. Крепление удерживает их вместе, шарнир вращается вокруг локальной оси Y второй детали. Для привода выбери сначала мотор, затем колесо с тем же поворотом. Поршень двигает вторую деталь вдоль линии центров. Для подвеса закрепи верхнюю опору.</p><h3>3. Подай питание</h3><p>В режиме «Провод» нажимай на пары клемм. Соедини плюс батареи с выключателем, затем его вторую клемму с лампой и верни провод от лампы к минусу батареи. Жёлтая точка показывает направление тока. Повторное соединение удаляет провод.</p><p>Таймер размыкает и замыкает цепь через заданный интервал. Датчик замыкает её рядом с любой другой деталью. У солнечной панели настрой освещённость в разделе физики.</p><h3>4. Запусти опыт</h3><p>↺ возвращает исходное расположение. Изменение конструкции сбрасывает симуляцию. Красные стрелки показывают силу тяжести. Разрыв связи оценивается по изменению импульса деталей. Цепь моделируется гибкой связкой из нескольких сегментов, мотор и источники имеют упрощённые характеристики.</p><button class="cta wide" onclick="Lab.gallery()">Попробовать готовый пример</button><button class="wide" onclick="Lab.classic(3)">Урок по классическим механизмам</button>')
}
function projects(){
 popup('Мои проекты',(locker.length?'':'<p>Сохрани сборку, чтобы открыть её здесь.</p>')+locker.map((item,i)=>'<button class="preset4" onclick="Lab.open('+i+')"><div><b>'+item.title.replace(/[&<>]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[x]))+'</b><small>'+item.date+' · деталей '+item.data.parts.length+'</small></div></button>').join('')+'<button class="wide" onclick="Lab.classic(4)">Сборки классической мастерской</button>')
}
function save4(){
 popup('Сохранить сборку','<p>В этом браузере остаются последние 16 сохранений. При запуске загружается начальное расположение деталей.</p><input type="text" class="wide" maxlength="55" id="title4" value="Сборка '+(locker.length+1)+'"><button class="wide cta" onclick="Lab.commit()">Сохранить проект</button>')
}
function commit(){
 let item={title:$('title4').value.trim()||'Без названия',date:new Date().toLocaleString('ru'),data:structuredClone(draft)}
 try{const list=[item,...locker].slice(0,16);localStorage.setItem(storageKey,JSON.stringify(list));locker=list;modified=true;saved();$('box4').close();hint('Проект сохранён в этом браузере')}catch{$('heading4').textContent='Браузер запретил сохранение'}
}

let options={shadows:true,animation:!matchMedia('(prefers-reduced-motion: reduce)').matches,quality:1.6}
try{Object.assign(options,JSON.parse(localStorage.getItem(storageKey+'.options')))}catch{}
function configure(){
 gl.shadowMap.enabled=options.shadows;worldScene.traverse(o=>{if(o.material)o.material.needsUpdate=true})
 resize4();needs=true
 try{localStorage.setItem(storageKey+'.options',JSON.stringify(options))}catch{}
}
function settings(){
 popup('Настройки мастерской','<label class="setting4">Качество изображения<select id="quality4"><option value="1">Экономное</option><option value="1.6">Обычное</option><option value="2">Высокое</option></select></label><label class="setting4">Тени<input type="checkbox" id="shadows4"></label><label class="setting4">Анимация меню<input type="checkbox" id="animation4"></label><button class="wide" onclick="Lab.sky()">Окружение</button><button class="wide cta" onclick="Lab.apply()">Применить</button>')
 $('quality4').value=options.quality;$('shadows4').checked=options.shadows;$('animation4').checked=options.animation
}
function training(){
 popup('Обучение','<button class="preset4" onclick="Lab.lesson()">'+icon('bolt')+'<div><b>Зажги лампу</b><small>Практика · подключи провод и замкни цепь</small></div></button><button class="preset4" onclick="Lab.help()">'+icon('help')+'<div><b>Свободная сборка</b><small>Детали, связи, физика и электричество</small></div></button><button class="preset4" onclick="Lab.classic(3)">'+icon('book')+'<div><b>Механизмы за 9 шагов</b><small>Ползун, шестерни и ремённая передача</small></div></button>')
}
let lessonActive=false
function lesson(){
 let d=example(1);d.wires.pop();d.parts[1].on=false;begin(d,1);lessonActive=true;cam(1);mode(2)
}
function coach4(){
 if(!lessonActive)return
 if(draft.parts.map(o=>o.t).join()!=='battery,switch,lamp'){lessonActive=false;return}
 if(fault)return hint('Удали лишний провод повторным нажатием на обе его клеммы.')
 if(!draft.wires.some(w=>w.includes(1)&&w.includes(5)))return hint('1 / 2 · В режиме «Провод» соедини синие клеммы лампы и батареи.')
 if(!draft.parts[1].on)return hint('2 / 2 · Перейди в «Выбор» и нажми на выключатель в центре.')
 if(amps[2]>.001){hint('Готово! Ток идёт по замкнутому контуру. Лампа горит.');lessonActive=false}
 else hint('Проверь провода между батареей, выключателем и лампой.')
}
let previousDraft,previousIndex
function menu(){lessonActive=false;
 if(view==='menu'&&previousDraft)return
 if(tutorial)endLesson()
 running=false;ui();destroyWorld();drawer('');$('box4').close()
 document.body.classList.add('newMode')
 previousDraft=draft;previousIndex=idx;draft=example(0)
 view='menu';idx=-1;tool=0;moving=null
 $('lab').classList.add('landing');$('cover4').hidden=false
 $('continue4').textContent=modified?'Продолжить сборку →':'Запустить тележку →'
 if(environment!==skyId){applySky();skyId=environment}
 rebuild4();resize4()
}
function leaveMenu(){
 if(previousDraft){draft=previousDraft;idx=previousIndex;previousDraft=null}
 $('box4').close()
}
function classic(k,n){
 leaveMenu();destroyWorld();view='classic';document.body.classList.remove('newMode','focus')
 resize();dirty=true;tab(k===2?2:0)
 if(n!==undefined)loadState(template(n))
 if(k===3)startLesson()
 if(k===4)show('files')
 if(k===2&&innerWidth<=850)drawer('left')
}
function begin(next,sel=0){lessonActive=false;
 leaveMenu();destroyWorld()
 if(next){push();draft=next;idx=next.parts.length?sel:-1}
 modified=true;view='build';$('lab').classList.remove('landing');$('cover4').hidden=true
 resize4();cam(0);rebuild4();mode(0)
 if(!draft.parts.length){hint('Начни с детали из каталога. Для соединения двух деталей выбери тип связи.');if(innerWidth<=880)drawer('parts4')}
 else if(draft.parts.some(p=>p.t==='switch'))hint('Нажми на выключатель, чтобы разомкнуть или замкнуть цепь.')
}
function start(k){begin(example(k),k===0?3:k===1?1:0)}
function tick4(now){
 requestAnimationFrame(tick4)
 if(view==='classic'||document.hidden)return
 const dt=Math.min(.065,(now-lastTick)/1000);lastTick=now
 if(view==='menu'){
 if(!options.animation&&!needs)return
 clock4=now/1000
 yaw=-.53
 for(let j=5;j<9;j++)parts[j].rotation.y=clock4*.78
 cam4.position.x+=.002*Math.sin(clock4*.5);cam4.updateMatrixWorld()
 needs=true
 }
 if(playing&&world){
 acc+=dt
 circuit()
 while(acc>=world.timestep){integrate();acc-=world.timestep}
 moveBodies();needs=true
 }
 if(needs){
 if(view==='build'&&!playing)circuit()
 for(let i=0;i<parts.length;i++){
 const shaft=parts[i].userData.rotor
 if(shaft)shaft.rotation.z=clock4*amps[i]*3.5
 }
 paths4();placePins()
 if(!playing||now-lastStatus>100){measure4();coach4();lastStatus=now}
 gl.render(worldScene,cam4);needs=false
 }
}
let lastTick=0
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
$('scenes').addEventListener('close',()=>{if(view!=='classic'){skyId=environment;applySky();needs=true}})
document.addEventListener('keydown',e=>{
 if(view!=='build'||document.querySelector('dialog[open]')||e.target.matches('input,select,textarea'))return
 if(e.key==='Delete')del()
 if(e.code==='KeyZ'&&e.ctrlKey){e.preventDefault();undo4()}
 if(e.key==='Escape'){drawer('');mode(0)}
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();run()}
})
const clamp=(x,a,b)=>Math.max(a,Math.min(b,+x||0))
menu();configure();requestAnimationFrame(tick4)
return {menu,training,lesson,settings,apply:()=>{options={quality:+$('quality4').value,shadows:$('shadows4').checked,animation:$('animation4').checked};configure();$('box4').close()},gallery,projects,classic,start,help:help4,save:save4,commit,cam,drawer,mode,run,stop,undo:undo4,del,add:add4,
 newBuild:()=>begin(blank()),resume:()=>{const firstTime=!modified;begin();if(firstTime)run()},
 open:i=>begin(structuredClone(locker[i].data)),
 sky:()=>pickScene(),
 joint:t=>{linkedType=t;mode(1)},
 flip:()=>toggleSwitch(idx),
 set:(k,input)=>edit(()=>draft.parts[idx][k]=clamp(input.value,+input.min,+input.max)),
 rotate:j=>edit(()=>{const v=draft.parts[idx].rot;v[j]=(v[j]+15)%360}),
 fix:()=>edit(()=>draft.parts[idx].fixed=!draft.parts[idx].fixed),
 color:n=>edit(()=>draft.parts[idx].color=n),
 gravity:v=>edit(()=>draft.gravity=+v),
 force:v=>edit(()=>draft.breakAt=clamp(v,0,10000)),
 light:v=>{draft.light=clamp(v,0,100);saved();needs=true},
 vectors:()=>{visibleForces=!visibleForces;needs=true},
 cut:(k,i)=>edit(()=>draft[k].splice(i,1)),
 length:(i,v)=>edit(()=>draft.links[i].len=clamp(v,.1,15)),
 report:()=>({view,playing,clock4,amps,volts,fault,damaged:damaged.size,positions:parts.map(p=>p.position.toArray()),vel:bodies.map(o=>o.linvel()),rotation:bodies.map(o=>o.angvel())})
}
})()
