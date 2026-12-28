const wraps=[
 ['Signature','Fine gold waves sweep across a midnight navy wrap.'],
 ['Ascend','A gold diagonal separates the white cab from the navy rear.'],
 ['Pillars','Gold columns echo the courthouse in the BBM logo.'],
 ['Serenity','A gold-edged navy ribbon follows the white bodywork.'],
 ['Horizon','A gold roof and cab frame the navy panels and diagonal stripes.']
]
const el=s=>document.querySelector(s), modal=el('dialog'), photo=el('#photo')
const modes=[...document.querySelectorAll('.controls button')]
let current=0, mode=0, model
function file(i){return 'photos/'+wraps[i][0].toLowerCase()}
function selectWrap(){
 current=/^#[1-5]$/.test(location.hash)?Number(location.hash.slice(1))-1:0
 const [name,desc]=wraps[current]
 el('#count').textContent='Concept 0'+(current+1)+' / 05'
 el('h1').textContent=name
 el('p').textContent=desc
 photo.alt='BBM Legal '+name+' wrap on a Toyota Quantum. '+desc
 photo.src=file(current)+'.jpg'
 el('dialog img').src=photo.src
 el('dialog img').alt=photo.alt
 el('dialog span').textContent=name
 document.querySelectorAll('nav button').forEach((b,i)=>b.setAttribute('aria-pressed',i===current))
 if(mode && model)model.paint(current)
 updateDownload()
}
function updateDownload(){
 const save=el('#save')
 save.download='BBM-'+wraps[current][0]+(mode?'-3D':'')+'.png'
 if(!mode)save.href=file(current)+'.png'
 else save.removeAttribute('href')
}
el('#save').addEventListener('click',e=>{
 if(mode && model)e.currentTarget.href=model.snapshot()
})
wraps.forEach(([name],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<img alt="" src="'+file(i)+'-sm.jpg"><span><small>0'+(i+1)+'</small>'+name+'</span>'
 b.onclick=()=>location.hash=i+1
 el('nav').append(b)
})
function script(src){
 return new Promise((resolve,reject)=>{
  const s=document.createElement('script')
  s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s)
 })
}
let loading
async function changeMode(index){
 mode=index
 modes.forEach((b,i)=>b.setAttribute('aria-pressed',i===mode))
 const tip=el('#tip')
 el('#zoom').hidden=!!mode
 el('canvas').hidden=!mode
 updateDownload()
 if(!mode){
  tip.textContent='AI-generated mockup · Select the image to enlarge'
  return
 }
 tip.textContent='Loading 3D model…'
 try{
  loading ||= script('three.js').then(()=>script('studio.js?v=3')).then(()=>window.quantumReady)
  model=await loading
  if(index!==mode)return
  model.paint(current)
  model.view([0,-.59,0,1.57][index])
  tip.textContent='Drag to rotate · Scroll to zoom · Confirm dimensions before printing'
 }catch{
  changeMode(0)
  tip.textContent='3D unavailable. Try a browser with WebGL enabled.'
 }
}
modes.forEach((b,i)=>b.onclick=()=>changeMode(i))
el('#zoom').onclick=()=>modal.showModal()
function step(delta){location.hash=(current+delta+5)%5+1}
const [prev,next,closeDialog]=modal.querySelectorAll('button')
prev.onclick=()=>step(-1)
next.onclick=()=>step(1)
closeDialog.onclick=()=>modal.close()
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='ArrowLeft')step(-1)
 if(e.key==='ArrowRight')step(1)
})
window.addEventListener('hashchange',selectWrap)
selectWrap()
changeMode(0)
