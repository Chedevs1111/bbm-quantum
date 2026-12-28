const T=THREE,N='#101c34',G='#e4bc51',W='#f9f9f6',K='#10151c',S='#c1c7ce',
$=s=>document.querySelector(s),canvas=$('canvas'),scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,100),r=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});
r.setPixelRatio(Math.min(devicePixelRatio,2));scene.add(new T.HemisphereLight(0xffffff,0xbac2d0,.85))
let sun=new T.DirectionalLight(0xffffff,.46);sun.position.set(-4,7,4);scene.add(sun)
function mesh(g,m,x=0,y=0,z=0){let a=new T.Mesh(g,m.isMaterial?m:new T.MeshPhongMaterial({color:m}));a.position.set(x,y,z);scene.add(a);return a}
function box(x,y,z,w,h,d,m){return mesh(new T.BoxGeometry(w,h,d),m,x,y,z)}
function ctx(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d')}
let sh=ctx(512,512),grad=sh.createRadialGradient(256,256,0,256,256,256);grad.addColorStop(0,'#111621bb');grad.addColorStop(.65,'#11162166');grad.addColorStop(1,'#11162100');sh.fillStyle=grad;sh.fillRect(0,0,512,512)
mesh(new T.PlaneGeometry(8,3.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(sh.canvas),transparent:true,depthWrite:false})).rotation.x=-Math.PI/2

