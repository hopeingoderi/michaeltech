const cases=[
['Your music keeps playing, but the library page will not open. Is the whole internet down?','Try another familiar website','Restart everything immediately','A player may have stored part of the song ahead of time. Music alone cannot tell you whether new information can reach you.','If another page loads, check the library address. If several fail, check your connection.'],
['Your phone works beside the router but struggles in the garden. What could you test first?','Buy more mobile data','Move closer and load the same page','Walls and distance can weaken Wi-Fi. Buying data would change the connection you are testing.','Keep the device and page the same. If moving closer repeatedly helps, distance or obstacles may be involved.'],
['You followed a link. Back is grey and the original page seems gone.','Check the row of tabs','Keep pressing Back','A new tab has its own history. Back may have nowhere to go, even when your old page is still open.','Look across the top on a computer or open the tab list on a phone. Select the original page by its title.'],
['A friend sends library.example/events. You need the opening hours. Which part tells you that you have the wrong page?','library.example','/events','The host can be correct even if the page is different.','The path suggests an events page. Look for an Hours link in the library navigation.'],
['You bookmarked a bus timetable last month. Will it show the old departure time today?','The timetable may have changed','A bookmark freezes the page','A bookmark keeps a location. It does not preserve the information you saw.','Check the travel date and direction each time. A saved ticket and a bookmark serve different purposes.'],
['Your search returns libraries in several towns. What detail helps the most?','Add the word please','Add the town and branch','A search engine needs clues that distinguish one place from another.','Try the branch name, town and the day you plan to visit. Change one detail at a time and compare the results.'],
['Two pages disagree. The newer page describes a different branch. Which is the first thing to check?','The exact branch and visit date','Which page has more pictures','A fresh date cannot fix a mismatch in location.','Match the branch and date, then check the organisation’s own special notices. If still unsure, call using a known number.'],
['An urgent message says your library card expires tonight. You recognise the logo.','Use the button in the message','Open the library through a trusted bookmark','A copied logo can look familiar. Urgency can make you skip checks.','Leave the message and check your account through a route you already trust. Report suspicious messages through your mail app.'],
['The address you want is taken. How could you keep a professional address without sharing private information?','Try a middle initial','Add your full date of birth','Your email address will be visible to many people. A birthday reveals information unnecessarily.','Try a simple variation of your name. Read it aloud and check that someone could spell it.'],
['An organiser asks twenty people to confirm privately. Which control fits?','Reply all','Reply to the organiser only','Reply all can send your message to everyone included in the conversation.','Read the To field before sending. If the address is unexpected, pause and check it independently.']
]
function decision(i){
 const c=cases[i]
 return `<div class="decision"><small>What would you do?</small><h3>${c[0]}</h3>${[1,2].map(n=>`<button class="soft" onclick="decide(${i},${n})">${c[n]}</button>`).join('')}<div role="status" id="decisionResult"></div></div>`
}
function decide(i,n){
 const ok=n===(i%2)+1
 el('decisionResult').innerHTML='<b>'+(ok?'Good choice. ':'Let’s look again. ')+'</b>'+cases[i][3]+(ok?'<p>'+cases[i][4]+'</p>':' Try the other option when you’re ready.')
}
const journeys=[
[
['Search box','Find out whether Maple Town Library opens on Saturday.',['library','Maple Town Library Saturday hours'],1,'A broad search could return thousands of libraries. Give the search engine a place and a day.'],
['Search results','Which page is most likely to answer your question?',['Maple Town Library · Opening hours','Maple County · Book reviews'],0,'The second result is about books in another place. Check the branch name and the page title.'],
['Maple Town Library','Main branch · Mon–Fri 09:00–17:00 · Sat 10:00–14:00 · Sun closed. What time can you enter on Saturday?',['09:00','10:00'],1,'The first time belongs to weekdays. Look for Sat, short for Saturday.']],
[
['Plan a visit','You need the Main branch on Saturday 12 June. Which source would you inspect first?',['Library website · Main branch notices','Visitor review from last summer'],0,'A visitor can share an experience. The library manages the timetable.'],
['Library noticeboard','Regular Saturday hours 10:00–14:00. Notice dated 9 June · Main branch closed on 12 June for repairs. Which applies?',['Regular hours','Special closure'],1,'The closure names the precise branch and day. Regular hours describe a typical week.'],
['Cross-check','The town calendar also shows repairs on 12 June. What will you tell your friend?',['The Main branch is closed that day','Every branch is closed for the month'],0,'The evidence applies to one place and one date. Avoid extending the claim.']],
[
['Practice inbox','“Library notice · Renew in 10 minutes or lose access.” The library’s known address is library.example.',['Open the renewal button','Inspect the destination'],1,'You have time to check. The exercise will never open a real link.'],
['Destination preview','https://library.example.notice.example/renew — which host is shown?',['library.example.notice.example','library.example'],0,'Read everything after https:// up to the next slash. The familiar words are only the beginning here.'],
['Choose a route','The host differs from the known library address.',['Use the unexpected link anyway','Use my trusted library bookmark'],1,'The safest next step is to leave the message and use a route you already know.']],
[
['Practice mailbox','Sam needs a simple address for class. Only fictional details are used.',['sam.lee@example.org','sam lee'],0,'An email address needs a name, an @ sign and a domain. The second option is just a display name.'],
['Protect the mailbox','Which password choice keeps this account separate?',['Reuse the class password','Generate a unique password'],1,'A reused password can put more than one account at risk. No real password is needed here.'],
['Prepare for recovery','Sam could lose access to the phone. What should Sam set up?',['A recovery method Sam controls','A stranger’s recovery address'],0,'Recovery can allow someone to regain access. Choose a method you can use and control.'],
['Second check','The provider offers an extra sign-in check.',['Share a code with a caller','Enable two-step sign-in'],1,'Use a second check with the real service. Never read a sign-in code to an unexpected caller.']],
[
['Inbox · Class invitation','From tutor@example.org · To Sam and 8 classmates. “Please confirm privately whether you can attend Tuesday at 14:00.”',['Reply all','Reply'],1,'The teacher requested a private answer. Reply all could include classmates.'],
['Draft · Re: Class invitation','You can attend. Which message answers the teacher clearly?',['Hello, I can attend on Tuesday at 14:00. Thank you, Sam.','Hi, maybe then.'],0,'Repeat the day and time so the teacher knows which class you mean.'],
['Review before sending','The draft is addressed to tutor@example.org only. The day and time match the invitation.',['Add the whole class','Simulate sending'],1,'The organiser is already the only recipient. Keep the reply private.']]
]
const endings=['You found Saturday opening time by narrowing the search and checking the correct row.','You noticed an exception to the normal hours and checked a second source.','You avoided the unexpected link. Check for a notice in the library account and report the suspicious message.','Sam’s practice plan is ready. No account was created and no password was collected.','The pretend reply is in Sent. No email left this exercise. A Sent entry alone does not prove someone read it.']
const deeper=[
['A search engine is a service that helps you find pages. The words you enter are your search query.','From a question to a useful search','Imagine travelling across town on Saturday. Before you leave, you need the opening time of one library. Start with the name, place and day. For example, try Maple Town Library Saturday hours. Each word helps narrow the search.','A result usually shows a title, an address and a short preview. The preview may be incomplete or old. Open the relevant page and check the branch, day and special notices.','Find a local service’s opening hours. Compare a broad search with one that includes your town.','Too many results? Add the branch name. Too few? Remove an extra word or check your spelling.',
[['What is a query?','The words you search for','A password','A result title',0,'Your query describes what you want to find.'],['Which search is most specific?','Open','Library','Maple Town Library Sunday hours',2,'The name, place and day narrow the search.'],['A preview lists 09:00. What next?','Assume every day is the same','Check the current page and day','Read only the title',1,'The preview may omit weekend exceptions.']]],
['A source is where information comes from. Evaluating it means deciding whether it answers your particular question and how much you can rely on it.','Which date matters?','A library may publish its normal hours in January and a special closure in June. A publication date tells you when a notice was written. The date inside the notice tells you when the change happens. Check both.','Ask who is responsible, what location the information covers and when it applies. Look for another reliable source. Two pages repeating the same old notice may share the same mistake.','Compare the hours on a public organisation’s website and a directory. Find one detail you would verify before travelling.','If sources disagree, check the exact branch and look for a holiday notice. Call the organisation through a verified number if needed.',
[['Who sets library hours?','A visitor','The library','A search advert',1,'Start with the organisation responsible.'],['A notice posted Monday says closed Friday. When is the closure?','Friday','Monday','Every day',0,'The posting date and event date serve different purposes.'],['A notice is about one branch. What can you conclude?','All branches closed','All towns affected','It applies to the named branch',2,'Keep your conclusion within the evidence.']]],
['A misleading link looks as though it leads to one place but takes you somewhere else. Phishing is a trick that tries to get you to reveal information or take an unsafe action.','What is behind a button?','A button can say “My Library” while pointing elsewhere. On a computer, resting the pointer over a link often shows its destination. On a phone, a long press may show options. If you cannot inspect it comfortably, leave the message and use a trusted route.','Compare the complete host name with the one you already know. HTTPS protects the connection but cannot tell you whether the organisation is genuine. A different host is a reason to verify. The examples here are fictional.','Use a familiar public page to locate a destination preview. Skip this if your device does not offer one.','If you entered a password on a suspicious page, go independently to the genuine service and change it promptly. Change it anywhere else you reused it and contact the service for help.',
[['What can a link label tell you?','The destination is always safe','The sender’s identity is proven','What the writer chose to display',2,'A label can hide a different destination.'],['An unexpected email demands immediate action. What helps?','Open the service independently','Rush to sign in','Reply with a password',0,'A trusted route avoids the unexpected link.'],['Which host exactly matches library.example?','library.example.other.example','library.example','library-example.example',1,'Compare the entire host, including the ending.']]],
['An email account gives you a mailbox for sending and receiving messages. Your email address tells people where to send mail. Your password helps keep access private.','What happens at sign-up?','A provider runs the mailbox. In sam.lee@example.org, sam.lee identifies the mailbox and example.org is the domain after @. A display name such as Sam Lee is what people may see beside the address.','On a provider’s official site, choose Create account, review the terms, choose an available address and follow the verification prompts. Use a password manager for a long, unique password. Add a recovery method you control and turn on a second sign-in check. The steps vary by provider.','Using the fictional address above, point out the mailbox name, the @ sign and the domain. Explain which information a friend needs to send you mail.','If an address is taken, try a middle initial. If you already have an account and forgot the password, use the provider’s recovery process.',
[['Which can you give a friend to receive mail?','Your password','Your email address','Your sign-in code',1,'People need the address to send mail.'],['What is after @ in sam@example.org?','example.org','sam','The password',0,'The domain follows the @ sign.'],['What helps when you lose access?','A shared password','A public code','A recovery method you control',2,'Recovery lets the provider check that you own the account.']]],
['An email reply is a message you send in response to an earlier email. Related messages often appear together in a conversation called a thread.','Who will read your answer?','From shows the sender. To lists the main recipients. Cc means other people receive a copy. Reply usually addresses the sender or a designated reply address. Reply all may include everyone listed in To and Cc. Always check the actual recipients.','Read the request twice. Identify the action and deadline. Write a greeting, answer the question clearly and sign your name. Before sending, compare the address, date and time with the original invitation.','Write a fictional reply in your lesson notes declining a class politely and asking for another date. Use made-up names only.','A draft is an unfinished message. If you cannot find a reply, check Drafts and Sent before sending another copy.',
[['Which field lists additional visible recipients?','Subject','From','Cc',2,'Cc means carbon copy.'],['Where might an unfinished message be?','Drafts','Contacts','Trash only',0,'Drafts can hold messages you have not sent.'],['Which is the clearest confirmation?','Maybe','I can attend Tuesday at 14:00.','OK sometime',1,'A precise answer helps the organiser plan.']]]
]
deeper.forEach(([a,b,c,d,e,f,q])=>webUnits.push([a,b,c,d,'',[],[],e,f,q]))
while(webState.best.length<webUnits.length)webState.best.push(0)
function journey(i,k,practice){
 const path=journeys[i-5],step=path[k]
 const back=k&&!practice?'<button class="soft" onclick="webDraw(-1)">Back</button> ':''
 if(!step)return '<div class="webArt">✓ '+endings[i-5]+'</div>'+back+'<button onclick="webTab('+(practice?2:1)+')">'+(practice?'Start quiz':'Try it yourself')+' →</button>'
 const [title,msg,options,right,why]=step
 return `<small>${practice?'Practice':'Walkthrough'} · ${k+1} of ${path.length}</small><div class="sampleDesk"><strong>${title}</strong><p>${highlightExample(i,k,msg)}</p></div>
 ${practice?options.map((o,n)=>`<button class="soft" onclick="journeyPick(${n})">${o}</button>`).join(''):'<b>'+options[right]+'</b><p>'+why+'</p>'+back+'<button onclick="journeyPick('+right+')">Continue →</button>'}
 <div role="status" id="whyStep"></div>${practice?'<details><summary>Show me a hint</summary>'+why+'</details>':''}`
}
function journeyPick(n){
 const i=webLesson,path=journeys[i-5],s=path[webFrame],practice=webState.steps[i]===1
 if(n!==s[3]){el('whyStep').textContent=s[4]+' Take another look.';return}
 webFrame++
 if(practice&&webFrame===path.length){webState.done[i]=true;save();refreshDesk(i,true);el('webQuiz').disabled=false}
 el('webScene').innerHTML=webScene(i,webFrame,practice)
 el('webScene').focus({preventScroll:true})
}
function draftLab(){
 return `<h3>Write your own reply</h3><p>Sam can attend the class on Tuesday at 14:00. Write a short confirmation. Use fictional details only. Your draft disappears when you leave this activity.</p>
 <div class="sampleDesk"><strong>To · tutor@example.org</strong><p>Subject · Re: Class invitation</p>
 <label for="ownReply">Your practice reply</label><textarea id="ownReply" autocomplete="off" maxlength="400" rows="5"></textarea><button onclick="checkDraft()">Check day and time</button><div role="status" id="draftHelp"></div></div>`
}
function checkDraft(){
 const text=el('ownReply').value
 const missing=[]
 if(!/\btuesday\b/i.test(text))missing.push('the day, Tuesday')
 if(!/\b(14[.:]00|2([.:]00)?\s*p\.?m\.?)\b/i.test(text))missing.push('the time, 14:00')
 el('draftHelp').textContent=missing.length?'Try including '+missing.join(' and ')+'.':'I found the day and time. Read your reply aloud. Did you clearly say you can attend? Check your greeting and sign off as Sam. Nothing was sent.'
}

function highlightExample(i,k,msg){
 const highlights=[
 [['Maple Town Library','Saturday'],['opening hours' ],['Sat 10:00–14:00']],
 [['Main branch','12 June'],['9 June','closed on 12 June'],['12 June']],
 [['10 minutes','library.example'],['library.example.notice.example','/renew'],['differs']],
 [['simple address'],['separate'],['lose access'],['extra sign-in check']],
 [['privately','Tuesday at 14:00'],['can attend'],['tutor@example.org only']]
 ][i-5][k]
 return highlights.reduce((text,phrase,n)=>text.replace(phrase,'<mark class="clue'+n+'">'+phrase+'</mark>'),msg)
}
