(()=>{
'use strict'
const q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const designs=[
 ['Signature','Fine gold lines follow the lower bodywork. The navy panels give the white lettering a clear background.'],
 ['Ascend','A gold diagonal joins the white cab to the navy side panels. The same angles frame the front and rear.'],
 ['Pillars','Gold columns repeat the courthouse motif along the rear quarter and above the windows.'],
 ['Serenity','A navy ribbon follows the wheel arches. The white panels carry the logo and contact details in dark blue.'],
 ['Horizon','A gold cab and roof carry the colour across the front. Navy panels frame the side lettering.']
]
const names=['Cover',...designs.map(d=>d[0]),'Vehicle dimensions','Side artwork','Front artwork','Rear artwork','Design comparison']
const keys=['cover',...designs.map(d=>d[0].toLowerCase()),'dimensions','side-sizes','front-sizes','rear-sizes','compare']
const dirs=['quantum-qr','front-views','rear-views']
const placements=[
 [['Side logo and service line','1,500 × 650',27.5,46.8,25,19.7],['Door contact details','550 × 200',55.7,54.4,10.2,7.1],['Side QR code','350 × 350',20.5,51.1,6.4,11.4]],
 [['Logo above windscreen','650 × 250',41.5,4.5,17.2,8.7],['Bonnet contact line','1,000 × 75',37.1,43.1,25.8,3.6]],
 [['Rear logo and service line','1,000 × 400',37,20.2,27,19.7],['Hatch contact details','375 × 125',29.3,53.6,10.4,6.6],['Rear QR code','300 × 300',62.3,49.7,8.3,14.6]]
]
let slide=0,variant=0,mode=0,area=0,modelPromise,serial=0
const photo=(idx,view=0)=>'../'+dirs[view]+'/'+keys[idx+1]+'.jpg'
const jump=n=>{if(n>=0&&n<names.length)location.hash=keys[n]}
const btn=(parent,title,action)=>{const b=document.createElement('button');b.textContent=title;b.onclick=action;q(parent).append(b);return b}
const two=n=>String(n).padStart(2,'0')
names.forEach((name,i)=>{
 let b=btn('#track','',()=>jump(i));b.title=name;b.setAttribute('aria-label',name)
 btn('nav',two(i+1)+'　'+name,()=>{q('dialog').close();jump(i)})
 if(i>0&&i<6){
  const card=btn('#options',two(i)+'　'+name,()=>{mode=0;jump(i)})
  let im=new Image;im.src=photo(i-1);im.alt=name+' side mockup';card.prepend(im)
 }
})
q('#contents').onclick=()=>q('dialog').showModal()
q('#dismiss').onclick=()=>q('dialog').close()
q('#back').onclick=()=>jump(slide-1)
q('#next').onclick=()=>jump((slide+1)%names.length)
q('[data-to]').onclick=()=>jump(1)
q('#full').hidden=!document.fullscreenEnabled
q('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=()=>q('#full').textContent=document.fullscreenElement?'Exit full screen':'Full screen'
q('#share').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href.split('#')[0]+'#'+keys[slide]+((slide>0&&slide<6)?'/'+mode:(slide>=6&&slide<10)?'/'+variant:''));q('#share').textContent='Copied';setTimeout(()=>q('#share').textContent='Copy link',1600)}
 catch{window.prompt('Copy this slide link',location.href)}
}
q('#sizeLink').onclick=()=>{jump(7+Math.max(0,mode-1))}
const script=src=>new Promise((resolve,reject)=>{
 const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s)
})
function model(){
 if(!modelPromise)modelPromise=script('../three.js').then(()=>script('vehicle.js?v=1')).then(()=>{
  if(!window.quantumReady)throw Error('WebGL unavailable')
  return window.quantumReady
 })
 return modelPromise
}
function pressed(selector,index){
 all(selector+' button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
}
async function design(reset=true){
 const id=++serial
 q('#concept').textContent='Concept '+two(variant+1)+' / 05'
 q('#headline').textContent=designs[variant][0]
 q('#caption').textContent=designs[variant][1]
 pressed('#tabs',mode)
 const im=q('#still'),stage=q('#stage')
 im.src=photo(variant,Math.max(0,mode-1))
 im.alt=designs[variant][0]+' '+['side','side','front','rear'][mode]+' mockup'
 im.hidden=false;q('canvas').hidden=true
 stage.classList.add('photo')
 q('#hint').textContent=mode===0?'Loading 3D model…':'AI mockup'
 q('#reset').hidden=true
 if(mode!==0)return
 try{
 const m=await model()
 if(id!==serial)return
 const maps=await m.getMaps(variant)
 if(id!==serial)return
 im.hidden=true;q('canvas').hidden=false
 stage.classList.remove('photo')
 if(reset)m.view(.42)
 m.paint(variant,maps)
 q('#reset').hidden=false
 q('#hint').textContent=matchMedia('(pointer: coarse)').matches?'Drag to rotate · Pinch to zoom':'Drag to rotate · Scroll to zoom'
 }catch{
 if(id===serial){
  im.hidden=false;q('canvas').hidden=true;stage.classList.add('photo')
  q('#hint').textContent='3D unavailable. Showing the side mockup.'
 }
 }
}
all('#tabs button').forEach((b,i)=>b.onclick=()=>{mode=i;design()})
q('#reset').onclick=async()=>{(await model()).view(.42)}
function artwork(){
 pressed('#areaTabs',area)
 q('#art h2').textContent=['Side artwork sizes','Front artwork sizes','Rear artwork sizes'][area]
 q('#art .eyebrow').textContent='Proposed dimensions for all five designs'
 q('#art .notes p').textContent=['Measure both sides of the van. Check the sliding door track and keep the QR code clear of the wheel arch.','Measure the roof panel and bonnet along their curves. Keep the logo above the windscreen and the contact line clear of the badge.','Check the wiper path and the space beside the number plate. Test both QR codes on a full-size proof before cutting vinyl.'][area]
 q('#artpic').src=photo(variant,area)
 q('#artpic').alt=designs[variant][0]+' artwork positions'
 q('#art > p').textContent=area===1?'Width × height in millimetres':'Width × height in millimetres, including the white border around each QR code'
 q('#detailRows').replaceChildren()
 q('#marks').replaceChildren()
 placements[area].forEach(([name,size,x,y,w,h],i)=>{
  const row=document.createElement('div')
  row.innerHTML='<b>'+(i+1)+'</b><p>'+name+'<strong>'+size+' mm</strong></p>'
  q('#detailRows').append(row)
  let marker=document.createElement('i')
  marker.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%'
  marker.innerHTML='<span>'+(i+1)+'</span>'
  q('#marks').append(marker)
 })
}
all('#areaTabs button').forEach((b,i)=>b.onclick=()=>jump(i+7))
async function dimensions(){
 const id=serial
 try{
  const m=await model()
  if(id!==serial)return
  const maps=await m.getMaps(variant)
  if(id!==serial)return
  m.paint(variant,maps)
  const shots=m.elevations()
  q('#sideElevation').src=shots[0]
  q('#frontElevation').src=shots[1]
 }catch{
  q('#plans').classList.add('flat')
 }
}
function show(){
 ++serial
 const last=slide
 let parts=location.hash.slice(1).split('/')
 slide=Math.max(0,keys.indexOf(parts[0]))
 if(slide>=6&&slide<10&&/^[0-4]$/.test(parts[1]))variant=Number(parts[1])
 let name=['cover','design','design','design','design','design','dims','art','art','art','compare'][slide]
 all('main>section').forEach(s=>s.hidden=s.id!==name)
 q('main').scrollTop=0
 q('#page').textContent=two(slide+1)+' / '+two(names.length)
 q('#back').disabled=slide===0
 q('#next').textContent=slide===10?'Restart ↺':'Next →'
 all('#track button').forEach((b,i)=>b.className=i===slide?'here':i<slide?'past':'')
 document.title='BBM Legal — '+(slide===0?'Toyota Quantum wrap designs':names[slide])
 if(name==='design'){
  variant=slide-1
  if(/^[0-3]$/.test(parts[1]))mode=Number(parts[1])
  design(!(last>0&&last<6))
 }else if(name==='dims')dimensions()
 else if(name==='art'){area=slide-7;artwork()}
 else if(!slide){mode=0;area=0;model().catch(()=>{})}
}
addEventListener('hashchange',show)
addEventListener('keydown',e=>{
 if(q('dialog').open||e.altKey||e.metaKey||e.ctrlKey)return
 const key=e.key
 if(key==='ArrowRight'||key==='PageDown'||(key===' '&&!e.target.matches('button,a'))){e.preventDefault();jump(slide+1)}
 if(key==='ArrowLeft'||key==='PageUp'){e.preventDefault();jump(slide-1)}
 if(key==='Home')jump(0)
 if(key==='End')jump(10)
 if(key==='f'&&document.fullscreenEnabled)q('#full').click()
})
show()
})()
