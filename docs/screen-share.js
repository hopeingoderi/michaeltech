const shareStudio=(()=>{
 const intro='Screen sharing lets other people in a meeting see a live view of what you choose. A screen is the whole display. A window is one open app view. A tab is one page inside a browser window.'
 webGoals[17]='Show Ana the worksheet, keep your inbox private and stop sharing when you finish.'
 webDemos[17]='What can Ana see?'
 webUnits[17]=[intro,'','','','',[],[],'','Look for the smallest view containing the worksheet. Both tabs are inside the browser window. Choose Worksheet tab, check Ana’s preview, share, show page 2 and stop.',[
 ['Your worksheet and inbox are open in the same browser window. Which option shares only the worksheet in this example?','Entire screen','Browser window','Worksheet tab',2,'The browser window follows whichever tab you open. Choosing the worksheet tab limits the view to that tab.'],
 ['You start sharing and notice a private message in the audience view. What should you do first?','Stop sharing','Turn off the camera','Mute the microphone',0,'Stop sharing immediately. Check what appeared, then choose a narrower view before sharing again. Camera and microphone controls are separate.'],
 ['How can you check that sharing has ended?','Switch to another app','Check that the sharing indicator has gone and the meeting shows that sharing stopped','Close the chat panel',1,'Look for the end of the sharing indicator or a stopped message. If unsure, ask the host before opening private material.']]]
 while(webState.best.length<18)webState.best.push(0)
 const icons={screen:'M2 4h20v14H2zM12 18v3m-5 0h10',window:'M2 4h20v16H2zM2 9h20M5 6.5h2',tab:'M2 6h8l2 3h10v11H2z',share:'M4 11v9h16v-9M12 15V3m-5 5 5-5 5 5',stop:'M5 5h14v14H5z',person:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0'}
 function icon(type){return `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[type]}"/></svg>`}
 const definition=()=>'<div class="meaning atlasMeaning"><span>'+icon('share')+'</span><div><strong>What is screen sharing?</strong><p>'+intro+'</p></div></div>'
 const names=['Entire screen','Browser window','Worksheet tab']
 const explanations=['The whole display includes the browser, the desktop and the message notification. The class only needs your worksheet.','This hides the desktop in our example, but both tabs belong to one window. If you open Inbox, the class will see it.','Only the worksheet is selected. Ana can see the page you show in that tab. She cannot see your other tab in this example.']
 const lessons=[
 ['Start with a private preview','Ana asks to see your worksheet. Open the sharing menu to compare three views. Nothing is shared yet.'],
 ['Look at the whole screen','Select Entire screen. Can you spot the private message in the preview?'],
 ['Narrow the view','Choose Browser window. The desktop message disappears. Look at the two tabs along the top.'],
 ['Try the inbox tab','Select Inbox on your screen. Notice what happens to Ana’s preview when you switch tabs in the same window.'],
 ['Share just one tab','Choose Worksheet tab. Your inbox stays on the left, but only the worksheet appears in the preview.'],
 ['Check before you share','Read the preview on the right. If it shows only the worksheet, select Share worksheet.'],
 ['Show a change','Select Show page 2. See how Ana’s view updates. Sharing is live, so changes inside the shared tab are visible.'],
 ['Finish your presentation','Use Stop sharing before opening anything private. Muting your microphone would leave the screen visible.'],
 ['Check the result','Ana sees no shared content. The meeting is still open. You can stop sharing without leaving the call.']]
 const expected=['menu','source0','source1','inbox','source2','share','page','stop']
 let practice,stage,source,inbox,page,live,tip,stopped
 function reset(){stage=0;source=-1;inbox=false;page=1;live=false;tip='';stopped=false}
 function view(j){
  practice=!!j;reset()
  return '<section id="ssLab" class="ssLab" aria-label="Screen sharing simulator">'+draw()+'</section><details><summary>My meeting has no tab option</summary><p>Open the document in a separate window with no unrelated tabs. Choose that window and inspect the preview. If you can only share the entire screen, close private material and silence notifications first. If you cannot show it safely, ask for another way to share.</p></details><details><summary>What if I show something private?</summary><p>Stop sharing immediately. Check what was visible and tell the host if sensitive information appeared. Follow your school or workplace reporting process. Before restarting, check the audience and the preview again.</p></details><details><summary>How does a real meeting differ?</summary><p>Look for Share, Present or an arrow inside a screen. Your app may ask for permission or the host may need to enable sharing. What appears in a preview varies by browser and device. A shared tab can show new pages opened inside that same tab. A screen share does not give participants a copy of your file, but they may still capture what they see.</p></details>'
 }
 function btn(id,label,ico='',extra=''){
  return `<button type="button" data-ss="${id}" class="ssBtn ${id===expected[stage]&&!practice?'ssCue':''} ss-${id}" onclick="shareStudio.act('${id}')" ${extra}>${ico?icon(ico):''}${label}</button>`
 }
 function paper(){
  return `<div class="ssPaper"><div><b>Class worksheet</b><span>${page} / 2</span></div>${page===1?'<strong>My weekly plan</strong><div class="ssChart" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>':'<strong>My goals</strong><div class="ssGoals">✓　Write an email<br>✓　Join a call<br>✓　Share a tab</div>'}</div>`
 }
 function browserView(audience){
  const tabOnly=audience&&source===2
  const tabs=audience?'<div class="ssTabs"><span class="'+(!inbox?'on':'')+'">Worksheet</span><span class="'+(inbox?'on':'')+'">Inbox</span></div>':'<div class="ssTabs">'+btn('sheet','Worksheet','','aria-pressed="'+!inbox+'"')+btn('inbox','Inbox','','aria-pressed="'+inbox+'"')+'</div>'
  return `<div class="ssDisplay ${source===0?'ssFull':''}">${tabOnly?'':tabs}${!tabOnly&&inbox?'<div class="ssMail"><b>Personal inbox</b><div>Family photos</div><div>My appointment</div></div>':paper()}${source===0?'<div class="ssPop">Private message · Family</div>':''}</div>`
 }
 function draw(){
  const end=stage===8
  let [heading,coach]=lessons[stage]
  if(practice&&!end){
   heading=live?'Present the worksheet':stage===0?'Your turn with Ana':'Choose what to show'
   coach=live?(page===1?'Ana asks to see your goals on page 2.':'Ana has seen your goals. End the presentation while staying in the meeting.'):'Show only the worksheet. Keep the inbox and notifications out of view, even if you switch tabs.'
  }
  const choices=stage>0&&!end&&!live
  const right=end||stage===0||source<0?'<div class="ssIdle">'+icon('person')+'<b>'+ (stopped?'Sharing stopped':'No shared content')+'</b><span>Ana · Tutor</span></div>':browserView(true)
  const leftPage=live?btn('page',page===1?'Show page 2':'Show page 1'):''
  const label=end||stopped?'Sharing stopped':live?'Sharing worksheet':choices?'Preview only':'Not sharing'
  return `<div class="ssHeading"><small>${end?'Complete':practice?'Independent practice':'Guided demo · '+(stage+1)+' of 8'}</small><h3 tabindex="-1">${heading}</h3><p>${coach}</p></div>
  <div class="ssConsole"><div class="ssBar"><b>Library workshop</b><span class="${live?'ssLive':''}">●　${label}</span></div>
  <div class="ssTwin"><div><strong>Your screen</strong>${browserView(false)}</div><div><strong>${choices?'Preview for Ana':'Ana’s screen'}</strong>${right}</div></div>
  ${choices?'<div class="ssPick">'+names.map((v,i)=>btn('source'+i,v,['screen','window','tab'][i],'aria-pressed="'+(source===i)+'"')).join('')+'</div>':''}
  <div class="ssStatus" role="status">${tip||(end?'✓ Presentation ended. You are still in the meeting.':live?'Ana sees the worksheet · Page '+page:source>=0?explanations[source]:'Simulation only. No real screens or private files are accessed.')}</div>
  <div class="ssActions">${end?btn('finish',practice?'Start quiz →':'Practise →'):live?leftPage+btn('stop','Stop sharing','stop'):stage===0?btn('menu','Open sharing menu','share'):btn('share','Share worksheet','share',source!==2?'disabled':'')}</div></div>
  <div class="ssBottom">${btn('restart','↻ Restart')}<span>Fictional windows · No real call</span></div>`
 }
 function act(id){
  if(id==='finish'){webTab(practice?2:1);return}
  tip=''
  if(id==='restart')reset()
  else if(id==='stop'&&live){
   live=false;stopped=true;source=-1;inbox=false
   if(page===2){
    stage=8
    if(practice){webState.done[17]=true;save();refreshDesk(17,true);el('webQuiz').disabled=false}
   }else{stage=0;tip='You stopped safely. Open the sharing menu again and show page 2 before finishing.'}
  }else if(id==='sheet'||id==='inbox'){
   inbox=id==='inbox'
   if(!practice&&stage===3&&inbox)stage=4
   if(live)tip='Ana still sees the worksheet. Only your own view changed.'
   else if(source===1&&inbox)tip='The inbox is in the preview. Sharing this whole window would reveal the messages.'
   else if(source===2)tip='The preview stays on the worksheet even when you switch tabs.'
   else if(source<0)tip='You changed your own view. Nothing is being shared.'
  }else if(!practice&&id!==expected[stage])tip='Follow the highlighted control. '+lessons[stage][1]
  else if(id==='menu'){stage=1;stopped=false}
  else if(id.startsWith('source')){
   source=Number(id.slice(-1))
   if(source===1&&!practice)inbox=false
   stage=source===2?5:source+2
  }else if(id==='share'&&source===2){stage=6;live=true;inbox=false}
  else if(id==='page'&&live){inbox=false;page=page===1?2:1;stage=page===2?7:6}
  const box=el('ssLab');box.innerHTML=draw()
  box.querySelector('h3').focus({preventScroll:true})
  if(box.getBoundingClientRect().top<0||box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'start'})
 }
 return {view,definition,act}
})()