const chrome=new T.MeshPhongMaterial({color:0xc3ccd6,specular:0xffffff,shininess:25})
function oval(x,y,z,w,h,d,m){let a=mesh(new T.SphereGeometry(1,32,20),m,x,y,z);a.scale.set(w,h,d);return a}
function bar(p,q,r,m){mesh(new T.TubeGeometry(new T.LineCurve3(new T.Vector3(...p),new T.Vector3(...q)),1,r,10,false),m)}
function ring(x,y,z,r,t,m){return mesh(new T.TorusGeometry(r,t,12,64),m,x,y,z)}
for(let s of [-1,1]){
for(let x of [-1.79,1.675]){
let z=s*1.006
ring(x,.36,s*.935,.279,.081,'#191b20')
ring(x,.36,z,.252,.013,'#292c30')
ring(x,.36,z,.214,.017,chrome)
oval(x,.36,z,.215,.022*10,.023,'#34383f')
oval(x,.36,z+s*.037,.078,.078,.027,chrome)
for(let j=0;j<6;j++){
let t=j*Math.PI/3,X=Math.cos(t),Y=Math.sin(t)
let a=box(x+.132*X,.36+.132*Y,z+s*.029,.154,.054,.023,chrome);a.rotation.z=t
oval(x+.053*X,.36+.053*Y,z+s*.062,.012,.012,.007,K)}
}
bar([-1.81,1.25,s*.94],[-1.87,1.35,s*1.128],.028,K)
oval(-1.87,1.432,s*1.128,.084,.149,.106,W)
oval(-1.827,1.435,s*1.128,.05,.125,.09,S)
for(let x of [-.91,-.57]){oval(x,1.164,s*.981,.098,.034,.011,K);oval(x,1.17,s*.994,.084,.014,.012,chrome)}
box(-.06,.245,s*.968,2.7,.035,.03,K)
}
box(0,.24,0,5.21,.13,1.78,K)
for(let j=0;j<3;j++)box(-2.761,.815-j*.076,0,.022,.032,1.04,chrome)
for(let [w,h,y] of [[.104,.067,.831],[.033,.061,.831],[.085,.029,.863]]){
let a=ring(-2.787,y,0,w,.008,chrome);a.rotation.y=Math.PI/2;a.scale.y=h/w}
// Rear hatch, wiper, chrome guard rails and tow ball
bar([2.742,1.932,-.218],[2.75,1.889,.04],.014,K)
bar([2.742,1.915,-.11],[2.742,1.915,.325],.012,K)
box(2.766,1.127,0,.042,.064,.832,chrome)
for(let [w,h,y] of [[.082,.048,1.224],[.021,.044,1.224],[.062,.019,1.244]]){
 let a=ring(2.773,y,0,w,.007,chrome);a.rotation.y=Math.PI/2;a.scale.y=h/w
}
for(let side of [1,-1]){
 for(let level of [.286,.39]){
  bar([2.812,level,side*.32],[2.812,level,side*.865],.034,chrome)
  oval(2.812,level,side*.865,.034,.034,.034,K)
 }
 box(2.758,.338,side*.297,.17,.18,.065,K)
}
box(2.8,.316,0,.11,.122,.6,K)
box(2.888,.33,0,.174,.05,.071,chrome)
bar([2.946,.33,0],[2.946,.419,0],.024,chrome)
oval(2.946,.433,0,.044,.044,.044,chrome)
// Tapered bonnet and high passenger roof
let rows=[[0,-2.65,2.63,.91],[.047,-2.742,2.724,.954],[.21,-2.765,2.747,.968],[.32,-2.765,2.75,.974],[.35,-2.73,2.75,.975],[.4,-2.75,2.75,.978],[.64,-2.75,2.75,.98],[.83,-2.7,2.75,.985],[.94,-2.54,2.75,.985],[1.04,-2.235,2.75,.982],[1.1,-2.17,2.743,.97],[1.68,-1.6,2.709,.923],[1.76,-1.51,2.7,.915],[1.8,-1.45,2.69,.92],[1.82,-1.42,2.685,.91],[1.93,-1.25,2.65,.879],[1.974,-1.13,2.59,.838],[2,-1.05,2.52,.73]]
let panels=[]
for(let q=0;q<4;q++){
let v=[],uv=[],ix=[],side=q%2===0,w=side?2200:800,c=ctx(w,800),map=new T.CanvasTexture(c.canvas);map.anisotropy=8
rows.forEach(([y,l,h,b],i)=>{
let a=.19,pts=[[[l+a,b],[h-a,b],[h-.056,b-.056]],[[h-.056,b-.056],[h,b-a],[h,-b+a],[h-.056,-b+.056]],[[h-.056,-b+.056],[h-a,-b],[l+a,-b],[l+.056,-b+.056]],[[l+.056,-b+.056],[l,-b+a],[l,b-a],[l+.056,b-.056],[l+a,b]]][q]
pts.forEach(([x,z],j)=>{let k=v.length/3,n=pts.length;v.push(x,y+.24,z);uv.push(.5+[x/5.5,-z/2,-x/5.5,z/2][q],y/2);if(i&&j)ix.push(k-n-1,k-n,k,k-n-1,k,k-1)})
})
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();mesh(g,new T.MeshPhongMaterial({map,side:T.DoubleSide,shininess:18}));panels.push({c,map})}
let roof=box(.735,2.236,0,3.57,.008,1.46,W)
let logo=new Image(),dark=new Image()
function paint(i){
let base=[N,W,N,W,G][i];roof.material.color.set(base)
panels.forEach(({c,map},q)=>{
let rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},label=(t,x,y,size,f)=>{c.fillStyle=f;c.font='bold '+size+'px Arial';c.textAlign='center';c.fillText(t,x,y)},path=(d,f)=>{c.fillStyle=f;c.fill(new Path2D(d))},glass=(x,y,w,h)=>{let g=c.createLinearGradient(0,y,50,y+h);g.addColorStop(0,'#111c29');g.addColorStop(.39,'#576c80');g.addColorStop(.41,'#354555');g.addColorStop(.58,'#273646');g.addColorStop(1,'#121a24');c.beginPath();c.roundRect(x,y,w,h,19);c.fillStyle=g;c.fill();c.strokeStyle=K;c.lineWidth=10;c.stroke()}
c.save();rect(0,0,2200,800,base)
if(q%2===0){
let flip=q===2;if(flip){c.translate(2200,0);c.scale(-1,1)}

let gold=c.createLinearGradient(0,400,150,780);gold.addColorStop(0,'#ad781c');gold.addColorStop(.5,'#ffe69c');gold.addColorStop(1,'#cd922c')
if(i===0){
for(let j=0;j<16;j++)path('M0 '+(445+j*15)+' Q1040 '+(1170+j*3)+' 2200 '+(242+j*16)+' L2200 '+(247+j*16)+' Q1040 '+(1175+j*3)+' 0 '+(450+j*15)+'Z',gold)
rect(0,42,2200,10,G)}
if(i===1){
path('M870 0H2200V800H250Z',gold);path('M950 0H2200V800H345Z',N)
path('M2190 230L1730 800H1810L2200 337Z',G);path('M2200 405L1880 800H2200Z',W)}
if(i===2){
for(let j=0;j<5;j++){let x=1690+j*94;rect(x,20,62,770,gold);rect(x-9,427,80,17,G)}
path('M0 680L1090 725L2200 550V800H0Z',gold)}
if(i===3){
for(let [y,f] of [[0,gold],[33,N]]){c.save();c.translate(0,y);path('M0 523 Q700 860 1480 632 T2200 160 V800 H0Z',f);c.restore()}
path('M1650 800Q2000 640 2200 355V399Q2000 700 1710 800Z',gold)}
if(i===4){
path('M0 411H2200V800H510Z',N)
for(let j=0;j<8;j++)path('M'+(1570+j*78)+' 800l345 -380h43l-345 380Z',gold)}
path('M268 411L551 123Q570 106 598 106H774V411Z',K)
path('M304 393L562 136Q578 122 610 122H751V394Z','#314253')
path('M328 376L566 135H744V167Z','#ffffff21')
rect(460,225,9,175,K)
glass(807,106,1302,290)
rect(1430,108,7,282,K)
for(let x of [791,1430]){rect(x,94,4,660,'#0007');rect(x+4,94,2,660,'#fff5')}
rect(0,79,2200,5,'#1116');rect(0,408,2200,5,'#0006')
rect(0,414,2200,4,'#fff5')
path('M30 450L230 404L159 533L40 556Z',S)
rect(2116,410,60,215,'#a31322');rect(2116,492,60,47,W)
for(let x of [384,1770]){c.beginPath();c.arc(x,753,161,Math.PI,2*Math.PI);c.lineTo(x+161,800);c.lineTo(x-161,800);c.fillStyle=K;c.fill();c.strokeStyle='#0006';c.lineWidth=9;c.stroke()}
let pos=x=>flip?2200-x:x
if(flip){c.translate(2200,0);c.scale(-1,1)}
let light=i===3,x=pos(645)
c.drawImage(light?dark:logo,pos(1095)-262,452,524,203)
c.drawImage(qrMark,pos(1518)-66,485,132,132)
if(i===1||i===4)rect(x-127,487,254,102,N)
label('083 762 7112',x,528,34,light?N:W)
label('bbm.africa',x,571,37,light?N:G)
rect(pos(1095)-234,660,468,52,N)
label('DIVORCE MEDIATION',pos(1095),698,36,W)
}else if(q===1){

const white=i===3
rect(0,0,800,800,white?W:N)
if(i===0){
 rect(0,94,800,6,G)
 for(let j=0;j<5;j++){
  c.beginPath();c.moveTo(0,641+j*17);c.quadraticCurveTo(400,796+j*4,800,641+j*17)
  c.lineWidth=3;c.strokeStyle=G;c.stroke()
 }
}
if(i===1){
 for(let j of [0,1]){
  c.save()
  if(j){c.translate(800,0);c.scale(-1,1)}
  path('M0 0H255L0 235Z M0 550L245 800H0Z',G)
  path('M0 0H196L0 182Z M0 620L189 800H0Z',W)
  c.restore()
 }
}
if(i===2){
 for(let j=0;j<5;j++){
  let t=292+j*48
  rect(t,26,27,71,G);rect(t-6,21,39,8,G);rect(t-5,91,37,8,G)
 }
 rect(0,703,800,97,G)
}
if(i===3){
 path('M0 565 Q400 806 800 565 V800H0Z',G)
 path('M0 592 Q400 835 800 592 V800H0Z',N)
}
if(i===4){
 rect(0,0,800,351,G)
 for(let j=0;j<4;j++){
  let x=j*57
  path('M'+x+' 800 l-165 -195 h30 l165 195Z M'+(800-x)+' 800 l165 -195 h-30 l-165 195Z',G)
 }
}
glass(65,122,670,254)
rect(313,137,115,7,'#b1181e')
c.drawImage(logo,186,152,428,166)
label('DIVORCE MEDIATION',400,346,23,W)
for(let j of [0,1]){
 c.save();if(j){c.translate(800,0);c.scale(-1,1)}
 rect(15,330,55,258,'#640918');rect(21,336,43,240,'#c31626')
 rect(20,462,45,88,'#d0d3d7')
 for(let k=0;k<22;k++)rect(22,342+10*k,40,4,'#fff3')
 c.restore()
}
rect(243,429,314,149,'#0006');rect(281,467,238,83,K)
label('BBM',400,531,58,W)
label('083 762 7112',159,487,23,white?N:W)
label('bbm.africa',159,522,27,white?N:G)
label('Quantum',145,567,20,white?K:S)
c.imageSmoothingEnabled=false
c.drawImage(qrMark,586,446,132,132)
c.save()
c.beginPath();c.roundRect(86,597,628,88,10);c.clip()
rect(86,597,628,88,'#ffbb00')
for(let j=-3;j<=3;j++){
 let x=400+j*108
 path('M'+x+' 594 l-66 94 h48 l66 -94 Z','#d31716')
 if(j>=0){rect(x,594,108,94,'#ffbb00');path('M'+x+' 594 l66 94 h48 l-66 -94 Z','#d31716')}
}
c.restore()
}else{


const highContrast=i===1||i===3||i===4
if(i===0)rect(0,90,800,6,G)
if(i===1){
 path('M0 0H110L223 111H0Z M800 0H690L577 111H800Z',G)
 path('M0 0H70L180 111H0Z M800 0H730L620 111H800Z',N)
}
if(i===2){
 for(let k=0;k<3;k++)for(let x of [95+k*48,686-k*48]){
  rect(x,55-16*k,26,42+16*k,G);rect(x-4,50-16*k,34,7,G)
 }
}
if(i===4)rect(260,6,280,92,N)
c.drawImage(i===1||i===3?dark:logo,275,6,250,88)
glass(57,102,686,290)
label('083 762 7112   |   bbm.africa',400,429,24,highContrast?N:W)
path('M65 282L115 110H606L60 330Z','#fff1')
rect(64,369,672,24,K)
rect(184,471,432,100,K)
rect(186,445,428,18,S)
for(let j of [0,1]){
c.save();if(j){c.translate(800,0);c.scale(-1,1)}
let metal=c.createLinearGradient(0,441,0,574)
for(let [k,f] of [[0,'#657582'],[.28,'#fafcff'],[.52,'#8d9da7'],[.82,'#fff'],[1,'#647381']])metal.addColorStop(k,f)
path('M16 436L188 444L203 572H16Z',K)
path('M20 442L183 451L195 563H20Z',metal)
for(let x of [87,151]){c.beginPath();c.arc(x,498,30,0,7);c.fillStyle=metal;c.fill();c.strokeStyle='#657485';c.lineWidth=3;c.stroke();rect(x-11,490,22,14,W)}
rect(22,545,158,12,'#ec9f31')
path('M50 646H151L142 714H62Z',K)
c.beginPath();c.arc(105,678,22,0,7);c.fillStyle=S;c.fill()
c.restore()}
rect(0,583,800,7,'#0006')
path('M183 621H617L590 719H210Z',K)
for(let y of [641,667,693])rect(204,y,392,6,'#48515b')
rect(284,629,232,64,W);label('BBM',400,674,34,N)
if(i===0)for(let j=0;j<5;j++)for(let x of [0,610])rect(x,735+11*j,190,4,G)
if(i===1)for(let j of [0,1]){
 c.save();if(j){c.translate(800,0);c.scale(-1,1)}
 path('M0 628L209 800H0Z',G);path('M0 677L156 800H0Z',N);c.restore()
}
if(i===2)rect(0,740,800,60,G)
if(i===3){rect(0,742,800,58,N);rect(0,733,800,9,G)}
if(i===4)for(let j=0;j<3;j++){
 path('M'+(j*55)+' 800 l-58 -68 h28 l58 68Z M'+(800-j*55)+' 800 l58 -68 h-28 l-58 68Z',N)
}
}c.restore();map.needsUpdate=true})
}
let angle=-.57,pitch=.105,zoom=1,id=0
function draw(){if(canvas.hidden)return;
let a=canvas.clientWidth/canvas.clientHeight;r.setSize(canvas.clientWidth,canvas.clientHeight,false);cam.aspect=a;cam.updateProjectionMatrix()
let d=Math.max(6.95+1.1*Math.abs(Math.sin(angle)),12.2/a)*zoom;cam.position.set(d*Math.sin(angle)*Math.cos(pitch),1.1+d*Math.sin(pitch),d*Math.cos(angle)*Math.cos(pitch));cam.lookAt(0,1.1,0);r.render(scene,cam)}
function view(t){angle=t;pitch=t===-.59?.14:.02;zoom=1;draw()}
canvas.onpointerdown=e=>canvas.setPointerCapture(e.pointerId)
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){angle-=e.movementX*.009;pitch=Math.max(0,Math.min(.6,pitch+e.movementY*.007));draw()}}
canvas.onwheel=e=>{e.preventDefault();zoom=Math.max(.72,Math.min(1.45,zoom+e.deltaY*.001));draw()}
window.onresize=draw
let svg=atob('PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTYgMjAwIiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IkJCTSBMZWdhbCI+PHRpdGxlPkJCTSBMZWdhbDwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeDE9IjAiIHkxPSIwIiB4Mj0iMjAwIiB5Mj0iMjAwIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmMmRjOTYiLz48c3RvcCBvZmZzZXQ9Ii4zIiBzdG9wLWNvbG9yPSIjZTNjMDRiIi8+PHN0b3Agb2Zmc2V0PSIuNjIiIHN0b3AtY29sb3I9IiNiODkwMWYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlM2MwNGIiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ibiIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzFhMjc0MCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzBiMTIyMiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM4ZjZkMTQiLz48c3RvcCBvZmZzZXQ9Ii4zIiBzdG9wLWNvbG9yPSIjZjZlM2E0Ii8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iI2Q0YWQzNSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzgwNjAwZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxnIGNsYXNzPSJyb29mIj48cGF0aCBkPSJNMTAwIDE0IDggNjJoMTg0eiIgZmlsbD0idXJsKCNnKSIvPjxwYXRoIGQ9Ik0xMDAgMTQgOCA2MmgxMmw4MC00MXoiIGZpbGw9IiNmOWViYjkiLz48cGF0aCBkPSJNMTAwIDE0IDE5MiA2MmgtMTJsLTgwLTQxeiIgZmlsbD0iI2E2N2YxYSIvPjxwYXRoIGQ9Ik0xMDAgMzAgNDQgNTloMTEyeiIgZmlsbD0iIzBmMTcyYSIvPjxjaXJjbGUgY3g9IjEwMCIgY3k9IjQ4IiByPSI3IiBmaWxsPSJ1cmwoI2cpIi8+PHBhdGggZD0iTTEyIDY1aDE3NnY5SDEyeiIgZmlsbD0idXJsKCNnKSIvPjwvZz48ZyBjbGFzcz0iY29sIiBzdHlsZT0iLS1pOjAiPjxwYXRoIGQ9Ik0yNCA3OGg0MHY1bC02IDVoLTI4bC02LTV6IiBmaWxsPSJ1cmwoI2cpIi8+PHBhdGggZD0iTTMyIDg4aDI0bDIgNjZoLTI4eiIgZmlsbD0idXJsKCNjKSIvPjxwYXRoIGQ9Ik0zOSA5MnY1OE00OCA5MnY1OCIgc3Ryb2tlPSIjNWY0NzBhIiBzdHJva2Utd2lkdGg9IjEuNiIgb3BhY2l0eT0iLjU1Ii8+PHBhdGggZD0iTTI1IDE1NGgzOHY3aC0zOHoiIGZpbGw9InVybCgjZykiLz48L2c+PGcgY2xhc3M9ImNvbCIgc3R5bGU9Ii0taToxIj48cGF0aCBkPSJNODAgNzhoNDB2NWwtNiA1aC0yOGwtNi01eiIgZmlsbD0idXJsKCNnKSIvPjxwYXRoIGQ9Ik04OCA4OGgyNGwyIDY2aC0yOHoiIGZpbGw9InVybCgjYykiLz48cGF0aCBkPSJNOTUgOTJ2NThNMTA0IDkydjU4IiBzdHJva2U9IiM1ZjQ3MGEiIHN0cm9rZS13aWR0aD0iMS42IiBvcGFjaXR5PSIuNTUiLz48cGF0aCBkPSJNODEgMTU0aDM4djdoLTM4eiIgZmlsbD0idXJsKCNnKSIvPjwvZz48ZyBjbGFzcz0iY29sIiBzdHlsZT0iLS1pOjIiPjxwYXRoIGQ9Ik0xMzYgNzhoNDB2NWwtNiA1aC0yOGwtNi01eiIgZmlsbD0idXJsKCNnKSIvPjxwYXRoIGQ9Ik0xNDQgODhoMjRsMiA2NmgtMjh6IiBmaWxsPSJ1cmwoI2MpIi8+PHBhdGggZD0iTTE1MSA5MnY1OE0xNjAgOTJ2NTgiIHN0cm9rZT0iIzVmNDcwYSIgc3Ryb2tlLXdpZHRoPSIxLjYiIG9wYWNpdHk9Ii41NSIvPjxwYXRoIGQ9Ik0xMzcgMTU0aDM4djdoLTM4eiIgZmlsbD0idXJsKCNnKSIvPjwvZz48ZyBjbGFzcz0iYmFzZSI+PHBhdGggZD0iTTE4IDE2NGgxNjR2OEgxOHoiIGZpbGw9InVybCgjZykiLz48cGF0aCBkPSJNMTEgMTc0aDE3OHY4SDExeiIgZmlsbD0iI2M5YTIyNyIvPjxwYXRoIGQ9Ik00IDE4NGgxOTJ2OEg0eiIgZmlsbD0iI2E2N2YxYSIvPjwvZz48cGF0aCBkPSJNMjk5LjEgODQuOVEzMDIuNCA4Ny4yIDMwNC40IDkwLjZRMzA2LjQgOTMuOSAzMDYuNCA5OC41UTMwNi40IDEwNCAzMDQuMSAxMDcuOFEzMDEuOCAxMTEuNiAyOTcuNSAxMTMuN1EyOTIuOSAxMTYuMSAyODcgMTE3UTI4MSAxMTggMjcyLjkgMTE4SDIzNS41VjExNFEyMzcuMSAxMTMuOSAyMzkuNSAxMTMuNlEyNDEuOSAxMTMuMyAyNDIuOCAxMTIuOVEyNDQuNyAxMTIuMSAyNDUuNCAxMTAuOVEyNDYuMSAxMDkuNiAyNDYuMSAxMDcuNlY1Ni45UTI0Ni4xIDU1IDI0NS41IDUzLjhRMjQ0LjkgNTIuNiAyNDIuOCA1MS43UTI0MS4yIDUxIDIzOS4yIDUwLjZRMjM3LjEgNTAuMiAyMzUuNSA0OS45VjQ1LjlIMjc0LjdRMjg5LjQgNDUuOSAyOTYgNTBRMzAyLjUgNTQuMSAzMDIuNSA2MlEzMDIuNSA2NS42IDMwMS4xIDY4LjRRMjk5LjYgNzEuMiAyOTYuOCA3My4yUTI5NC40IDc1LjEgMjkwLjkgNzYuNVEyODcuNSA3Ny44IDI4My41IDc4LjdWNzkuN1EyODcuNSA4MC4xIDI5MS43IDgxLjVRMjk2IDgyLjggMjk5LjEgODQuOVpNMjgyLjggNjMuM1EyODIuOCA1Ny4zIDI3OS40IDUzLjlRMjc2IDUwLjYgMjY5LjMgNTAuNlEyNjguMyA1MC42IDI2Ni44IDUwLjZRMjY1LjIgNTAuNyAyNjQuMSA1MC44Vjc3LjVIMjY2LjdRMjc1IDc3LjUgMjc4LjkgNzMuNlEyODIuOCA2OS44IDI4Mi44IDYzLjNaTTI4Ni4zIDk3LjhRMjg2LjMgOTAuMyAyODEuOSA4Ni4zUTI3Ny40IDgyLjMgMjY5IDgyLjNRMjY4LjEgODIuMyAyNjYuNSA4Mi40UTI2NC45IDgyLjUgMjY0LjEgODIuNVYxMDguOVEyNjQuNiAxMTAuNyAyNjYuOSAxMTJRMjY5LjMgMTEzLjMgMjcyLjcgMTEzLjNRMjc4LjggMTEzLjMgMjgyLjYgMTA5LjNRMjg2LjMgMTA1LjIgMjg2LjMgOTcuOFpNMzgxLjkgODQuOVEzODUuMSA4Ny4yIDM4Ny4yIDkwLjZRMzg5LjIgOTMuOSAzODkuMiA5OC41UTM4OS4yIDEwNCAzODYuOSAxMDcuOFEzODQuNiAxMTEuNiAzODAuMyAxMTMuN1EzNzUuNyAxMTYuMSAzNjkuNyAxMTdRMzYzLjggMTE4IDM1NS43IDExOEgzMTguM1YxMTRRMzE5LjggMTEzLjkgMzIyLjIgMTEzLjZRMzI0LjYgMTEzLjMgMzI1LjYgMTEyLjlRMzI3LjUgMTEyLjEgMzI4LjEgMTEwLjlRMzI4LjggMTA5LjYgMzI4LjggMTA3LjZWNTYuOVEzMjguOCA1NSAzMjguMyA1My44UTMyNy43IDUyLjYgMzI1LjYgNTEuN1EzMjQgNTEgMzIxLjkgNTAuNlEzMTkuOCA1MC4yIDMxOC4zIDQ5LjlWNDUuOUgzNTcuNFEzNzIuMiA0NS45IDM3OC43IDUwUTM4NS4zIDU0LjEgMzg1LjMgNjJRMzg1LjMgNjUuNiAzODMuOCA2OC40UTM4Mi40IDcxLjIgMzc5LjYgNzMuMlEzNzcuMSA3NS4xIDM3My43IDc2LjVRMzcwLjIgNzcuOCAzNjYuMyA3OC43Vjc5LjdRMzcwLjIgODAuMSAzNzQuNSA4MS41UTM3OC43IDgyLjggMzgxLjkgODQuOVpNMzY1LjUgNjMuM1EzNjUuNSA1Ny4zIDM2Mi4yIDUzLjlRMzU4LjggNTAuNiAzNTIgNTAuNlEzNTEuMSA1MC42IDM0OS41IDUwLjZRMzQ4IDUwLjcgMzQ2LjkgNTAuOFY3Ny41SDM0OS41UTM1Ny43IDc3LjUgMzYxLjYgNzMuNlEzNjUuNSA2OS44IDM2NS41IDYzLjNaTTM2OS4xIDk3LjhRMzY5LjEgOTAuMyAzNjQuNiA4Ni4zUTM2MC4yIDgyLjMgMzUxLjggODIuM1EzNTAuOCA4Mi4zIDM0OS4yIDgyLjRRMzQ3LjYgODIuNSAzNDYuOSA4Mi41VjEwOC45UTM0Ny4zIDExMC43IDM0OS43IDExMlEzNTIuMSAxMTMuMyAzNTUuNSAxMTMuM1EzNjEuNSAxMTMuMyAzNjUuMyAxMDkuM1EzNjkuMSAxMDUuMiAzNjkuMSA5Ny44Wk01MDAuMSAxMThINDYxVjExNFE0NjIuNyAxMTMuOSA0NjUuMiAxMTMuNVE0NjcuOCAxMTMuMiA0NjguNyAxMTIuOFE0NzAuNSAxMTIgNDcxLjQgMTEwLjdRNDcyLjIgMTA5LjQgNDcyLjIgMTA3LjNWNTMuNUw0NDcuNCAxMTYuOEg0NDFRNDQwLjUgMTE1LjIgNDM4LjcgMTEwLjJRNDM2LjkgMTA1LjIgNDM1LjggMTAyLjJMNDE3LjYgNTIuN1Y5Ni41UTQxNy42IDEwMi44IDQxOC40IDEwNi4xUTQxOS4zIDEwOS40IDQyMS4xIDExMC45UTQyMi40IDExMiA0MjUuNyAxMTIuOVE0MjkgMTEzLjkgNDMwLjMgMTE0VjExOEgzOTkuM1YxMTRRNDAwLjYgMTEzLjkgNDAzLjQgMTEzLjRRNDA2LjMgMTEyLjggNDA4LjEgMTExLjVRNDEwLjIgMTEwLjEgNDEwLjkgMTA2LjdRNDExLjYgMTAzLjMgNDExLjYgOTcuMVY2MS40UTQxMS42IDU4LjEgNDEwLjggNTZRNDEwIDUzLjggNDA4LjMgNTIuNVE0MDYuMyA1MSA0MDQuMiA1MC41UTQwMiA1MC4xIDM5OS45IDQ5LjlWNDUuOUg0MzNMNDUwLjggOTMuNUw0NjUuOCA1NC45UTQ2Ni41IDUyLjcgNDY3LjIgNDkuOFE0NjggNDYuOSA0NjggNDUuOUg0OTkuOVY0OS45UTQ5OC4zIDUwIDQ5Ni41IDUwLjNRNDk0LjggNTAuNiA0OTMuMSA1MS4xUTQ5MS4yIDUxLjggNDkwLjUgNTMuMlE0ODkuOSA1NC42IDQ4OS45IDU2LjRWMTA3LjRRNDg5LjkgMTA5LjIgNDkwLjUgMTEwLjVRNDkxLjIgMTExLjcgNDkzLjEgMTEyLjZRNDk0LjIgMTEzLjEgNDk2LjUgMTEzLjVRNDk4LjggMTEzLjkgNTAwLjEgMTE0WiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik0yMzIgMTM2aDI3MiIgc3Ryb2tlPSIjYzlhMjI3IiBzdHJva2Utd2lkdGg9IjMiLz48cGF0aCBkPSJNMjYwLjggMTcyLjcgMjYwLjIgMTgySDIzMy40VjE4MC40UTIzNC4xIDE4MC4zIDIzNS4xIDE4MC4yUTIzNi4xIDE4MC4xIDIzNi40IDE3OS45UTIzNy4xIDE3OS43IDIzNy40IDE3OS4xUTIzNy43IDE3OC42IDIzNy43IDE3Ny44VjE1Ny4zUTIzNy43IDE1Ni42IDIzNy41IDE1Ni4xUTIzNy4yIDE1NS42IDIzNi40IDE1NS4yUTIzNS43IDE1NC45IDIzNC44IDE1NC44UTIzMy45IDE1NC42IDIzMy40IDE1NC41VjE1Mi45SDI0OS40VjE1NC41UTI0OC43IDE1NC42IDI0Ny44IDE1NC43UTI0NyAxNTQuOCAyNDYuMyAxNTVRMjQ1LjUgMTU1LjMgMjQ1LjIgMTU1LjhRMjQ1IDE1Ni40IDI0NSAxNTcuMVYxNzYuMlEyNDUgMTc3LjYgMjQ1LjEgMTc4LjRRMjQ1LjMgMTc5LjEgMjQ1LjkgMTc5LjVRMjQ2LjQgMTc5LjkgMjQ3LjQgMTgwUTI0OC4zIDE4MC4xIDI1MCAxODAuMVEyNTEuNiAxODAuMSAyNTMuMiAxNzkuOVEyNTQuNyAxNzkuNyAyNTUuNCAxNzkuMVEyNTYuNCAxNzggMjU3LjUgMTc2LjFRMjU4LjYgMTc0LjIgMjU5LjMgMTcyLjdaTTMxNy42IDE2MC4zSDMxNlEzMTUuNCAxNTguNyAzMTQgMTU3UTMxMi41IDE1NS4zIDMxMS4xIDE1NVEzMTAuNSAxNTQuOCAzMDkuNCAxNTQuOFEzMDguMyAxNTQuNyAzMDcuNiAxNTQuN0gzMDMuM1YxNjZIMzA2LjNRMzA3LjUgMTY2IDMwOC40IDE2NS43UTMwOS4zIDE2NS41IDMxMC4xIDE2NC43UTMxMC41IDE2NC4yIDMxMSAxNjNRMzExLjUgMTYxLjggMzExLjYgMTYxSDMxMy4yVjE3My4xSDMxMS42UTMxMS41IDE3Mi4yIDMxMSAxNzAuOVEzMTAuNSAxNjkuNiAzMTAuMSAxNjkuMVEzMDkuNCAxNjguNCAzMDguNSAxNjguMVEzMDcuNSAxNjcuOCAzMDYuMyAxNjcuOEgzMDMuM1YxNzYuMlEzMDMuMyAxNzcuNSAzMDMuNSAxNzguM1EzMDMuNyAxNzkuMSAzMDQuMyAxNzkuNVEzMDQuOCAxNzkuOSAzMDUuNyAxODBRMzA2LjYgMTgwLjEgMzA4LjEgMTgwLjFRMzA4LjggMTgwLjEgMzA5LjggMTgwLjFRMzEwLjggMTgwLjEgMzExLjYgMTgwUTMxMi40IDE3OS45IDMxMy4yIDE3OS43UTMxMy45IDE3OS41IDMxNC4zIDE3OS4xUTMxNS4zIDE3OC4xIDMxNi41IDE3NlEzMTcuOCAxNzQgMzE4LjEgMTcyLjlIMzE5LjZMMzE5LjEgMTgySDI5MS44VjE4MC40UTI5Mi40IDE4MC40IDI5My40IDE4MC4yUTI5NC4zIDE4MC4xIDI5NC43IDE3OS45UTI5NS41IDE3OS42IDI5NS44IDE3OS4xUTI5Ni4xIDE3OC42IDI5Ni4xIDE3Ny44VjE1Ny4zUTI5Ni4xIDE1Ni42IDI5NS44IDE1Ni4xUTI5NS42IDE1NS42IDI5NC43IDE1NS4yUTI5NC4yIDE1NSAyOTMuMiAxNTQuOFEyOTIuMyAxNTQuNiAyOTEuOCAxNTQuNVYxNTIuOUgzMTcuNlpNMzg0LjEgMTcwLjJRMzgzLjQgMTcwLjIgMzgyLjkgMTcwLjNRMzgyLjQgMTcwLjQgMzgxLjcgMTcwLjZRMzgwLjkgMTcwLjkgMzgwLjYgMTcxLjVRMzgwLjMgMTcyLjEgMzgwLjMgMTcyLjhWMTc2LjJRMzgwLjMgMTc3LjIgMzgwLjQgMTc3LjhRMzgwLjQgMTc4LjUgMzgwLjQgMTc5LjRRMzc4LjQgMTgwLjYgMzc0LjQgMTgxLjdRMzcwLjMgMTgyLjggMzY3IDE4Mi44UTM2My44IDE4Mi44IDM2MS4xIDE4MS44UTM1OC4zIDE4MC45IDM1Ni4yIDE3OC45UTM1NC4xIDE3NyAzNTIuOSAxNzQuMlEzNTEuNyAxNzEuNCAzNTEuNyAxNjcuN1EzNTEuNyAxNjQuMyAzNTIuOCAxNjEuNFEzNTQgMTU4LjUgMzU2LjEgMTU2LjRRMzU4LjIgMTU0LjQgMzYxLjIgMTUzLjJRMzY0LjIgMTUyLjEgMzY3LjggMTUyLjFRMzcwLjMgMTUyLjEgMzcyLjQgMTUyLjdRMzc0LjYgMTUzLjMgMzc1LjkgMTU0TDM3Ny4yIDE1Mi45SDM3OUwzNzkuMiAxNjMuNUgzNzcuNFEzNzUuOCAxNTguNyAzNzMuNiAxNTYuNFEzNzEuNSAxNTQuMSAzNjguMSAxNTQuMVEzNjQuMiAxNTQuMSAzNjIuMSAxNTcuNlEzNTkuOSAxNjEgMzU5LjkgMTY3UTM1OS45IDE3My41IDM2MiAxNzcuMVEzNjQuMSAxODAuNyAzNjggMTgwLjdRMzY5LjggMTgwLjcgMzcxLjIgMTgwLjJRMzcyLjYgMTc5LjYgMzczLjQgMTc4LjlWMTczUTM3My40IDE3Mi4zIDM3My4xIDE3MS44UTM3Mi44IDE3MS4zIDM3MiAxNzAuOVEzNzEuNCAxNzAuNiAzNzAuNSAxNzAuNFEzNjkuNiAxNzAuMiAzNjkgMTcwLjJWMTY4LjZIMzg0LjFaTTQ0Ni43IDE4Mkg0MzAuOVYxODAuNFE0MzIgMTgwLjMgNDMzLjUgMTgwUTQzNSAxNzkuNyA0MzUgMTc5LjJRNDM1IDE3OSA0MzUgMTc4LjhRNDM0LjkgMTc4LjYgNDM0LjggMTc4LjNMNDMyLjMgMTcyLjNINDIyLjJRNDIxLjkgMTczLjEgNDIxLjUgMTc0LjJRNDIxLjEgMTc1LjQgNDIwLjcgMTc2LjJRNDIwLjQgMTc3LjQgNDIwLjMgMTc3LjlRNDIwLjIgMTc4LjQgNDIwLjIgMTc4LjZRNDIwLjIgMTc5LjMgNDIxLjIgMTc5LjdRNDIyLjIgMTgwLjIgNDI0LjUgMTgwLjRWMTgySDQxMi42VjE4MC40UTQxMy4zIDE4MC40IDQxNC4xIDE4MC4yUTQxNSAxODAgNDE1LjUgMTc5LjdRNDE2LjMgMTc5LjIgNDE2LjkgMTc4LjVRNDE3LjUgMTc3LjggNDE3LjkgMTc2LjhRNDIwLjIgMTcxIDQyMi42IDE2NS4yUTQyNSAxNTkuNSA0MjcuOSAxNTIuNUg0MzJRNDM2IDE2Mi40IDQzOC4zIDE2OC4xUTQ0MC42IDE3My45IDQ0Mi4yIDE3Ny42UTQ0Mi40IDE3OC4yIDQ0Mi45IDE3OC43UTQ0My4zIDE3OS4zIDQ0NCAxNzkuN1E0NDQuNiAxODAgNDQ1LjQgMTgwLjJRNDQ2LjEgMTgwLjQgNDQ2LjcgMTgwLjRaTTQzMS41IDE3MC4yIDQyNy4yIDE1OS43IDQyMy4xIDE3MC4yWk01MDQgMTcyLjcgNTAzLjQgMTgySDQ3Ni42VjE4MC40UTQ3Ny4zIDE4MC4zIDQ3OC4zIDE4MC4yUTQ3OS4yIDE4MC4xIDQ3OS41IDE3OS45UTQ4MC4zIDE3OS43IDQ4MC42IDE3OS4xUTQ4MC44IDE3OC42IDQ4MC44IDE3Ny44VjE1Ny4zUTQ4MC44IDE1Ni42IDQ4MC42IDE1Ni4xUTQ4MC40IDE1NS42IDQ3OS41IDE1NS4yUTQ3OC45IDE1NC45IDQ3OCAxNTQuOFE0NzcuMSAxNTQuNiA0NzYuNiAxNTQuNVYxNTIuOUg0OTIuNlYxNTQuNVE0OTEuOSAxNTQuNiA0OTEgMTU0LjdRNDkwLjEgMTU0LjggNDg5LjUgMTU1UTQ4OC43IDE1NS4zIDQ4OC40IDE1NS44UTQ4OC4xIDE1Ni40IDQ4OC4xIDE1Ny4xVjE3Ni4yUTQ4OC4xIDE3Ny42IDQ4OC4zIDE3OC40UTQ4OC41IDE3OS4xIDQ4OSAxNzkuNVE0ODkuNiAxNzkuOSA0OTAuNSAxODBRNDkxLjUgMTgwLjEgNDkzLjIgMTgwLjFRNDk0LjggMTgwLjEgNDk2LjMgMTc5LjlRNDk3LjkgMTc5LjcgNDk4LjYgMTc5LjFRNDk5LjYgMTc4IDUwMC43IDE3Ni4xUTUwMS44IDE3NC4yIDUwMi41IDE3Mi43WiIgZmlsbD0iI2UzYzA0YiIvPjwvc3ZnPgo=').replace('<svg ','<svg width="1032" height="400" ')
logo.src='data:image/svg+xml;base64,'+btoa(svg);dark.src='data:image/svg+xml;base64,'+btoa(svg.replace('#ffffff',N))
const qrMark=new Image();qrMark.src=new URL('quantum-qr/bbm-qr.png',document.currentScript.src).href
window.quantumReady=Promise.all([qrMark.decode(),logo.decode(),dark.decode()]).then(()=>({
 paint(i){paint(i);draw()},
 view,
 elevations(){
  // Orthographic illustrations only. Published sizes belong to the reference bus.
  const prior=scene.children.find(o=>o.isMesh&&o.material.transparent)
  if(prior)prior.visible=false
  const dpr=r.getPixelRatio()
  r.setPixelRatio(1)
  function shot(width,front){
   let camera=new T.OrthographicCamera(-width/2,width/2,1.14,-1.14,.1,30)
   camera.position.set(front?-10:0,1.12,front?0:10);camera.lookAt(0,1.12,0)
   r.setSize(Math.round(width*330),752,false)
   r.render(scene,camera)
   return canvas.toDataURL()
  }
  const pics=[shot(5.62,false),shot(2.5,true)]
  r.setPixelRatio(dpr)
  if(prior)prior.visible=true
  return pics
 },
 snapshot(){return canvas.toDataURL()}
}))
