const meetingRoom=(()=>{
 const intro='A video meeting is a live conversation over the internet. Your microphone sends your voice, your camera shares your picture and your speakers let you hear other people.'
 webGoals[16]='Check an invitation, join quietly, take a turn speaking and leave the call.'
 webDemos[16]='Your first video call'
 webUnits[16]=[intro,'','','','',[],[],'','Check the class name and time. Mute your microphone before joining. Raise your hand, wait for the tutor, unmute to speak and mute again when you finish.',[
 ['You receive an unexpected invitation to a class. What should you do first?','Join immediately','Check with your tutor through a familiar channel','Forward it to friends',1,'Confirm the organiser and meeting details before using an unexpected link.'],
 ['You can hear the tutor, but nobody can hear you. Which control should you check first?','Your microphone','Your camera','Your screen brightness',0,'Look for a crossed-out microphone. Unmute when it is your turn. If needed, check which microphone is selected.'],
 ['What should you do after asking your question in a noisy room?','Turn off the camera','Increase the speaker volume','Mute your microphone again',2,'Muting keeps background sounds out of the call. You can still hear the answer.']]]
 while(webState.best.length<17)webState.best.push(0)
 const paths={mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z M5 10v2a7 7 0 0 0 14 0v-2 M12 19v3 M8 22h8',cam:'M3 5h11q2 0 2 2v10q0 2-2 2H3q-1 0-1-2V7q0-2 1-2z M16 10l6-4v12l-6-4',hand:'M6 12V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v9q0 7-7 7-4 0-6-4L2 12q1-3 4 0l2 3',leave:'M2 14q10-10 20 0l-3 4-5-3v-3h-4v3l-5 3z',msg:'M3 4h18v13H9l-6 4z M7 9h10 M7 13h6',calendar:'M3 5h18v16H3zM7 2v6m10-6v6M3 11h18'}
 function icon(key,off=false){return `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${paths[key]}"/>${off?'<path d="M2 2l20 20" stroke-width="3"/>':''}</svg>`}
 const definition=()=>'<div class="meaning atlasMeaning"><span>'+icon('cam')+'</span><div><strong>What is a video meeting?</strong><p>'+intro+'</p></div></div>'
 function portrait(tutor){
 const skin=tutor?'#a55d41':'#e6a477',hair=tutor?'#29203b':'#283450'
 return `<svg class="vcPortrait" aria-hidden="true" viewBox="0 0 240 158">
 <path fill="${tutor?'#bde7e4':'#d8dcff'}" d="M0 0h240v158H0z"/>
 <rect x="16" y="12" width="55" height="70" rx="4" fill="#ffffff80"/><path stroke="white" stroke-width="3" d="M43 12v70M16 46h55"/>
 <path d="M180 99h60v8h-60z" fill="#ffffff96"/><path d="M199 82q-20-8-15-21 14 4 15 21m0 0q3-22 16-23 1 15-16 23" fill="#328779"/><path d="M187 81h24l-4 18h-16z" fill="#ffad62"/>
 <path d="M54 158q3-40 42-44h48q39 4 42 44" fill="${tutor?'#086b69':'#3652bb'}"/>
 ${tutor?'<g fill="#29203b"><circle cx="120" cy="57" r="45"/><circle cx="98" cy="30" r="19"/><circle cx="138" cy="29" r="23"/><circle cx="88" cy="65" r="21"/><circle cx="152" cy="64" r="22"/></g>':''}
 <g fill="${skin}"><rect x="107" y="90" width="26" height="38" rx="12"/><circle cx="87" cy="71" r="7"/><circle cx="153" cy="71" r="7"/><rect x="87" y="29" width="66" height="81" rx="32"/></g>
 <path d="M86 66Q70 10 122 14Q166 12 154 66L143 44Q121 55 99 40Z" fill="${hair}"/>
 <g fill="#1e263a"><circle cx="107" cy="70" r="3"/><circle cx="133" cy="70" r="3"/></g>
 ${tutor?'<g fill="none" stroke="#27293d" stroke-width="2"><circle cx="106" cy="70" r="10"/><circle cx="134" cy="70" r="10"/><path d="M116 70h8"/></g>':''}
 <path d="M111 88q9 9 18 0" fill="none" stroke="#6b302b" stroke-width="3" stroke-linecap="round"/>
 </svg>`
 }
 const cues=[
 ['Check the invitation','You expect a library workshop with Ana on Tuesday at 14:00. Compare the invitation with those details before opening the preview.'],
 ['Check your picture','A preview lets you see how you would appear before joining. Turn the camera on to check the illustration.'],
 ['Choose your privacy','Imagine a private letter is visible behind you. Turn the camera off. You can still listen and speak.'],
 ['Join quietly','Your microphone is on. Mute it so the class will not hear background noise when you join.'],
 ['Enter the meeting','The crossed-out icons mean your microphone and camera are off. Join the workshop.'],
 ['Ask for a turn','Ana is explaining the activity. Raise your hand so she knows you have a question.'],
 ['Respond to Ana','Ana says, “Sam, it’s your turn.” Unmute your microphone.'],
 ['Ask a question','Select the practice sentence to speak. The microphone is simulated. You do not need to say anything aloud.'],
 ['Listen to the answer','Mute again when you finish. You can still hear Ana through your speakers.'],
 ['Finish the call','Ana says, “The worksheet is in Class materials. See you next week!” Choose Leave to end your connection.'],
 ['You left the meeting','You checked your privacy, took a turn and left the call. In a real meeting, look for the meeting window to close or a message confirming you left.']]
 const targets=['preview','cam','cam','mic','join','hand','mic','speak','mic','leave']
 let k,practice,cam,mic
 function reset(){k=0;cam=false;mic=true}
 function view(j){
  practice=!!j;reset()
  return '<section id="vcRoom" class="vcRoom" aria-label="Video meeting simulator">'+draw()+'</section><details><summary>I can’t hear anyone</summary><p>Start with the speaker volume. Check whether sound is going to headphones or another device. In the meeting’s audio settings, choose your speaker and use Test speaker if available. Your own mute button controls what others hear from you.</p></details><details><summary>They can’t hear or see me</summary><p>Check the microphone or camera icon for a line through it. Check the selected device, a headset mute switch or a camera cover. If a trusted meeting app asks for permission, allow only what you want to use. You can also ask for help in the meeting chat.</p></details><details><summary>What if I enter a waiting room?</summary><p>The host may need to admit you. Check the scheduled time and meeting name. If you are still waiting, contact the organiser through a familiar channel. You usually do not need to join again.</p></details>'
 }
 function draw(){
  const call=k>=5&&k<10,end=k===10
  function button(id,label,symbol='',off=false){
   return `<button type="button" class="vcBtn vc-${id} ${!practice&&id===targets[k]?'vcTarget':''}" onclick="meetingRoom.act('${id}')">${symbol?icon(symbol,off):''}${label}</button>`
  }
  let scene=''
  if(!k)scene=`<div class="vcInvite">${icon('calendar')}<div><b>Library workshop</b><br>Ana · Tuesday · 14:00</div></div><div class="vcRow">${button('preview','Open preview')}${practice?button('other','Join without checking'):''}</div>`
  else if(end)scene='<div class="vcInvite">'+icon('cam',true)+'<div><b>Meeting ended</b><br>Microphone off · Camera off</div></div>'
  else{
   const teacher=call?'<div class="vcTile">'+portrait(true)+'<b>Ana · Tutor</b></div>':''
   const you='<div class="vcTile">'+(cam?portrait(false):'<div class="vcInitial">SL</div>')+'<b>'+icon('mic',!mic)+' Sam · You</b>'+(k===6?'<span>'+icon('hand')+'</span>':'')+'</div>'
   scene=`<div class="vcStage"><div class="vcTitle"><b>Library workshop</b><span>${call?'In meeting · 2 people':'Preview · Only you'}</span></div>
   <div class="vcGrid">${teacher}${you}</div>
   <div class="vcState">${mic?'Mic on':'Muted'}　·　Camera ${cam?'on':'off'}</div>
   <div class="vcRow">${button('mic',mic?'Mute':'Unmute','mic',!mic)}${button('cam',cam?'Camera off':'Camera on','cam',!cam)}${call?(k===5?button('hand','Raise hand','hand'):'')+button('leave','Leave','leave'):button('join','Join now')}</div>
   ${k===7?'<div class="vcRow">'+button('speak','“Where can I find the worksheet?”','msg')+'</div>':''}</div>`
  }
  return `<div class="vcHead"><small>${practice?'Your turn':'Guided demo'} · ${end?'Complete':(k+1)+' of 10'}</small>
  <h3 tabindex="-1">${cues[k][0]}</h3><p>${cues[k][1]}</p></div>${scene}
  <div id="vcTip" role="status"></div><div class="vcFoot">${k>0&&!end?button('back','← Back'):''}${button('restart','Restart')}${end?button('finish',practice?'Start quiz →':'Practise →'):''}</div>
  <div class="vcPrivacy">Simulation only · No camera, microphone or real call is used.</div>`
 }
 function act(id){
  const box=el('vcRoom'),tip=el('vcTip')
  if(id==='finish'){webTab(practice?2:1);return}
  if(id==='leave'&&k<9){
   box.innerHTML='<div class="vcHead"><h3 tabindex="-1">You left the meeting</h3><p>You can leave any call if you feel uncomfortable. Your place in this exercise is waiting for you.</p></div><div class="vcFoot"><button class="vcBtn vc-join" onclick="meetingRoom.act(\'resume\')">Rejoin practice</button><button class="vcBtn" onclick="meetingRoom.act(\'restart\')">Restart</button></div>'
   box.querySelector('h3').focus();return
  }
  if(id==='resume'){if(k===7||k===8){k=6;mic=false}}
  else if(id==='restart')reset()
  else if(id==='back'){k--;cam=k===2;mic=k<4||k===7||k===8}
  else if(id!==targets[k]){
   tip.textContent=id==='other'?'Check who invited you, the meeting name and the time first. Open the preview when the details match.':id==='join'?'Before joining, finish the camera check and mute your microphone.':id==='mic'?'For this exercise, change the microphone when the instructions ask you to. '+cues[k][1]:'Your camera can stay off for this part. '+cues[k][1]
   return
  }else{
   if(id==='mic')mic=!mic
   if(id==='cam')cam=!cam
   k++
   if(k===10&&practice){webState.done[16]=true;save();refreshDesk(16,true);el('webQuiz').disabled=false}
  }
  box.innerHTML=draw();box.querySelector('h3').focus({preventScroll:true})
  if(box.getBoundingClientRect().top<0||box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'start'})
 }
 return {view,definition,act}
})()
