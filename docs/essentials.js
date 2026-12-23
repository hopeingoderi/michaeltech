const basics=[
['A computer is an electronic machine that takes in information, follows instructions to work with it and gives you a result. It can also save information for later.','What can a computer do?','A phone, a laptop and a supermarket checkout are all computers. They can show a photo, play a song or add up a bill. The information they work with is called data. A set of instructions is called a program.','How does it work?','Think of taking a photo. Light enters the camera (input). A program turns the camera’s signals into a picture (processing). You see it on the screen (output). If you save it, you can open it tomorrow (storage).'],
['A desktop, a laptop and a tablet are three kinds of computer. The main differences are how you carry them, power them and control them.','Which would you choose?','A desktop usually stays on a desk. A laptop folds and has its own keyboard and battery. A tablet is mostly a screen you touch.','Try deciding','For a long letter on a train, a charged laptop gives you a keyboard. For reading a recipe in the kitchen, a tablet might be easier to hold.'],
['Hardware means the physical parts of a computer. Software means the instructions that tell those parts what to do.','Look around you','A keyboard, a screen and the tiny processor inside a phone are hardware. A calculator app is software.','How they work together','Tap a number. The touch screen senses your finger, the app decides which number you chose and the screen displays it.'],
['Starting a computer gets it ready to use. Shutting down allows it to finish its work and switch off.','Before you switch off','Save your work first. Closing a laptop lid often puts it to sleep. Sleep keeps your session ready to resume.','How can I tell?','A dark screen alone tells you little. Try moving the mouse to wake the screen. On a laptop, check the power light before pressing the power button.'],
['A mouse is a device you move by hand to control a small mark on the screen called the pointer.','Move first, then click','Rest your hand lightly on the mouse. Slide it slowly. Watch where the tip of the arrow goes. Press and release the main button once to click.','What if I run out of space?','Lift the mouse, bring it back to the middle of the desk and set it down. The pointer usually stays where you left it.'],
['Mouse coordination means guiding the pointer to the right place while you press or release a button.','Three separate actions','To drag, point at an item, hold down the main button and move. Let go over the destination to drop it.','Take your time','If you let go too soon, look for where the item landed. Practise with the sample below before moving your own files.'],
['A keyboard is a set of keys for entering letters, numbers and instructions. It can be on your desk or on a screen.','Where will the letters appear?','Click inside a writing box. Look for a blinking line. This is the insertion point, where the next character will go.','Fix one letter','Type sun. Press Backspace once to remove n. Type m. You should now see sum.'],
['Typing means entering characters. A character can be a letter, a number, a symbol or even a space.','Try a tiny shopping list','To write Milk 2 L, hold Shift while pressing M. Release Shift, type ilk, then use the long space bar before 2 and again before L.','Where are the symbols?','Keyboard layouts differ. Look at the marks printed on your keys. A symbol may need Shift or another key such as AltGr.'],
['Windows is an operating system. It is the main software that helps you use the computer, open programs and manage files.','What happens when I start?','After you sign in, Windows shows a working area called the desktop. The Start menu helps you find an app, a program for a particular task.','A useful distinction','Windows runs the computer. A writing app runs inside Windows. Closing the writing app leaves Windows running.'],
['The desktop is your on-screen work area. Icons are small pictures that represent things you can open. The taskbar is a strip for finding and switching between apps.','Find your place','Imagine a real desk. A document can be on the desk or hidden under another paper. On screen, an open window can also be hidden behind another.','Bring it back','Select the app on the taskbar. If several windows appear, choose the small preview of the one you want.'],
['An application, or app, is a program that helps you do a job. A window is the area where you see and use it.','What does closing do?','Closing ends your work in that window. Minimising hides the window so you can return to it.','Keep your work','If asked whether to save changes, choose Cancel when unsure. You can then check the document before closing it.'],
['A file is a named piece of information, such as a photo or letter. A folder is a container for files and other folders.','Think of a filing cabinet','Documents can contain a folder called School. Inside School you might find a file called Homework.txt.','Read the address','Documents → School → Homework.txt means open Documents, then School, then the file. This sequence is called a path.'],
['Organising folders means giving related files a home and naming it so you can find them again.','Start with one question','Where would I look for this next month? For a course handout, try Documents → Courses → Computer Foundation.','Check the location','Before creating a folder, read the current folder name. A new folder usually appears inside the folder you are viewing.'],
['Copy prepares a duplicate. Cut prepares an item to move. Paste puts the prepared item in the place you choose.','Which should I use?','If you want a photo in two places, copy it. To move a practice file to a different folder, cut it and then paste it there.','How does it work?','The clipboard temporarily remembers what you chose. Copying something else can replace that choice. Check the destination after pasting.'],
['Saving records your work in a file so you can open it later. To find it again, remember its name and where you saved it.','Give yourself two clues','Choose a name such as Shopping list and a folder such as Documents. Say both aloud before you select Save.','Prove you can find it','Open Documents and look for Shopping list. Open it and check that the last change you made is there.'],
['Deleting removes an item from its current location. Restoring brings a recoverable item back.','Where did it go?','On Windows, many deleted local files go to the Recycle Bin. Some removable drives and permanent delete commands bypass it.','If you made a mistake','Check the Recycle Bin for the right name and original location. Restore that file. Avoid emptying the bin while looking for missing work.'],
['USB is a way to connect devices. A USB flash drive is a small device that stores files and can carry them between computers.','A connection and a container','A USB mouse sends movements. A USB drive stores information. The same kind of connector can serve different purposes.','Check the copy','Use a trusted drive. Wait for copying to finish, open the copy from the drive, close it and use Eject before unplugging.'],
['Settings are choices that change how a device works. Accessibility settings help you see, hear or control it in a way that suits you.','What would help you?','If words are small, try larger text. If you lose the pointer, try a larger pointer. Captions turn spoken words into text when available.','Make one change at a time','Remember the original setting. Change one thing and check the result. You can change it back if it does not help.'],
['Troubleshooting means finding out what went wrong by checking one possible cause at a time.','Start with what you notice','“I can see the video but cannot hear it” gives a helper more information than “It is broken.”','How to test a cause','If a video is silent, check whether it is playing. Look for a crossed-out speaker. Change one thing, listen again and describe what changed.'],
['A practical project is a task you complete by combining skills. Here you will create a short note, save it in a folder and open it again.','What counts as success?','Imagine a friend needs a shopping list tomorrow. A useful list has readable text, a clear name and a location you can explain.','How to check your work','Close the saved note and find it again using its folder and name. Compare what you see with what you intended to write.']
]
function introduction(i){
 const [definition,what,example,how,steps]=basics[i]
 return '<div class="meaning"><small>In simple words</small><p>'+definition+'</p></div><div class="starter"><h3>'+what+'</h3><p>'+example+'</p><h3>'+how+'</h3><p>'+steps+'</p></div>'
}
const finals=[
['Make reading comfortable','Choose a comfortable text size and learn to reverse the change.','Try the sample below. Only the example changes. Your device settings stay the same.',
['Text size|Changes how large letters appear.','Zoom|Enlarges a view, often including pictures.','Reset|Returns a setting to a starting value.'],
'Choose Larger, then return to Original. Watch the letters change.',
'Use Larger text in the lesson tools. Read one sentence, then press the same button to return.',
'If a page looks different, check its zoom before changing your whole computer.',
'Show someone how to make one paragraph easier to read and undo the change.',
[['Which setting helps small letters?','Volume','Text size','Date',1,'Text size changes the letters.'],['What helps you undo a change?','Remember the starting value','Change everything','Close your eyes',0,'The starting value tells you what to restore.'],['Which feature shows speech as words?','Brightness','Pointer size','Captions',2,'Captions display spoken words.']]],
['Find the silent switch','Identify a symptom, test one cause and check the result.','This example uses a picture of a player. No sound will play. Follow the labels to see which switch is stopping the sound.',
['Symptom|What you notice, such as silence.','Mute|A switch that turns sound off without stopping a video.','Retest|Repeat the same check after one change.'],
'Start the pretend video, turn off mute and check the sound indicator.',
'Find a speaker symbol on your device. Look at the volume level and mute indicator without changing anything.',
'If one video is silent, another app may still have sound. Check the player before changing the whole device.',
'Explain to a helper what you expected, what happened and which check you tried.',
[['What is a clear symptom?','The laptop is bad','The video plays without sound','Buy speakers',1,'Describe exactly what you observe.'],['A crossed-out speaker often means…','Muted','Low battery','File missing',0,'Mute stops the sound.'],['Why test after one change?','To erase files','To skip checking','To see whether it helped',2,'One change is easier to evaluate.']]],
['Make a shopping list','Create, save and reopen a short note independently.','Use the practice area below. It is a small pretend computer. Nothing is written to your own Documents folder.',
['Folder|Where the list belongs.','File name|What you will look for later.','Verification|Reopening your work and checking its contents.'],
'Create a folder called Market. Type Bread and Apples in a note. Save it as List, close it and find it again.',
'In a writing app, make a new note with two items. Save it in a new folder with a name you recognise. Reopen it. Use a different name if the file already exists.',
'If you only see an empty page, check whether you opened a new document instead of your saved file.',
'Create a second list for another day. Give it a different name. Find both lists and explain how you know which is which.',
[['What holds related files?','A folder','A mouse','A speaker',0,'A folder groups files.'],['Which name helps you recognise a list?','New','Saturday groceries','Untitled',1,'A descriptive name tells you what is inside.'],['How can you verify the saved list?','Close the app','Look at the clock','Reopen it and read it',2,'Check the actual contents.']]]
]
units.push(...finals)
const tours=[
[['Original size','Read the sample sentence. Notice how much room the letters take.'],['Larger text','The same words now take up more space. This can make reading easier.'],['Original size','Return to the starting size. Choose whichever size feels comfortable.']],
[['Paused · Muted','First check whether the video is playing.'],['Playing · Muted','The picture moves, but mute still blocks sound.'],['Playing · Sound on','Turn off mute and check the indicator. If silence continues, check the selected speaker.']],
[['Documents → Market','Create a folder so you know where to look.'],['Market → List.txt','Write Bread and Apples. Save the note as List. The ending .txt means plain text.'],['List.txt reopened','Close and reopen the file. Check that both items are still there.']]
]
for(const tour of tours){scenes.push(tour.map(x=>x[1]));hints.push(tour.map(x=>x[0]).join(' → '))}
function finalDemo(i,k){
 return '<div class="mini"><small>'+tours[i-17][k][0]+'</small><div>'+(i===17?'<span style="font-size:'+(k===1?32:18)+'px">I can read this line.</span>':i===18?['Ⅱ　◀ ×','▶　◀ ×','▶　▂ ▅ ▇'][k]:k===0?'📁 Market':'📝 Bread · Apples')+'</div></div>'
}
function finalLab(i){
 const steps=i===17?['Larger','Original']:i===18?['Play','Unmute','Check sound']:['Create folder','Save note','Close note','Open Market','Open List.txt']
 const prompt=['I can read this line.','Paused · Muted','Documents'][i-17]
 return '<div class="mini" id="trial" data-n="0"><div id="trialView">'+prompt+'</div><div id="trialTools">'+(i===19?'<label>Folder name <input id="folderEntry" maxlength="30" placeholder="Market"></label>':steps.map((x,n)=>'<button class="soft" onclick="trialAction('+i+','+n+')">'+x+'</button>').join(' '))+'</div>'+(i===19?'<button id="projectGo" onclick="trialAction(19)">Create folder</button>':'')+'</div><p id="feedback" role="status"></p><button class="soft" onclick="move('+i+',1)">Practise again</button>'
}
function trialAction(i,action){
 const box=el('trial'),v=el('trialView'),t=el('trialTools'),n=+box.dataset.n
 const tell=msg=>feedbackFor(i,false,msg)
 if(i!==19&&action!==n)return tell((i===17?['Start with Larger.','Now choose Original.']:['Start with Play.','The player is muted. Choose Unmute.','Choose Check sound to confirm.'])[n])
 if(i===17){v.style.fontSize=n?'18px':'32px';if(!n)tell('The letters grew. Now choose Original.')}
 if(i===18){v.textContent=['Playing · Muted','Playing · Sound on','Playing · ▂ ▅ ▇ Signal detected'][n];if(n<2)tell(n?'Now check the signal.':'The video is running. Try Unmute.')}
 if(i===19){
 const go=el('projectGo')
 if(!n){
 if(el('folderEntry').value.trim().toLowerCase()!=='market')return tell('Type Market as the folder name.')
 v.textContent='Documents → Market'
 t.innerHTML='<label>Shopping list<textarea id="itemsEntry" maxlength="120"></textarea></label><label>File name<input id="nameEntry" maxlength="30"></label>'
 tell('Enter Bread and Apples, then name the note List.')
 }else if(n===1){
 const items=el('itemsEntry').value.trim()
 if(!/\bbread\b/i.test(items)||!/\bapples\b/i.test(items))return tell('Include both Bread and Apples in the note.')
 if(!/^list(\.txt)?$/i.test(el('nameEntry').value.trim()))return tell('Name the file List.')
 box.dataset.note=items;t.textContent=items;v.textContent='Saved in Market · List.txt';tell('Your practice file is ready. Close the note.')
 }else{t.textContent=n===4?box.dataset.note:'';v.textContent=['','','Documents','Documents → Market','Market → List.txt'][n];tell(n===2?'Find your folder again.':'Open the note and check both items.')}
 go.textContent=['Save note','Close note','Open Market','Open List.txt','Done'][n]
 if(n===4)go.disabled=true
 }
 box.dataset.n=n+1
 if(n===[1,2,4][i-17]){t.querySelectorAll('button').forEach(b=>b.disabled=true);feedbackFor(i,true,['You changed the text size and restored it.','You found the mute switch and checked the signal.','You reopened your list. Check that both items are there.'][i-17])}
}
