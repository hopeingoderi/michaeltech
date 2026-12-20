units.push(
['Your first look at Windows','Find Start and open a writing app.',
'Imagine arriving at a desk with a notebook and a calculator. Windows gives you a similar place on your screen. It is an operating system, the software that helps you use your computer and run other programs.',
['Desktop|The main work area you see after signing in is called the desktop. Your own background may look different.','Start|Look along the bottom for the Windows symbol. Select it once to see a menu of programs.','App|A program for a particular job is called an application, or app. We’ll use Notes to read a shopping list. On your computer you might use Notepad.'],
'Select Start, then choose Notes. This practice desktop stays inside the lesson. You can explore freely.',
'On a Windows computer, find the Windows key near the space bar. Press it once to see Start. Press Esc to close the menu.',
'If your Start button is in the middle instead of the corner, that is fine. Look for the symbol with four panes.',
'Show someone how to find a writing app using Start. You can also repeat the exercise below without opening the hint.',
[['What is Windows?','An operating system','A keyboard','A photo',0,'Windows helps run apps and manage the computer.'],['Where can you find your apps?','On the power cable','In the Start menu','Inside the mouse',1,'Start gives you a list of apps and ways to find them.'],['What would help you write a list?','A speaker','A power switch','A writing app',2,'A writing app lets you enter and edit words.']]],
['Find your way back','Recognise an icon and use the taskbar to bring a window back.',
'Imagine putting a book to one side while you make room on your desk. Minimising a window works like that. The app stays open, ready for you to return.',
['Icon|An icon is a small picture that represents something. Here, a sheet of paper stands for Notes.','Taskbar|The strip at the bottom of the desktop has buttons for apps. A line under a button in this exercise means that app is open.','Minimise|Select the short line at the top of a window to hide it. Select the app on the taskbar to bring it back.'],
'Select the Notes icon on the desktop. Choose the short line to minimise it. Bring Notes back using the bottom taskbar.',
'In this simulation one click opens an icon. Many Windows desktops use a double-click. Try opening an unused app and minimising it. Find its taskbar button to bring it back.',
'If a window disappears, pause and look for its name or picture along the bottom. The app may still be open.',
'Open Calculator, hide it and bring it back. Explain what the line under its taskbar button tells you.',
[['What is an icon?','A sound','A small picture for an item','A password',1,'An icon helps you recognise an item.'],['What does minimising do?','Hides the window while keeping the app open','Deletes a document','Shuts down Windows',0,'Your work stays in the open app.'],['How can you bring a minimised app back?','Unplug the computer','Turn off the screen','Choose its taskbar button',2,'The taskbar gives you a way back to open apps.']]],
['Work with two apps','Make a window larger, restore it, switch apps and close one.',
'You are checking a shopping list and want to see a total. You can keep your list open while using Calculator. Each app has its own area called a window.',
['Maximise|The square at the top makes a window fill the available space.','Restore|Two overlapping squares return the window to its previous size.','Switch|Choose another app on the taskbar to bring it to the front.','Close|The X closes a window. If you have made changes, save anything you want to keep before closing.'],
'Open Notes. Maximise it, restore its size and open Calculator from the taskbar. Switch back to Notes, then close Notes.',
'Try these movements in the practice desktop. Look at which app name appears at the top after each switch.',
'If the icon you want is covered, use the buttons along the bottom. You can always restart this activity.',
'With Calculator still open, open Notes again. Close Calculator and check that Notes is still available.',
[['Which control makes a window fill the work area?','Maximise','Minimise','Close',0,'The square enlarges the window.'],['You need another open app. What can you do?','Restart the computer','Select its taskbar button','Delete the first app',1,'Switching brings the other app forward.'],['What should you do before closing a letter you want to keep?','Turn off the screen','Hide the pointer','Save your changes',2,'Saving leaves a copy you can find later.']]])
const tasks=[
[['start','Select Start at the bottom.'],['menu0','Choose Notes from the menu.']],
[['icon0','Select the Notes picture on the desktop.'],['min0','Choose the short line (−) above the shopping list.'],['bar0','Choose Notes on the bottom taskbar.']],
[['icon0','Open Notes using the desktop icon.'],['max0','Choose the square (□) to maximise Notes.'],['restore0','Choose the overlapping squares to restore Notes.'],['bar1','Select Calculator at the bottom.'],['bar0','Select Notes at the bottom to switch back.'],['close0','Choose × to close Notes.']]]
hints.push(...tasks.map(a=>a.map(x=>x[1]).join(' ')))
scenes.push(...tasks.map(a=>a.map(x=>x[1])))
const appNames=['Notes','Calculator']
function pic(j){return j?'<span class="glyph calc" aria-hidden="true">＋</span>':'<span class="glyph paper" aria-hidden="true">☰</span>'}
function fresh(){return {menu:false,active:-1,open:[false,false],max:[false,false],step:0}}
function change(w,action){
let j=Number(action.slice(-1)),op=action.slice(0,-1)
if(action==='start'){w.menu=!w.menu;return}
w.menu=false
if(op==='min'||op==='close'){if(op==='close'){w.open[j]=false;w.max[j]=false}w.active=w.open[1-j]&&!w.hidden?.[1-j]?1-j:-1;w.hidden??=[];w.hidden[j]=true}
else{w.active=j;w.open[j]=true;w.hidden??=[];w.hidden[j]=false;if(op==='max'||op==='restore')w.max[j]=op==='max'}
}
function desktop(w,focus='',demoMode=false){
const btn=(key,body,name,cls='')=>'<button class="'+cls+(focus===key?' targetWin':'')+'" aria-label="'+name+'" '+(demoMode?'disabled':'onclick="useWin(this,\''+key+'\')"')+'>'+body+'</button>'
const shortcuts=(type)=>appNames.map((s,n)=>btn(type+n,pic(n)+s,({bar:'Taskbar',icon:'Desktop',menu:'Start menu'})[type]+' '+s,type+(type==='bar'&&w.open[n]?' running':''))).join('')
let j=w.active
return '<div class="sim"><div class="surface">'+shortcuts('icon')+(j<0?'':'<div class="screenApp '+(w.max[j]?'large':'')+'"><div class="titlebar"><b>'+appNames[j]+'</b>'+btn('min'+j,'−','Minimise')+btn((w.max[j]?'restore':'max')+j,w.max[j]?'⧉':'□',w.max[j]?'Restore':'Maximise')+btn('close'+j,'×','Close')+'</div><div class="noteBody">'+(j?'2 + 3<br><strong>5</strong>':'<b>Shopping list</b><br>☐ Bread<br>☐ Apples')+'</div></div>')+(w.menu?'<div class="popup"><b>Start</b>'+shortcuts('menu')+'</div>':'')+'</div><div class="strip">'+btn('start','<span aria-hidden="true">⊞</span> Start','Start')+shortcuts('bar')+'</div></div>'}
function showWin(i,k){let w=fresh(),a=tasks[i-8];for(let n=0;n<k;n++)change(w,a[n][0]);return '<div aria-hidden="true">'+desktop(w,a[k][0],true)+'</div>'}
let work
function winLab(i){work=fresh();work.unit=i;return '<div id="guideWin" role="status">'+tasks[i-8][0][1]+'</div><div id="practiceWin">'+desktop(work,tasks[i-8][0][0])+'</div><div id="feedback" role="status"></div><button class="soft" onclick="move('+i+',1)">Restart activity</button>'}
function useWin(button,key){
 let i=work.unit,a=tasks[i-8],n=work.step
 if(n<a.length&&key!==a[n][0]){
 el('guideWin').textContent='Take your time. '+a[n][1];return}
 change(work,key);work.step++
 el('practiceWin').innerHTML=desktop(work,a[work.step]?.[0])
 el('guideWin').textContent=a[work.step]?.[1]||'Try more actions here or continue to the quiz.'
 if(work.step===a.length)feedbackFor(i,true,['You opened a writing app from Start.','You brought your shopping list back.','You switched between two apps and closed only Notes.'][i-8])
 el('practiceWin').querySelector('.targetWin')?.focus({preventScroll:true})
}
