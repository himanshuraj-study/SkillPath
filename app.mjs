import {paths} from './curriculum.mjs'
import {plan} from './graph.mjs'

const $=s=>document.querySelector(s)
const icons={
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 7l-3 7-7 3 3-7Z',
 layers:'M2 7 12 2 22 7 12 12Z M2 12l10 5 10-5 M2 17l10 5 10-5',
 map:'M3 4h6v5H3z M15 15h6v5h-6z M9 6h7a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h7',
 skills:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
 chart:'M4 20V10m8 10V4m8 16v-7',
 brain:'M12 5C11 0 4 2 5 7c-5 2-3 8 0 9-2 6 7 7 7 2V5c2-5 8-2 7 2 5 2 3 8 0 9 2 6-7 7-7 2 M5 7l3 2m11-2-3 2M5 16l3-2m11 2-3-2',
 box:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5M12 12v10M7 5l10 5',
 tree:'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4',
 atom:'M3 7C6-1 25 13 21 17S0 13 3 7ZM3 17C-1 12 19 1 21 7S6 24 3 17ZM12 2C6 2 6 22 12 22S18 2 12 2Z',
 server:'M3 4h18v6H3zM3 14h18v6H3zM7 7h1M7 17h1',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 arrow:'M4 12h16m-6-6 6 6-6 6',check:'M4 12l5 5L20 6',
 cloud:'M6 18a5 5 0 0 1 0-10 7 7 0 0 1 13 2 4 4 0 0 1 0 8M9 15l3 3 5-6',
 down:'M6 9l6 6 6-6', list:'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
 fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
 lock:'M6 10h12v10H6zM8 10V7a4 4 0 0 1 8 0v3',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.1',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',close:'M6 6l12 12M6 18 18 6'
}
function icon(key,size=18){
 return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`
}
const btn=(action,label,cls='',title='')=>`<button data-action="${action}" class="${cls}" ${title?'title="'+title+'" aria-label="'+title+'"':''}>${label}</button>`
const nav=['My roadmap','My skills','Progress']
const dialog=$('dialog')
let saved={},index=0,page=0,list=false,zoom=1,draft
try{
 saved=JSON.parse(localStorage.getItem('skillpath-v1'))||{}
 if(paths[saved.index]) index=saved.index
}catch{}
let path,done,result
$('.avatar').innerHTML=icon('user')
$('#menu').innerHTML=icon('list')
$('#menu').onclick=()=>$('#side').classList.toggle('open')
function render(){
 path=paths[index]
 done=new Set((Array.isArray(saved[index])?saved[index]:[]).filter(n=>Object.hasOwn(path.graph,n)))
 result=plan(path,done)
 $('#side').innerHTML=`<div class="brand">${icon('layers',31)}SkillPath</div>
 <nav>${nav.map((n,i)=>btn('page:'+i,icon(['map','skills','chart'][i])+n,page===i?'active':'')).join('')}</nav>
 <h4>Learning paths</h4>
 ${paths.map((p,i)=>btn('path:'+i,`<i style="color:${p.color}">${icon(p.icon,19)}</i>${p.title}`,index===i?'chosen':'')).join('')}
 <footer>${btn('help',icon('help')+'How it works')}</footer>`
 $('#crumb').textContent=nav[page]
 const {skills,next,remaining,percent}=result
 const first=next[0]
 $('#content').innerHTML=`<div class="heading"><div><div class="eyebrow">Learning path</div><h1>${path.title}</h1></div>
 <div class="actions">${btn('choose','Change path'+icon('down',16),'outline')}${btn('edit',icon('edit',16)+'Edit skills','primary')}</div></div>
 ${warnings(result)}
 <div class="stats">
 <article><div class="ring" style="--p:${percent}%"><strong>${percent}%</strong></div><div>Path progress<h2>${done.size} <span>/ ${skills.length} skills</span></h2></div></article>
 <article><i class="tile">${icon('clock',25)}</i><div>Time remaining<h2>${remaining} <span>hours</span></h2></div></article>
 <article>${btn(first?'skill:'+skills.indexOf(first):'page:2',`<i class="tile">${icon(first?'compass':'check',24)}</i><div>Up next<h2>${first?.name||'Path complete'}</h2></div>${icon('arrow')}`)}</article></div>
 <div class="panel"><div class="bar"><h3>${['Dependency graph','My skills','Path progress'][page]}</h3>
 ${page===0?`<div class="switch">${btn('graph',icon('tree',15)+'Graph',list?'':'selected')}${btn('list',icon('list',15)+'List',list?'selected':'')}</div>`:''}</div>
 ${page===2?cards():`<div class="legend">${['Completed','Available','Locked'].map(s=>`<span class="${s}">● <em>${s}</em></span>`).join('')}</div>
 ${page||list?rows():graphView()}`}</div>`
}
function warnings(r){
 return r.conflicts.length?`<p class="warn">Missing prerequisites — ${r.conflicts.map(s=>s.name+' requires '+s.missing.join(', ')).join(' · ')}</p>`:''
}
function cards(){
 return '<div class="cards">'+paths.map((p,i)=>{
 const percent=plan(p,(Array.isArray(saved[i])?saved[i]:[]).filter(n=>Object.hasOwn(p.graph,n))).percent
 return btn('path:'+i,`<i style="color:${p.color}">${icon(p.icon,24)}</i>${p.title}<small>${percent}% complete</small><progress value="${percent}" max="100"></progress>`,i===index?'active':'')
 }).join('')+'</div>'
}
function rows(){
 return result.skills.map((s,i)=>btn('skill:'+i,`<small>${i+1}</small>${s.name}<small>${s.hours}h</small><span class="${s.status}">${s.status}</span>`,'row')).join('')
}
const logos={HTML:['#f16531','5'],CSS:['#3486f6','3'],Git:['#f65a3b','git'],JavaScript:['#f5d644','JS'],React:['#59dcfa','atom'],GitHub:['#dddfea','GH'],'Node.js':['#74cd76','JS'],'Responsive Design':['#bf95ff','<>']}
function graphView(){
 const levels=[],pos=new Map()
 for(const s of result.skills) (levels[s.level]??=[]).push(s)
 levels.forEach((row,l)=>row.forEach((s,i)=>pos.set(s.name,[450+(i-(row.length-1)/2)*288,48+l*135])))
 const height=levels.length*135+20
 let edges='',nodes=''
 result.skills.forEach((s,i)=>{
   const [x,y]=pos.get(s.name)
   for(const p of s.direct){
     const [a,b]=pos.get(p)
     const mid=(b+y)/2
     const skip=y-b>135
     const rail=a>450?884:a===450?16:38
     const route=skip?`V${b+(a===450?54:65)}H${rail}V${y-(a===450?79:63)}H${x}V${y-41}`:
       `C${a} ${mid+10} ${x} ${mid-10} ${x} ${y-41}`
     edges+=`<path d="M${a} ${b+35}${route}" stroke="${done.has(p)?'#42c99d':'#525973'}" stroke-width="1.8" fill="none" marker-end="url(#tip)"/>`
   }
   const [color,label]=logos[s.name]||[path.color,path.icon]
   const shield=['HTML','CSS'].includes(s.name)
   nodes+=`<g transform="translate(${x} ${y})" data-action="skill:${i}" tabindex="0" role="button" aria-label="${s.name}, ${s.status}" class="node ${s.status}">
   <rect x="-116" y="-35" width="232" height="70" rx="12" stroke="currentColor" stroke-width="1.4"/>
   <g transform="translate(-99 -16)" style="color:${color}">
   ${icons[label]?icon(label,32):`${shield?`<path fill="${color}" d="M1 0h30l-3 29-12 4-12-4z"/>`:`<rect width="32" height="32" rx="7" fill="${color}"/>`}<text x="16" y="22" text-anchor="middle" font-weight="800" font-size="${shield?21:15}" fill="${shield||label==='git'?'white':'#151722'}">${label.replace('<','&lt;')}</text>`}
   </g>
   <text x="-54" y="-3" fill="#f6f7ff" font-size="${s.name.length>15?12:15}" font-weight="600">${s.name}</text>
   <text x="-54" y="17" fill="#adb3c9" font-size="12">${s.hours} hours</text>
   <g transform="translate(84 -8)">${s.status==='Available'?'<circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="2" fill="none"/>':icon(s.status==='Locked'?'lock':'check',16)}</g></g>`
 })
 return `<div class="canvas"><div class="tools">${['minus','plus','fit'].map((a,i)=>btn(a,icon(a,16),'',['Zoom out','Zoom in','Fit width'][i])).join('')}</div>
 <div class="scroll"><svg class="graph" style="width:${zoom*100}%;min-width:${700*zoom}px" viewBox="0 0 900 ${height}"><defs><marker id="tip" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3 0 6Z" fill="#818aa5"/></marker></defs>${edges+nodes}</svg></div></div>`
}
function modal(title,body){
 $('#modal').innerHTML=`<div class="bar"><h3>${title}</h3>${btn('close',icon('close'),'','Close')}</div>${body}`
 dialog.showModal()
}
function persist(){
 saved[index]=[...done]
 saved.index=index
 try{
 localStorage.setItem('skillpath-v1',JSON.stringify(saved))
 $('#save').innerHTML=icon('cloud')+'Progress saved'
 }catch{$('#save').textContent='Storage unavailable'}
 const offset=$('.scroll')?.scrollLeft
 dialog.close()
 render()
 if(offset && $('.scroll')) $('.scroll').scrollLeft=offset
}
function act(action){
 const [key,id]=action.split(':')
 $('#side').classList.remove('open')
 switch(key){
 case 'choose':modal('Choose a learning path',cards());break
 case 'path': index=+id;page=0;zoom=1;render();persist();window.scrollTo(0,0);break
 case 'page':page=+id;render();window.scrollTo(0,0);break
 case 'graph':case 'list':list=key==='list';render();break
 case 'plus':case 'minus':case 'fit':
   zoom=key==='fit'?Math.min(1,$('.scroll').clientWidth/700):Math.max(.45,Math.min(2,zoom+(key==='plus'?.2:-.2)))
   $('.graph').style.width=zoom*100+'%'
   $('.graph').style.minWidth=700*zoom+'px'
   break
 case 'close':dialog.close();break
 case 'help':modal('How it works','<p>Choose a path and use Edit skills to check what you already know. Each path saves separately in this browser.</p><p>Follow arrows from prerequisites to dependent skills. Select any available node to complete it. List shows a valid learning order. Up next suggests the first available skill.</p><p>Hours are estimates. Progress counts completed skills equally.</p>');break
 case 'edit':
   draft=new Set(done)
   modal('Edit existing skills','<p>Select the skills you already know in this path.</p><div id="warning">'+warnings(result)+'</div><div class="checks">'+result.skills.map((s,i)=>`<label><input type="checkbox" value="${i}" ${done.has(s.name)?'checked':''}>${s.name}</label>`).join('')+'</div>'+btn('apply','Save skills','primary'))
   break
 case 'apply':done=draft;persist();break
 case 'skill':{
   const s=result.skills[id]
   const indirect=s.all.filter(p=>!s.direct.includes(p))
   modal(s.name,`<p><span class="${s.status}">${s.status}</span> · ${s.hours} hours</p>
   <strong>Direct prerequisites</strong><p>${s.direct.join(', ')||'None'}</p>
   <strong>Indirect prerequisites</strong><p>${indirect.join(', ')||'None'}</p>
   ${s.missing.length?'<p class="warn">Still needed — '+s.missing.join(', ')+'</p>':''}
   ${s.status==='Locked'?btn('edit','Edit existing skills','outline'):btn('toggle:'+id,done.has(s.name)?'Mark incomplete':'Mark completed','primary')}`)
   break
 }
 case 'toggle':{
   const name=result.skills[id].name
   if(!done.delete(name)) done.add(name)
   persist()
 }
 }
}
dialog.onchange=e=>{
 const n=result.skills[e.target.value].name
 if(e.target.checked) draft.add(n)
 else draft.delete(n)
 $('#warning').innerHTML=warnings(plan(path,draft))
}
document.onclick=e=>{
 const target=e.target.closest('[data-action]')
 if(target) act(target.dataset.action)
}
document.onkeydown=e=>{
 if(e.target.matches('.node')&&['Enter',' '].includes(e.key)){
   e.preventDefault()
   act(e.target.dataset.action)
 }
}
render()
persist()
