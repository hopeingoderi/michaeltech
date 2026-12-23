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
function illustration(i,k){if(i>=17)return finalDemo(i,k);if(i>=11)return fileDemo(i,k);if(i>=8)return showWin(i,k);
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
function walk(i){if(i===0)return shopLesson();return '<figure class="walk" data-frame="0"><div class="shophead"><small>Interactive demo</small><h3>'+(i===1?'Compare three devices':i===2?'Inside the computer':'Step by step')+'</h3></div><div id="deviceSteps">'+deviceSteps(i,0)+'</div><div id="drawing">'+illustration(i,0)+'</div><figcaption id="caption" aria-live="polite">'+caption(i,0)+'</figcaption><div class="controls"><button id="play" onclick="playFrames('+i+')">Play demo</button><button class="soft" id="prev" disabled onclick="manual('+i+',-1)">Back</button><button class="soft" id="forward" onclick="manual('+i+',1)">Next</button></div></figure>'}
function caption(i,k){return '<b>Step '+(k+1)+' of '+scenes[i].length+'</b>'+scenes[i][k]}
function frame(){return +document.querySelector('.walk').dataset.frame}
function draw(i,k){el('deviceSteps').innerHTML=deviceSteps(i,k);document.querySelector('.walk').dataset.frame=k;el('drawing').innerHTML=illustration(i,k);el('caption').innerHTML=caption(i,k);el('prev').disabled=k===0;el('forward').disabled=k===scenes[i].length-1}
function pauseFrames(){clearInterval(clock);clock=null;if(el('play'))el('play').textContent=el('forward').disabled?'Replay':'Play demo'}
function manual(i,d){draw(i,frame()+d);pauseFrames()}
function playFrames(i){if(clock!==null)return pauseFrames();if(el('forward').disabled)draw(i,0);el('play').textContent='Pause';clock=setInterval(()=>{draw(i,frame()+1);if(el('forward').disabled)pauseFrames()},4200)}

function shopLesson(){
 const pictures=[
 '<path fill="#d57a29" d="M10 53C5 23 33 10 60 13s44 20 36 43Q87 74 46 71T10 53"/><path fill="#ffbf56" d="M9 46C9 20 35 9 60 12s40 22 35 36Q85 63 48 61T9 46"/><path d="M32 18q12 3 14 15M51 14q12 4 14 16M70 18q10 4 12 14" fill="none" stroke="#fff0bb" stroke-width="7" stroke-linecap="round"/>',
 '<path fill="#e44745" d="M52 24C14 6 9 46 30 69Q39 78 52 72Q69 80 79 60C94 30 78 13 52 24"/><path d="M52 26Q54 16 47 9" stroke="#714329" fill="none" stroke-width="5"/><path fill="#149966" d="M53 19Q56 0 78 5Q73 20 53 19"/><path d="M31 41q0-6 6-8" stroke="#ffaaa3" stroke-width="6" stroke-linecap="round"/>'
 ]
 return `<div class="shoplab"><div class="shophead"><small>Interactive demo</small><h3>At the checkout</h3></div>
 <div class="goods">${['Bread','Apples'].map((name,i)=>`<label><svg aria-hidden="true" viewBox="0 0 105 86"><ellipse fill="#122e5e" opacity=".1" cx="53" cy="73" rx="41" ry="6"/>${pictures[i]}</svg>${name} (CHF)<select id="price${i}" onchange="shopReset()"${' aria-label="'+name+' price in CHF"'}>${Array.from({length:9},(_,j)=>'<option '+(j+1===[6,3][i]?'selected':'')+'>'+(j+1)+'</option>').join('')}</select></label>`).join('')}</div>
 <div class="till"><div class="phases">${['Input','Processing','Output','Storage'].map((x,i)=>`<span ${i===0?'aria-current="step"':''}>${x}</span>`).join('')}</div><div id="readout">6 CHF &nbsp; 3 CHF</div></div>
 <div class="shopbody"><div aria-live="polite" aria-atomic="true" id="shoptext"><b>1 of 4 · Input</b><p>Choose a price for each item or keep the ones shown. These two numbers are the input. What do you think the total will be?</p></div>
 <div class="shopactions"><button class="soft" id="shopBack" disabled onclick="shopStep(-1)">Back</button><button id="shopNext" onclick="shopStep(1)">Add the prices →</button><button class="soft" id="autoShop" onclick="shopPlay()">Play demo</button></div>
 <details><summary>Why do we need the + sign?</summary><div id="shopHint">Typing 6 and then 3 gives you 63. The + sign tells the computer to add them instead.</div></details></div></div>`
}
function shopStop(){
 clearInterval(clock);clock=null
 el('autoShop').textContent='Play demo'
}
function shopReset(){shopStop();shopShow(0)}
function shopStep(d){shopStop();shopShow((Number(el('readout').dataset.step||0)+d+4)%4)}
function shopPlay(){
 if(clock!==null){shopStop();return}
 if(el('readout').dataset.step==='3')shopShow(0)
 el('autoShop').textContent='Pause'
 clock=setInterval(()=>shopShow(Number(el('readout').dataset.step||0)+1),7500)
}
function shopShow(k){
 const a=Number(el('price0').value),b=Number(el('price1').value),sum=a+b
 const screens=[a+' CHF ‹sep› '+b+' CHF',a+' + '+b+' = ?',sum+' CHF','Receipt · '+sum+' CHF']
 const texts=[
 'You entered '+a+' and '+b+'. These prices are the input. Can you predict the total?',
 'The + sign tells the computer to add. Its processor follows that instruction. Count up '+b+' from '+a+' or count all the dots.',
 'The screen shows '+sum+' francs. That is the output. A talking checkout could also read the total aloud. Does seeing it mean it has been saved?',
 'A checkout can save the total so you can find the receipt tomorrow. This is called storage. Here the receipt is only an example. The demo forgets your prices when you leave.'
 ]
 const screen=el('readout')
 screen.dataset.step=k
 screen.textContent=screens[k].replace('‹sep›',' · ')
 if(k===1)screen.innerHTML+='<div class="dotline" aria-hidden="true">'+ '<i></i>'.repeat(a)+' + '+'<i class="gold"></i>'.repeat(b)+'</div>'
 const labels=document.querySelectorAll('.phases span')
 labels.forEach((v,i)=>i===k?v.setAttribute('aria-current','step'):v.removeAttribute('aria-current'))
 el('shoptext').innerHTML='<b>'+(k+1)+' of 4 · '+labels[k].textContent+'</b><p>'+texts[k]+'</p>'
 el('shopHint').textContent='Typing '+a+' and then '+b+' gives you '+a+b+'. The + sign tells the computer to add them instead. '+a+' + '+b+' = '+sum+'.'
 el('shopBack').disabled=k===0
 el('shopNext').textContent=['Add the prices →','Show total →','See a sample receipt →','Try again'][k]
 if(k===3)shopStop()
}

function deviceSteps(i,k){
 const labels=i===1?['Desktop','Laptop','Tablet']:i===2?['Processor','Memory','Storage']:null
 if(!labels)return ''
 return '<div class="phases">'+labels.map((v,n)=>'<span '+(n===k?'aria-current="step"':'')+'>'+(n<k?'✓ ':'')+v+'</span>').join('')+'</div>'
}
