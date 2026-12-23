const pdfClass=(()=>{
const meaning='PDF stands for Portable Document Format. It keeps the layout of a document consistent across devices. Some PDFs have fields you can fill in. Others are just pages to read.'
webGoals[14]='Read the instructions, complete a form and reopen a saved copy to check it.'
webDemos[14]='Book a computer workshop'
webUnits[14]=[meaning,'','','','',[],[],'','Use the fictional name Sam Lee. Choose Tuesday, tick the confirmation box and save a copy. Reopen the copy to check it.',[
['You cannot type into a scanned page. What might explain this?','It may be a picture without fillable fields','The computer is broken','All PDFs require a password',0,'A scan may be an image. Ask for a fillable version or use an approved annotation tool.'],
['How do you keep the original blank form?','Rename the folder','Save the completed form as a separate copy','Close without saving',1,'A new filename helps you keep both versions.'],
['How can you be sure your answers were saved?','Read the date on the original','Zoom in before closing','Reopen the saved copy and check the fields',2,'Open the new file and read the answers. Saving and submitting are separate actions.']]]
while(webState.best.length<15)webState.best.push(0)
const steps=[
 ['Read before you type','Look for the instructions, the number of pages and what you need to prepare. Page 2 has the form.','Go to page 2 →'],
 ['Find the text field','A field is a space for an answer. Select the highlighted box to see Sam Lee appear. You will type it yourself in Practise.','Enter Sam Lee'],
 ['Choose one session','Round buttons allow one choice. Select the highlighted group to see Tuesday chosen for Sam.','Choose Tuesday'],
 ['Confirm your choice','A square checkbox turns on or off. Read the sentence before you tick it.','Tick the box'],
 ['Keep the blank original','Save a copy with a new name. The original stays blank, and your answers go into the new file.','Save a copy'],
 ['Check the saved file','The new file is in Documents. Open it to make sure your answers are still there.','Reopen saved copy'],
 ['You checked your copy','The saved file shows Sam Lee, Tuesday and the tick. Saving keeps a copy on your device. You would still need to send it separately.','Practise →']]
let step=0,practice=false,zoom=false,draft
function definition(){return '<div class="meaning atlasMeaning"><span style="font-size:14px;font-weight:bold">PDF</span><div><strong>What is a PDF?</strong><p>'+meaning+'</p></div></div>'}
function reset(){step=0;zoom=false;draft={name:false,day:'',ok:false}}
function view(j){
 practice=!!j;reset()
 return '<section class="pc" id="pc" aria-label="PDF simulator">'+draw()+'</section><details><summary>Why can’t I type on every PDF?</summary><p>A scanned page may be a photo of a form. Try opening the document in a PDF reader and pressing Tab to move between fields. If there are none, ask the sender for a fillable copy. If the sender allows it, use an Add text tool to place text over the page.</p></details><details><summary>How do I save a real PDF?</summary><p>Look for Save as, Save a copy or the download arrow. Choose a folder and a clear filename. Open the new file from that folder and check every page. If the answers are missing, return to the filled form before closing it and try a PDF reader that supports forms.</p></details>'
}
const button=(text,action,style='soft')=>`<button type="button" class="${style}" onclick="pdfClass.act('${action}')">${text}</button>`
function draw(){
 const [title,why,next]=steps[step]
 const ready=step===6,review=ready||(!practice&&step>=4),editing=practice&&step===1
 const checked=editing?draft.ok:review
 const day=editing?draft.day:!practice&&step>=3||ready?'Tuesday':''
 const name=editing?draft.name:!practice&&step>=2||ready
 const page=step===0?1:2
 const demoAction=n=>!practice&&step===n?'onclick="event.preventDefault();pdfClass.act(\'next\')"':''
 const field=(n)=>!practice&&n===step?'pcLit':''
 const form=`<div class="pcPaper"><div class="pcLetter"><b>MT</b> Community Learning Centre</div>
 <h4>Computer workshop</h4>
 ${page===1?`<p>Reserve a place on our free beginner workshop.</p><div class="pcMemo"><b>Before you begin</b><ol><li>Enter the learner’s full name.</li><li>Choose one workshop day.</li><li>Confirm your choice and save a copy.</li></ol></div><p>All fields on page 2 are required.</p>`:
 `<label class="pcName ${field(1)}" for="pcName" ${demoAction(1)}>Full name<input id="pcName" value="${name?'Sam Lee':''}" ${editing?'required autocomplete="off" maxlength="24" placeholder="Type Sam Lee"':'readonly'}></label>
 <fieldset class="${field(2)}" ${demoAction(2)}><legend>Workshop day</legend>${['Tuesday','Friday'].map(x=>`<label><input type="radio" name="pcDay" value="${x}" ${day===x?'checked':''} ${editing?'':'disabled'}> ${x}</label>`).join('')}</fieldset>
 <label class="pcTick ${field(3)}" ${demoAction(3)}><input id="pcTick" type="checkbox" ${checked?'checked':''} ${editing?'':'disabled'}> I confirm my workshop choice.</label>`}
 <div class="pcFoot">Sample form <span>${page} / 2</span></div></div>`
 const problem=practice&&step===1
 const label=ready&&practice?'Start quiz →':problem?'Save a copy':next
 return `<div class="pcGuide" aria-live="polite"><small>${practice?'Your turn':'Watch each step'} · ${ready?'Complete':practice?({0:1,1:2,5:3}[step]+' of 3'):step+1+' of 6'}</small>
 <h3 tabindex="-1">${problem?'Complete the three fields':title}</h3><p>${problem?'Use Sam Lee, choose Tuesday and tick the box. Please keep your personal details private.':why}</p></div>
 <div class="pcTools"><b>${step>=5?'Workshop-Sam.pdf':'Workshop.pdf'}</b>${step===5?'Documents':button(zoom?'− Zoom out':'+ Zoom in','zoom')}</div>
 <div class="pcCanvas ${zoom?'pcZoom':''}">${step===5?'<div class="pcSaved"><strong>✓ Saved to Documents</strong><div>Workshop.pdf · Blank original</div><b>Workshop-Sam.pdf · Completed copy</b></div>':form}</div>
 <div class="pcFeedback" id="pcFeedback" role="alert"></div>
 <div class="pcNav">${step&&!ready?button('← Back','back'):''}${button('Restart','restart')}${button(label,'next','primary')}</div>
 <div class="pcPrivacy">Simulation only · No files are created or sent.</div>`
}
function act(action){
 const box=el('pc')
 if(action==='zoom'){const c=box.querySelector('.pcCanvas');zoom=c.classList.toggle('pcZoom');box.querySelector('.pcTools button').textContent=zoom?'− Zoom out':'+ Zoom in';return}
 if(practice&&step===1){
 const input=el('pcName'),radio=box.querySelector('input[name=pcDay]:checked')
 draft={name:/^sam\s+lee$/i.test(input.value.trim()),day:radio?.value||'',ok:el('pcTick').checked}
 if(action==='next'){
 const issue=!draft.name?['Try typing Sam Lee in the full name box.',input]:draft.day!=='Tuesday'?['Sam is available on Tuesday. Choose Tuesday instead.',box.querySelector('input[name=pcDay]')]:!draft.ok?['Read the confirmation sentence, then tick its box.',el('pcTick')]:null
 if(issue){el('pcFeedback').textContent=issue[0];issue[1].focus();return}
 }
 }
 if(action==='restart')reset()
 else if(action==='back')step=practice&&step===5?1:step-1
 else if(step===6){webTab(practice?2:1);return}
 else step=practice&&step===1?5:step+1
 if(step===6&&practice){webState.done[14]=true;save();refreshDesk(14,true);el('webQuiz').disabled=false}
 box.innerHTML=draw()
 box.querySelector('h3').focus({preventScroll:true})
 box.scrollIntoView({block:'start'})
}
return {definition,view,act}
})()
