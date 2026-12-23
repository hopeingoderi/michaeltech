// Provider-independent practice. Only fictional messages and files are used.
const mailTopics=[
['Email basics and composing','Email is a way to exchange written messages over the internet. Your mailbox holds messages. Your address tells other people where to send them.','Write a message with a clear title and check who will receive it.','From your inbox to a new message','The inbox holds incoming messages. Open Compose or New message to write a fresh email. From shows the account sending it. In sam@example.org, sam identifies the mailbox and example.org is the domain after the @ sign.','Type the recipient’s full address in To. Subject is the short title the reader sees first. The body is the large writing area. Greet the reader, say what you need, then sign your name. Save an unfinished message as a draft. Check the recipient before choosing Send.','Try changing the subject to match a different class. Explain how the reader can tell what you need.','Your teacher is tutor@example.org. The subject is a title. Put the full explanation in the body.',
[['Which field shows who is writing?','To','From','Subject',1,'From is the sending account.'],['Which title helps a teacher plan?','Hello','Read this','Tuesday class confirmation',2,'A specific subject tells the reader what to expect.'],['Where can you resume unfinished writing?','Drafts','Sent','Spam',0,'A draft has not been sent.']]],
['Read, reply and forward','A conversation is a group of related emails. A reply answers a message. Forward shares a message with a new recipient.','Choose between Reply, Reply all and Forward, then check who can see the addresses.','Who needs your answer?','Read the sender, subject and latest message. Look for the question and any deadline. Reply usually addresses the sender or designated reply address. Reply all can include the original sender and the other visible recipients. Check To and Cc each time.','Cc sends a visible copy. Bcc hides those addresses from the other recipients, but a hidden recipient can reveal their own address by replying. Forward starts a message to someone new. Review quoted text and attachments, and remove private details before sharing.','Compare the recipient lines after choosing Reply and Reply all. Which would you use to tell a teacher about a private absence?','For a private answer, choose Reply and check the actual address. To share with someone new, choose Forward and check the original content.',
[['Which action sends an existing message to someone new?','Forward','Reply','Archive',0,'Forward lets you choose a new recipient.'],['Which field hides the copied addresses from other recipients?','Cc','Bcc','Subject',1,'Bcc hides the list of blind copies.'],['Your tutor requests a private reply. What should you do?','Reply all','Forward to the group','Reply and check To',2,'Check the reply goes only to the intended person.']]],
['Email and attachments','An attachment is a file that travels with an email. A link points to a file stored elsewhere. A person may need permission to open a linked file.','Attach the correct PDF, check the contents and find a received file.','Send a finished worksheet','Start a new message. Choose Attach or the paperclip. Select the folder that holds your file and choose the file. A name ending in .pdf is a clue to its format. Open a preview to confirm the contents before sending.','Wait for the attachment to finish loading. Check the name, size and recipient. Remove the wrong attachment from the draft and choose again. When receiving an expected file, Preview shows it and Download saves a copy. If a file is unexpected, verify with the sender through a trusted channel first.','Compare a finished worksheet with a draft that has a similar name. Which details tell you which one to share?','Choose the paperclip, select Lesson 1.pdf, preview it and check for the word Completed. The files here are fictional.',
[['Which control adds a file?','Archive','Attach','Reply all',1,'Look for Attach or a paperclip.'],['Both documents end in .pdf. Which check helps most?','Preview their contents','Pick the first one','Pick the shortest name',0,'The extension alone cannot tell you which version is finished.'],['What saves a received file on your device?','Reply','Cc','Download',2,'Download places a copy on your device.']]],
['Manage your inbox','An inbox is the main list of received mail. Folders or labels group messages. Search helps you find mail by sender, subject or a word you remember.','Find, organise, archive and recover a message in a practice mailbox.','Keep important mail easy to find','Mark unread to remind yourself to return. A star or flag draws attention. Move to a folder or apply a label to group related mail. Archive removes mail from the inbox while keeping it searchable. Folder names vary between services.','Delete usually moves a message to Trash or Deleted items for a limited time. Restore brings it back while it is still there. Spam or Junk holds suspected unwanted messages. Check it for a missing expected email. Use Not spam only after verifying a message. Block can help with repeated unwanted senders.','Search for Tuesday. Archive the invitation, find it again and restore it to the inbox.','Search across folders. If you deleted the message, look in Trash. If you archived it, look in Archive or All Mail.',
[['Which action keeps a message but clears it from the inbox?','Delete forever','Archive','Reply',1,'Archived mail can still be found.'],['Where might a recently deleted message be?','Sent','Drafts','Trash',2,'Restore it before the service removes it permanently.'],['What makes a message easier to spot later?','Star or flag it','Forward it','Clear its subject',0,'A star is a visual reminder.']]]
]
const mailTours=[
[['Compose','You are Sam. Your tutor needs a confirmation for Tuesday.','New message','Open a fresh message. From shows sam@example.org.'],['Address','Send the confirmation to tutor@example.org.','To · tutor@example.org','To identifies the recipient. Confirm every letter before sending.'],['Write','Subject · Tuesday class confirmation','Body · Hello, I can attend on Tuesday at 14:00. Thank you, Sam.','The title summarises the message. The body carries your complete answer.'],['Send','Compare From, To, Subject and Body.','Send → Sent','Sent shows what you sent. It does not prove the recipient read it.']],
[['Read','From · Tutor  /  To · Sam  /  Cc · Class','Please confirm privately.','The word privately tells you who should see your answer.'],['Reply','Reply → Tutor','Reply all → Tutor and Class','For this message, Reply is the private choice.'],['Copy','To · Tutor  /  Cc · Assistant  /  Bcc · Sam','Tutor sees the assistant’s address.','Sam receives a copy without appearing on the other recipients’ lists.'],['Forward','A classmate asks for the public timetable.','Forward → Classmate','Review the quoted history and share only the public information.']],
[['Attach','To · tutor@example.org','📎 Attach → School folder','Open the file picker and find the folder where you saved the worksheet.'],['Choose','Lesson 1 draft.pdf  /  Lesson 1.pdf','Select Lesson 1.pdf','Both are PDFs. Check the actual contents before you decide.'],['Preview','Lesson 1.pdf · 84 KB','Completed worksheet · Sam','Wait until the upload finishes. Remove an incorrect file and try again.'],['Check','To · tutor@example.org  /  1 file ready','Send → Sent','Check the copy in Sent. A recipient can preview the expected file or download a copy.']],
[['Find','Inbox · 3 messages','Search → Tuesday','Use a word in the title if you cannot remember the sender.'],['Organise','Tuesday class · Tutor','★ Star → School','A star draws attention. A folder groups related messages.'],['Archive','Finished reading?','Archive → Search','The message leaves the inbox but remains available.'],['Recover','Deleted by mistake?','Trash → Restore','Restore the message while it is still in Trash.']]
]
mailTopics.forEach(([title,definition,goal,heading,a,b,challenge,hint,quiz],n)=>{
 const i=n+8
 lessons[1][i]=title;webGoals[i]=goal;webDemos[i]=heading
 webUnits[i]=[definition,heading,a,b,'',[],[],challenge,hint,quiz]
})
while(webState.best.length<webUnits.length)webState.best.push(0)
function mailTour(i,k){
 const rows=mailTours[i-8],r=rows[k]
 return '<small>Interactive demo</small><ol class="demoTrail">'+rows.map(([label],n)=>'<li '+(n===k?'aria-current="step"':n<k?'class="finished"':'')+'><b>'+(n<k?'✓':n+1)+'</b>'+label+'</li>').join('')+'</ol><div class="sampleDesk"><strong>'+r[0]+'</strong><p>'+r[1]+'</p><p><mark>'+r[2]+'</mark></p></div><p aria-live="polite">'+r[3]+'</p><div class="row"><button class="soft" '+(k?'':'disabled')+' onclick="turnMail(-1)">Back</button><button onclick="turnMail(1)">'+(k===3?'Replay':'Next step →')+'</button></div>'
}
function turnMail(d){webFrame=(webFrame+d+4)%4;el('webScene').innerHTML=mailTour(webLesson,webFrame);el('webScene').focus({preventScroll:true})}
function mailDone(note){
 webState.done[webLesson]=true;save();refreshDesk(webLesson,true);el('webQuiz').disabled=false
 el('taskResult').innerHTML='<b>✓ Practice complete</b><p>'+note+'</p><button onclick="webTab(2)">Start quiz →</button>'
 el('taskResult').focus()
}
function changeMail(html){el('mailStage').innerHTML=html;el('mailStage').focus({preventScroll:true})}
const mailBtn=(text,fn)=>'<button class="soft" onclick="'+fn+'">'+text+'</button>'
let emailDraft,attached,previewed,boxState
function mailLab(i){
 emailDraft=null;attached='';previewed=false;boxState={folder:'Inbox',star:false,read:true}
 return '<div class="mailLab"><small>Practice mailbox · Fictional details only</small><p>No real mail is sent. These sample files stay inside the exercise. Leaving the activity clears the simulation.</p><div id="mailStage" tabindex="-1">'+[composeHome,replyHome,attachHome,organiseHome][i-8]()+'</div><div role="status" tabindex="-1" id="taskResult"></div></div>'
}
function composeHome(){return '<div class="mailBrief">Write to tutor@example.org to confirm Tuesday’s class at 14:00.</div>'+mailBtn('Compose','composeNew()')+(emailDraft?mailBtn('Drafts · 1','composeNew(true)'):'')}
function composeNew(resume=false){
 changeMail(`<div class="mailBox"><div class="mailTop">New message</div><div class="mailPad">
 ${mailBtn('Fill in an example','fillMail()')}
 ${['From · Sender','To · Receiver','Subject · Short title','Body · Your message'].map((label,i)=>`<div class="mailLine"><label for="msg${i}"><b>${i+1}</b>${label}</label>${i===3?'<textarea id="msg3" rows="6" maxlength="900"></textarea>':'<input id="msg'+i+'" autocomplete="off" maxlength="120" '+(i?'':'readonly value="sam@example.org"')+'>'}<div class="mailHint">${['The mailbox you are using.','Use tutor@example.org for this activity.','Summarise the class confirmation.','Greet your teacher, confirm Tuesday at 14:00 and sign as Sam.'][i]}</div></div>`).join('')}
 <button onclick="postMail()">5 · Send (practice)</button> ${mailBtn('Save draft','saveDraft()')}<div role="alert" id="mailError"></div></div></div>`)
 if(resume&&emailDraft)fillMail(emailDraft)
}
function fillMail(values=['tutor@example.org','Tuesday class confirmation','Hello,\n\nI can attend the class on Tuesday at 14:00.\n\nKind regards,\nSam']){values.forEach((x,i)=>el('msg'+(i+1)).value=x)}
function saveDraft(){emailDraft=[1,2,3].map(i=>el('msg'+i).value);changeMail(composeHome())}
function postMail(){
 emailDraft=[1,2,3].map(i=>el('msg'+i).value.trim())
 const [to,title,body]=emailDraft
 const err=to.toLowerCase()!=='tutor@example.org'?1:!title?2:!body?3:0
 if(err){el('msg'+err).focus();el('mailError').textContent=['','Check the receiver. Use tutor@example.org.','Add a short subject.','Write the message in the body.'][err];return}
 changeMail('<div class="mailBox"><div class="mailTop">Sent · Simulation</div><div class="mailPad">From · sam@example.org<br>To · tutor@example.org<h3 id="readSubject"></h3><div id="readBody"></div>'+mailBtn('Edit my example','composeNew(true)')+'</div></div>')
 el('readSubject').textContent=title;el('readBody').textContent=body
 mailDone('Check the reader’s view above. Did you include the day, time and your name?')
}
function replyHome(){
 return `<div class="sampleDesk"><strong>Tuesday class · From Tutor</strong><p>To · Sam<br>Cc · Class</p><p>Please confirm privately whether you can attend.</p></div>
 <p>Compare the three actions. Then choose one to reply privately.</p>
 ${['Reply','Reply all','Forward'].map((v,n)=>mailBtn(v,'replyChoice('+n+')')).join(' ')}
 <div id="replyView" aria-live="polite"></div><details><summary>Compare Cc and Bcc</summary><p>To · Tutor. Add the assistant as a copy. What will the tutor see?</p>${mailBtn('Cc',"copyView(true)")} ${mailBtn('Bcc',"copyView(false)")}<p id="copyView" role="status"></p></details>`
}
function copyView(show){el('copyView').textContent=show?'Tutor sees Cc · Assistant. Both receive the message.':'Tutor sees no copied address. The assistant still receives the message.'}
function replyChoice(n){
 el('replyView').innerHTML='<div class="mailBrief">'+['To · Tutor only. <p>Hello, I can attend on Tuesday. Thank you, Sam.</p><button onclick="finishReply()">Send private reply (practice)</button>','To · Tutor and Class. Everyone could see your response. Try Reply.','To · Choose a new recipient. Forward passes the original message along. Try Reply to answer the tutor.'][n]+'</div>'
}
function finishReply(){mailDone('Only the tutor was selected. No message was sent.')}
function attachHome(){
 return `<div class="mailBox"><div class="mailTop">New message · Sam</div><div class="mailPad">To · tutor@example.org<br>Subject · Finished worksheet<p>Hello, I have attached my completed worksheet. Thank you, Sam.</p>
 ${mailBtn('📎 Attach file','pickAttachment()')}<div id="picker"></div><div id="selectedFile"></div>
 <p id="fileAdvice" role="status">Choose the finished PDF and preview it before sending.</p><button onclick="sendFileDemo()">Send (practice)</button></div></div>`
}
const mailSamples=[['Lesson 1 draft.pdf','Unfinished · Page 2 blank'],['Lesson 1.pdf','Completed worksheet · Sam · Both pages finished'],['Photo.jpg','A picture of a tree']]
function pickAttachment(){el('picker').innerHTML='<p>School folder · Select a sample file</p>'+mailSamples.map(([v],i)=>mailBtn(v,'selectAttachment('+i+')')).join(' ')}
function selectAttachment(i){
 attached=i;previewed=false;el('picker').innerHTML=''
 el('selectedFile').innerHTML=i===''?'':'<div class="mailBrief">'+mailSamples[i][0]+' · Ready<br>'+mailBtn('Preview','previewFile()')+' '+mailBtn('Remove','removeFile()')+'</div>'
 el('fileAdvice').textContent=i===''?'Choose a new file.':'Preview this file to check the contents.'
}
function removeFile(){selectAttachment('')}
function previewFile(){previewed=true;el('fileAdvice').textContent=mailSamples[attached][1]}
function sendFileDemo(){
 if(attached!==1||!previewed){el('fileAdvice').textContent=attached===''?'Attach your worksheet first.':!previewed?'Open Preview first.':'This is not the finished worksheet. Remove it and select the completed PDF.';return}
 changeMail('<div class="mailBrief">Teacher’s inbox · From Sam<br>📎 Lesson 1.pdf<p>Now try receiving the file. Preview it and save a simulated copy.</p>'+mailBtn('Preview attachment','receiveFile()')+'<div id="received"></div></div>')
}
function receiveFile(){el('received').innerHTML='<p>Completed worksheet · Sam</p><button onclick="finishFile()">Download a practice copy</button>'}
function finishFile(){done[1]=true;try{localStorage.setItem('mt-b3',JSON.stringify(done))}catch{}mailDone('Simulated copy saved in Downloads. You checked the contents before sending and receiving the file.')}
function organiseHome(){
 return `<p>Find the invitation, star it, archive it and bring it back to Inbox. You can also try deleting and restoring it.</p><label>Search all folders<input type="search" id="mailSearch" placeholder="Try Tuesday" oninput="showFolder()"></label>
 <div>${['Inbox','Archive','School','Trash','Spam'].map((v,n)=>mailBtn(v,'showFolder('+n+')')).join(' ')}</div>
 <div id="mailList" class="mailBrief" aria-live="polite">Select Inbox to begin. Try Spam to practise blocking a sender and recovering a verified message.</div>`
}
function showFolder(n){
 const s=boxState
 if(n!==undefined){s.view=['Inbox','Archive','School','Trash','Spam'][n];el('mailSearch').value=''}
 const q=el('mailSearch').value.trim().toLowerCase(),visible=q?'tuesday class tutor'.includes(q):(s.view||'Inbox')===s.folder
 if(s.view==='Spam'&&!q){
 el('mailList').innerHTML=(s.blocked?'✓ Prize sender blocked in this simulation.':'Unexpected prize · Leave the message unopened. '+mailBtn('Block sender','boxState.blocked=true;showFolder(4)'))+'<hr>'+(s.recovered?'✓ Verified invitation moved to Inbox.':'You confirmed the reading club invitation with the organiser. '+mailBtn('Not spam','boxState.recovered=true;showFolder(4)'));return
 }
 el('mailList').innerHTML=visible?`<b>${s.star?'★ ':''}Tuesday class · Tutor</b><p>${s.folder} · ${s.read?'Read':'Unread'}</p>${['Star','Mark unread','School','Archive','Trash','Inbox'].map((v,j)=>mailBtn(['Star','Mark unread','Move to School','Archive message','Delete','Restore to Inbox'][j],'sortNote('+j+')')).join(' ')}`:(s.view==='Spam'&&!q?'Spam · Unexpected prize offer. Leave it here. For repeated unwanted mail, use the sender menu to block or report it.':'No matching message here. Search for Tuesday across all folders.')
 if(s.view==='Inbox'&&!q&&s.recovered)el('mailList').innerHTML+='<hr>Reading club invitation'
}
function sortNote(n){
 const s=boxState
 if(n===0)s.star=true
 else if(n===1)s.read=false
 else{s.folder=['School','Archive','Trash','Inbox'][n-2];if(n===3&&s.star)s.archived=true}
 showFolder()
 if(n===5&&s.archived){showFolder(0);mailDone('You found your archived message and restored it to the inbox.')}
}
