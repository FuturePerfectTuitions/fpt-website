(()=>{
const root=document.getElementById("eleven-plus");
const q=s=>root.querySelector(s),viewer=q('#viewer'),stage=q('.stage'),names=['Year 4 · Number sequences','Year 5 · Word meanings','Sample cover · Alex Taylor','Practice consistency','Week-on-week performance','Topic accuracy'],pics=root.querySelectorAll('.devices img,.papers img')
let n=0
function show(i){n=i;stage.classList.remove('zoom');q('#zoom').textContent='Zoom in';q('#label').textContent=(i<2?(i+1)+'/2':(i-1)+'/4')+' · '+names[i];stage.replaceChildren(i===2?q('template').content.cloneNode(true):pics[i<2?i:i-1].cloneNode());stage.style.setProperty('--w',i===0?'1320px':i===1?'555px':'1050px');if(!viewer.open)viewer.showModal();stage.scrollTo(0,0)}
function step(d){show(n<2?(n+d+2)%2:2+(n-2+d+4)%4)}
function toggleZoom(){q('#zoom').textContent=stage.classList.toggle('zoom')?'Fit page':'Zoom in';stage.scrollTo(0,0)}
viewer.onkeydown=e=>{if(!stage.classList.contains('zoom')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}
function selectTab(i){root.querySelectorAll('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));let data=[['Year 4 · VR Foundation','Children learn to spot patterns and build vocabulary. Guided practice leads into independent Stretch tests, with harder levels unlocking as confidence and accuracy grow.'],['Year 5 · VR Mastery','Children apply familiar methods to more demanding questions. They review each answer, then practise working accurately under time pressure.'],['Maths Mastery','Children learn why a method works, apply it to unfamiliar problems and revisit topics where they need more practice.']][i];q('.power-panel').innerHTML='<h3>'+data[0]+'</h3><p>'+data[1]+'</p>'}
root.querySelectorAll('[data-show]').forEach(b=>b.onclick=()=>show(+b.dataset.show));
root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(+b.dataset.step));
root.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>selectTab(+b.dataset.tab));
q('#zoom').onclick=toggleZoom;
q('[data-close]').onclick=()=>viewer.close();
selectTab(0)
})();