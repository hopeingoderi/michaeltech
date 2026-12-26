const officeLab=(()=>{
const data=state.office??={best:Array(6).fill(0),done:[],notes:[],tried:[]}
const groups=[[0,3,'Document basics'],[3,6,'Formatting']]
const course=[
['An office suite is a collection of apps for everyday work. Each app gives you a different starting point for the same project.','A workshop needs an invitation, a budget and a welcome talk. Choose the tool that makes each job easiest.','In Microsoft Office look for Word, Excel and PowerPoint. In LibreOffice look for Writer, Calc and Impress. Check which file types your team can open before sharing.',
['Document','Spreadsheet','Slides'],
[['Write a one-page invitation to send to families.',0,'A document lets sentences flow onto the next line as you type.'],['Add the costs of printing and refreshments.',1,'A spreadsheet organises numbers in boxes called cells. A formula can update the total when a cost changes.'],['Show a welcome screen to the whole room.',2,'Slides show one idea at a time in a large format.']],
[['Which app could automatically update a total?','Slides','Spreadsheet',1,'A formula can recalculate the sum.'],['Which tool suits a two-page letter?','Document','Slides',0,'A word processor handles paragraphs and page breaks.'],['What is an office suite?','One saved letter','A group of work apps',1,'A suite brings related tools together.']]],
['A document is a file that holds text and, sometimes, pictures or tables. Its file name helps you find it later. Its title is what readers see on the page.','Start with a blank page. Give the file a useful name and write the first line of the invitation.','In a word processor choose File → New → Blank document. Use Save As to choose a folder and name. Some online editors save automatically. Check the save indicator before closing.',
['Blank document','Open existing','Save draft'],
[['Create a fresh page for the invitation.',0,'The blinking line in an editor marks where your typing will appear.'],['Name the file “Workshop invitation” without the quotation marks.','Workshop invitation','You can now recognise the file without opening it.'],['Type “Digital skills workshop” as the title.','Digital skills workshop','Your title appears on the page. The file name above it stays the same.'],['Save the draft in this simulation.',2,'In a real app, reopen your file from its folder to check your work.']],
[['Where does typed text appear?','At the insertion point','In the file name only',0,'The insertion point marks the typing position.'],['Which file is easiest to find next month?','Untitled 4','Workshop invitation',1,'A descriptive name tells you what is inside.'],['How can you check a saved copy?','Reopen it','Change the title colour',0,'Reopening confirms the location and contents.']]],
['Editing means changing something you have already written. Undo reverses the latest change. Redo puts an undone change back.','The workshop has moved to Saturday. Correct Friday, then practise recovering a line you remove by accident.','Select only the words that need changing. Type to replace them. In many Windows editors Ctrl + Z undoes a change. On a Mac use Command + Z. Check the Edit menu for Redo.',
['Delete line','Undo','Redo'],
[['Replace the highlighted day with “Saturday”.','Saturday','The time stays in place because you changed only the day.'],['Try deleting the date line so you can recover it.',0,'The day and time disappeared together. You can bring them back.'],['Restore the missing line.',1,'Undo restored Saturday, keeping your earlier correction.'],['Try Redo to see which action it repeats.',2,'Redo repeated the deletion. One more Undo will leave the invitation ready.'],['Recover the correct day and time again.',1,'You restored the line without having to type it again.']],
[['What does Undo reverse first?','The latest change','The first change',0,'Undo works backwards.'],['How do you repeat a change just undone?','Save','Redo',1,'Redo moves forward through undone changes.'],['Only the day is wrong. What should you select?','The whole line','The day',1,'A small selection protects the rest of the line.']]],
['A style is a named set of formatting choices. A title names the whole document. A heading marks the start of a section.','Help readers scan the invitation. The highlighted line shows where your next style will apply.','Click in a paragraph and open the Styles menu. Use Heading 1 for main sections and Heading 2 for their subsections. Built-in headings also help people navigate with a screen reader.',
['Normal','Heading 1','Title'],
[['Give the workshop name the main title style.',2,'The largest line identifies the whole invitation.'],['Turn “When and where” into a section heading.',1,'This tells readers what the details below describe.'],['Return the oversized date to ordinary body text.',0,'Normal text keeps details easy to read without competing with headings.']],
[['Which style names a main section?','Heading 1','Normal',0,'Headings mark structure.'],['How should an ordinary sentence look?','Title','Normal',1,'Use body text for details.'],['Which supports navigation?','Bigger letters alone','A built-in heading',1,'A heading carries meaning as well as appearance.']]],
['A paragraph is a block of text that ends when you press Enter. Alignment controls where its lines sit. Spacing controls the gaps within or between paragraphs.','Centre the title, then make the invitation easier to read by giving the body a steady left edge and room to breathe.','Click inside the paragraph. Find Alignment and Line spacing in the paragraph tools. Let long lines wrap by themselves. Use spacing after a paragraph for a consistent gap.',
['Align left','Centre','1.5 lines','Space after'],
[['Place the title in the middle of the page.',1,'Centring makes the short title stand out.'],['Give the body a consistent left edge.',0,'Readers can find the start of each line in the same place.'],['Increase the distance between lines in the body.',2,'Line spacing changes the distance within the paragraph.'],['Add a gap before the next paragraph.',3,'Space after separates the two ideas without empty lines.']],
[['What starts a new paragraph?','Enter','Space',0,'Space separates words. Enter starts a paragraph.'],['What changes gaps within a paragraph?','Alignment','Line spacing',1,'Line spacing moves lines apart.'],['What keeps each English body line starting at the same edge?','Centre','Align left',1,'Left alignment gives a steady starting point.']]],
['A list separates items so readers can check them one at a time. Bullets mark items in any order. Numbers show a sequence. Indenting moves an item inward under a parent item.','Finish the invitation with a packing list. Show that the charger belongs with the laptop, then check the order of the arrival instructions.','Select the lines and choose Bullets or Numbering. Use Increase indent to nest an item and Decrease indent to bring it back. In many editors pressing Enter twice ends a list.',
['Bullets','Numbering','Increase indent','Decrease indent'],
[['Mark the things to bring. Any order is fine.',0,'Each object now has a separate marker.'],['Move the charger one level under Laptop.',2,'The inset shows the charger goes with the laptop.'],['Bring Notebook back to the main level.',3,'Notebook is a separate item, just like Laptop.'],['Show which arrival step comes first.',1,'The invitation is ready. Readers can see what to bring and what to do first.']],
[['Which list suits instructions in order?','Numbered','Bulleted',0,'Numbers show sequence.'],['How do you show a detail belongs under an item?','Centre it','Increase indent',1,'The inward position shows the relationship.'],['Which tool returns a nested item to the main level?','Decrease indent','Numbering',0,'Decrease indent moves the item back out.']]]
]
course.push(
['A caption is a visible line explaining a picture. Alternative text, or alt text, describes its useful information to someone who cannot see it.',
'Help a first-time visitor recognise the workshop entrance. Add a picture, a caption and a description.',
'In Word, use Insert → Pictures. Select the picture and look for Insert Caption under References. Use the picture’s context menu to edit alt text. Keep directions in the main text too.',
['Insert picture','Add caption','Add alt text'],
[['Add the drawing of the entrance.',0,'The drawing shows a blue door beside a tree.'],['Place a short explanation below the drawing.',1,'The caption identifies the entrance for anyone reading the page.'],['Describe how to recognise the door for someone using a screen reader.',2,'The description names the door colour and landmark. The review box shows the text a screen reader can announce.']],
[['Which text appears under the image?','Caption','File name',0,'A caption gives visible context.'],['Which description helps a visitor?','Picture 03','Blue door beside the tree',1,'The colour and landmark help identify the door.'],['Where should essential directions appear?','Only inside the image','In the main text too',1,'Everyone should be able to read the directions.']]],
['A table organises information in rows across the page and columns down it. Each box is called a cell.',
'Turn two workshop activities into a timetable. Read across one row to find when an activity begins.',
'In Word choose Insert → Table. Count the heading row too. Press Tab to move to the next cell and Shift+Tab to move back. In the final cell, Tab can add a row.',
['Insert 2 × 3 table','Mark header row','Fill timetable','Stripe rows'],
[['Create two columns and three rows, including the top row.',0,'Six empty cells give us space for two labels and two activities.'],['Label the first row so readers know what each column means.',1,'Time and Activity are now column headings.'],['Put each time beside its activity.',2,'Read across from 10.30 to find typing practice.'],['Shade alternate rows to help readers follow a line.',3,'The shading separates the activities. The labels still work without colour.']],
[['How many cells are in two columns and three rows?','Six','Five',0,'Each of three rows has two cells.'],['Which row explains the columns?','Last row','Header row',1,'The headings give meaning to the cells beneath.'],['What starts at 10.30?','Typing practice','Welcome',0,'Read across the second activity row.']]],
['A header is an area at the top of a page. A footer sits at the bottom. Both can repeat across pages. A page number changes automatically as pages move.',
'Keep a two-page handout in order, even if someone drops the printed sheets.',
'In Word, double-click the top or bottom margin. Use Insert → Page Number to add an automatic number. Press Esc to return to the main text.',
['Add header','Add footer','Number pages','Hide first header'],
[['Put the academy name at the top of both pages.',0,'Both pages now identify the academy.'],['Add the workshop name at the bottom of each sheet.',1,'The footer repeats the event name.'],['Give each sheet its own automatic number.',2,'Page 1 and page 2 have different numbers in the same position.'],['Keep the cover uncluttered by removing only its top label in this example.',3,'The second page keeps its header. Both footers remain in this simulation. In Word, Different First Page also creates a separate first-page footer.']],
[['Where is a footer?','Bottom margin','Top margin',0,'Footer means the bottom area.'],['What keeps numbering correct after inserting a page?','Typing each number','Automatic page numbers',1,'Automatic fields follow page order.'],['Which text belongs in a repeating header?','A single answer','The organisation name',1,'A repeated name identifies loose sheets.']]],
['Proofreading means checking that your words say what you intended. An accessibility check looks for barriers that could make the document difficult to read or navigate.',
'Repair a spelling mistake, a grammar mistake and a link that gives no clue about its destination.',
'In Word, try F7 for spelling and grammar. Review each suggestion in context. Look under Review for Check Accessibility. Read the text yourself and verify names, dates and times.',
['Check text','Use “workshop”','Use “starts”','Name the link'],
[['Find the words that need attention.',0,'The dotted marks show a spelling problem and a verb that does not agree with its subject.'],['Correct the missing letter in “workshp”.',1,'Workshop is now spelled correctly. The sentence still needs a verb change.'],['Choose the verb for one workshop.',2,'One workshop starts. Two workshops start.'],['Replace “Click here” with words describing the destination.',3,'A reader can now understand the link even when hearing it on its own. The sample link is a preview.']],
[['Which sentence is correct?','The class starts at ten.','The class start at ten.',0,'One class takes starts.'],['Which link has a clear purpose?','More','Read workshop directions',1,'The second label describes the destination.'],['Can a spelling checker confirm the correct meeting time?','Yes','No',1,'Check the time against the original booking.']]],
['A PDF is a file designed to keep a page’s layout consistent when shared. Keep the original document so you can make changes later.',
'Prepare a copy of the invitation to share. Check the time, room and page edges before sending it.',
'In Word, use File → Save As or Export and choose PDF. Keep accessibility tags when available. Reopen the PDF and check the pages. Ctrl+P opens printing in many desktop apps.',
['Preview page','Choose PDF','Check copy'],
[['Inspect how the invitation will look on one page.',0,'Check Saturday, 10 am and Room 2. Make sure the last line fits.'],['Choose the format for the shared copy.',1,'The proposed file name ends in .pdf. The editable original remains available.'],['Compare the sample copy with the original details.',2,'The date, time and room match. No file has been saved yet. To make a real copy, open the print dialog below and choose Save as PDF if available.']],
[['Which file should you keep for editing?','The original document','Only the PDF',0,'The original makes future changes easier.'],['What should you check before sharing?','Only the file icon','The content and page layout',1,'Open the copy and examine its pages.'],['Which extension indicates a PDF?','.pdf','.docx',0,'The PDF copy uses .pdf.']]])
for(const [def,goal,hint,steps,questions] of [...sheets30.units,...studio.units]){
 course.push([def,goal,hint,[],steps,questions.map(q=>{const a=q.split('|');a[3]=Number(a[3]);return a})])
}
groups.push([11,15,'Spreadsheet basics'],[15,20,'Analyse a budget'])
groups.push([20,25,'Presentations'],[25,29,'Teamwork'],[29,30,'Final report'])
while(data.best.length<course.length)data.best.push(0)
groups.push([6,9,'Illustrate and organise'],[9,11,'Review and share'])
groups.sort((a,b)=>a[0]-b[0])
let id=-1,tab=0,n=0,score=0,answered=false
const count=course.length,total=()=>data.best.filter(x=>x===3).length,status=i=>data.best[i]===3?'Passed':data.done[i]?'Quiz ready':'Start'
const turn=i=>'<div class="row turn webTurn"><a href="#'+(i?'office'+(i-1):'level2')+'">← '+(i?'Previous lesson':'All lessons')+'</a><a href="#'+(i<count-1?'office'+(i+1):'level2')+'">'+(i<count-1?'Next lesson':'Course overview')+' →</a></div>'
const progress=i=>'<strong>'+total()+' / 30</strong> lessons passed<progress aria-label="Lessons passed" max="30" value="'+total()+'"></progress><div class="checks">✓ Lesson opened<br>'+(data.done[i]?'✓':'○')+' Guided practice<br>Quiz · '+(data.tried[i]?'Best '+data.best[i]+'/3':'No attempt')+'</div><a href="#dashboard">View dashboard →</a>'
const card=()=>'<a class="officeEntry" href="#level2"><b>03 · Office Productivity</b>Office Productivity · '+total()+' of 30 passed →</a>'
const overview=()=>'<small>Level 03 · Office Productivity</small><h1>Office Productivity</h1><p>Create an invitation (01–11), build a budget (12–20) and present a proposal with your team (21–30). Each exercise opens with a sample, so you can start anywhere. Your scores and notes stay in this browser.</p>'+course.map((c,i)=>'<a class="officeEntry" href="#office'+i+'"><b>'+String(i+1).padStart(2,'0')+'　'+lessons[2][i]+'</b>'+status(i)+' →</a>').join('')+'<a href="#courses">← All courses</a>'
function paper(i,k){
const row=(s,hot,style='')=>'<div class="'+(hot?'ofhot':'')+'" style="'+style+'">'+s+'</div>'
const body='Join us for a friendly introduction to computers. We will practise typing and saving a document together.'
let html=row('Digital skills workshop',i===3&&k===0||i===4&&!k,(i>=4||i===3&&k?'font-size:1.5em;font-weight:800;color:#1746ae;':'')+(i===4&&k||i===5?'text-align:center':''))
if(i===1)html=!k?'Choose a starting point':k===1?'▏':k<3?'<span id="olive">▏</span>':html
else{
if(i===5)html+=row(body,false,'line-height:1.5;margin-bottom:24px');if(i===4)html+=row(body,k>0&&k<4,'text-align:'+(k<2?'center':'left')+';line-height:'+(k<3?1.12:1.5)+';margin-bottom:'+(k<4?0:24)+'px')
if(i>=3)html+=row('When and where',i===3&&k===1,i>3||k>=2?'font-weight:bold;color:#116959':'')
if(i===2&&[2,4].includes(k))html+='<div class="gone26">Date line removed</div>';if(i!==2||![2,4].includes(k))html+=row((i===2&&!k?'<mark id="olive">Friday</mark>':'Saturday')+' · 10 am · Room 2',i===3&&k===2||i===2&&[1,3].includes(k),i===3&&k<3?'font-weight:bold;font-size:1.4em':'')
if(i===5){
const item=(name,indent,hot)=>row((k?(indent?'◦ ':'• '):'')+name,hot,'padding-left:'+(indent?32:0)+'px')
html+='<b>Bring along</b>'+row(item('Laptop',false,false)+item('Charger',k>=2,k===1)+item('Notebook',k<3,k===2),!k)+'<b>On arrival</b>'+row((k>=4?'1. ':'')+'Sign in<br>'+(k>=4?'2. ':'')+'Find a seat',k===3)
}
}
return '<div class="opaper">'+html+'</div>'
}
const button=(t,code)=>'<button type="button" onclick="officeLab.'+code+'">'+t+'</button>'
let hold=false,compare=false,costs=['12','8']
const keys=[[],['','','Ctrl+S'],['','Ctrl+Z','Ctrl+Y'],['Ctrl+Shift+N','Ctrl+Alt+1'],['Ctrl+L','Ctrl+E','Ctrl+5'],['Ctrl+Shift+L']]
const names=['Word','Excel','PowerPoint']
const daily=[
'Planning a family trip? Write the itinerary in Word, track ticket prices in Excel and share photos in PowerPoint.',
'For a job application, name the file Cover letter – Receptionist. The greeting belongs inside the document. In Word, Ctrl+S saves your changes.',
'Imagine removing an appointment from a letter by mistake. Undo brings it back. Redo repeats the removal. Check the day before sending.',
'For meeting minutes, use Title for the meeting name and Heading 1 for each topic. In Word, open View → Navigation Pane to jump between headings.',
'On a CV, centre your name and left-align the work history. Use paragraph spacing to separate jobs so a reader can find each employer quickly.',
'For a shopping list, use bullets. For a recipe, number the steps. In Word, use Tab at the start of a list item to move it down a level and Shift+Tab to bring it back.'
]
course[0][3]=names
course[1][4][0][2]='A blank page opened. The vertical mark shows where your first letters will appear.'
course[1][4][3][2]='The simulated draft is saved. The file bar now shows its status.'
course[5][4][0][2]='Each item has a bullet. Notebook is still indented, so we will adjust the levels next.'
course[5][4][1][2]='Charger now sits under Laptop. Notebook still needs to move back to the main level.'
course[0][4][1][2]='Excel adds the two costs using =SUM(B2:B3). Change a cost below to see the total update.'
course[2][4][1][2]='You deleted the whole date line. Only the title remains.'
course[2][4][3][2]='Redo repeated the deletion. The date line is gone again.'
course[3][4][1][2]='“When and where” is now a section heading. It also appears in the document outline.'
function costTotal(){return costs.every(x=>x!==''&&+x>=0&&+x<=9999&&Number.isInteger(Math.round(+x*1e8)/1e6))?costs.reduce((a,x)=>a+Number(x),0).toFixed(2):'Enter both costs (0–9999)'}
function budget(){
return '<div class="budget"><b>Excel · Workshop costs (CHF)</b><table><tr><th></th><th>A</th><th>B</th></tr><tr><td>1</td><td>Item</td><td>Cost</td></tr>'+['Printing','Tea'].map((v,i)=>'<tr><td>'+(i+2)+'</td><td>'+v+'</td><td><input aria-label="'+v+' cost" type="number" min="0" max="9999" step=".01" value="'+costs[i]+'" oninput="officeLab.sum()"></td></tr>').join('')+'<tr><td>4</td><td>=SUM(B2:B3)</td><td><output>'+costTotal()+'</output></td></tr></table></div>'
}
function sum(){
let inputs=[...document.querySelectorAll('.budget input')]
costs=inputs.map(x=>x.value);document.querySelector('.budget output').textContent=inputs.every(x=>x.value&&x.validity.valid)?inputs.reduce((a,x)=>a+x.valueAsNumber,0).toFixed(2):'Enter both costs (0–9999)'
}
let exploring=-1
function apps28(){
 const [task,target,why]=course[0][4][n]
 const result=exploring===target
 const current=exploring>=0?exploring:tab?-1:target
 const captions=['Write an invitation','Calculate costs','Present a welcome']
 const examples=['<b>Invitation</b><br>Dear families,<br>Join us on Saturday.','Printing + tea<br><b>=SUM(B2:B3)</b>','<b>Welcome!</b><br>Digital skills workshop']
 const cards=names.map((name,j)=>'<button type="button" aria-label="'+name+'" aria-pressed="'+(current===j)+'" onclick="officeLab.openApp('+j+')"><strong>'+name+'</strong><span>'+examples[j]+'</span>'+captions[j]+'</button>').join('')
 const help=['Word gives you a page for a letter.','Excel uses cells and formulas to calculate totals.','PowerPoint displays slides for an audience.']
 const preview=exploring<0?'':[
 '<div class="opaper"><b>Word · Workshop invitation</b><p>Dear families,</p>Join us for a digital skills workshop on Saturday at 10 am in Room 2.<p>Warm wishes,<br>The academy team</p></div>',
 budget(),
 '<div class="slide28">DIGITAL SKILLS WORKSHOP<h2>Welcome!</h2>Saturday · 10 am · Room 2</div>'
 ][exploring]
 return '<div class="obar">Microsoft 365 · Simulation　/　'+(tab?'Practice':'Walkthrough')+'</div><div class="oin"><small>Step '+(n+1)+' of 3</small><h3>'+task+'</h3><div class="apps28">'+cards+'</div><div id="ofb" role="status">'+(exploring<0?(tab?'Choose the app that fits the task.':'Open '+names[target]+' to see how it handles this task.'):result?names[target]+' ✓ · '+why:help[exploring]+' '+(tab?'Try another app for this task.':'For this task, open '+names[target]+'.'))+'</div></div>'+preview+
 '<div class="oin">'+(result?'<span class="advance">'+button(n<2?'Continue →':tab?'Take the quiz →':'Practise independently →',n<2?'advance()':'go('+(tab+1)+')')+'</span>'+button('Back to choices','openApp(-1)'):'')+button('Restart '+(tab?'practice':'walkthrough'),'go('+tab+')')+'<p>'+daily[0]+'</p></div>'
}
function openApp(j){
 hold=false;exploring=j
 if(j===course[0][4][n][1])pick(j)
 else {hold=false;redraw()}
}
keys.push([],[],[],['F7'],[])
daily.push('For a community event, include the entrance picture together with written directions.','Use a table for a weekly shift plan. Keep each person’s name beside the correct date.','Number a multi-page CV so the recruiter can put the pages back in order.','Read a job application aloud. Check the company name against the vacancy before sending.','Keep the editable CV and send a checked PDF copy when requested.')
function sample29(i,k){
const title='<b>Digital skills workshop</b>',date='Saturday · 10 am · Room 2'
let b=title
if(i===6)b+='<p>Enter through the blue door beside the tree.</p>'+(k?'<svg role="img" aria-label="Blue entrance door beside a tree" viewBox="0 0 360 125"><rect width="360" height="125" fill="#ddf0ff"/><path fill="#9dc9ad" d="M0 102H360V125H0Z"/><path fill="#fff" d="M65 102V32H235V102Z"/><path fill="#213e67" d="M50 35L90 8H210L250 35Z"/><path fill="#255ed4" d="M142 102V48H179V102Z"/><circle fill="white" cx="171" cy="77" r="3"/><path stroke="#75523b" stroke-width="9" d="M272 105V51"/><circle cx="272" cy="47" r="34" fill="#207960"/></svg>':'<div class="blank29">Picture space</div>')+(k>=2?'<em>Figure 1 · Workshop entrance</em>':'')+(k>=3?'<aside>Alt text · Blue entrance door to the left of a tree.</aside>':'')
if(i===7)b+=!k?'<p>10.00 Welcome<br>10.30 Typing practice</p>':'<table class="grid29">'+[['Time','Activity'],['10.00','Welcome'],['10.30','Typing practice']].map((r,j)=>'<tr class="'+(k===4&&j===2?'stripe29':'')+'">'+r.map(v=>!j&&k>=2?'<th scope="col">'+v+'</th>':'<td>'+(k>=3?v:'&nbsp;')+'</td>').join('')+'</tr>').join('')+'</table>'
if(i===8)return '<div class="pair29">'+[1,2].map(p=>'<div><div>'+(k&&!(k===4&&p===1)?'MichaelTech Academy':'')+'</div><strong>'+(p===1?'Welcome':'Timetable')+'</strong><p>'+(p===1?date:'10.30 · Typing practice')+'</p><div>'+(k>=2?'Digital skills workshop':'')+(k>=3?' · '+p:'')+'</div></div>').join('')+'</div>'
if(i===9)b+='<p>The '+(k>=2?'workshop':k?'<u>workshp</u>':'workshp')+' '+(k>=3?'starts':k?'<u>start</u>':'start')+' at 10 am.</p><span style="color:#1853b8;text-decoration:underline">'+(k===4?'Read workshop directions':'Click here')+'</span>'
if(i===10)b='<aside>'+['Original · Invitation.docx','Print preview · 1 page','Proposed copy · Invitation.pdf','Checked · Invitation.pdf'][k]+'</aside><div class="print29">'+title+'<p>'+date+'</p><p>Enter through the blue door beside the tree.</p><p>10.00 · Welcome<br>10.30 · Typing practice</p>Bring a laptop, charger and notebook.</div>'+(k===3?'<button type="button" onclick="window.print()">Open print dialog</button>':'')
return '<div class="opaper sample29">'+b+'</div>'
}
function lab(){
if(id>=20&&tab!==2)return studio.show()
if(id>=11&&tab!==2)return sheets30.show()
if(!id&&tab!==2)return apps28()
let [def,goal,tip,tools,steps,quiz]=course[id]
if(tab===2){
if(n===3)return '<h3>'+score+'/3 · '+(score===3?'Lesson passed!':'Take another look at the explanations.')+'</h3>'+button('Try again','go(2)')
let q=quiz[n]
return '<small>Question '+(n+1)+' of 3</small><h3>'+q[0]+'</h3>'+q.slice(1,3).map((x,j)=>button(x,'pick('+j+')')).join('')+'<div id="ofb" role="status"></div>'
}
let [task,target,why]=steps[n],typing=typeof target==='string',last=n===steps.length-1,k=n+Number(hold&&!compare)
let cmd=typing?(id===2?'Replace Friday with Saturday':n===1?'Set file name':'Insert title'):tools[target]
let label=typing?(id===2?'Replace day':n===1?'Set file name':'Insert title'):cmd
let controls=typing?'<form onsubmit="officeLab.pick(this.elements[0].value);return false"><input aria-label="'+(id===2?'Day':n===1?'File name':'Title')+'" maxlength="45" autocomplete="off" value="'+(tab?'':target)+'"><button>'+label+'</button></form>':tools.map((x,j)=>'<button '+(!tab&&target===j?'class="suggest" ':'')+'onclick="officeLab.pick('+j+')">'+(tab?'Choose '+x:x)+(keys[id][j]?'<kbd>'+keys[id][j]+'</kbd>':'')+'</button>').join('')
let doc=id>=6?sample29(id,k):paper(id,k)
if(hold&&!compare)doc=doc.replaceAll('ofhot','')

if(id===3&&k>=2)doc+='<div class="outline26">Document outline　›　When and where</div>'
return '<div class="obar">'+(id?'Word':'Microsoft 365')+' · Simulation　 /　 '+(tab?'Practice':'Walkthrough')+'</div><div class="oin"><small>Step '+(n+1)+' of '+steps.length+(hold?' · '+(compare?'Before':'Result'):'')+'</small><h3>'+(hold?(compare?'Before this action':cmd+' ✓'):task)+'</h3>'+
(hold?'':controls)+'<div id="ofb" role="status">'+(hold?(compare?task:why):typing?'The page changes when you choose “'+label+'”.':tab?'Which command fits? Only the correct choice changes the sample.':keys[id][target]?'Select '+cmd+' or focus this panel and press '+keys[id][target]+'.':'Select '+cmd+' to see the result.')+'</div>'+
(hold?button(compare?'Show result':'Compare before','swap()')+(compare?'':'<span class="advance">'+button(last?(tab?'Take the quiz →':'Practise independently →'):'Continue →',last?'go('+(tab+1)+')':'advance()')+'</span>'):'')+'</div>'+
(id===1?'<div class="ofile">'+(k===1?'<span id="olive">Untitled</span>':k?'Workshop invitation':'New file')+(k===4?' · Saved in simulation':'')+'</div>':'')+doc+
'<div class="oin"><b>Everyday use</b><p>'+daily[id]+'</p>'+button('Restart '+(tab?'practice':'walkthrough'),'go('+tab+')')+'</div>'
}
function advance(){exploring=-1;hold=compare=false;next()}
function swap(){compare=!compare;redraw()}
document.addEventListener('keydown',e=>{
if(id>=11||!id||!e.target.closest?.('.olab')||(!e.ctrlKey&&e.key!=='F7')||hold||tab===2||id<0||e.repeat||typeof course[id][4][n][1]==='string')return
const key=e.key==='F7'?'F7':'Ctrl+'+(e.altKey?'Alt+':'')+(e.shiftKey?'Shift+':'')+e.key.toUpperCase()
const j=keys[id].indexOf(key)
if(j>=0){e.preventDefault();pick(j)}
})
function playground(){
return '<details class="free26"><summary>Try it freely · Edit a Word-style notice</summary><p>Change the meeting time, select a line and try a tool. Use Ctrl+Z to undo or Ctrl+Y to redo while the editor has focus. Your sample stays here until you leave this view.</p><div class="toolbar26">'+['Undo','Redo','Bold','Italic','Underline','Align left','Centre','Heading 1','Normal'].map((t,i)=>button(t,'edit('+i+')')).join('')+'</div><div class="opaper">'+['Team meeting','Monday at 9 am','Please bring your weekly report.'].map((s,i)=>'<input aria-label="Notice line '+(i+1)+'" value="'+s+'" onfocus="officeLab.selectLine('+i+')" oninput="officeLab.record()">').join('')+'</div><div role="status">Line 1 selected</div></details>'
}
let history26=[],pos=0,line=0
const fields=()=>[...document.querySelectorAll('.free26 input')]
function selectLine(i){
line=i
fields().forEach((x,j)=>x.classList.toggle('chosen',i===j))
document.querySelector('.free26 [role=status]').textContent='Line '+(i+1)+' selected'
}
function snapshot(){return fields().map(x=>[x.value,x.style.cssText])}
function record(){
history26.splice(++pos,Infinity,snapshot())
}
function edit(j){
let x=fields()[line],s=x.style
if(j<2){
let p=pos+(j?1:-1)
if(!history26[p]){document.querySelector('.free26 [role=status]').textContent='Nothing to '+(j?'redo':'undo');return}
pos=p
history26[p].forEach(([v,c],i)=>{fields()[i].value=v;fields()[i].style.cssText=c})
}else{
if(j===2)s.fontWeight=s.fontWeight==='700'?'400':'700'
if(j===3)s.fontStyle=s.fontStyle==='italic'?'normal':'italic'
if(j===4)s.textDecorationLine=s.textDecorationLine==='underline'?'none':'underline'
if(j===5||j===6)s.textAlign=j===5?'left':'center'
if(j===7)s.cssText='font-size:1.3em;font-weight:700;color:#1958ba'
if(j===8)s.cssText=''
record()
}
selectLine(line)
document.querySelector('.free26 [role=status]').textContent=(j<2?(j?'Redone':'Undone'):'Updated line '+(line+1))+' · Change '+pos+' of '+(history26.length-1)
}
document.addEventListener('toggle',e=>{if(e.target.matches?.('.free26')&&e.target.open&&!history26.length){history26=[snapshot()];selectLine(0)}},true)
document.addEventListener('keydown',e=>{
if(!e.target.closest?.('.free26')||!e.ctrlKey)return
let j=['z','y','b','i','u','l','e','alt1','shiftn'].indexOf((e.altKey?'alt':e.shiftKey?'shift':'')+e.key.toLowerCase())
if(j>=0){e.preventDefault();edit(j)}
})
function page(i){
history26=[];pos=line=0;if(id!==i||answered){if(i>=20)studio.reset(i,0);else if(i>=11)sheets30.reset(i,0);exploring=-1;costs=['12','8'];hold=compare=false;id=i;tab=n=score=0;answered=false}
let c=course[i]
return workspace(i,'<div class=window><small>Office Productivity · Lesson '+String(i+1).padStart(2,'0')+'</small><h1>'+lessons[2][i]+'</h1><p>'+c[0]+'</p><div class="steps">'+['Learn','Practise','Quiz'].map((x,j)=>'<button class="'+(tab===j?'':'soft')+'" aria-pressed="'+(tab===j)+'" '+(tab===j||j===2&&!data.done[i]?'disabled':'')+' onclick="officeLab.go('+j+')">'+x+'</button>').join('')+'</div>'+(tab===0?'<p>'+c[1]+'</p>':'')+'<div class="olab" tabindex="0">'+lab()+'</div>'+(i<6?playground():'')+'<details class="lessonHint"><summary>Show a hint · In your own app</summary><p>'+c[2]+'</p></details>'+(data.done[i]?'':'<p>Finish Practise to unlock the quiz. This simulation creates no real files.</p>')+'</div>','office')
}
function redraw(){
let box=document.querySelector('.olab')
box.innerHTML=lab()
box.focus({preventScroll:true})
if(box.getBoundingClientRect().top<0)box.scrollIntoView()
document.querySelector('#statusBox').innerHTML=progress(id)
}
function go(t){if(id>=20)studio.reset(id,t);else if(id>=11)sheets30.reset(id,t);exploring=-1;costs=['12','8'];hold=compare=false;tab=t;n=score=0;answered=false;render();document.querySelector('.olab').focus({preventScroll:true})}
function next(){n++;answered=false;redraw()}
function pick(v){
const fb=document.querySelector('#ofb')
if(tab===2){
if(answered)return
answered=true;document.querySelectorAll('.olab button').forEach(b=>b.disabled=true)
let q=course[id][5][n],ok=v===q[3]
if(ok)score++
if(n===2){data.tried[id]=true;data.best[id]=Math.max(data.best[id],score);save();document.querySelector('#statusBox').innerHTML=progress(id);if(data.best[id]===3){const badge=document.querySelector('#path'+id+' b');badge.textContent='✓';badge.setAttribute('aria-label','Passed')}}
fb.innerHTML=(ok?'Correct. ':'The answer is '+q[q[3]+1]+'. ')+q[4]+'<br>'+button(n===2?'See score':'Next question','next()')
return
}
if(hold)return;let steps=course[id][4],target=steps[n][1]
if(String(v).trim()!==String(target)){fb.className='warn';fb.textContent=(typeof target==='string'?'Text not applied. ':course[id][3][v]+' does not match this task. Nothing changed. ')+(typeof target==='string'?'Match the spelling and capital letters in “'+target+'”.':'Look for '+course[id][3][target]+'.');return}
hold=true
if(tab===1&&n===steps.length-1){data.done[id]=true;save();document.querySelector('.core .steps button:last-child').disabled=false;document.querySelector('.lessonHint + p')?.remove()}
redraw()
}
function finishSheet(){
 data.done[id]=true;save()
 document.querySelector('.core .steps button:last-child').disabled=false
 document.querySelector('.lessonHint + p')?.remove()
 document.querySelector('#statusBox').innerHTML=progress(id)
}
return {finishSheet,openApp,sum,edit,record,selectLine,advance,swap,data,count,groups,progress,status,turn,page,overview,card,pick,go,next}
})()
