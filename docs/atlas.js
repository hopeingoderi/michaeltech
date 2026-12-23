// Each scene belongs to one Digital Independence lesson. No shared globals.
const digitalAtlas=(()=>{
const scenes=[
['How does a page reach you?','The internet connects networks around the world. The web uses those connections to bring pages to your screen.','Follow a request for library hours','Network map',[
['Laptop','Ask for hours','You select Opening hours. Your browser sends a request, a short message asking for that page.'],
['Router','Pass it on','This small box connects your home network to other networks. It sends your request towards the library.'],
['Internet','Carry the request','Different networks pass the information along. Your laptop does not need a cable running all the way to the library.'],
['Server','Return the page','A server is a computer that answers requests. It sends the page back in small pieces. Your browser puts them together and shows the hours.']],
'One website will not open','Try a different familiar site. If it loads, your connection is working for that site. Check the original address before changing your network settings.'],
['What is Wi-Fi?','Wi-Fi uses radio signals to connect your device to a nearby network. That network may also connect you to the internet.','Join the classroom network','Wi-Fi settings',[
['Wi-Fi','On','Switch Wi-Fi on to see nearby networks. A network can appear here even if you do not have permission to join.'],
['Class Garden','Connected  ✓','The teacher confirmed this exact name. A lock means the network uses protection. The lock alone cannot tell you who operates it.'],
['City Guest','Available','Available means your laptop can see the network. It has not joined it. A familiar name is not enough to trust it.'],
['Signal','Strong','More filled bars usually mean a stronger local signal. Open a familiar page to check whether the internet works too.']],
'Full bars but no internet','Check whether other people on the same network can open a page. If nobody can, ask the person responsible for the network.'],
['What is a browser?','A browser is an app for visiting websites. A website is a collection of related pages. A search engine helps you find them.','Explore the browser controls','Town Library',[
['←','Back','Return to the page you just left. If this is the first page in a tab, there may be nowhere to go back to.'],
['→','Forward','After using Back, choose Forward to revisit the page you left. Opening a different link can change that history.'],
['↻','Reload','Ask for the current page again. Save any writing before reloading a form so you do not lose your work.'],
['Address bar','library.example/hours','This is where you see the current address. You can also type an address here and press Enter.']],
'You closed the whole tab','Back works inside an open tab. Look for Recently closed in your browser history to reopen a closed one.'],
['What is a web address?','A web address, or URL, tells a browser what to open. A link is a word, picture or button that points to an address.','Read the address from left to right','Address bar',[
['Connection','https://','HTTPS protects the connection to the site. A dishonest site can use HTTPS too. Read the name that follows.'],
['Host','library.example','This is the website name in this address. It ends at the next slash. Compare the full name with an address you already know.'],
['Path','/hours','The path tells this site which page you want. Here it opens the timetable rather than the home page.']],
'The address is long','Start after the two slashes. Read to the next slash. A familiar word farther along in the path cannot prove who runs the site.'],
['What is a bookmark?','A tab keeps a page open. A bookmark saves its address so you can return even after closing the tab.','Keep two pages open and save one','Browser window',[
['Bus','Timetable','This tab keeps your journey visible while you look up library hours. Select the tab title to switch back.'],
['Library','Opening hours','The selected tab is the page you are viewing. Its address appears below the tabs.'],
['＋','New tab','Open a separate space for another page. On many desktop browsers you can also press Ctrl and T together.'],
['★','Saved bookmark','The star saves the current address. It does not save a permanent copy of the page. When the library updates its hours, you will see the new ones.']],
'You need a copy for offline use','A bookmark still needs access to the page. If the library offers a downloadable timetable, save that file before travelling.'],
['What is a search query?','A query is what you type into a search engine. A useful query names the place, the question and any detail that changes the answer.','Find a Saturday opening time','Search results',[
['Search','Maple Town Library Saturday hours','“Library” alone could mean any library. The town narrows the place, Saturday narrows the day and hours tells the search engine what you need.'],
['Maple Town Library','Main branch · Opening hours','This result mentions the right town and the right topic. Open it and check the branch and date on the page.'],
['Maple County','Reader reviews','This result shares a word with your search but describes a different place. Read beyond the first matching word.'],
['Saturday','10:00 – 14:00','Read across the row. The first time is opening, the second is closing. Check for special notices before leaving.']],
'Too many results','Add a neighbourhood or branch name. If you get no useful results, check spelling and remove one extra word.'],
['What is a source?','A source is where a claim comes from. Check who published it, when it applies and whether it answers your exact question.','Can you visit on Saturday 12 June?','Main branch notices',[
['Regular hours','Saturday · 10:00 – 14:00','This is the normal schedule. It gives a useful starting point but does not cover every special date.'],
['Posted 9 June','Closed on 12 June for repairs','The publication date tells you when the notice appeared. The closure date tells you when to change your plans.'],
['Town calendar','12 June · Main branch closed','A second source confirms the same branch and date. You can tell a friend this branch is closed without making claims about other branches.']],
'Two sources disagree','Check which branch each one names. If the trip matters, call the library using the number on its official site.'],
['What is a misleading link?','A link can display a familiar name while pointing somewhere else. Phishing uses messages like these to trick people into sharing information or taking action.','Inspect a message without opening its link','Message inspection',[
['Message','Renew in 10 minutes or lose access','Pressure makes it harder to think. Pause. You can go to the library independently to check your account.'],
['Link label','Renew library card','The writer chose these words. The label does not tell you where the link leads.'],
['Actual host','library.example.notice.example','Read the whole name. It continues after library.example, so it does not match the library address you know.'],
['Saved site','library.example','Use your own trusted bookmark or type the known address. These examples are fictional and no link opens here.']],
'You cannot see the destination','You do not have to open a link to investigate it. Leave the message and use a contact method you already trust.'],
['What is email?','Email means electronic mail. It lets you send a message over the internet to someone’s mailbox, even when they are offline.','Explore a message before sending it','New message',[
['From','sam@example.org','Sam is writing. From shows the account sending this message. If you have a work address and a personal one, check which account is selected.'],
['To','tutor@example.org','The tutor will receive this email. In this example, tutor names the mailbox and example.org names its domain. The @ sign separates the two.'],
['Subject','Tuesday class confirmation','This is the short title visible in the inbox. “Tuesday class confirmation” helps the tutor more than a title like “Hello”.'],
['Body','Hello,\nI can attend on Tuesday at 14:00.\nThank you, Sam','The body is the message itself. Start with a greeting, give the answer with the day and time, then sign your name.'],
['Draft','Save for later','A draft is an unfinished message. Reopen it in Drafts to finish writing. The tutor has not received it.'],
['Send','Send message','Check the full address, the time and any promised files. Send starts delivery. A copy in Sent does not mean the tutor has read it.']],
'The address looks almost right','A contact suggestion can belong to someone with a similar name. Expand the name and read the entire address before sending.'],
['Who receives your reply?','Reply answers the sender in this example. Reply all includes other visible recipients. Forward lets you share the message with someone new.','Your tutor asks for a private answer','Tuesday class',[
['Original','Tutor → Sam · Cc Class','Cc means carbon copy. The class received a visible copy. Read the recipient list before answering.'],
['Reply','To Tutor','Choose this for a private answer. Always check To before sending because some messages specify a different reply address.'],
['Reply all','To Tutor + Class','Everyone listed here will see your answer. Use this only when the whole group needs your response.'],
['Forward','To a new classmate','A forwarded email can include older messages and files. Remove private details and check permission before sharing.'],
['Bcc','Hidden copy','Bcc means blind carbon copy. The other recipients do not see this address. Someone replying to all from Bcc may reveal that they received a copy.']],
'Your reply includes a phone number','Pause and check To and Cc. If only your tutor needs the number, remove the group before sending.'],
['What is an attachment?','An attachment is a file that travels with an email. The paperclip usually means you can add a document, photo or other file.','Which worksheet is ready to send?','School folder',[
['Draft','Lesson 1 draft.pdf','The second page is blank. The file ending tells you the format, not whether your work is finished.'],
['Final','Lesson 1.pdf','Both pages are complete. Preview the file and check your name before attaching it.'],
['Photo','Lesson 1.jpg','This picture has a similar name but your tutor asked for a PDF. Changing the filename alone will not turn it into a PDF.'],
['Paperclip','Attach the finished PDF','Choose the file, wait for it to finish uploading and check the filename beside the message. If you made a mistake, remove it before sending.']],
'The attachment will not upload','Check the file size and connection. If you share a link instead, confirm the recipient has permission to view the file.'],
['What is an inbox?','Your inbox is where incoming messages usually appear. Search helps you find a message again. Folders and labels help you organise it.','Find Tuesday’s message and keep it handy','Mailbox',[
['Search','Tuesday','Search by subject, sender or a word you remember. Clear the search to see your full list again.'],
['★ Tutor','Tuesday class','A star marks an important message. Mark unread if you want a reminder to return to it. Neither action sends a reply.'],
['School','Move to folder','Folders group related messages. Some services use labels, so one message can belong to several groups.'],
['Archive','Keep for later','Archive clears a message from your inbox while keeping it searchable. Look in Archive or All Mail to find it.'],
['Trash','Restore a message','Open Trash, select the message and choose Restore or Move to Inbox. Act soon because deleted items may be cleared automatically.']],
'An unexpected message asks for money','Avoid its links and attachments. Use the mail service’s report option. Check Spam occasionally for genuine messages that were filtered by mistake.']
]
const icons=[
'M3 5h18v12H3z M1 20h22',
'M2 9Q12 0 22 9 M5 13Q12 6 19 13 M8 17Q12 13 16 17 M12 21h.1',
'M2 6h20v14H2z M2 10h20 M5 8h2',
'M9 15l6-6 M8 10l-3 3a4 4 0 005 6l3-3 M16 14l3-3a4 4 0 00-5-6l-3 3',
'M5 3h14v18l-7-5-7 5z',
'M18 10a8 8 0 11-16 0 8 8 0 1116 0 M16 16l6 6',
'M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4 M8 15l3 3 5-5',
'M12 2l9 4v6q0 6-9 10-9-4-9-10V6z M12 8v5 M12 16v.2',
'M2 5h20v14H2z M2 6l10 8 10-8',
'M10 5L3 12l7 7 M3 12h11q7 0 7 8',
'M20 11L11 20A6 6 0 0 1 3 12L14 2A4 4 0 0 1 20 8L9 18A2 2 0 0 1 6 15L16 5',
'M2 14l4-10h12l4 10v6H2z M2 14h6l2 3h4l2-3h6']
function icon(i){return '<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg>'}
function meaning(i){let s=scenes[i];return `<div class="meaning atlasMeaning"><span>${icon(i)}</span><div><strong>${s[0]}</strong><p>${s[1]}</p></div></div>`}
function explore(i){
 const [,,title,app,parts,problem,answer]=scenes[i],u=webUnits[i]
 const part=n=>{const [key,val]=parts[n]
 return `<button type="button" class="axPart axP${n}" aria-pressed="${n===0}" aria-controls="axNote" onclick="digitalAtlas.pick(${i},${n})"><span class="axNum">${n+1}</span>${i===0?icon([0,1,3,2][n]):''}${i===10&&n<3?'<span class="axFile">'+(n===2?'JPG':'PDF')+'</span>':''}<b>${key}</b><span class="axValue">${val}</span></button>`}
 const range=(a,b)=>parts.slice(a,b).map((_,n)=>part(a+n)).join('')
 const strip=(a,b)=>'<div class="axStrip">'+range(a,b)+'</div>'
 const site='<div class="axLibrary">'+icon(6)+'<div><b>Town Library</b><br>Saturday　10:00 – 14:00</div></div>'
 let content=range(0)
 if(i===0)content=strip(0,4)
 if(i===2)content=strip(0,3)+part(3)+site
 if(i===3)content=strip(0,3)+site
 if(i===4)content=strip(0,3)+part(3)+site
 if(i===8)content=range(0,4)+strip(4,6)
 if(i===10)content=strip(0,3)+part(3)
 return `<section class="ax ax${i}" aria-label="Interactive illustration"><h2>${title}</h2><div class="axGuide">Select a number to explore each part.</div>
 <div class="axPanel"><div class="axBar">${icon(i)}${app}<span>Example</span></div><div class="axInside">${content}</div>
 <div id="axNote" aria-live="polite">${note(parts,0)}</div></div>
 <div class="axControls"><button class="soft" id="axPrev" disabled onclick="digitalAtlas.shift(${i},-1)">← Back</button><button id="axNext" onclick="digitalAtlas.shift(${i},1)">Next part →</button></div></section>
 <details class="axRead"><summary>${problem}</summary><p>${answer}</p></details>
 <details class="axRead"><summary>More about this example</summary><p>${u[2]}</p><p>${u[3]}</p></details>`
}
function note(parts,n){return `<strong>${n+1} of ${parts.length}　·　${parts[n][0]}</strong><p>${parts[n][2]}</p>`}
function pick(i,n){
 const parts=scenes[i][4]
 document.querySelectorAll('.axPart').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===n)))
 el('axNote').innerHTML=note(parts,n)
 el('axPrev').disabled=n===0
 el('axNext').textContent=n===parts.length-1?'Start the demo ↓':'Next part →'
 if(el('axNote').getBoundingClientRect().bottom>innerHeight)el('axNote').scrollIntoView({block:'nearest'})
}
function shift(i,d){
 const n=[...document.querySelectorAll('.axPart')].findIndex(b=>b.getAttribute('aria-pressed')==='true')+d
 if(n===scenes[i][4].length){el('digitalTask').focus({preventScroll:true});el('digitalTask').scrollIntoView({block:'start'});return}
 if(n>=0){pick(i,n);document.querySelector('.axP'+n).scrollIntoView({block:'nearest'})}
}
return {meaning,explore,pick,shift}
})()
