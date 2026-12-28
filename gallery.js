const wraps=[
 ['Signature','Fine gold waves sweep across a midnight navy wrap.'],
 ['Ascend','A gold diagonal separates the white cab from the navy rear.'],
 ['Pillars','Gold columns echo the courthouse in the BBM logo.'],
 ['Serenity','A gold-edged navy ribbon follows the white bodywork.'],
 ['Horizon','A gold roof and cab frame the navy panels and diagonal stripes.']
]
const el=s=>document.querySelector(s), modal=el('dialog'), photo=el('#photo')
const modes=[...document.querySelectorAll('.controls button')]
const views=['','-front','-rear','-3d']
let current=0,mode=0,model,loading
function go(index,m=mode){location.hash=(index+1)+views[m]}
const folders=['quantum-qr/','front-views/','rear-views/','quantum-qr/']
function file(i){return folders[mode]+wraps[i][0].toLowerCase()}
function render(){
 const match=location.hash.match(/^#([1-5])(-front|-rear|-3d)?$/)
 const prevMode=mode
 current=match?Number(match[1])-1:0
 mode=views.indexOf(match?.[2]||'')
 const [name,desc]=wraps[current]
 el('#count').textContent='Concept 0'+(current+1)+' / 05'
 el('h1').textContent=name
 el('p').textContent=desc
 photo.alt=name+' wrap on a Toyota Quantum, '+(['side','front','rear','side'][mode])+' view. '+desc
 photo.src=file(current)+'.jpg'
 el('dialog img').src=photo.src
 el('dialog img').alt=photo.alt
 el('dialog span').textContent=name+' · '+['Side','Front','Rear','3D'][mode]
 el('#modelFile').href='models/'+name.toLowerCase()+'.glb'
 el('#modelFile').download='BBM-Quantum-'+name+'.glb'
 document.querySelectorAll('nav button').forEach((b,i)=>{
  b.setAttribute('aria-pressed',i===current)
  b.querySelector('img').src=file(i)+'-sm.jpg'
 })
 modes.forEach((b,i)=>b.setAttribute('aria-pressed',i===mode))
 const active=views[mode]==='-3d'
 el('#angles').hidden=!active
 el('#zoom').hidden=active
 el('canvas').hidden=!active
 el('#save').download='BBM-Quantum-'+name+(views[mode]||'-side')+'.png'
 if(active){
  if(modal.open)modal.close()
  el('#save').removeAttribute('href')
  showModel(prevMode!==mode)
 }else{
  el('#save').href=file(current)+'.png'
  el('#tip').textContent='AI mockup · Select the photo to enlarge'
 }
}
el('#save').onclick=e=>{
 if(views[mode]==='-3d' && model)e.currentTarget.href=model.snapshot()
}
wraps.forEach(([name],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<img alt=""><span><small>0'+(i+1)+'</small>'+name+'</span>'
 b.onclick=()=>go(i)
 el('nav').append(b)
})
function script(src){
 return new Promise((resolve,reject)=>{
  const s=document.createElement('script')
  s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s)
 })
}
async function showModel(reset){
 const tip=el('#tip')
 tip.textContent='Loading 3D model…'
 try{
  loading ||= script('three.js').then(()=>script('studio.js?v=5')).then(()=>window.quantumReady)
  model=await loading
  if(views[mode]!=='-3d')return
  model.paint(current)
  if(reset)model.view(1.02)
  tip.textContent='Illustrative model · Drag to rotate · Scroll to zoom'
 }catch{
  tip.textContent='3D unavailable. Download the GLB or use a browser with WebGL.'
 }
}
document.querySelectorAll('#angles button').forEach((b,i)=>b.onclick=()=>model?.view([1.02,Math.PI/2,0,-.59][i]))
modes.forEach((b,i)=>b.onclick=()=>go(current,i))
el('#zoom').onclick=()=>modal.showModal()
function step(delta){go((current+delta+5)%5)}
const [prev,next,closeDialog]=modal.querySelectorAll('dialog button')
prev.onclick=()=>step(-1)
next.onclick=()=>step(1)
closeDialog.onclick=()=>modal.close()
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='ArrowLeft')step(-1)
 if(e.key==='ArrowRight')step(1)
})
window.addEventListener('hashchange',render)
render()
