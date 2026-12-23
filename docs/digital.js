const webUnits=[
['The internet is a worldwide network of connected devices. A network lets devices exchange information. The web is one service that uses the internet.',
'How does a timetable reach you?',
'Imagine asking a library when it opens. Your browser, the app you use to view websites, sends a request. A router directs it towards the library’s server, a computer that answers requests. The reply travels back in small pieces called packets. Your browser uses the information to display the page.',
'The return journey can follow a different route. Our drawing groups many devices into one internet symbol so you can follow the main idea.',
'Open the library timetable and follow the request and reply.',
['Your device','Router','Internet','Library server'],
[['Request hours','Your browser asks for the opening hours.'],['Forward request','The router passes the request towards the library.'],['Deliver request','Other connected devices carry the request to the server.'],['Send reply','The server returns the timetable. The browser displays it.']],
'Try explaining to a friend why the library page and the internet are different things.',
'If only one website fails, try another familiar page. One unavailable server can leave the rest of the internet working.',
[['What is the internet?','A single website','Connected networks','A calculator',1,'Networks around the world exchange information.'],['Which device answers the request here?','The library server','A keyboard','A printer',0,'The server holds the timetable and returns it.'],['What shows you the page?','The charging cable','The router','The browser',2,'The browser turns the reply into a readable page.']]],
['Wi-Fi is a wireless connection between your device and a nearby network. That network may provide internet access.',
'What do the curved bars tell you?',
'Picture a laptop in a classroom. The curved bars show how well the laptop receives the local wireless signal. The network can still lose its connection to the wider internet. This is why full bars and an unavailable webpage can happen together.',
'In this classroom the teacher confirms the name is Class Garden. A network name is a label. Check it with the person responsible before joining.',
'Choose the confirmed classroom network and test it by opening the library page. All controls are fictional.',
['Wi-Fi off','Networks','Class Garden','Connected'],
[['Turn on Wi-Fi','The laptop now lists nearby networks.'],['Class Garden','You selected the name the teacher confirmed.'],['Connect with sample details','The laptop joined the local network. Test a page next.'],['Open library page','The page loaded. This connection reached the library server.']],
'Find the Wi-Fi symbol on your device. Check which network is selected without changing it.',
'If the page fails, check the network name and try another familiar website before changing settings.',
[['What does Wi-Fi connect you to directly?','A nearby network','Every website','A printer cartridge',0,'Wi-Fi provides a local wireless connection.'],['Who can confirm the classroom network name?','The strongest signal','The first item listed','The teacher managing it',2,'A familiar-looking label alone can be misleading.'],['Full bars but a page fails. What is possible?','The laptop is off','The local connection works but internet access is down','The keyboard is broken',1,'Signal strength measures the local link.']]],
['A browser is an app that opens webpages. A website is a collection of related pages. A search engine is a service that helps you find them.',
'Think of a library visit',
'The browser is like a reading desk. Different pages appear on it. Back returns to the previous page in this tab. Forward goes to the page you just left. Reload asks for the current page again.',
'The address bar is the long box near the top. It shows which page you are viewing. A page can contain links that take you to another page.',
'Start at the library, visit Hours, return home, go forward and refresh the timetable.',
['Library','Hours','Library','Hours'],
[['Hours','You followed a link. The address changed.'],['← Back','You returned to the library home page.'],['Forward →','The hours page is visible again.'],['Reload','The same address remains open. The updated timetable now includes Saturday.']],
'On a familiar site, open a link in the same tab. Use Back once. Notice which heading returns.',
'If Back is unavailable, this tab may have no earlier page. Check whether a different tab opened.',
[['Which is a browser?','A webpage','Firefox','A Wi-Fi network',1,'Firefox is an app for viewing websites.'],['Which control revisits the preceding page?','Reload','Forward','Back',2,'Back moves through this tab’s history.'],['What does Reload do?','Requests the current page again','Turns off Wi-Fi','Creates a bookmark',0,'Reload keeps the current address.']]],
['A web address, also called a URL, tells a browser where to find a resource. A link is text or a picture you can select to go somewhere.',
'Read an address in parts',
'In https://library.example/hours the first part, https://, describes how the browser connects. The host name library.example identifies the destination. The path /hours asks for a particular page there.',
'Think of a building and a room. The host identifies the building. The path helps locate the room. The words on a link can differ from its destination. Here .example is reserved for practice.',
'Find the host name, then the path. Open the matching timetable in the simulator.',
['Address','Host','Path','Timetable'],
[['library.example','This is the host name.'],['/hours','This is the path on the library site.'],['Open timetable','The practice browser requested the hours page.']],
'Read the address of the Academy page you are viewing. Find the part after the double slash and before the next slash.',
'If a long address feels confusing, read it in parts. A word somewhere in the path does not identify the host.',
[['Which is the host in https://garden.example/map?','/map','https://','garden.example',2,'The host appears after the double slash here.'],['What does /map identify?','A path','A keyboard','A wireless signal',0,'It identifies a resource at that host.'],['What can be a link?','Only blue words','Text or a picture','Only an address bar',1,'A link can have many visual forms.']]],
['A tab holds one open page in a browser window. A bookmark saves a page’s address so you can return to it later.',
'Keep your place',
'Imagine comparing library hours with a bus timetable. Put each in a tab and switch between them. A bookmark is like a labelled slip in a book. It points back to a place, even after you close the tab.',
'Bookmarking saves the address. If the library changes its opening hours, the next visit may show new times. A bookmark does not keep an offline copy.',
'Keep the bus timetable open while you save, close and reopen the library page.',
['Bus','Library','Saved','Bus'],
[['Open Library tab','Two tabs are now open. The bus timetable is still there.'],['☆ Bookmark','You saved the library address.'],['Close Library tab','The bus timetable remains open. Your bookmark is still available.'],['Open saved Library','You returned using the saved address.']],
'Bookmark a familiar public page, close its tab and find it again in the browser’s bookmarks or favourites.',
'If the star is missing, look in the browser menu for Bookmarks or Favourites. Do not close a tab containing unsaved work.',
[['How can you keep two pages open?','Use two tabs','Press Back twice','Close the window',0,'Each tab can hold a separate page.'],['What does a bookmark store?','The whole internet','A page address','A guaranteed offline copy',1,'A bookmark points to an address.'],['What can change after bookmarking?','Your keyboard layout','The physical screen size','The content at the address',2,'The website can update its page.']]]
]
const webState=state.digital??={best:[0,0,0,0,0],done:[],page:0,notes:[],steps:[],attempts:[]}
function digitalCard(){
 return '<div class="window"><small>Digital Independence · Everyday digital skills</small><h3>'+webState.best.filter(n=>n===3).length+' of '+webUnits.length+' lessons passed</h3><p>Practise everyday tasks, protect your accounts and submit a sample application.</p>'+link('digital'+webState.page,'Open Digital Independence →')+'</div>'
}
let webFrame=0,webLesson=0
function webDemo(i,k){
 const u=webUnits[i],end=k===u[6].length
 const hours='<strong>Town Library</strong><br>Monday to Friday · 09:00 – 17:00'
 let art=''
 if(i===0)art='<div class="netFlow">'+u[5].map((x,n)=>'<div class="'+(n===(end?0:k)?'lit':'')+'"><svg viewBox="0 0 64 54" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round">'+['<rect x="9" y="6" width="46" height="32" rx="3"/><path d="M32 38v9M20 47h24"/>','<path d="M12 33V17M52 33V17M19 13Q32 0 45 13M24 19Q32 11 40 19M29 25Q32 22 35 25"/><rect x="5" y="33" width="54" height="15" rx="4"/><path d="M13 40h4m4 0h4"/>','<circle cx="32" cy="27" r="22"/><ellipse cx="32" cy="27" rx="10" ry="22"/><path d="M10 27h44M14 15h36M14 39h36"/>','<rect x="10" y="4" width="44" height="21" rx="4"/><rect x="10" y="29" width="44" height="21" rx="4"/><path d="M17 14h5m6 0h18M17 39h5m6 0h18"/>'][n]+'</svg>'+x+'</div>').join(end?' ← ':' → ')+'</div>'+(end?hours:'')
 else if(i===1)art='<div class="wifiBars">'+['○','◔','◕','●','●'][k]+'</div>'+['Wi-Fi is off','Class Garden · City Guest','Class Garden selected','Connected to Class Garden',hours][k]
 else{
 const bus=i===4&&(k===0||k===3),home=i===2&&(k===0||k===2)
 art=(i===4?'<div class="fakeTabs">'+(bus?'▣ Bus':'Bus　 ▣ Library')+(k>=2?'　★ Library saved':'')+'</div>':'')+'<div class="webURL">https://'+(bus?'bus.example/times':(i===3&&k===1?'<mark>library.example</mark>':'library.example')+(home?'/':i===3&&k===2?'<mark>/hours</mark>':'/hours'))+'</div>'+(bus?'Bus 4 · Library stop · 08:55':home?'Town Library · Home':i===3&&!end?'Read the address above':hours+(i===2&&end?'<br>Saturday · 10:00 – 14:00':''))
 }
 return '<div class="webArt">'+art+'</div>'
}
const webChoices=[
 ['Deliver request','Send reply','Request hours','Forward request'],
 ['Class Garden','Open library page','Turn on Wi-Fi','City Guest','Connect with sample details'],
 ['Reload','← Back','Hours','Forward →'],
 ['/hours','https://','Open timetable','library.example'],
 ['☆ Bookmark','Open saved Library','Close Library tab','Open Library tab']
]
function webContent(i,k,practice){
 if(i>=5)return journey(i,k,practice)
 const u=webUnits[i],end=k===u[6].length
 return webDemo(i,k)+'<div class="webText" role="status"><b>'+(end?'Complete':'Step '+(k+1)+' of '+u[6].length)+'</b><p>'+(k?u[6][k-1][1]:u[4])+'</p><div id="webTip"></div></div><div class="webActions">'+(practice?(end?'<button onclick="webTab(2)">Start quiz →</button>':webChoices[i].map((v,n)=>'<button class="soft" onclick="webPick('+n+')">'+v+'</button>').join('')):'<button class="soft" '+(!k?'disabled':'')+' onclick="webDraw(-1)">Back</button><button onclick="webDraw(1)">'+(end?'Replay':u[6][k][0]+' →')+'</button>')+'</div>'+(practice&&!end?'<details><summary>Show a hint</summary>Choose <b>'+u[6][k][0]+'</b>. '+u[6][k][1]+'</details>':'')
}
function webDraw(d){
 const i=webLesson;webFrame=(webFrame+d)%((i>=5?journeys[i-5]:webUnits[i][6]).length+1)
 el('webScene').innerHTML=webScene(i,webFrame,false);el('webScene').focus({preventScroll:true})
}
function webPick(n){
 const i=webLesson,u=webUnits[i]
 if(webChoices[i][n]!==u[6][webFrame][0]){el('webTip').textContent=['Follow the request from the highlighted device before sending the reply.','Turn Wi-Fi on first. The teacher confirmed Class Garden. Connect before opening the page.','Follow Hours, go back, go forward and then reload.','Find the host between the double slash and the next slash. The path comes next.','Open the library before you bookmark it. Save the address before closing that tab.'][i];return}
 webFrame++
 if(webFrame===u[6].length){webState.done[i]=true;save()}
 el('webScene').innerHTML=webScene(i,webFrame,true)
 if(webState.done[i]){el('webQuiz').disabled=false;refreshDesk(i,true)}
 el('webScene').focus({preventScroll:true})
}
function webTab(j){webState.steps[webLesson]=j;save();render()
 const task=el('digitalTask')
 if(task){task.focus({preventScroll:true});document.querySelector(j===0?'.core .steps':'.core .meaning').scrollIntoView({block:'start'})}}
