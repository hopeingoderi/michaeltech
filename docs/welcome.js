const academyWelcome=(()=>{
const tasks=[
 ['unit4','Use a mouse','Move, point and click','M5 3l14 10-7 1-3 6z M13 14l4 7'],
 ['digital8','Write an email','From the subject to Send','M2 5h20v14H2z M2 6l10 8 10-8'],
 ['digital14','Fill in a PDF','Complete a sample form','M4 3h11l5 5v13H4z M14 3v6h6 M8 13h8 M8 17h5'],
 ['digital7','Check a link','Spot a misleading address','M12 2l9 4v6q0 6-9 10-9-4-9-10V6z M8 12l3 3 5-6']]
const icon=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
function mini(){
 return `<div class="mtBar"><span aria-hidden="true">● ● ●</span>Practice desktop <b>Try it</b></div>
 <div class="mtDesk"><div class="mtDoc"><span>PDF</span><div><b>Lesson 1.pdf</b><br>Class worksheet</div></div>
 <h2>Where would you save this file?</h2>
 <div class="mtFolders">${data[0][3].map((s,j)=>`<button onclick="academyWelcome.file(${j},this)">${folder(j)}${s}</button>`).join('')}</div>
 <div id="mtReply" role="status">Choose a folder. You can try as often as you like.</div></div>`
}
function file(j,b){
 const reply=el('mtReply')
 if(j!==1){reply.textContent=(j?'Music is a good place for songs.':'Work is a good place for job files.')+' Which folder would you open before class?';return}
 done[0]=true
 try{localStorage.setItem('mt-b3',JSON.stringify(done))}catch{}
 document.querySelectorAll('.mtFolders button').forEach(x=>x.disabled=true)
 b.classList.add('mtWon')
 reply.innerHTML='<strong>✓ You found it!</strong> Keeping class files together makes them easier to find. <a href="#unit11">Explore folders →</a> <button onclick="academyWelcome.again()">Try again</button>'
}
function again(){el('mtScreen').innerHTML=mini();el('mtScreen').querySelector('button').focus()}
function home(u){
 const count=units.length+webUnits.length+officeLab.count
 return `<section class="mtWelcome"><div class="wrap mtHero">
 <div><div class="mtLabel"><i></i> Early access · ${count} free lessons</div>
 <h1>${u[5]}<br><em>${u[6]}</em></h1>
 <p>From your first click to your first email, practise everyday computer skills with patient guidance. Take a break whenever you need one.</p>
 <div class="mtActions"><a class="btn" href="#unit0">${u[7]}　→</a><a href="#courses">${u[1]} ↗</a></div>
 <div class="mtPrivacy">No account needed. Your progress stays in this browser.</div></div>
 <div class="mtFrame"><div id="mtScreen">${mini()}</div></div></div></section>
 <section class="mtTasks"><div class="wrap"><small>Start where you are</small><h2>What would you like to do today?</h2>
 <a class="officeEntry" href="#level2"><b>New · Office Productivity</b> <span>Explore all 30 lessons, from documents to presentations →</span></a><div class="mtLinks">${tasks.map(([url,title,desc,d])=>`<a href="#${url}"><span>${icon(d)}</span><b>${title} →</b>${desc}</a>`).join('')}</div></div></section>`
}
return {home,file,again}
})()
