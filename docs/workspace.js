let focused=false,large=false
const groups=[[0,3,'First steps'],[3,8,'Mouse & keyboard'],[8,11,'Windows'],[11,17,'Files & folders']]
function workspace(i,body){
 return `<section class="study"><div class="studybar"><a href="#level0">← Computer Foundation</a><button class="soft" id="focusView" aria-pressed="${focused}" onclick="focusView()">${focused?'Show panels':'Focus mode'}</button></div>
 <div class="desk ${focused?'quiet':''}">
 <details class="rail path" open><summary>Lesson guide</summary><div class="scrollpath">${groups.map(([a,b,name])=>'<div class="groupTitle">'+name+'</div>'+lessons[0].slice(a,b).map((v,j)=>'<a id="path'+(a+j)+'" href="#unit'+(a+j)+'" '+(i===a+j?'aria-current="page"':'')+'><span>'+String(a+j+1).padStart(2,'0')+'</span>'+v+'<b aria-label="Passed">'+(state.scores[a+j]===3?'✓':'')+'</b></a>').join('')).join('')}</div><a class="allLink" href="#courses">All courses →</a></details>
 <article class="sheet core ${large?'largeText':''}">${body.slice(body.indexOf('<div class=window>'))}<div class="row turn">${i?'<a href="#unit'+(i-1)+'">← Previous lesson</a>':''}<a href="${i===16?'#dashboard':'#unit'+(i+1)}">${i===16?'My learning':'Next lesson'} →</a></div></article>
 <details class="rail help" open><summary>My learning</summary>
 <div id="statusBox">${lessonStatus(i)}</div>
 <div class="tools"><button class="soft" aria-pressed="${large}" onclick="large=!large;document.querySelector('.core').classList.toggle('largeText',large);this.setAttribute('aria-pressed',large);this.textContent=large?'Standard text':'Larger text'">${large?'Standard text':'Larger text'}</button>
 <button class="soft" onclick="const h=document.querySelector('.core details');h.open=true;h.scrollIntoView({block:'center'});h.querySelector('summary').focus()">Show a hint</button></div>
 <label for="memo">My lesson notes</label><textarea id="memo" rows="4" maxlength="1800" placeholder="What helped me today?" oninput="storeMemo(${i},this.value)"></textarea><div id="memoMsg" role="status">Stored in this browser only. Avoid personal details.</div><button class="clearNote" onclick="if(confirm('Clear this lesson note?')){document.querySelector('#memo').value='';storeMemo(${i},'')}">Clear note</button>
 </details></div></section>`
}
function storeMemo(i,value){let msg=document.querySelector('#memoMsg');try{localStorage.setItem('mt-note-'+i,value);msg.textContent='Saved in this browser only.'}catch{msg.textContent='Storage unavailable. Copy your note before leaving.'}}
function mountDesk(i){const narrow=matchMedia('(max-width: 1120px)').matches;document.querySelectorAll('.rail').forEach(r=>r.open=!narrow);try{document.querySelector('#memo').value=localStorage.getItem('mt-note-'+i)||''}catch{document.querySelector('#memoMsg').textContent='Local storage unavailable.'}
let list=document.querySelector('.scrollpath'),current=document.querySelector('#path'+i);list.scrollTop=current.offsetTop-list.clientHeight/2}
function focusView(){focused=!focused;document.querySelector('.desk').classList.toggle('quiet',focused);let b=document.querySelector('#focusView');b.textContent=focused?'Show panels':'Focus mode';b.setAttribute('aria-pressed',focused)}
function lessonStatus(i){return '<strong>'+progressCount()+' / 17</strong> lessons passed<progress value="'+progressCount()+'" max="17" aria-label="Available lessons passed"></progress><div class="checks">✓ Lesson opened<br>'+(state.practice[i]?'✓':'○')+' Guided practice<br>'+(state.scores[i]===3?'✓':'○')+' Quiz · '+(state.scores[i]===null?'No attempt':'Best '+state.scores[i]+'/3')+'</div><a href="#dashboard">View dashboard →</a>'}
function refreshDesk(i){let pane=document.querySelector('#statusBox');if(pane){pane.innerHTML=lessonStatus(i);if(state.scores[i]===3)document.querySelector('#path'+i+' b').textContent='✓'}}
function clearLearning(){
 if(!confirm('Clear all Academy notes, answers and progress in this browser? This cannot be undone.'))return
 try{for(let key of ['mt-foundation-1','mt-b3',...Array.from({length:17},(_,i)=>'mt-note-'+i)])localStorage.removeItem(key);location.reload()}catch{document.querySelector('#clearStatus').textContent='Unable to remove browser data. Check your browser settings.'}
}
