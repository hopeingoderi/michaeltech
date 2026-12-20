const scenes=[
['Enter 6 + 3. The numbers and the plus sign are the input.','The processor follows the instruction to add the two numbers.','The screen shows 9. This is the output.'],
['A desktop usually stays in one place. Notice the separate screen and keyboard.','A laptop folds. Its keyboard and screen travel together.','A tablet has a touch screen. Tap an item with your finger.'],
['The processor follows the instruction to write a letter.','While you work, the draft is in temporary memory (RAM).','Choose Save. A copy goes into storage and stays there after shutdown.'],
['Press the power button once and wait.','Save the letter before you finish.','Choose Start, then Power.','Choose Shut down. You have saved your work.'],
['Move the mouse until the arrow points to the folder.','Press and release the main button once to select the folder.','Right-click to see a menu. Choose Open.'],
['Point to the note.','Press the main button and hold it down.','Keep holding as you move the note over the folder.','Let go. The note is now in the folder.'],
['The extra X is just before the cursor.','Backspace removes the X.','Space leaves a gap. Hold Shift and press S, then type a and m.','Press Enter to start a new line. Type Hi.'],
['Start with a capital M, then type ilk.','Leave a space, then type 2.','Add another space and a capital L.','Finish with a full stop. Read the note back slowly.']]
let clock=null
function illustration(i,k){if(i>=11)return fileDemo(i,k);if(i>=8)return showWin(i,k);
 const box=(x,y,w,h,on=false,r=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${on?'#2058d8':'white'}" stroke="${on?'#2058d8':'#a8c3e9'}" stroke-width="2"/>`
 const label=(x,y,t,on=false)=>`<text x="${x}" y="${y}" text-anchor="middle" class="${on?'lit':''}">${t}</text>`
 const cursor=(x,y)=>`<g transform="translate(${x} ${y})"><path class="move" d="M0 0L7 37L15 27L25 44L33 39L22 23L36 22Z" fill="#0b1f3a" stroke="white" stroke-width="2"/></g>`
 let art=''
 if(i===0||i===2){
 let words=i?['CPU','RAM','Storage']:['Input','Process','Output'],values=i?['Write','Draft','Saved']:['6 + 3','Add','9']
 art=words.map((t,j)=>{let x=16+j*150;return box(x,48,118,98,j===k)+label(x+59,87,t,j===k)+label(x+59,120,values[j],j===k)+(j<2?label(x+134,102,'→'):'')}).join('')+cursor(78+150*k,136)
 }else if(i===1){
 art=box(22,32,104,71,k===0)+box(66,103,17,22,k===0)+box(34,125,82,12,k===0)+box(170,48,110,74,k===1)+box(156,122,138,14,k===1)+box(342,23,80,116,k===2)+label(75,173,'Desktop')+label(225,173,'Laptop')+label(382,173,'Tablet')+cursor(78+150*k,74)
 }else if(i===3){
 art=box(58,14,334,168)+label(225,60,['Computer off','My letter','Start menu','Power menu'][k])+box(125,80,200,53,true)+label(225,114,['⏻ Power','Save','Power','Shut down'][k],true)+cursor(290,113)
 }else if(i===4){
 art=box(48,38,93,38,k>0)+box(48,59,160,91,k>0)+label(128,111,'My folder',k>0)+(k===2?box(217,76,155,52,true)+label(294,109,'Open',true):'')+cursor(k===2?300:146,115)
 }else if(i===5){
 let x=[40,40,284,284][k]
 art=box(265,39,82,36,true)+box(265,60,149,95,true)+label(340,129,k===3?'Note inside':'Folder',true)+(k<3?box(x,54,109,47,k===1)+label(x+54,85,'Note.txt',k===1):'')+cursor(x+70,91)
 }else{
 let phrase=i===6?['HiX','Hi','Hi Sam','Hi Sam']:['Milk','Milk 2','Milk 2 L','Milk 2 L.'],keys=i===6?['X','Backspace','Space','Enter']:['Shift + M','2','Shift + L','.']
 art=box(22,10,406,93)+label(225,49,phrase[k]+(i===6&&k===3?'':'│'))+(i===6&&k===3?label(225,83,'Hi│'):'')+box(145,119,160,57,true)+label(225,155,keys[k],true)+cursor(270,151)
 }
 return '<svg viewBox="0 0 450 200" aria-hidden="true">'+art+'</svg>'
}
function walk(i){return '<figure class="walk" data-frame="0"><div id="drawing">'+illustration(i,0)+'</div><figcaption id="caption" aria-live="polite">'+caption(i,0)+'</figcaption><div class="controls"><button id="play" onclick="playFrames('+i+')">Play demo</button><button class="soft" id="prev" disabled onclick="manual('+i+',-1)">Back</button><button class="soft" id="forward" onclick="manual('+i+',1)">Next</button></div></figure>'}
function caption(i,k){return '<b>Step '+(k+1)+' of '+scenes[i].length+'</b>'+scenes[i][k]}
function frame(){return +document.querySelector('.walk').dataset.frame}
function draw(i,k){document.querySelector('.walk').dataset.frame=k;el('drawing').innerHTML=illustration(i,k);el('caption').innerHTML=caption(i,k);el('prev').disabled=k===0;el('forward').disabled=k===scenes[i].length-1}
function pauseFrames(){clearInterval(clock);clock=null;if(el('play'))el('play').textContent=el('forward').disabled?'Replay':'Play demo'}
function manual(i,d){draw(i,frame()+d);pauseFrames()}
function playFrames(i){if(clock!==null)return pauseFrames();if(el('forward').disabled)draw(i,0);el('play').textContent='Pause';clock=setInterval(()=>{draw(i,frame()+1);if(el('forward').disabled)pauseFrames()},4200)}
