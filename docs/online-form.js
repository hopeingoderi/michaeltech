const formWorkshop=(()=>{
 const intro='An online form is a page where you enter information and make choices. A field is one space for an answer. On a real website, Submit usually sends your answers to the organisation.'
 webGoals[15]='Book a practice appointment, correct an error and check the confirmation.'
 webDemos[15]='Book a library appointment'
 webUnits[15]=[intro,'','','','',[],[],'','Copy only the example details shown on the card. Check the @ sign, the day and the time. The reminder is optional. Review lets you check your answers before submitting.',[
 ['What does an asterisk (*) mean on this form?','The field is private','The field needs an answer','You can skip it',1,'This form marks required fields with a star. Always read the instructions because websites can use different labels.'],
 ['Your email is highlighted after you choose Review. What should you do?','Read the message and compare the address with the original','Start the entire form again','Enter someone else’s email',0,'Check the spelling, the @ sign and the part after it. You can usually keep your other answers.'],
 ['The page says “Review your appointment”. How do you know when you are finished?','The boxes are filled in','You have selected a time','You submitted once and received a confirmation',2,'A review is a chance to correct mistakes. After submitting, look for a receipt or confirmation before trying again.']]]
 while(webState.best.length<16)webState.best.push(0)
 const people=[['Sam Lee','sam@example.org','Tuesday','10:00'],['Mia Park','mia@example.org','Friday','14:00']]
 const guide=[
 ['Find the required fields','A star (*) marks each answer the library needs. Start with the full name on the example card.','Show the name'],
 ['Check the email address','Sam’s address is missing a symbol. Select the button to see how the form helps you spot it.','Check the email'],
 ['Correct one small mistake','The @ sign separates the mailbox name from its domain. Fixing this one field leaves the name in place.','Add the @ sign'],
 ['Choose a day','The small arrow opens a list. Choose the day shown on Sam’s card.','Select Tuesday'],
 ['Pick one time','Round buttons let you pick one time. A square box is separate. Sam does not need a reminder, so leave it empty.','Choose 10:00'],
 ['Review before sending','Read the name, address and appointment again. You can still change them on the next screen.','Review appointment']]
 const icon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 11h18m-11 5 2 2 4-4"/></svg>'
 const definition=()=>'<div class="meaning atlasMeaning"><span>'+icon+'</span><div><strong>What is an online form?</strong><p>'+intro+'</p></div></div>'
 let practice,stage,step,remind
 const button=(title,act,kind='soft')=>`<button type="button" class="${kind}" onclick="formWorkshop.act('${act}')">${title}</button>`
 function reset(){stage=0;step=0;remind=false}
 function view(j){
  practice=j===1;reset()
  return '<section class="fw" id="fw" aria-label="Library booking simulator">'+html()+'</section><details><summary>What if the real website looks different?</summary><p>A button might say Continue, Next or Confirm. Read the text beside it to see whether the next step sends your answers. Some sites save while you type. Check the website and who will receive your details before entering personal information.</p></details><details><summary>What if nothing happens after I submit?</summary><p>Look above and below the fields for an error. If the page is still loading, give it time. Check for a confirmation in your account or email before sending again. If you are unsure, contact the organisation through a familiar channel.</p></details>'
 }
 function html(){
  const [name,email,day,time]=people[+practice],edit=practice&&stage===0,filled=step>=5
  const now=stage===2?2:stage
  const focus=n=>!practice&&stage===0&&n?'fwFocus':''
  const disabled=edit?'':'disabled'
  const coach=practice?['Your turn','Book the appointment on Mia’s card. Use the fictional details below. The reminder is your choice.']:guide[step]
  const sample=`<div class="fwCard"><span>${name.split(' ').map(w=>w[0]).join('')}</span><div><b>${name}</b><br>${email}</div><div><b>${day}</b><br>${time}</div></div>`
  let pane=''
  if(stage===0){
   pane=`<div class="fwCoach"><small>${practice?'Practise independently':'Guided example · '+(step+1)+' of 6'}</small><h3 tabindex="-1">${coach[0]}</h3><p>${coach[1]}</p></div>${sample}
   <form autocomplete="off" novalidate onsubmit="event.preventDefault();formWorkshop.act('review')">
   <div class="fwTip">* Required · Use fictional details only</div>
   <div class="fwGrid">
   <div class="${focus(step===0)}"><label for="fwName">Full name *</label><input id="fwName" type="text" maxlength="48" required aria-describedby="fwNameMsg" value="${step?name:''}" ${disabled}><div id="fwNameMsg"></div></div>
   <div class="${focus(step===1||step===2)}"><label for="fwEmail">Email address *</label><input id="fwEmail" type="email" required maxlength="80" aria-describedby="fwEmailMsg" value="${step===1||step===2?'samexample.org':step>2?email:''}" ${disabled}><div id="fwEmailMsg">${step===2?'The @ sign is missing. Compare this with Sam’s card.':''}</div></div>
   <div class="${focus(step===3)}"><label for="fwDay">Day *</label><select id="fwDay" required ${disabled} aria-describedby="fwDayMsg"><option value="">Choose a day</option>${['Tuesday','Friday'].map(d=>'<option '+(step>=4&&day===d?'selected':'')+'>'+d+'</option>').join('')}</select><div id="fwDayMsg"></div></div>
   <fieldset class="${focus(step===4)}"><legend>Time *</legend>${['10:00','14:00'].map(t=>`<label><input type="radio" name="fwTime" value="${t}" required aria-describedby="fwTimeMsg" ${filled&&time===t?'checked':''} ${disabled}> ${t}</label>`).join('')}<div id="fwTimeMsg"></div></fieldset></div>
   <label class="fwOpt"><input type="checkbox" id="fwOpt" ${remind?'checked':''} ${disabled}> Email me a reminder (optional)</label>
   <div id="fwAlert" role="alert"></div>
   <div class="fwActions">${!practice&&step?button('← Back','back'):''}${button('Restart','reset')}${practice?'<button type="submit" class="primary">Review appointment →</button>':button(coach[2]+' →','next','primary')}</div></form>`
  }else{
   pane=`<div class="fwCoach"><small>${stage===1?'Check your answers':'Practice receipt · MT-016'}</small><h3 tabindex="-1">${stage===1?'Is everything correct?':'✓ Practice booking confirmed'}</h3><p>${stage===1?'You have not submitted yet. Compare these details with the example card.':'You found the confirmation. On a real site, keep the booking reference in case you need to change your appointment.'}</p></div>
    ${stage===1?sample:''}<dl>${[['Name',name],['Email',email],['Appointment',day+' at '+time],['Reminder',remind?'Yes':'No']].map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')}</dl>
    <div class="fwActions">${stage===1?button('← Edit answers','edit')+button('Submit practice booking','submit','primary'):button('Try again','reset')+button(practice?'Start quiz →':'Practise →','finish','primary')}</div>`
  }
  return `<div class="fwTop">${icon} Town Library <span>Computer help</span></div><ol class="fwTrack">${['Details','Review','Confirmation'].map((title,n)=>`<li ${n===now?'aria-current="step"':''}>${n<now?'✓':n+1}　${title}</li>`).join('')}</ol><div class="fwBody">${pane}</div><div class="fwSafe">Simulation only · No booking or email is sent.</div>`
 }
 function validate(){
  const [name,email,day,time]=people[1],box=el('fw'),radio=box.querySelector('input[name=fwTime]:checked')
  let first=null,count=0
  function check(id,field,msg){
   el(id+'Msg').textContent=msg
   field.setAttribute('aria-invalid',String(!!msg))
   if(msg){count++;first??=field}
  }
  const addr=el('fwEmail').value.trim()
  check('fwName',el('fwName'),el('fwName').value.trim().replace(/\s+/g,' ').toLowerCase()===name.toLowerCase()?'':'Use the name Mia Park from the card.')
  check('fwEmail',el('fwEmail'),addr===email?'':addr&&!addr.includes('@')?'Add @ between mia and example.org.':'Copy mia@example.org from the example card.')
  check('fwDay',el('fwDay'),el('fwDay').value===day?'':'Mia needs Friday. Choose it from the list.')
  check('fwTime',radio||box.querySelector('input[name=fwTime]'),radio?.value===time?'':'Choose 14:00. That means two in the afternoon.')
  if(first){el('fwAlert').textContent=count===1?'One detail to check. Your other answers are still here.':count+' details to check. Take them one at a time.';first.focus();return false}
  remind=el('fwOpt').checked
  return true
 }
 function act(action){
  if(action==='finish'){webTab(practice?2:1);return}
  if(action==='reset')reset()
  if(action==='back')step=Math.max(0,step-1)
  if(action==='next'){if(step===5)stage=1;else step++}
  if(action==='review'){if(!practice||!validate())return;stage=1}
  if(action==='edit'){stage=0;step=5}
  if(action==='submit'&&stage===1){
   stage=2
   if(practice){webState.done[15]=true;save();refreshDesk(15,true);el('webQuiz').disabled=false}
  }
  const box=el('fw');box.innerHTML=html();box.querySelector('h3').focus({preventScroll:true})
  if(box.getBoundingClientRect().top<0||box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'start'})
 }
 return {view,definition,act}
})()
