const transferLab=(()=>{
const content=[
 ['Download a document','A download saves a copy of a file from the internet onto your device. The original stays on the website.','Save the class worksheet and find it again.','From website to laptop','Look for the downward arrow. After saving, open Downloads and compare the name with the worksheet on the class page.','If your browser only shows a preview, look for the download arrow in the viewer. A browser can ask where to save the file or use its usual folder. On a phone, look in the Files app or your browser’s downloads.',
 [['Which direction does a download go?','From your device to a website','From a website to your device','Between two folders on your laptop',1,'The copy travels to your device.'],
 ['A PDF is open in a browser tab. How can you check that you have a saved copy?','Look for the file in the chosen folder','Read the first page','Zoom in',0,'A preview alone does not confirm that you saved the file.'],
 ['Your browser asks where to save a worksheet. What helps you find it later?','Close the window','Download it several times','Check the folder and filename before saving',2,'Remember both the location and the name.']]],
 ['Upload a document','An upload sends a copy of a file from your device to an online service. The file on your device stays where it was.','Choose the completed worksheet and confirm its submission.','From laptop to class portal','Choose Worksheet-final.pdf. Check both pages before sending. On this portal, selecting a file and submitting it are separate steps.','Some websites upload a file as soon as you select it. Check the destination first. If a file is too large, check the size limit and ask which formats are accepted. Keep the original when making a smaller copy.',
 [['Which task is an upload?','Sending your PDF to a class portal','Reading a webpage','Saving a timetable from a website',0,'The file goes from your device to an online service.'],
 ['Two files have similar names. How can you choose confidently?','Pick the larger one','Use the first one','Preview the contents and check the name',2,'A filename alone can be misleading.'],
 ['The class portal says “Ready to submit”. What comes next?','Delete your copy','Review the file, select Submit and look for confirmation','Leave the page',1,'This portal requires a final submission. Check the receipt before leaving.']]]
]
content.forEach(([title,definition,goal,demo,hint,extra,quiz],n)=>{
 const i=12+n
 webGoals[i]=goal;webDemos[i]=demo
 webUnits[i]=[definition,title,'','', '',[],[],extra,hint,quiz]
})
while(webState.best.length<webUnits.length)webState.best.push(0)
const stages=[
 [['Check the source','Your teacher shared the class portal. Look for Worksheet.pdf under Class materials.','Open class materials'],
 ['Choose Download','The preview lets you read the worksheet. The downward arrow saves a copy.','Download PDF'],
 ['Choose a folder','This browser asks where to save the file. Keep the name Worksheet.pdf and use Downloads.','Save to Downloads'],
 ['Find your copy','The website still has the original. Open the Downloads folder on your laptop to find your copy.','Open Downloads'],
 ['Check the document','Open Worksheet.pdf from Downloads. You can now find the worksheet even after closing the website.','Open Worksheet.pdf']],
 [['Check the destination','You filled in the worksheet and saved it as Worksheet-final.pdf. Your teacher wants that copy in Tuesday class.','Open Tuesday class'],
 ['Open the file picker','Choose file opens a window where you can look through the files on your laptop.','Choose file'],
 ['Select the finished PDF','Read the filenames. The finished copy has “final” in its name. You will check the pages next.','Worksheet-final.pdf'],
 ['Check before sending','Check the name, both pages and the class. Submit sends the copy to your teacher.','Submit worksheet'],
 ['Check the receipt','Look for the submitted filename and a confirmation. You can keep this receipt for your records.','View receipt']]
]
const icon=(path)=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`
const down=icon('M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'),up=icon('M12 15V3m-5 5 5-5 5 5M4 16v5h16v-5')
const folder=icon('M2 6h7l2 2h11v12H2z'),doc=icon('M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h4')
function definition(i){return `<div class="meaning atlasMeaning"><span>${i===12?down:up}</span><div><strong>What is ${i===12?'a download':'an upload'}?</strong><p>${content[i-12][1]}</p></div></div>`}
let mode=0,task=0,k=0,timer,choice=-1
function stop(){clearTimeout(timer);timer=null}
function view(i,j){
 stop();mode=j;task=i-12;k=0;choice=-1
 return '<section class="trLab" id="trLab" aria-label="File transfer simulation">'+draw()+'</section><details><summary>What if my screen looks different?</summary><p>'+content[task][5]+'</p></details>'
}
const files=['Worksheet.pdf','Worksheet-final.pdf','Class-photo.jpg']
function picture(){
 const moved=k>=(task?4:3)
 return `<div class="trDiagram ${task?'toWeb':''} ${moved?'arrived':''}" aria-label="${task?'Upload from laptop to portal':'Download from portal to laptop'}">
 <div class="trEnd"><svg viewBox="0 0 112 74" aria-hidden="true"><rect x="12" y="6" width="88" height="62" rx="8" fill="#fff" stroke="#94b6ec" stroke-width="2"/><path d="M13 21h86" stroke="#bdd4f5" stroke-width="2"/><g fill="#6995dc"><circle cx="22" cy="14" r="2.4"/><circle cx="30" cy="14" r="2.4"/><circle cx="38" cy="14" r="2.4"/></g><path d="M32 51h45a10 10 0 0 0-3-20 18 18 0 0 0-34 5 9 9 0 0 0-8 15" fill="#3774db" transform="translate(0 5) scale(1 .94)"/></svg>Class portal</div>
 <div class="trTrack"><b>${task?'Upload':'Download'}</b><div><span>${doc}</span></div><small>${moved?'Copy saved':'PDF'}</small></div>
 <div class="trEnd"><svg viewBox="0 0 112 74" aria-hidden="true"><rect x="12" y="5" width="88" height="57" rx="6" fill="#143563"/><rect x="17" y="10" width="78" height="48" rx="2" fill="#d5f4ec"/><path d="M2 62h108l-7 7H9z" fill="#6687af"/><path d="M35 22h16l5 5h20v21H35z" fill="#e99e25"/><path d="M35 30h44l-3 18H35z" fill="#ffc553"/></svg>Your laptop</div></div>`
}
function draw(){
 const end=k===5,step=stages[task][k],m=mode
 const btn=(label,n=0,style='primary')=>`<button type="button" class="${style}" onclick="transferLab.act(${n})">${label}</button>`
 const go=(ico='')=>btn(ico+step[2])
 const pane=(title,body)=>`<div class="trPane"><div class="trTop">${title}<span>Practice only</span></div><div class="trBody">${body}</div></div>`
 const pdf=(name,info)=>`<div class="trFile"><span>PDF</span><div><b>${name}</b><div>${info}</div></div></div>`
 let ui=''
 if(end)ui=pane(task?'Submission receipt':'Downloads / Worksheet.pdf',pdf(files[task],task?'Tuesday class · Submission confirmed':'Saved on this laptop · 2 pages')+'<div class="trSuccess">✓ '+(task?'Your teacher has a copy. Your original is still on your laptop.':'You found the saved copy. Next, you can complete it and upload the finished version.')+'</div>')
 else if(k===0)ui=pane('school.example / Tuesday class','<div class="trCourse"><b>Computer skills</b><br>'+(task?'Assignment · Hand in your completed PDF':'Class materials · Get your worksheet')+'</div>'+go())
 else if(!task){
 if(k===1)ui=pane('Class materials / Preview',pdf(files[0],'2 pages · 180 KB')+go(down)+(m?btn('Read online',1,'soft'):''))
 if(k===2)ui=pane('Save as',pdf(files[0],'Save location · Downloads')+go(folder)+(m?btn('Cancel',1,'soft'):''))
 if(k===3)ui=pane('Download complete',pdf(files[0],'✓ Saved in Downloads')+go(folder)+(m?btn('Download again',1,'soft'):''))
 if(k===4)ui=pane('Your laptop / Downloads',go(doc)+(m?btn('Open Timetable.pdf',1,'soft'):''))
 }else{
 if(k===1)ui=pane('Tuesday class / Assignment','<div class="trDrop">'+up+'<b>Upload your worksheet</b><br>One PDF · Maximum 2 MB</div>'+go())
 if(k===2)ui=pane('Your laptop / Documents',(m?files.map((name,n)=>btn(doc+name,n,n===choice?'primary':'soft')).join(''):go(doc))+ (choice>=0?'<div class="trWarning">'+(choice===0?'Preview · Page 2 is blank. Choose your completed copy.':'Preview · This is a photograph. The class needs a PDF.')+'</div>':''))
 if(k===3)ui=pane('Tuesday class / Review',pdf(files[1],'226 KB · Ready to submit')+'<div class="trPages"><span>✓ Page 1 · Answers</span><span>✓ Page 2 · Reflection</span></div>'+go(up)+btn('Change file',3,'soft'))
 if(k===4)ui=pane('Tuesday class / Submitted',pdf(files[1],'✓ Received · 2 pages')+go())
 }
 return picture()+`<div class="trMeter">${stages[task].map((_,n)=>'<i class="'+(n<k?'filled':n===k?'active':'')+'"></i>').join('')}</div>
 <div class="trExplain" role="status"><small>${end?'Complete':(m?'Your turn':'Guided demo')+' · '+(k+1)+' / 5'}</small><h3 tabindex="-1">${end?(m?'You did it!':'Ready to try it yourself?'):step[0]}</h3>${end?'':'<p>'+step[1]+'</p>'}</div>${ui}
 <div id="trAdvice" role="status"></div><div class="trControls">${k?btn('← Back',5,'soft'):''}${!m&&!end?btn(timer?'Ⅱ Pause':'▶ Play demo',6,'soft'):''}${btn('↻ Restart',7,'soft')}${end?btn(m?'Start quiz →':'Practise →',8):''}</div>`
}
function paint(auto=false){
 const box=el('trLab');box.innerHTML=draw()
 const heading=box.querySelector('h3')
 if(!auto)heading.focus({preventScroll:true})
 if(box.getBoundingClientRect().top<0||box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'start'})
}
function play(){
 const box=el('trLab')
 timer=setTimeout(()=>{if(!box?.isConnected||document.hidden){stop();if(box?.isConnected)paint();return}
 k++;stop();if(k<5)play();paint(true)},6500)
}
function act(n){
 const playing=!!timer;stop()
 if(n===8){webTab(mode?2:1);return}
 if(n===6){if(!playing)play();paint();return}
 if(n===7)k=0
 else if(n===5)k=Math.max(0,k-1)
 else if(n===3)k=2
 else if(task&&mode&&k===2&&n!==1){choice=n;paint();return}
 else if(!task&&n===1){el('trAdvice').textContent=['','Reading online opens a preview. Use Download to keep a copy.','Cancel closes the save window. Choose Save to Downloads for this exercise.','The file is already saved. Check Downloads before making another copy.','That is the timetable. Look for Worksheet.pdf instead.'][k];return}
 else k++
 choice=-1
 if(k===5&&mode){webState.done[webLesson]=true;save();refreshDesk(webLesson,true);el('webQuiz').disabled=false}
 paint()
}
return {view,definition,act}
})()