function webMark(e){
 e.preventDefault()
 const i=webLesson,data=new FormData(e.target)
 let count=0
 const results=webUnits[i][9].map((q,n)=>{let ok=Number(data.get('w'+n))===q[4];if(ok)count++;return '<li><b>'+(ok?'Correct':'Review')+'</b> · '+q[5]+'</li>'}).join('')
 webState.attempts??=[];webState.attempts[i]=true;webState.best[i]=Math.max(count,webState.best[i]);save()
 refreshDesk(i,true)
 el('webReport').innerHTML='<h3>'+count+' / 3</h3><ol>'+results+'</ol>'+(count===3?'<p>Lesson passed. Your best score is shown in My learning.</p>':'Review the explanations and try again when ready.')
 el('webReport').focus()
}
function webPage(i){
 webLesson=i;webFrame=0;webState.page=i;save()
 const u=webUnits[i],j=webState.steps[i]||0
 const body=i>=18&&j<2?independence.view(i,j):i===17&&j<2?shareStudio.view(j):i===16&&j<2?meetingRoom.view(j):i===15&&j<2?formWorkshop.view(j):i===14&&j<2?pdfClass.view(j):i>=12&&j<2?transferLab.view(i,j):j===0?`<div class="webScene" id="webScene" tabindex="-1">${webScene(i,0,false)}</div>${i===9?exercise(2):i===8||i===10||i===11?'':decision(i)}<button onclick="webTab(1)">Try the activity →</button>`:j===1?`<p>Use the practice controls below. They only change this example.</p><div class="webScene" id="webScene" tabindex="-1">${webScene(i,0,true)}</div>${i===9?draftLab():''}<h3>Beyond the demo</h3><p>${u[7]}</p>`:`<p>Three correct answers complete this lesson. Take as many tries as you like.</p><form onsubmit="webMark(event)">${u[9].map((q,k)=>'<fieldset><legend>'+(k+1)+'. '+q[0]+'</legend>'+q.slice(1,4).map((v,n)=>'<label><input type="radio" name="w'+k+'" value="'+n+'" required> '+v+'</label>').join('')+'</fieldset>').join('')}<button>Check my answers</button><div tabindex="-1" role="status" id="webReport"></div></form>`
 const definition=i>=18?independence.definition(i):i===17?shareStudio.definition():i===16?meetingRoom.definition():i===15?formWorkshop.definition():i===14?pdfClass.definition():i>=12?transferLab.definition(i):digitalAtlas.meaning(i)
 const tabs=['Learn','Practise','Quiz'].map((x,n)=>'<button '+(n===2?'id="webQuiz" '+(webState.done[i]?'':'disabled'):'')+' class="'+(j===n?'':'soft')+'" onclick="webTab('+n+')">'+x+'</button>').join('')
 const header=lessonHead(1,i,j,webState.best[i]===3,definition,webGoals[i],definition)
 const quizHelp=!webState.done[i]?'<p class="quizHelp">Finish the guided practice to unlock the quiz.</p>':''
 return workspace(i,header+`<div class="steps">${tabs}</div>${j===0?(i>=12?"":digitalAtlas.explore(i)):quizHelp}<h2 id="digitalTask" tabindex="-1">${['Guided demo · '+webDemos[i],'Guided practice','Knowledge check'][j]}</h2>${i>=12&&j<2?body:""}<details class="lessonHint"><summary>I’m stuck · Show me a hint</summary>${u[8]}</details>${i>=12&&j<2?"":body}${j===0?quizHelp:''}</div>`,true)
}
const webGoals=['Trace a request from your device to a server and back.','Connect to the classroom network and check that a page loads.','Use Back, Forward and Reload to navigate a website.','Identify the host and path in a web address.','Save a page and reopen it from a bookmark.','Find the correct opening time for a specific day.','Compare sources and check whether an exception applies.','Inspect a link and choose a trusted route.','Practise choosing an address and protecting a mailbox.','Write a clear reply and check who will receive it.']
const webDemos=['Follow a request through the internet','Connect a laptop to Wi-Fi','Visit the library online','Read a web address','Save a page for later','Find Saturday opening hours','Check a closure notice','Inspect a renewal message','Set up a practice mailbox','Reply to a class invitation']

function trail(i,k){
 const labels=[
 ['Ask','Route','Deliver','Reply'],['Wi-Fi','Network','Connect','Test'],
 ['Open','Back','Forward','Reload'],['Host','Path','Open'],
 ['New tab','Save','Close','Return'],['Search','Source','Hours'],
 ['Source','Date','Confirm'],['Pause','Inspect','Verify'],
 ['Address','Password','Recovery','Protect'],['Recipient','Reply','Review']
 ][i]
 return '<ol class="demoTrail" aria-label="Activity steps">'+labels.map((v,n)=>'<li '+(n<k?'class="finished"':n===k?'aria-current="step"':'')+'><b>'+(n<k?'✓':n+1)+'</b>'+v+'</li>').join('')+'</ol>'
}
function webScene(i,k,practice){
 if(!practice && typeof guidedScreen==="function")return guidedScreen(i,k)
 if(i>=8)return practice?mailLab(i):mailTour(i,k)
 return '<small>'+(practice?'Guided practice':'Interactive demo')+'</small>'+trail(i,k)+webContent(i,k,practice)
}
