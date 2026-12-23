// [instruction, highlighted control, result]. Each scene uses fictional data.
const digitalWalkthroughs=[
[
['Start at your laptop','Request hours','The browser sends a request to your router.'],
['Follow the request','Router','The router passes your request to the next network.'],
['Cross the internet','Internet','Connected networks carry the request to the library server.'],
['See the reply','Library server','The server sends the hours back. Your browser displays them.']],
[
['Show nearby networks','Turn Wi-Fi on','The laptop lists nearby networks.'],
['Choose the name your teacher confirmed','Class Garden','The tick shows your choice. You still need to connect.'],
['Use the example password','Connect','You joined the local network. Can it reach the internet?'],
['Test the connection','Open library page','The hours loaded. This device could reach the website.']],
[
['Follow a link','Opening hours','The address now ends in /hours.'],
['Return to the home page','← Back','The browser went back one page.'],
['Revisit the hours','Forward →','Forward brings back the page you left.'],
['Refresh the page','↻ Reload','The browser requested the same address again.']],
[
['Find the website name','library.example','The host tells the browser which site to contact.'],
['Find the page on this site','/hours','This part is called the path. It points to the hours page.'],
['Visit the address','Open page','The browser displays the timetable.']],
[
['Keep your bus timetable open','+ Library tab','Two pages are open. You can switch between them.'],
['Save the library address','☆ Bookmark','The star changes when the address is saved.'],
['Close just the library page','Library ×','The bus tab stays open. The bookmark is still there.'],
['Open your saved page','★ Library','The bookmark takes you back to the library.']],
[
['Search by place, day and topic','Search','Specific words narrow the results.'],
['Choose the result for Maple Town','Maple Town Library','This page gives opening hours for the right branch.'],
['Find the Saturday row','Sat · 10:00–14:00','You can enter from 10:00 on a regular Saturday.']],
[
['Check the branch before travelling','Main branch notices','The library publishes changes to its own opening hours.'],
['Look for your visit date','12 June · Repairs','The special closure overrides regular hours for that day.'],
['Check a second source','Town calendar','Both sources confirm the Main branch is closed on 12 June.']],
[
['Pause before opening an urgent link','Inspect link','You can examine the destination without visiting it.'],
['Read the entire host','library.example.notice.example','The extra ending changes the destination. This is not library.example.'],
['Take a familiar route','★ Library bookmark','You reached the known site without using the message link.']],
[
['Start a new message','＋ Compose','From shows your sending address. Check it if you use several accounts.'],
['Choose who will receive it','tutor@example.org','The address is now in To. Check the spelling before continuing.'],
['Add a title and a message','Insert example','Subject is the short title. The body is the full message below it.'],
['Check the address and message','Send →','Sent keeps a copy. It cannot tell you whether the tutor read it.']],
[
['Answer only the tutor','Reply','Only the tutor appears in To.'],
['Compare the recipients','Reply all','Class is included too. A private answer would reach everyone listed.'],
['Compare visible and hidden copies','Show Cc and Bcc','Cc is visible. The tutor and assistant cannot see Sam’s Bcc address.'],
['Share only the public timetable','Forward timetable','A new draft opens for a classmate. Review the quoted text before sending.']],
[
['Add your worksheet to the message','Attach file','A file picker opens. Both PDFs have similar names.'],
['Choose the finished worksheet','Lesson 1.pdf','The file is attached. Check its contents before sending.'],
['Open the attachment to check it','Preview PDF','Both pages are complete. If you see a draft, remove it and choose again.'],
['Check the recipient and file','Send →','Sent shows the tutor’s address and one attached PDF.']],
[
['Find a message by its subject','Search','The matching message is shown below the search box.'],
['Mark it and move it to School','★ Star and file','The star marks it as important. School groups related messages.'],
['Keep a message for later','Archive','The message stays searchable in the archive. Deleting is a separate action.'],
['Recover a different message from Trash','Restore','The deleted message is back in the inbox. Your archived email is unchanged.']]
]
function guidedScreen(i,k){
 const steps=digitalWalkthroughs[i],end=k===steps.length,idx=end?k-1:k
 const [prompt,label]=steps[idx],previous=k?steps[k-1][2]:''
 const hit='<button class="spot" type="button" onclick="guideMove(1)">'+(i===10&&!k?'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 11L11 20A6 6 0 0 1 3 12L14 1A4 4 0 0 1 20 7L9 18A2 2 0 0 1 6 15L16 5"/></svg>':'')+label+'</button>'
 const row=(a,b)=>'<div class="gr"><b>'+a+'</b><span>'+b+'</span></div>'
 const hours=row('Town Library','Opening hours')+row('Mon – Fri','09:00 – 17:00')+row('Saturday','10:00 – 14:00')
 const address=row('From','sam@example.org')+row('To','tutor@example.org')
 const file=row('PDF','Lesson 1.pdf · 84 KB')
 const title=['Network map','Wi-Fi settings','Browser','Address bar','Browser tabs','Search','Maple Town','Inbox','Mail','Mail','Mail','Mail'][i]
 let screen=''
 switch(i){
 case 0:screen=webDemo(0,k)+(end?'':hit);break
 case 1:screen=[row('Wi-Fi','Off')+hit,hit+row('City Guest','Available'),row('✓ Class Garden','••••••••')+hit,row('Class Garden','Connected')+hit,hours][k];break
 case 2:screen=(end?'':k?hit:'')+row('Address','library.example/'+([1,3,4].includes(k)?'hours':''))+([0,2].includes(k)?row('Town Library',k?'Home':hit):hours);break
 case 3:screen=end?hours:'https://'+(!k?hit:'library.example')+(k===1?hit:'/hours')+(k===2?'<br>'+hit:'');break
 case 4:screen=row('Bus',!k||k===2?hit:k===3?'Only tab':'Library')+([0,3].includes(k)?row('Bus 12','08:45'):hours)+(k===1||k===3?hit:'');break
 case 5:screen=[row('⌕','Maple Town Library Saturday hours')+hit,hit+row('Maple County','Book reviews'),row('Main branch','Mon – Fri · 09:00–17:00')+hit+row('Sun','Closed'),hours][k];break
 case 6:screen=[hit+row('Visitor review','Last summer'),row('Saturday','Usually open')+hit,row('Main branch','Closed on 12 June')+hit,row('Town calendar','12 June · Closed for repairs')][k];break
 case 7:screen=[row('Library notice','Renew in 10 minutes!')+hit,'https://'+hit+'/renew',row('Known host','library.example')+hit,row('Address','library.example')+hours][k];break
 case 8:screen=!k?hit+row('Inbox','Tuesday class · Tutor'):(end?'<strong>✓ Sent</strong>':'')+(k===1?row('From','sam@example.org')+row('To',hit):address)+(k<3?row('Subject','—')+(k===2?hit:''):row('Subject','Tuesday class confirmation')+'Hello,<br>I can attend on Tuesday at 14:00.<br>Thank you, Sam'+(end?'':'<br>'+hit));break
 case 9:screen=[row('From','Tutor · Cc Class')+'Please confirm privately.<br>'+hit,row('To','Tutor')+hit,row('To','Tutor')+row('Cc','Class')+hit,row('To','Tutor')+row('Cc','Assistant')+row('Bcc','Sam')+hit,row('To','Classmate')+row('Subject','Fwd · Public timetable')+'Tuesday · 14:00'][k];break
 case 10:screen=[address+row('Subject','Completed worksheet')+hit,row('School','2 documents')+row('PDF','Lesson 1 draft.pdf')+hit,file+hit,row('To','tutor@example.org')+file+'<div class="paper">Worksheet · Sam<br>✓ Page 1　 ✓ Page 2</div>'+hit,row('✓ Sent','tutor@example.org')+file][k];break
 case 11:screen=[row('⌕ Tuesday',hit)+row('Inbox','3 messages'),row('Tutor','Tuesday class')+hit,row('School','★ Tuesday class')+hit,row('Archive','★ Tuesday class')+row('Trash','Bus ticket')+hit,row('Inbox','Bus ticket')+row('Archive','★ Tuesday class')][k]
 }
 return '<div class="studio"><div class="meter">'+steps.map((_,n)=>'<i class="'+(n<k?'past':n===k?'now':'')+'"></i>').join('')+'</div><small>'+(end?'Walkthrough complete':'Step '+(k+1)+' of '+steps.length+' · Select the blue button')+'</small><h3>'+(end?'You’ve seen how it works':prompt)+'</h3><div class="mock"><div class="bar"><span>● ● ●</span>'+title+'<em>Simulation</em></div><div class="glass">'+screen+'</div></div><div class="insight">'+(k?'<b>✓ What changed</b> '+previous:'This is a safe example. Select the blue button above to see what happens.')+'</div><div class="foot"><button class="soft" '+(!k?'disabled':'')+' onclick="guideMove(-1)">← Back</button>'+(end?'<button onclick="webTab(1)">Practise →</button>':'')+'<button class="soft" onclick="guideMove(-'+k+')">↻ Replay</button></div></div>'
}
function guideMove(d){
 webFrame=Math.max(0,Math.min(digitalWalkthroughs[webLesson].length,webFrame+d))
 const box=el('webScene')
 box.innerHTML=guidedScreen(webLesson,webFrame)
 const heading=box.querySelector('h3')
 heading.tabIndex=-1
 heading.focus({preventScroll:true})
 if(heading.getBoundingClientRect().top<0||box.querySelector('.insight').getBoundingClientRect().bottom>innerHeight)heading.scrollIntoView({block:'start'})
}
