let focused=false,large=false
const groups=[[0,3,'First steps'],[3,8,'Mouse & keyboard'],[8,11,'Windows'],[11,17,'Files & folders'],[17,20,'Independent skills']]
const onlineGroups=[[0,5,'First steps online'],[5,8,'Search & evaluate'],[8,12,'Email essentials'],[12,16,'Documents and forms'],[16,18,'Online meetings'],[18,20,'Cloud and sharing'],[20,24,'Security and privacy'],[24,25,'Final project']]
function workspace(i,body,online=false){
 const office=online==='office',level=office?2:online?1:0,prefix=office?'office':online?'digital':'unit',sections=office?officeLab.groups:online?onlineGroups:groups
 const scores=office?officeLab.data.best:online?webState.best:state.scores
 const note=office?i+200:online?i+100:i

 return `<section class="study"><div class="studybar"><a href="#level${level}">← ${titles[level]}</a><button class="soft" id="focusView" aria-pressed="${focused}" onclick="focusView()">${focused?'Show panels':'Focus mode'}</button></div>
 <div class="desk ${focused?'quiet':''}">
 <details class="rail path" open><summary>Lesson guide</summary><div class="scrollpath">${sections.map(([a,b,name])=>'<div class="groupTitle">'+name+'</div>'+lessons[level].slice(a,b).map((v,j)=>'<a id="path'+(a+j)+'" href="#'+prefix+(a+j)+'" '+(i===a+j?'aria-current="page"':'')+'><span>'+String(a+j+1).padStart(2,'0')+'</span>'+v+'<b aria-label="'+(scores[a+j]===3?'Passed':'')+'">'+(scores[a+j]===3?'✓':'')+'</b></a>').join('')).join('')}</div><a class="allLink" href="#courses">All courses →</a></details>
 <article class="sheet core ${large?'largeText':''}">${body.slice(body.indexOf('<div class=window>'))}${lessonTurn(i,online)}</article>
 <details class="rail help" open><summary>My learning</summary>
 <div id="statusBox">${lessonStatus(i,online)}</div>
 <div class="tools"><button class="soft" aria-pressed="${large}" onclick="large=!large;document.querySelector('.core').classList.toggle('largeText',large);this.setAttribute('aria-pressed',large);this.textContent=large?'Standard text':'Larger text'">${large?'Standard text':'Larger text'}</button>
 <button class="soft" onclick="const h=document.querySelector('.core .lessonHint')||document.querySelector('.core details');h.open=true;h.scrollIntoView({block:'center'});h.querySelector('summary').focus()">Show a hint</button></div>
 <label for="memo">My lesson notes</label><textarea id="memo" rows="4" maxlength="1800" placeholder="What helped me today?" oninput="storeMemo(${note},this.value)"></textarea><div id="memoMsg" role="status">Stored in this browser only. Avoid personal details.</div><button class="clearNote" onclick="if(confirm('Clear this lesson note?')){document.querySelector('#memo').value='';storeMemo(${note},'')}">Clear note</button>
 </details></div></section>`
}
function storeMemo(i,value){let msg=document.querySelector('#memoMsg');try{if(i>=100){if(i>=200)officeLab.data.notes[i-200]=value;else webState.notes[i-100]=value;save();if(!persistent)throw Error()}else localStorage.setItem('mt-note-'+i,value);msg.textContent='Saved in this browser only.'}catch{msg.textContent='Storage unavailable. Copy your note before leaving.'}}
function mountDesk(i,online=false){const narrow=matchMedia('(max-width: 1120px)').matches;document.querySelectorAll('.rail').forEach(r=>r.open=!narrow);try{document.querySelector('#memo').value=(online==='office'?officeLab.data.notes[i]:online?webState.notes[i]:localStorage.getItem('mt-note-'+i))||''}catch{document.querySelector('#memoMsg').textContent='Local storage unavailable.'}
let list=document.querySelector('.scrollpath'),current=document.querySelector('#path'+i);list.scrollTop=current.offsetTop-list.clientHeight/2}
function focusView(){focused=!focused;document.querySelector('.desk').classList.toggle('quiet',focused);let b=document.querySelector('#focusView');b.textContent=focused?'Show panels':'Focus mode';b.setAttribute('aria-pressed',focused)}
function lessonTurn(i,online){
 if(online==='office')return officeLab.turn(i)
 const prefix=online?'digital':'unit',total=online?webUnits.length:units.length
 return `<div class="row turn webTurn" role="navigation" aria-label="Lesson navigation"><a href="#${i?prefix+(i-1):online?'level1':'level0'}">${i?'← Previous lesson':'← All lessons'}</a><a href="#${i===total-1?'dashboard':prefix+(i+1)}">${i===total-1?'My learning':'Next lesson'} →</a></div>`
}
function lessonStatus(i,online=false){
 if(online==='office')return officeLab.progress(i)
 const scores=online?webState.best:state.scores,done=online?webState.done:state.practice
 const count=scores.filter(n=>n===3).length,score=scores[i]
 const tried=online?score>0||webState.attempts?.[i]:score!==null
 return `<strong>${count} / ${scores.length}</strong> lessons passed<progress value="${count}" max="${scores.length}" aria-label="Available lessons passed"></progress><div class="checks">✓ Lesson opened<br>${done[i]?'✓':'○'} Guided practice<br>${score===3?'✓':'○'} Quiz · ${tried?'Best '+score+'/3':'No attempt'}</div><a href="#dashboard">View dashboard →</a>`
}
function refreshDesk(i,online=false){
 if(online && webState.done[i])document.querySelector('.quizHelp')?.remove()
 const pane=el('statusBox')
 if(!pane)return
 pane.innerHTML=lessonStatus(i,online)
 if((online?webState.best:state.scores)[i]===3){
 const badge=document.querySelector('#path'+i+' b');badge.textContent='✓';badge.setAttribute('aria-label','Passed')
 const status=el('lessonStep');if(status)status.textContent='Passed'
 }
}
function lessonHead(level,i,j,passed,intro,goal,definition=''){
 return `<div class=window><small>Level 0${level+1} · Lesson ${String(i+1).padStart(2,'0')} · Take your time · <span id="lessonStep">${passed?'Passed':'Step '+(j+1)+' of 3'}</span></small><h1>${lessons[level][i]}</h1>${j===0?intro:definition}<p><b>Lesson goal</b> · ${goal}</p>`
}
function clearLearning(){
 if(!confirm('Clear all Academy notes, answers and progress in this browser? This cannot be undone.'))return
 try{for(let key of ['mt-foundation-1','mt-b3',...Array.from({length:20},(_,i)=>'mt-note-'+i)])localStorage.removeItem(key);location.reload()}catch{document.querySelector('#clearStatus').textContent='Unable to remove browser data. Check your browser settings.'}
}
