// BBM Quantum. Measurements are in metres. Each elevation has its own UV calibration.
(()=>{
'use strict'
const T=THREE, canvas=document.querySelector('#stage canvas')
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setPixelRatio(Math.min(2,devicePixelRatio))
const scene=new T.Scene(),camera=new T.PerspectiveCamera(25,1,.1,60)
scene.add(new T.HemisphereLight(0xfff9ec,0x8796b0,1.05))
const key=new T.DirectionalLight(0xffecd0,.86)
key.position.set(4,6,2);scene.add(key)
const fill=new T.DirectionalLight(0xc6dcff,.44)
fill.position.set(-3,3,-6);scene.add(fill)
const pi=Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t
function mesh(g,m,x=0,y=0,z=0){
 const o=new T.Mesh(g,m);o.position.set(x,y,z);scene.add(o);return o
}
function surface(nx,ny,fn,mat){
 const verts=[],uv=[],idx=[]
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const [x,y,z,u=0,v=0]=fn(i/nx,j/ny)
  const k=verts.length/3
  verts.push(x,y,z);uv.push(u/1672,1-v/941)
  if(i&&j)idx.push(k-nx-2,k-nx-1,k,k-nx-2,k,k-1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 return mesh(g,mat)
}
const rubber=new T.MeshPhongMaterial({color:0x161719,specular:0x161516,shininess:8,side:T.DoubleSide})
const black=new T.MeshPhongMaterial({color:0x090d13,specular:0x24252a,side:T.DoubleSide})
const chrome=new T.MeshPhongMaterial({color:0x999da3,specular:0xffffff,shininess:48})
const bodyMaterial=()=>new T.MeshPhongMaterial({side:T.DoubleSide,color:0xffffff,emissive:0xffffff,specular:0x16191b,shininess:50})
// Project the existing artwork onto the formed panels. Lighting and grazing
// reflections change with the viewpoint, while the graphics stay registered.
function vinyl(kind){
 const mat=bodyMaterial()
 mat.color.setRGB(.145,.145,.145)
 mat.emissive.setRGB(.818,.818,.818)
 mat.customProgramCacheKey=()=>kind
 mat.onBeforeCompile=s=>{
  let sample=`
   vec2 px=vec2(vUv.x,1.-vUv.y)*vec2(1672.,941.);
   ${kind.startsWith('side')?`
    // The real mirrors are separate from the cab glazing.
    if(px.y>329. && px.y<409. && px.x>1093. && px.x<1184.){
     px.x-=93.;
     px.y=min(px.y,398.);
    }
    ${kind==='sideOther'?`
     if(px.x>453. && px.x<885. && px.y>435. && px.y<627.)px.x=1338.-px.x;
     if(px.x>928. && px.x<1106. && px.y>510. && px.y<580.)px.x=2034.-px.x;
     if(px.x>342. && px.x<450. && px.y>481. && px.y<588.)px.x=792.-px.x;
    `:''}`:''}
   vec2 tc=vec2(px.x/1672.,1.-px.y/941.);
   vec4 vinylColour=texture2D(map,tc);
   diffuseColor*=vinylColour;
   totalEmissiveRadiance*=vinylColour.rgb;
  `
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',sample)
   .replace('#include <tonemapping_fragment>',`
    vec3 refl=reflect(-normalize(vViewPosition),normal);
    float f=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    float sky=smoothstep(.04,.68,refl.y);
    float band=pow(max(0.,1.-abs(refl.y-.18)),24.);
    gl_FragColor.rgb+=vec3(.79,.88,1.)*(.115*f+.027*sky+.025*band);
    #include <tonemapping_fragment>`)
 }
 return mat
}
const panels=[vinyl('side'),vinyl('sideOther'),vinyl('nose'),vinyl('tail')]
// height, rear, front, half breadth, front radius, outboard shoulder,
// side image last column, front scan line and half span, rear scan line and half span
const ribs=[
 [.25,-2.89,2.89,.906,.29,.18,1454,816,386,823,405],
 [.28,-2.93,2.94,.946,.32,.195,1458,810,393,810,418],
 [.34,-2.95,2.957,.96,.33,.205,1458,789,397,790,423],
 [.47,-2.954,2.947,.968,.35,.211,1455,735,399,740,425],
 [.65,-2.95,2.952,.971,.363,.218,1450,663,398,668,425],
 [.79,-2.945,2.957,.975,.377,.225,1445,605,397,612,425],
 [.88,-2.941,2.944,.974,.384,.24,1436,570,394,579,423],
 [.947,-2.93,2.919,.969,.39,.24,1407,542,385,550,419],
 [.98,-2.928,2.912,.966,.39,.235,1390,526,380,539,418],
 [1.1,-2.922,2.89,.967,.41,.223,1365,479,377,488,417],
 [1.215,-2.919,2.824,.973,.41,.22,1352,434,375,441,414],
 [1.295,-2.915,2.657,.966,.33,.18,1333,407,374,409,411],
 [1.345,-2.91,2.44,.954,.251,.173,1302,386,368,389,409],
 [1.395,-2.906,2.235,.94,.166,.146,1252,366,363,371,405],
 [1.49,-2.895,2.12,.926,.159,.134,1222,330,356,331,398],
 [1.83,-2.858,1.712,.855,.148,.117,1107,193,316,193,382],
 [1.927,-2.84,1.595,.834,.155,.103,1070,154,305,152,373],
 [1.973,-2.833,1.52,.825,.167,.108,1053,135,298,134,369],
 [2.125,-2.812,1.32,.789,.176,.11,1009,76,272,77,343],
 [2.202,-2.779,1.204,.758,.18,.114,977,47,253,45,324],
 [2.244,-2.738,1.121,.704,.16,.117,962,31,241,31,306],
 [2.266,-2.67,1.038,.64,.149,.115,944,25,222,25,276],
 [2.28,-2.6,.966,.55,.122,.102,927,22,200,21,245]
]
function section(h){
 let i=1;while(i<ribs.length-1&&ribs[i][0]<h)i++
 const a=ribs[i-1],b=ribs[i]
 return a.map((v,j)=>mix(v,b[j],clamp((h-a[0])/(b[0]-a[0]),0,1)))
}
const axles=[-1.91,1.95],y0=.25
const backR=.125
function sideY(h,x){
 const stops=[[.25,686,731],[.38,655,701],[.85,537,559],[1.32,410,414],[1.93,246,241],[2.13,187,180],[2.28,154,146]]
 let i=1;while(i<stops.length-1&&stops[i][0]<h)i++
 const a=stops[i-1],b=stops[i],k=(h-a[0])/(b[0]-a[0])
 return mix(mix(a[1],b[1],k),mix(a[2],b[2],k),clamp((x+2.8)/4.9,0,1))
}
function sidePoint(x,h,d){
 const [,tail,front,w,rad,,end]=section(h)
 const edge=64+61*clamp((h-1.48)/.8,0,1)**1.45+38*clamp((h-2.19)/.09,0,1)
 const orig=x<-1.91?mix(edge,251,(x-tail-backR)/(-1.91-tail-backR)):251+(x+1.91)*(260+2.37*(x+1.91))
 const a=front-rad
 const span=Math.min(.98,a-.65)
 const start=a-span+1.91
 const p=x<a-span?orig:mix(251+start*(260+2.37*start),end,(x-a+span)/span)
 const dist=Math.min(...axles.map(ax=>Math.hypot(x-ax,h-.38)))
 const arch=.018*Math.exp(-((dist-.497)**2)/.0017)
 const groove=-.008*Math.exp(-((h-.43)**2)/.00045)
 return [x,h,d*(w+arch+groove),p,sideY(h,x)]
}
for(const d of [1,-1]){
 const m=panels[d===1?0:1]
 surface(150,92,(u,v)=>{
  let h=mix(.85,2.28,v),[,tail,front,,rad]=section(h)
  return sidePoint(mix(tail+backR,front-rad,u),h,d)
 },m)
 for(let s=0;s<3;s++){
  surface(64,44,(u,v)=>{
   const h=.38+.47*Math.sin(v*pi/2),[,tail,front,,rad]=section(h)
   const r=.47*Math.cos(v*pi/2)
   const a=s===0?tail+backR:axles[s-1]+r,b=s===2?front-rad:axles[s]-r
   return sidePoint(mix(a,b,u),h,d)
  },m)
  surface(64,7,(u,v)=>{
   const h=mix(y0,.38,v),[,tail,front,,rad]=section(h)
   return sidePoint(mix(s===0?tail+backR:axles[s-1]+.47,s===2?front-rad:axles[s]-.47,u),h,d)
  },m)
 }
}
// Rounded nose and tail corners share their longitudinal seams with the sides.
for(const dir of [1,-1]){
 const isFront=dir===1
 surface(88,155,(u,v)=>{
  const h=mix(.25,2.28,v),[,tail,front,w,rx,rz,,fy,fx,by,bx]=section(h)
  const a=u*2-1,k=Math.abs(a),span=isFront?fx:bx
  const r=isFront?rx:backR,t=isFront?rz:.135
  const curve=isFront?.83:.89
  const part=Math.max(0,(k-curve)/(1-curve))*pi/2
  const sideArc=Math.min(1,k/curve),bend=(isFront?.055:.012)
  const z=-dir*Math.sign(a)*((w-t)*sideArc+t*Math.sin(part))
  let x=(isFront?front:tail)-dir*(bend*sideArc**2+(r-bend)*(1-Math.cos(part)))
  const f=1-clamp((k-.62)*5,0,1)
  if(isFront)x-=.026*f*(Math.exp(-((h-.711)**2)/.004)+Math.exp(-((h-.36)**2)/.004))
  else x-=.033*f*Math.exp(-((h-.924)**2)/.017)
  return [x,h,z,(isFront?836:838)+a*span,isFront?fy:by]
 },panels[isFront?2:3])
}
const roof=new T.MeshPhongMaterial({side:T.DoubleSide,shininess:43,specular:0x17181a,vertexColors:true})
const top=surface(80,48,(u,v)=>{
 const z=(v*2-1)*.55,round=1-Math.sqrt(Math.max(0,1-(Math.max(0,Math.abs(z)-.448)/.102)**2))
 const x=mix(-2.6+.125*round,.966-.122*round,u)
 return [x,2.28+.015*Math.sin(pi*u)*Math.sin(v*pi)+.007*Math.cos(z*39)**8*Math.sin(v*pi)*Math.sin(pi*u),z]
},roof)
function roofPaint(i){
 const values=[],p=top.geometry.getAttribute('position')
 for(let j=0;j<p.count;j++){
  let c=[0x071020,0x071020,0x071020,0x97999f,0x8f6113][i]
  const z=p.getZ(j),x=p.getX(j)
  if(i===1&&x>.36+.26*z)c=x>.55+.26*z?0x97999f:0x9a7427
  values.push(...new T.Color(c).toArray())
 }
 top.geometry.setAttribute('color',new T.Float32BufferAttribute(values,3))
}
function box(w,h,l,x,y,z,m){return mesh(new T.BoxGeometry(w,h,l),m,x,y,z)}
function rod(start,end,r,m){
 const a=new T.Vector3(...start),b=new T.Vector3(...end)
 const o=mesh(new T.CylinderGeometry(r,r,a.distanceTo(b),24),m)
 o.position.copy(a).lerp(b,.5)
 o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize())
 return o
}
function smoothBox(w,h,l,r,x,y,z,m){
 const g=new T.BoxGeometry(w,h,l,12,12,12)
 const p=g.attributes.position,n=g.attributes.normal
 for(let i=0;i<p.count;i++){
  const a=new T.Vector3().fromBufferAttribute(p,i)
  const centre=a.clone().clamp(new T.Vector3(r-w/2,r-h/2,r-l/2),new T.Vector3(w/2-r,h/2-r,l/2))
  a.sub(centre).normalize()
  n.setXYZ(i,a.x,a.y,a.z)
  centre.addScaledVector(a,r)
  p.setXYZ(i,centre.x,centre.y,centre.z)
 }
 return mesh(g,m,x,y,z)
}
box(5.66,.25,1.38,0,.377,0,black)
const hub=new T.MeshBasicMaterial({side:T.DoubleSide})
const mirrorShell=new T.MeshPhongMaterial({color:0xaaa8a6,specular:0x525254,shininess:38})
for(const d of [1,-1]){
 for(const x of axles){
  const z=.841*d
  rod([x,.39,.61*d],[x,.39,.85*d],.443,black)
  // Rubber casing with four recessed tread channels
  const shape=[[.252,-.10],[.328,-.116],[.362,-.099],[.378,-.075],[.38,-.065],[.374,-.061],[.38,-.055],[.38,-.026],[.373,-.021],[.38,-.016],[.38,.016],[.373,.021],[.38,.026],[.38,.055],[.374,.061],[.38,.065],[.378,.075],[.369,.097],[.345,.109],[.324,.114],[.299,.116],[.264,.112],[.244,.107],[.228,.101]]
  const tire=mesh(new T.LatheGeometry(shape.map(a=>new T.Vector2(...a)),96),rubber,x,.379,z)
  tire.rotation.x=d*pi/2
  for(const radius of [.26,.279,.322,.33]){
   mesh(new T.TorusGeometry(radius,.0028,8,80),black,x,.379,d*.956)
  }
  // Radiused wheel covers use the hub detail from the front axle in the mockup
  surface(72,10,(u,v)=>{
   const a=u*2*pi,r=v*.256
   return [x+r*Math.cos(a),.379+r*Math.sin(a),d*(.979-.028*v*v),
     1289+v*70*Math.cos(a),704-v*77*Math.sin(a)]
  },hub)
  mesh(new T.TorusGeometry(.235,.004,8,80),chrome,x,.379,d*.956)
  rod([x,.379,-.918],[x,.379,.918],.24,black)
  surface(64,1,(u,v)=>{
   const a=u*pi,y=.38+.469*Math.sin(a)
   return [x+.469*Math.cos(a),y,d*mix(.67,section(y)[3],v)]
  },black)
 }
 rod([1.63,1.29,d*.925],[1.57,1.34,d*1.09],.035,black)
 smoothBox(.14,.213,.231,.053,1.57,1.44,d*1.104,black)
 const cap=smoothBox(.131,.178,.23,.048,1.59,1.463,d*1.108,mirrorShell)
 cap.rotation.y=d*.19
 cap.rotation.z=-.065
 smoothBox(.01,.01,.146,.004,1.645,1.371,d*1.139,chrome)
 smoothBox(.02,.165,.192,.009,1.498,1.446,d*1.106,chrome)
 smoothBox(.167,.033,.021,.01,.782,1.207,d*.972,new T.MeshPhongMaterial({color:0xb7b9bc,emissive:0x4b4c4d,specular:0xffffff}))
}
// Rear bumper protection and tow coupling
for(const d of [-1,1]){
 for(const h of [.292,.377])rod([-2.99,h,.35*d],[-2.99,h,.827*d],.027,chrome)
 smoothBox(.12,.156,.06,.02,-2.974,.326,.33*d,black)
}
box(.10,.128,.68,-2.979,.31,0,black)
rod([-3.005,.304,0],[-3.112,.304,0],.028,chrome)
rod([-3.1,.31,0],[-3.1,.404,0],.021,chrome)
mesh(new T.SphereGeometry(.036,24,16),chrome,-3.10,.406,0)
// Soft contact shadows, including the four patches directly under the rubber
const shadows=[]
function shadow(x,z,w,l,weight){
 const c=document.createElement('canvas');c.width=512;c.height=256
 const p=c.getContext('2d')
 p.scale(2,1)
 const g=p.createRadialGradient(128,128,0,128,128,128)
 for(const [s,a] of [[0,1],[.46,.92],[.66,.74],[.85,.29],[1,0]])g.addColorStop(s,'rgba(13,16,27,'+a*weight+')')
 p.fillStyle=g;p.fillRect(0,0,256,256)
 const m=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false})
 const o=mesh(new T.PlaneGeometry(w,l),m,x,.002,z);o.rotation.x=-pi/2
 shadows.push(o)
}
shadow(-.11,-.04,8.95,3.48,.7);shadow(0,0,7.1,2.78,.8)
for(const x of axles)for(const z of [-.84,.84])shadow(x,z,.98,.55,.97)
const names=['signature','ascend','pillars','serenity','horizon'],cache=new Map()
async function getMaps(i){
 if(!cache.has(i)){
  const promise=Promise.all(['quantum-qr','front-views','rear-views'].map(async folder=>{
   const path=new URL('../'+folder+'/'+names[i]+'.jpg',location.href)
   const im=new Image()
   await new Promise((resolve,reject)=>{im.onload=resolve;im.onerror=reject;im.src=path.href})
   const map=new T.Texture(im);map.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8)
   map.needsUpdate=true;return map
  }))
  cache.set(i,promise)
 }
 return cache.get(i)
}
let angle=.42,pitch=.105,zoom=1,chosen=-1
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h||canvas.hidden||chosen<0)return
 const asp=w/h
 if(canvas.width!==Math.floor(w*renderer.getPixelRatio())||canvas.height!==Math.floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false)
 const cs=Math.abs(Math.cos(angle)),sn=Math.abs(Math.sin(angle))
 const breadth=2.97*cs+1.03*sn,depth=3*sn+cs
 const height=1.16*Math.cos(pitch)+depth*Math.sin(pitch)
 // A longer virtual lens keeps the short bonnet and the far wheels in proportion
 const d=14.7,halfSpan=Math.max((breadth+.245)/asp,(height+.33))*zoom
 camera.fov=2*Math.atan(halfSpan/(d-.58*depth))*180/pi
 camera.aspect=asp;camera.updateProjectionMatrix()
 camera.position.set(d*Math.sin(angle)*Math.cos(pitch),1.115+d*Math.sin(pitch),d*Math.cos(angle)*Math.cos(pitch))
 camera.lookAt(0,1.115,0)
 renderer.render(scene,camera)
}
function paint(i,maps){
 for(let j=0;j<4;j++){
  panels[j].map=maps[Math.max(0,j-1)]
  panels[j].needsUpdate=true
 }
 hub.map=maps[0];hub.needsUpdate=true;roofPaint(i);chosen=i
 draw()
}
function view(a){angle=a;pitch=.092;zoom=1;draw()}
const pointers=new Map()
function pinch(){const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})}
canvas.onpointermove=e=>{
 const old=pointers.get(e.pointerId)
 if(!old)return
 const before=pointers.size===2?pinch():0
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(before>0){zoom=clamp(zoom*before/Math.max(1,pinch()),.65,1.22)}
 else{
  angle-=(e.clientX-old.x)*5/canvas.clientWidth
  pitch=clamp(pitch+(e.clientY-old.y)*.003,.041,.44)
 }
 draw()
}
canvas.onpointercancel=canvas.onpointerup=canvas.onlostpointercapture=e=>pointers.delete(e.pointerId)
canvas.onwheel=e=>{e.preventDefault();zoom=clamp(zoom+e.deltaY*.001,.65,1.22);draw()}
canvas.ondblclick=()=>view(.42)
new ResizeObserver(draw).observe(canvas)
function elevations(){
 shadows.forEach(o=>o.visible=false)
 const dpr=renderer.getPixelRatio();renderer.setPixelRatio(1)
 function shot(w,front){
  const cam=new T.OrthographicCamera(-w/2,w/2,1.17,-1.17,.1,30)
  cam.position.set(front?12:0,1.14,front?0:12);cam.lookAt(0,1.14,0)
  renderer.setSize(Math.round(w*310),725,false);renderer.render(scene,cam)
  return canvas.toDataURL()
 }
 const shots=[shot(6.25,false),shot(2.5,true)]
 renderer.setPixelRatio(dpr);shadows.forEach(o=>o.visible=true)
 return shots
}
window.quantumReady=Promise.resolve({paint,view,draw,elevations,getMaps})
})()
