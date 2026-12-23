const challenge=[
['You record a greeting. Which part takes in your voice?','Microphone','Speaker','Screen',0,'The microphone turns sound into information the computer can use.'],
['You need to type a long report on a train. Which device has a built-in physical keyboard and battery?','Desktop tower','Laptop','Tablet without a keyboard',1,'A charged laptop lets you type away from a desk.'],
['Which part of a video call is software?','Camera','Headphones','Calling app',2,'An app is a set of instructions. The other two are physical devices.'],
['You have edited a letter. What should you do before shutting down?','Unplug the computer','Save the letter','Switch off the screen',1,'Saving records the changes so you can open them later.'],
['The pointer is short of its target and the mouse reaches the desk edge. What helps?','Lift and reposition the mouse','Double-click immediately','Press Enter',0,'Repositioning gives you room to move again.'],
['When dragging a note into a folder, when do you release the button?','Before moving','As soon as the note is selected','Over the destination folder',2,'Releasing the button drops the item where the pointer is.'],
['The cursor is after the final letter in “cats”. Which key changes it to “cat”?','Space','Backspace','Enter',1,'Backspace removes the character just before the cursor.'],
['How can you type one capital B when Caps Lock is off?','Hold Shift and press B','Press Space twice','Press Enter and B',0,'Shift changes the letter while you hold it.'],
['What manages the computer and lets apps run?','A folder','A document','An operating system such as Windows',2,'The operating system manages hardware and provides services to apps.'],
['Your open calculator is hidden behind a letter. Where can you select it again in Windows?','Recycle Bin','Taskbar','Power menu',1,'The taskbar helps you switch between running apps.'],
['You want the window out of the way but still open. Which action fits?','Minimise','Close','Shut down',0,'Minimising hides the window until you bring it back.'],
['Which item is a container for several photos?','A photo file','A mouse pointer','A folder',2,'A folder can hold files and other folders.'],
['Where should you be when creating a new folder inside Documents?','Inside Documents','Inside the Recycle Bin','Inside the calculator',0,'The current folder determines where the new folder goes.'],
['You want the same letter in two folders. Which pair of commands keeps the original?','Cut and Paste','Copy and Paste','Delete and Close',1,'Copy leaves the original in place. Paste places a duplicate in the destination.'],
['How can you check that the latest version was saved?','Look at the time','Rename the folder','Reopen the file and read your last change',2,'Checking the contents verifies which version you saved.'],
['You just deleted a local file in Windows. Where is a good first place to look?','Recycle Bin','Volume settings','Start button',0,'Many local files can be restored there, although some deletions bypass it.'],
['A copy to a USB drive is still in progress. What should you do?','Pull it out now','Wait, verify the copy and eject the drive','Start deleting the original',1,'Interrupting a transfer can leave an incomplete copy.'],
['You can hear a lesson but struggle to read the words. What could help?','Increase volume','Mute the speaker','Increase text size',2,'Larger letters can make the text easier to read.'],
['A video is moving but silent. What is a useful first check?','Check whether the player is muted','Delete the video','Change the screen colours',0,'A mute switch can silence a video while it keeps playing.'],
['A classmate needs to find your saved note. What information will help most?','The colour of your screen','The folder and file name','The number of keys on your keyboard',1,'The folder tells them where to look and the name identifies the file.']
]
const attempt=state.assessment??={answers:[],page:0,best:null,task:false,review:false}
const chosen=()=>challenge.filter((q,i)=>Number.isInteger(attempt.answers[i])).length
const totalRight=()=>challenge.filter((q,i)=>attempt.answers[i]===q[4]).length
function assessmentCard(){
 return `<div class="window"><small>Computer Foundation</small><h3>Put your skills to work</h3><p>Best score · ${attempt.best===null?'No attempt yet':attempt.best+'/20'}<br>Practical task · ${attempt.task?'Completed':'Ready to try'}</p>${link('assessment','Foundation assessment →')}</div>`
}
function assessment(){
 const a=attempt
 return `<small>Computer Foundation · Self-assessment</small><h1>Put your skills to work</h1>
 <p>Take your time. Try one question per lesson and organise a class note. Aim for 16 out of 20 and a completed task. You can retry either part. This practice does not award a certificate.</p>
 <div class="assessNav">${link('assessment','Knowledge check')} ${link('project','Practical task')}</div>
 <div class="window" id="assessBody" tabindex="-1">${a.review?reviewWork():questionView()}</div>
 <p>${persistent?'Your answers and best score stay in this browser.':'Progress is available for this session only.'}</p><a href="#dashboard">← My learning</a>`
}
function questionView(){
 const i=attempt.page,q=challenge[i]
 return `<small>Question ${i+1} of 20 · ${chosen()} answered</small><progress max="20" value="${chosen()}" aria-label="Questions answered"></progress>
 <fieldset><legend>${q[0]}</legend>${q.slice(1,4).map((x,n)=>`<label><input type="radio" name="choice" ${attempt.answers[i]===n?'checked':''} onchange="attempt.answers[${i}]=${n};save();el('assessBody').querySelector('progress').value=chosen();el('assessBody').querySelector('small').textContent='Question ${i+1} of 20 · '+chosen()+' answered';el('askNote').textContent=''"> ${x}</label>`).join('')}</fieldset>
 <div id="askNote" role="status"></div><div class="row"><button class="soft" ${i?'':'disabled'} onclick="askMove(-1)">Back</button><button onclick="askMove(1)">${i===19?'Check my answers':'Next question →'}</button></div>`
}
function askMove(d){
 const a=attempt
 if(d===1&&!Number.isInteger(a.answers[a.page])){el('askNote').textContent='Choose one answer first. It’s fine to make a guess.';return}
 if(d===1&&a.page===19){a.review=true;a.best=Math.max(a.best||0,totalRight())}else a.page+=d
 save();el('assessBody').innerHTML=a.review?reviewWork():questionView();el('assessBody').focus()
}
function reviewWork(){
 let n=totalRight()
 return `<small>Your result</small><h2>${n} / 20</h2><p>${n>=16?(attempt.task?'You met both Foundation targets. Well done!':'You met the knowledge target. Try the practical task next.'):'Each question below shows you what to practise next.'}</p>
 ${link('project',attempt.task?'Review practical task':'Try practical task →')} <button class="soft" onclick="Object.assign(attempt,{answers:[],page:0,review:false});save();render()">Retry all questions</button>
 ${challenge.map((q,i)=>`<details ${attempt.answers[i]===q[4]?'':'open'}><summary>${i+1}. ${attempt.answers[i]===q[4]?'Correct':'Review'} · ${lessons[0][i]}</summary><p>${q[0]}</p><p>Your answer · ${q[attempt.answers[i]+1]}<br>Correct answer · ${q[q[4]+1]}</p><p>${q[5]}</p><a href="#unit${i}">Revisit lesson ${i+1} →</a></details>`).join('')}`
}
function projectView(){
 return `<small>Foundation · Practical task</small><h1>Prepare a class note</h1>
 <div class="meaning"><small>Your brief</small><p>Save the message <b>Class starts at 9</b> as <b>Timetable</b> in School. Keep a second copy in Backup. Open the backup and check the message.</p></div>
 <p>This is a pretend computer. Use the sample message only. Leaving this page clears the files. Your completed task is recorded separately.</p>
 <div class="window" id="assessBody"><div class="mini"><small>Practice desktop</small><div id="filesHere"></div><div id="fileTools"></div></div><p id="taskMsg" role="status"></p>
 <details><summary>Give me a hint</summary><p>Choose New note. Type the message and file name. Select School and save. Copy the file, open Backup and paste. Open the copy and compare it with the brief.</p></details></div>
 <p>${link('assessment','Knowledge check →')} <button class="soft" onclick="render()">Restart task</button></p>`
}
let mockFiles
function startProject(){mockFiles={folder:'School',School:null,Backup:null,copy:null};projectAction('School')}
function projectAction(x){
 const f=mockFiles,msg=el('taskMsg'),view=el('filesHere'),tools=el('fileTools')
 const btn=(name,code=name)=>`<button class="soft" onclick="projectAction('${code}')">${name}</button>`
 msg.textContent=''
 if(x==='New note'){
 view.textContent='New note'
 tools.innerHTML='<label>Message<textarea id="bodyNote" maxlength="70"></textarea></label><label>File name<input id="titleNote" maxlength="32"></label><label>Save in<select id="whereNote"><option>School</option><option>Backup</option></select></label>'+btn('Save')+btn('Cancel')
 el('whereNote').value=f.folder;el('bodyNote').focus();return
 }
 if(x==='Save'){
 const name=el('titleNote').value.trim(),body=el('bodyNote').value.trim()
 if(!name||!body){msg.textContent='Give your note a name and a message.';return}
 f.folder=el('whereNote').value;f[f.folder]={name,body};msg.textContent='Saved in '+f.folder+'.'
 }
 if(x==='School'||x==='Backup')f.folder=x
 if(x==='Copy'){f.copy={...f[f.folder]};msg.textContent='Copied. Choose where to paste your copy.'}
 if(x==='Paste'){if(!f.copy){msg.textContent='Copy a file first.';return}f[f.folder]={...f.copy};msg.textContent='Pasted in '+f.folder+'.'}
 const file=f[f.folder]
 view.textContent='📁 '+f.folder+'\n'+(file?'📄 '+file.name:'Empty folder')
 tools.innerHTML=btn('School')+' '+btn('Backup')+'<hr>'+btn('New note')+' '+(file?btn('Open')+' '+btn('Copy')+' ':'')+btn('Paste')
 if(x==='Open'){
 view.textContent+='\n'+file.body
 tools.innerHTML+=btn('Check my work','verify')
 }
 if(x==='verify'){
 const valid=note=>note&&note.name.toLowerCase()==='timetable'&&/^class starts at 9[.]?$/i.test(note.body)
 if(f.folder!=='Backup')msg.textContent='Open the copy in Backup to check it.'
 else if(!valid(f.School))msg.textContent='Check the name and message in School. Save a new note there to correct it.'
 else if(!valid(file)||file.name!==f.School.name||file.body!==f.School.body)msg.textContent='Compare the two notes. Copy the School note and paste it in Backup.'
 else{attempt.task=true;save();msg.textContent='You saved the note and verified a matching backup. '+(attempt.best>=16?'You have met both Foundation targets.':'Practical task complete.');tools.innerHTML=link('assessment','See knowledge check →')}
 }
}
