const independence=(()=>{
const material=[
{
 title:'Where does a cloud file live?',app:'My drive',demo:'Follow a file across three devices',
 meaning:'Cloud storage keeps files on computers run by an online service. Synchronisation, or sync, updates linked copies when something changes. An offline copy can be opened without the internet.',
 goal:'Save a timetable, change it offline and check that the new time reaches your phone.',
 help:'Read each time from left to right. An offline device can have a different copy. Reconnect, then wait for the new time to appear everywhere.',
 extra:['Is sync the same as a backup?','Deleting a synced file may remove it from every linked device. A backup is a separate copy you can recover. Before deleting anything important, check what your service keeps and whether you can restore the file.'],
 steps:[
 ['Start with a local file','The timetable is on the laptop only. Put it in the synced folder to make it available on your other devices.','Move to synced folder','Rename the file','A new name does not change where the file is stored.'],
 ['Prepare for a train journey','The three times match. Make the laptop copy available offline so you can edit it without a connection.','Keep available offline','Remove local copy','Removing the local copy could leave you without the timetable on the train.'],
 ['Work without a connection','Your laptop loses its connection. Class now starts at 11:00. Save the new time on the laptop.','Save 11:00 offline','Check the phone only','The phone still has the old time. The change needs to be saved first.'],
 ['Reconnect the laptop','The laptop shows 11:00, but the cloud and phone still show 10:00. Let the laptop send its update.','Reconnect and sync','Delete the old cloud file','Deleting a synced file can remove it from other devices too.'],
 ['Check the last device','The cloud has the new time. Refresh the phone and compare all three copies before leaving.','Refresh phone','Assume it is ready','The phone still shows 10:00. Check that it actually receives the update.']],
 result:'All three copies now show 11:00. You found the difference between a local edit and a completed sync.',
 quiz:[
 ['What does sync do?','Updates linked copies','Only changes a filename','Prints a file',0,'Sync carries changes between connected copies.'],
 ['Why might a phone show the old time?','A file can never change','The edit has not synced yet','The name is too short',1,'Check the connection and the sync status before editing again.'],
 ['What can help if a deletion spreads across devices?','A brighter screen','Renaming the folder','A separate recoverable backup',2,'Synced copies may all reflect a deletion.']]
},
{
 title:'Who can open a shared file?',app:'Access settings',demo:'Let a tutor read one document',
 meaning:'A sharing permission is a rule about who can open a file and what they can do. A viewer can read it. An editor can change it. Some services also offer a commenter role for feedback.',
 goal:'Give Ana read-only access to one worksheet and remove it after the review.',
 help:'Choose the individual PDF, restrict the audience, check Ana’s full address and choose Viewer.',
 extra:['What happens when I remove access?','Removing an invitation does not erase copies someone already saved. Check for other routes such as a shared folder or a public link. If you need to change permissions, use the file’s access settings.'],
 steps:[
 ['Pick the smallest item','Your class folder also contains personal notes. Ana needs only the worksheet.','Worksheet.pdf','Share the whole folder','Sharing the folder could also reveal your private notes.'],
 ['Choose the audience','Keep the file limited to named people. A link that anyone can use may be passed on.','Restricted','Anyone with the link','A forwarded open link may reach people you never invited.'],
 ['Check the address','Your tutor is Ana at ana@example.org. Compare every letter before inviting her.','ana@example.org','anna@example.org','Anna has an extra n. Similar names can belong to different people.'],
 ['Give just enough access','Ana only needs to read your work. Choose the role that allows reading without editing.','Viewer','Editor','An editor can change the document. Ana only needs to read it.'],
 ['Review and invite','Check the file, address and Viewer role. Confirm the invitation in this simulation.','Invite Ana','Make the link public','Keep the audience restricted to the tutor you selected.'],
 ['Finish the review','Ana has finished reading. Remove her access while keeping your own copy.','Remove Ana’s access','Delete my worksheet','You can change permissions without deleting your own work.']],
 result:'Ana’s invitation is removed and the original worksheet remains yours.',
 quiz:[
 ['Who can change a document in this example?','Viewer','Editor','Someone without access',1,'An editor can change the document.'],
 ['A tutor needs one file. What should you share?','Your whole drive','Your password','That file with the tutor',2,'Choose the smallest audience and the smallest item.'],
 ['What can remain after access is removed?','A copy saved earlier','All access rules disappear','Nothing can remain',0,'Removing access cannot recall a copy someone already made.']]
},
{
 title:'What is a password manager?',app:'Practice vault',demo:'Save a different password for each account',
 meaning:'A password manager is an app that can create, store and fill passwords. Its protected collection of sign-ins is often called a vault. A unique password belongs to only one account.',
 goal:'Make a new vault entry, check the website before filling it and lock the vault.',
 help:'Use the generator in this example. Check that the saved website matches the one you intend to use. Never enter a real password here.',
 extra:['How do I protect the vault?','Follow your manager’s setup and recovery instructions. If it uses a master password, use a long, unique one. Enable an additional sign-in step where available and keep recovery information somewhere safe outside the vault.'],
 steps:[
 ['Choose a new entry','Your mail account already has its own password. Create a separate entry for the library.','Add library account','Reuse my mail password','Reusing a password can put both accounts at risk if one is exposed.'],
 ['Create a unique password','Use the manager’s generator. This lesson only shows a masked example. It creates no real secret.','Generate an example','Use my birthday','Birthdays can be easy to guess. Let a manager generate a long, random password.'],
 ['Keep the new entry','Imagine the library accepted your new password. Save the matching website and sign-in together in the vault.','Save in vault','Post in class chat','A chat message exposes the password to other people.'],
 ['Check before filling','You want library.example. Choose the matching site before using the entry. If a manager unexpectedly refuses to fill, stop and check.','library.example','library.example.other.example','The extra ending changes the site. Do not paste a password into an unfamiliar page.'],
 ['Step away safely','You have finished. Lock the practice vault before leaving the laptop. In real life, lock your device too.','Lock vault','Leave vault open','An unlocked vault may expose saved sign-ins to someone using the device.']],
 result:'The vault is locked. The mail and library entries represent two different passwords.',
 quiz:[
 ['Why use a unique password?','To make it shorter','To share it easily','To limit the harm if one password is exposed',2,'A different password helps protect your other accounts.'],
 ['What should you check before filling a sign-in?','The exact website','The logo colour','The page length',0,'A familiar logo can appear on a different site.'],
 ['What should you do when stepping away?','Leave the vault open','Lock the vault and device','Email the password',1,'Locking helps keep other people out.']]
},
{
 title:'What is two-step sign-in?',app:'Account security',demo:'Connect a second sign-in check',
 meaning:'Two-step sign-in asks for another check after your first sign-in step. In this example you use a password and a confirmation on your own phone. A recovery method helps if you lose the phone.',
 goal:'Set up a simulated phone prompt, prepare for recovery and reject an unexpected request.',
 help:'Start inside account settings. Approve only your own matching request. Never share codes or enter real account details here.',
 extra:['What if my phone is lost?','Use a recovery method you prepared earlier or open the provider’s official recovery page yourself. If you regain access, remove the lost device and review active sessions. Some services offer security keys, passkeys or authenticator apps instead of prompts.'],
 steps:[
 ['Open the right settings','Start in the account you already opened yourself. Look for Security or Sign-in options.','Open Security','Use a link in an unexpected text','Open the service directly instead of following an unexpected setup link.'],
 ['Choose a second step','This example offers a confirmation on a device you control. Different services offer different methods.','Set up my phone','Use a stranger’s phone','Choose a device you control and can access when signing in.'],
 ['Match your request','You started setup on the class laptop just now. The phone says “Class laptop · Set up sign-in”. Confirm this matching request.','Confirm my setup','Send a code to a caller','A caller does not need your verification codes. Confirm only the setup you started.'],
 ['Prepare a recovery option','This service offers one-use backup codes. Keep them somewhere secure that you can reach without this phone.','Store privately offline','Share with a group','Backup codes can allow access. Keep them private and separate from the phone.'],
 ['Handle a surprise prompt','Later, your phone asks about a new sign-in. You are reading a book and did not try to sign in.','Deny request','Approve to stop alerts','An unexpected prompt may be someone else trying to sign in. Deny it.'],
 ['Review the account','Open the official account page yourself. Check recent activity and follow the security steps for any unfamiliar sign-ins.','Review account activity','Ignore every alert','A denied request is worth investigating. Review devices and change a potentially exposed password.']],
 result:'You prepared a recovery option and denied a request you did not start. No real account settings changed.',
 quiz:[
 ['Which prompt should you approve?','Every prompt','Only a matching sign-in you started','One requested by a caller',1,'Check the action and device before confirming.'],
 ['Where should backup codes go?','In a public post','Only on the phone you might lose','Somewhere private and independently accessible',2,'Keep recovery information private and available if the phone is lost.'],
 ['What should you do about an unexpected prompt?','Deny it and review the account directly','Approve it quickly','Read a code aloud',0,'Deny the request and check through the official service.']]
},
{
 title:'What is phishing?',app:'Message centre',demo:'Investigate a suspicious delivery notice',
 meaning:'Phishing is a message or call that pretends to come from someone you trust. It tries to make you give away information, send money or open something unsafe.',
 goal:'Check the sender and request, verify independently and report the message.',
 help:'Pause when a message creates pressure. Inspect the full sender and open the delivery app independently. All addresses here are fictional.',
 extra:['What if I already responded?','If you gave away a password, open the genuine service yourself, change it and change any reused copies. If you gave payment details, contact your bank immediately using its known number. For a work account or an unexpected download, contact IT support promptly.'],
 steps:[
 ['Pause before acting','The message says a parcel will be returned in ten minutes. Urgency is a reason to pause and investigate.','Inspect sender','Pay now','A rushed payment could expose your card details. Stop and check the message.'],
 ['Look past the display name','The sender calls itself Parcel Desk. The address ends in alerts.example, not the delivery service you know. What else is it asking for?','Read the request','Trust the logo','Anyone can copy a logo. A sender name alone does not prove identity.'],
 ['Check through another route','The message asks for a card payment. Open the delivery app you already use, without following the message link.','Open my usual app','Use the payment link','The link could lead somewhere else. Use an independently trusted route.'],
 ['Compare the information','Your delivery app shows no payment due. Report the suspicious message using the mail app’s own reporting tool.','Report phishing','Reply with my address','Replying gives the sender more information. Use the reporting tool instead.'],
 ['Clear the message','The report is recorded in this example. Remove the message from your inbox. On a work device, follow your organisation’s reporting instructions.','Delete message','Forward to classmates','Forwarding a suspicious link can put others at risk.']],
 result:'You checked the claim without using the message link or sharing any personal information.',
 quiz:[
 ['What is a reason to pause?','An urgent demand for payment','A normal calendar entry','A saved bookmark',0,'Pressure is often used to rush a decision.'],
 ['How should you verify an unexpected request?','Reply to the sender','Use an app or contact detail you already trust','Trust the logo',1,'An independent route avoids relying on the suspicious message.'],
 ['What if you gave a suspicious site your card details?','Wait a month','Send more details','Contact your bank immediately through a known channel',2,'Your bank can help protect the account.']]
},
{
 title:'What is an app permission?',app:'Device privacy',demo:'Choose what a map app can access',
 meaning:'A permission lets an app use part of your device, such as its location, camera or contacts. Privacy settings let you check and change that access.',
 goal:'Find a nearby library without giving a map app unnecessary access.',
 help:'For a nearby search, approximate location while using the app is enough in this example. Contacts and microphone are unnecessary.',
 extra:['What if a feature stops working?','Check which permission the feature actually needs. You can allow it later in settings. A typed place name may work without location access. Options and labels vary across phones. Removing a permission does not necessarily erase information already collected.'],
 steps:[
 ['Start with the task','You want nearby libraries using your current area. Inspect what the map app can access before searching.','Review permissions','Allow everything','Check each request. A nearby search does not need every permission.'],
 ['Choose when','The app needs your area only while you are searching. Limit when it can use location.','While using the app','Allow all the time','Background access is unnecessary for this search.'],
 ['Choose how much detail','You only need a list of nearby libraries. A general area is enough for this task.','Approximate area','Precise position','Turn-by-turn directions can need more detail. A nearby list does not in this example.'],
 ['Protect your address book','The app asks for contacts. You are looking up a place, not inviting a friend.','Deny contacts','Allow contacts','The map can search without reading your address book.'],
 ['Choose text search','You plan to type “library”. Voice search is optional.','Deny microphone','Enable microphone','A typed search does not need the microphone.'],
 ['Check the result','Review the summary. Keep the limited settings and try the nearby search.','Search for libraries','Restore full access','Try the feature with only the access it needs.']],
 result:'The library list works with approximate location while using the app. Contacts and microphone stayed off.',
 quiz:[
 ['Which access suits a typed search near your current area?','All contacts','Always-on microphone','Approximate location while using the app',2,'This task only needs your general area while searching.'],
 ['What if you later want voice search?','Review microphone access then','Share your contacts','Allow everything today',0,'You can review access when a feature needs it.'],
 ['Does turning off a permission always delete older data?','Yes','No, check the service’s data controls','Only on Fridays',1,'Device permissions and stored account data are different controls.']]
},
{
 title:'What is an online application?',app:'Workshop applications',demo:'Apply for a digital skills workshop',
 meaning:'An online application is a request you complete and send through a website. A draft is unfinished work. A receipt confirms submission, but it does not mean you have been accepted.',
 goal:'Complete a fictional application, attach the correct PDF, review it and keep the reference.',
 help:'Use the name and email on the sample card. Choose the completed PDF, check the preview and submit once. Keep the reference from the receipt.',
 extra:['How can I prepare for a real application?','Check the organiser and deadline, gather the required files and read the size and format rules. Use a private device when possible. Save the receipt securely. If you are unsure whether submission worked, check the portal before sending again.'],
 steps:[
 ['Verify the destination','Your course guide lists learn.example as the application site. Compare the address before entering anything.','Open learn.example','Open learn.example.other.example','The ending is different. Use the address from the course guide.'],
 ['Complete the form','Use the sample card only. Check the full name and email before continuing.','Fill sample details','Skip required fields','The organiser needs the two required fields. Use only the example details.'],
 ['Choose one file','The course requires a completed PDF under 2 MB. Check the filename, size and whether the last page is filled in.','Worksheet-final.pdf','Worksheet-draft.pdf','The draft is missing the second page. Choose the finished PDF.'],
 ['Review the application','Compare the name, address and file with the example. Use Edit if anything needs changing.','Confirm review','Skip the review','Check each detail before sending. This is your chance to correct it.'],
 ['Send once','The form is ready. Submit sends the application in this simulation. Saving a draft would leave it unfinished.','Submit practice application','Save draft only','A draft is not a submission. Submit once when your review is complete.'],
 ['Keep the reference','The receipt shows the application was received. Keep the reference so you can ask about the result later.','Keep sample reference','Submit again','The receipt confirms arrival. A second submission could create a duplicate.']],
 result:'You completed the application and kept its reference in the simulation. The application is awaiting a decision.',
 quiz:[
 ['Which file meets the request for a completed PDF under 2 MB?','A blank PDF','A completed 420 KB PDF','A 4 MB photo',1,'The file needs the right format, size and contents.'],
 ['What should you do before submitting?','Review the address, answers and attachment','Skip the preview','Send twice',0,'Review first so you can fix errors.'],
 ['What does a submission receipt confirm?','You have a job','You have been accepted','The application was received',2,'A decision may come later. Keep the reference.']]
}]
const paths=['M5 18a4 4 0 0 1 0-8 7 7 0 0 1 14 0 4 4 0 0 1 0 8z','M9 15l6-6 M8 10l-3 3a4 4 0 005 6l3-3 M16 14l3-3a4 4 0 00-5-6l-3 3','M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3','M12 2l9 4v6q0 6-9 10-9-4-9-10V6z M8 12l3 3 5-6','M2 5h20v14H2z M2 6l10 8 10-8','M3 6h18M3 12h18M3 18h18M7 3v6M16 9v6M10 15v6','M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h4','M3 4h18v13H3zM1 20h22','M7 2h10v20H7zM11 19h2']
const icon=n=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`
material.forEach((u,n)=>{
 const i=18+n
 webGoals[i]=u.goal;webDemos[i]=u.demo
 webUnits[i]=[u.meaning,u.title,'','','',[],[],u.extra[1],u.help,u.quiz]
})
while(webState.best.length<webUnits.length)webState.best.push(0)
function definition(i){const u=material[i-18];return `<div class="meaning atlasMeaning"><span>${icon(i-18)}</span><div><strong>${u.title}</strong><p>${u.meaning}</p></div></div>`}
let n,k,practice,u,validated
const row=(a,b)=>`<div class="diRow"><span>${a}</span><b>${b}</b></div>`
const badge=(txt,warn=false)=>`<div class="diBadge ${warn?'diAmber':''}">${txt}</div>`
const card=(title,sub,ico)=>`<div class="diFile">${icon(ico)}<div><b>${title}</b><div>${sub}</div></div></div>`
function cloud(){
 const times=['10:00',k?'10:00':'—',k?'10:00':'—']
 if(k>=3)times[0]='11:00'
 if(k>=4)times[1]='11:00'
 if(k>=5)times[2]='11:00'
 return card('Timetable.pdf','Class start time',6)+'<div class="diDevices">'+['Laptop','Cloud','Phone'].map((v,i)=>`<div class="${times[i]==='11:00'?'diFresh':''}">${icon([7,0,8][i])}${v}<b>${times[i]}</b></div>`).join('')+'</div>'+badge(['Laptop only','✓ Three matching copies','Laptop offline · Local copy available','Offline edit · Waiting for connection','Phone still shows the old time','✓ All devices up to date'][k],k===2||k===3||k===4)
}
function share(){
 return card(k?'Worksheet.pdf':'School folder',k?'One document selected':'Worksheet.pdf · Private notes.txt',k?6:1)+row('Audience',k>=2?'Restricted':'Choose access')+row('Owner','You')+row('Tutor',k===6?'Removed':k>=3?'ana@example.org':'No invitation')+row('Role',k===6?'No access':k>=4?'Viewer · Read only':'—')+badge(k===6?'✓ Only you have access':k===5?'Ana can view the worksheet':'No invitation sent')
}
function vault(){
 if(k===5)return card('Vault locked','2 entries protected · Simulation only',2)+badge('✓ Vault locked in the example')
 return card('Practice vault','Masked examples only · No real passwords',2)+row('Mail · Entry A','••••••••••••')+(k?row('Library · Entry B',k===1?'New entry':'••••••••••••••••'):row('Library','No entry yet'))+badge(['Vault open','Website · library.example','New example generated','Saved for library.example','✓ Website matched · Fill complete'][k])
}
function auth(){
 return card('Class account','Security settings',3)+row('Second step',k<2?'Off':k===2?'Waiting for confirmation':'On')+row('Recovery',k<4?'Not prepared':'Stored separately')+ (k===2||k===4?'<div class="diPrompt">'+icon(8)+'<b>'+(k===2?'Class laptop · Set up sign-in':'Unknown device · Sign in now?')+'</b>'+(k===2?'You started this setup.':'You did not start this request.')+'</div>':badge(['Account home','Choose a method','','✓ Setup confirmed','','✓ Unrecognised request denied','✓ Recent activity reviewed'][k]))
}
function phishing(){
 if(k>=4)return card(k===4?'Reported':'Inbox clear',k===4?'Suspicious message marked':'Report retained · Message removed',4)+badge('✓ No payment made')
 return card('Parcel Desk',k?'delivery@alerts.example':'New message · Sender hidden',4)+'<div class="diLetter"><b>Delivery on hold</b><p>Pay the delivery fee within 10 minutes or your parcel will be returned.</p>'+(k>=2?'<span>Card details requested · Example only</span>':'')+'</div>'+(k===3?badge('Official delivery app · Nothing to pay'):badge('Unexpected message · Do not use its link',true))
}
function privacy(){
 return card('Map app','Find a library near me',5)+(k?row('Location',k>=2?'While using the app':'Not decided')+row('Accuracy',k>=3?'Approximate':'Not decided')+row('Contacts',k>=4?'Denied':'Not decided')+row('Microphone',k>=5?'Denied':'Not decided'):'')+(k===6?badge('✓ Town Library · Nearby results found'):badge('Only allow access needed for this task'))
}
function application(){
 if(!k)return card('Computer skills workshop','Official address from your guide · learn.example',6)
 if(k>=5)return card('Application received','Computer skills workshop',6)+row('Reference','MT-025')+row('Decision','Pending')+badge(k===6?'✓ Reference kept in this example':'Do not submit again')
 const details=card('Mia Park','mia@example.org · Fictional applicant',6)
 if(k===1)return details+(practice?'<div class="diInputs"><label>Full name<input id="diName" autocomplete="off" maxlength="45" placeholder="Use the sample name"></label><label>Email address<input id="diMail" type="email" autocomplete="off" maxlength="75" placeholder="Use the sample address"></label></div>':row('Full name','Mia Park')+row('Email','mia@example.org'))
 if(k===2)return details+row('Worksheet-draft.pdf','180 KB · Page 2 blank')+row('Worksheet-final.pdf','420 KB · Both pages complete')
 return details+row('Destination','learn.example')+row('Attachment','Worksheet-final.pdf')+row('File size','420 KB')+badge(k===3?'Check the details before continuing':'✓ Reviewed · Not submitted yet')+btn('Edit form','edit',false)+btn('Change file','file',false)
}
const scenes=[cloud,share,vault,auth,phishing,privacy,application]
function btn(text,op,lit){return `<button type="button" class="${lit?'diPrimary':'soft'}" onclick="independence.act('${op}')">${text}</button>`}
function view(i,j){
 n=i-18;u=material[n];k=0;validated=false;practice=!!j
 return '<section class="diLab" id="diLab" aria-label="Learning simulation">'+draw()+'</section><details><summary>'+u.extra[0]+'</summary><p>'+u.extra[1]+'</p></details>'
}
function draw(){
 const step=u.steps[k],end=!step
 let actions=''
 if(!end){
  const form=n===6&&k===1&&practice
  const correct=btn(form?'Continue to files →':step[2],'advance',!practice||form)
  const other=btn(step[3],'retry',false)
  actions=!practice||form?correct:(k+n)%3===1?correct+other:other+correct
 }
 return `<div class="diCoach"><small>${end?'Complete':(practice?'Your turn':'Guided demo')+' · '+(k+1)+' of '+u.steps.length}</small>
 <h3 tabindex="-1">${end?(practice?'You did it!':'Ready to try it yourself?'):step[0]}</h3><p>${end?u.result:step[1]}</p></div>
 <div class="diPanel"><div class="diTop">${icon(n)}${u.app}<span>Simulation</span></div>
 <div class="diScene">${scenes[n]()}</div><div id="diAdvice" role="alert"></div>
 ${actions?'<div class="diActions">'+actions+'</div>':''}</div>
 <div class="diFoot">${k&&!(n===6&&k>=5)?btn('← Back','back',false):''}${btn('↻ Restart','reset',false)}${end?btn(practice?'Start quiz →':'Practise →','finish',true):''}</div>
 <div class="diSafe">${n===6?'Use only the sample details. No form or file is sent.':'Fictional examples only · No real account or device changes.'}</div>`
}
function act(op){
 const box=el('diLab'),advice=el('diAdvice')
 if(op==='finish'){webTab(practice?2:1);return}
 if(op==='retry'){advice.textContent=u.steps[k][4];return}
 if(op==='reset'){k=0;validated=false}
 if(op==='back')k=Math.max(0,k-1)
 if(op==='edit')k=1
 if(op==='file')k=2
 if(op==='advance'){
  if(n===6&&practice&&k===1){
   const name=el('diName'),mail=el('diMail')
   if(!/^mia\s+park$/i.test(name.value.trim())){advice.textContent='Use the sample name Mia Park. Your own name stays private.';name.focus();return}
   if(mail.value.trim()!=='mia@example.org'){advice.textContent='Check the sample email. Type mia@example.org, including the @ sign.';mail.focus();return}
   validated=true
  }
  k++
  if(k===u.steps.length&&practice){webState.done[18+n]=true;save();refreshDesk(18+n,true);el('webQuiz').disabled=false}
 }
 box.innerHTML=draw()
 if(n===6&&practice&&validated&&k===1){el('diName').value='Mia Park';el('diMail').value='mia@example.org'}
 box.querySelector('h3').focus({preventScroll:true})
 if(box.getBoundingClientRect().top<0||box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'start'})
}
return {view,definition,act}
})()
