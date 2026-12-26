const studio=(()=>{
const units=[
['A presentation is a sequence of screens called slides. Each slide helps an audience understand one part of your message.',
'Your team needs to decide whether a workshop fits a CHF 100 limit. Plan three slides that lead to a decision.',
'Start on paper. Write the question, the evidence and the action on three separate lines. In PowerPoint for Windows, Ctrl+M adds a slide.',
['Open with the question the team must answer.|Can we afford the workshop?|Monthly update|0|A question tells the team what to listen for.|A general title gives the month but leaves the decision unclear.',
'Support the question with a measurable fact.|Everyone likes workshops|Costs total CHF 90|1|A total lets the team compare cost with the limit.|Popularity does not tell us what the event costs.',
'Close with a decision the team can take.|Approve the CHF 90 plan|Thank you|0|Your last slide asks for a specific decision.|A thank-you is polite. The team still needs a next step.'],
['What shapes your plan first?|Audience and purpose|Background colour|0|Know who needs the message and why.','Which supports a cost claim?|A receipt total|A welcome photo|0|Amounts provide evidence.','Which ending invites action?|The end|Approve the plan today|1|The second ending names a decision.']],
['A layout arranges text and pictures on a slide. A placeholder is a space ready for content such as a heading or chart.',
'Give the title, figures and decision their own places. Watch how each layout changes what stands out.',
'In PowerPoint, try Home → Layout. Choose a title slide for the opening. Use two content areas to compare two figures.',
['Give the opening one clear headline.|Two columns|Title slide|1|A single title gives the opening a clear focus.|Two columns split the headline before you have anything to compare.',
'Place the limit and spending side by side.|Two columns|Title only|0|Both amounts now share the same visual weight.|A title alone leaves the amounts out.',
'Keep the decision directly below the comparison.|Add a takeaway|Add a second title|0|The decision follows the two numbers.|Another title repeats the topic without explaining the result.'],
['What is a placeholder?|A file name|A space for content|1|It holds text or another object.','Which layout compares two amounts?|Two columns|Title only|0|Side-by-side values are easy to compare.','Where is a layout chosen in this exercise?|Home → Layout|Print|0|Layout changes the arrangement.']],
['Contrast means how clearly text stands out from its background. Type size and spacing also affect how easily someone can read a slide.',
'Design for the person at the back of the room. Make the decision visible even to someone who cannot distinguish the colours.',
'Try a large plain font, a short sentence and a clear background. Check the slide at presentation size. Use words alongside colour.',
['Make the headline easy to see from a distance.|Small type|Large type|1|The headline fills more of the slide.|Small type is difficult to see at a distance.',
'Make the words stand out against white.|Dark navy|Pale grey|0|Dark text separates the words from the background.|Pale text blends into the page.',
'Explain the green symbol in words.|Green dot only|Add “Within budget”|1|The label communicates the result without relying on colour.|The dot has no meaning without a label.'],
['What is contrast?|A difference in light and dark|A slide number|0|Contrast helps separate text and background.','What helps someone who cannot see colour?|More colours|A written label|1|Text states the meaning.','What is a useful final check?|View from the back|Count the fonts|0|Test the actual viewing distance.']],
['Visual evidence is a picture or chart that supports a claim. A bar chart compares amounts using the lengths of bars.',
'Show why the workshop fits the limit. Compare CHF 90 planned spending with CHF 100 available.',
'Use Insert → Chart and choose Bar. Start the value axis at zero. Add the units and check every number against the original sheet.',
['Pick a visual that compares amounts.|Bar chart|Decorative star|0|The bars show the difference in length.|A star cannot show the two values.',
'Make the units and exact values visible.|Hide labels|Show CHF values|1|Readers can check both amounts directly.|The bars alone cannot tell us the exact currency.',
'Choose the conclusion supported by the chart.|CHF 10 left|CHF 90 left|0|100 minus 90 leaves 10.|CHF 90 is the planned cost. Subtract it from the limit.'],
['What should a bar chart start at here?|90|Zero|1|Zero keeps the lengths proportional.','Which label gives a unit?|CHF 90|90|0|CHF identifies the currency.','Where should the numbers come from?|A guess|The source sheet|1|Check the chart against the data.']],
['Speaker notes are reminders for the presenter. Presenter View can show your notes alongside a preview while the audience sees the slide.',
'Rehearse the workshop decision. Keep your speaking prompt off the audience screen.',
'Write a cue under Notes. Before sharing, check which window or display the audience will see. In PowerPoint for Windows, F5 starts from the beginning and Esc exits.',
['Keep a reminder for yourself.|Put cue on slide|Put cue in notes|1|Your reminder is in the presenter area.|Everyone can see the reminder on the slide.',
'Inspect the view intended for the room.|Audience view|Presenter view|0|The audience sees the headline without your notes.|Presenter view includes your reminder.',
'Advance to the decision slide.|Stay here|Next slide|1|The audience can now see the request.|You are still showing the cost summary.'],
['Who needs speaker notes?|Presenter|Everyone|0|They guide your delivery.','What should you check before sharing?|The file size only|Which screen is visible|1|Confirm that only the intended content appears.','Which key exits a desktop slide show?|Esc|Tab|0|Esc ends the show.']],
['An email folder groups related messages. Moving a message changes where you find it. A flag marks an item that needs attention.',
'File the workshop quote and keep the approval request easy to find. This mailbox contains sample messages only.',
'In your mail app, create a folder and use Move on the selected message. Search by sender or subject if you lose sight of it.',
['Create a place for workshop correspondence.|Workshop folder|Personal folder|0|A clear name makes the folder easy to recognise.|Personal is too broad for this project.',
'Move the printing quote and leave the approval request in Inbox.|Move approval|Move quote|1|The quote now appears under Workshop.|The approval request needs to stay in the inbox.',
'Mark the message that needs your reply.|Flag approval|Flag newsletter|0|The flag points to the pending decision.|The newsletter does not need a reply.'],
['What does Move change?|The sender|The message location|1|Look in the destination folder.','Which action marks a follow-up?|Flag|Print|0|A flag is a reminder.','How can you find a missing quote?|Search its subject|Create a blank email|0|Search can locate filed messages.']],
['A calendar invitation gives people a time, a place and a purpose. A conflict happens when two events overlap.',
'Plan a 30-minute budget review on Tuesday. The team already has a call from 09:00 to 09:30. Nothing will be sent.',
'In the calendar, create an event, check availability, confirm the time zone and add a meeting location. Review the guest list before sending.',
['Choose a free half hour in Bern local time.|09:15–09:45|10:00–10:30|1|The earlier call has finished by ten.|The first 15 minutes overlap the team call.',
'State why the team is meeting.|Review the CHF 90 plan|Quick chat|0|The title tells guests what to prepare.|Guests cannot tell what to bring.',
'Give guests a specific place to meet.|Location pending|Room 2|1|The draft now includes time, purpose and place.|Guests still need directions.'],
['When do events conflict?|When they overlap|When both have titles|0|Overlapping times cause a conflict.','Which detail helps remote colleagues interpret time?|Font|Time zone|1|Local times can differ.','Which title helps guests prepare?|Review the workshop budget|Hello|0|A clear topic guides preparation.']],
['Co-editing means working on the same shared file. A viewer can read it. An editor can change it. A comment lets someone ask a question about a specific part.',
'Let Sara help revise the report while keeping access limited to your project. This is a simulation with no real sharing.',
'Use Share and inspect the named recipients and access level. A shared link can point to one current version. An attachment creates a separate copy.',
['Keep one shared working copy.|Send a separate copy|Use shared document|1|Both contributors can refer to the same version.|A separate attachment can drift out of date.',
'Give editing access only to Sara in the simulation.|Sara can edit|Anyone can edit|0|The named collaborator can update the draft.|A public edit link is broader than this task needs.',
'Ask about the source without replacing the total.|Overwrite the total|Comment on CHF 90|1|The number stays intact and the question is attached.|Changing a figure before checking it can introduce an error.'],
['Which role allows changes?|Editor|Viewer|0|Editors can change the document.','What keeps one working version?|Two attachments|A shared document|1|Everyone uses the same copy.','How can you question a figure?|Leave a comment|Erase it|0|Comments preserve the original.']],
['Tracked changes record proposed edits so a reviewer can decide which ones become part of the document.',
'Compare two suggestions with the source figures. The approved room is Room 2. Printing costs CHF 30 and materials cost CHF 60.',
'In Word, use Review → Track Changes before editing. Review each suggestion using Accept or Reject. Hiding markup only changes the view.',
['The draft says Room 1. Check the booking and review the change to Room 2.|Accept room change|Reject room change|0|Room 2 matches the booking.|Room 1 conflicts with the booking.',
'The proposed total is CHF 95. Compare it with 30 + 60.|Accept CHF 95|Keep CHF 90|1|You kept the total supported by the two costs.|The two amounts add to 90.',
'Check the clean version after both decisions.|Show final copy|Show suggestions|0|The final draft shows the correct room and cost.|This view still displays the review history.'],
['What does Accept do?|Applies the suggestion|Deletes the file|0|The change becomes part of the text.','Does hiding markup resolve edits?|Yes|No|1|You still need to review them.','What verifies a total?|The latest suggestion alone|The original costs|1|Add the recorded amounts.']],
['A budget report explains what is available, what you expect to spend and which decision you need. A useful report connects the figures to a clear request.',
'Deliver a three-slide workshop proposal. Printing costs CHF 30 and materials cost CHF 60. Your spending limit is CHF 100.',
'Check the sum first. Subtract spending from the limit, then state the decision. Rehearse with the arrow buttons and change the sample costs to test another scenario.',
['Choose the total of printing and materials.|CHF 60|CHF 90|1|30 + 60 = 90. Both costs are included.|That amount covers only materials.',
'Calculate what remains from CHF 100.|CHF 10 remaining|CHF 10 over|0|100 − 90 = 10 remaining.|Spending is below the limit.',
'Ask for a decision based on your figures.|Increase the limit|Approve CHF 90|1|Your three slides are ready to rehearse. Try changing the costs below.|The current plan already fits.'],
['Which figure is the spending limit?|CHF 100|CHF 30|0|The limit is the maximum available.','If costs rise to CHF 105, what happens?|CHF 5 left|CHF 5 over|1|105 exceeds 100 by five.','What should a final slide include?|A clear request|Every receipt|0|Give the audience a decision to make.']]
]
let i,t,k,chosen,slide,cost
function reset(id,tab){i=id-20;t=tab;k=slide=0;chosen=[];cost=30}
function step(j){let [task,a,b,key,yes,no]=units[i][3][j].split('|');return {task,opts:[a,b],key:+key,yes,no}}
const ok=j=>chosen[j]===step(j).key
const choice=(j,fallback='…')=>chosen[j]==null?fallback:step(j).opts[chosen[j]]
function graph(total,labels=true){
 return [['Limit',100],['Plan',total]].map(([name,v])=>'<div class="bar31">'+name+'<span><i style="width:'+100*v/Math.max(100,total)+'%"></i></span>'+(labels?'CHF '+v:'')+'</div>').join('')
}
function deck(){
 const total=cost+60,d=100-total
 return '<div class="stage31 dark31"><small>WORKSHOP PROPOSAL　 /　0'+(slide+1)+'</small>'+[
 '<h2>Can we afford the workshop?</h2>Printing CHF '+cost+'　 +　 Materials CHF 60',
 '<h2>CHF '+Math.abs(d)+(d<0?' over the limit':' remaining')+'</h2>'+graph(total),
 '<h2>'+(d<0?'Revise the plan':'Approve CHF '+total)+'</h2>'+(d<0?'Reduce spending by CHF '+(-d)+' to meet the limit.':'The proposal fits our CHF 100 limit.')
 ][slide]+'</div><div class="row"><button '+(!slide?'disabled':'')+' onclick="studio.move(-1)">← Previous slide</button> '+(slide+1)+' / 3 <button '+(slide===2?'disabled':'')+' onclick="studio.move(1)">Next slide →</button></div>'
}
function preview(){
 const has=j=>chosen[j]!=null
 const title='Workshop budget',cue='Pause and ask for questions.'
 let h=''
 if(i===0)h=[0,1,2].map(j=>'<div class="line31">'+['01 · Question','02 · Evidence','03 · Decision'][j]+'<b>'+choice(j)+'</b></div>').join('')
 if(i===1)h=(!has(0)?'Choose an opening layout':!ok(0)?'<div class="cols31"><b>Workshop</b><b>budget</b></div>':'<h2>'+title+'</h2>')+(ok(1)?'<div class="cols31"><b>Limit<br>CHF 100</b><b>Plan<br>CHF 90</b></div>':has(1)?'':'Choose a layout for the figures.')+(has(2)?'<h3>'+(ok(2)?'Approve the plan with CHF 10 left':title)+'</h3>':'')
 if(i===2)h='<div style="font-size:'+(ok(0)?'1.8em':'14px')+';color:'+(!ok(1)?'#cdd6df':'#122a46')+';font-weight:750">CHF 90 of CHF 100</div><p style="color:#09664d">● '+(ok(2)?'Within budget':'')+'</p>'
 if(i===3)h='<h3>'+choice(2,'Workshop costs')+'</h3>'+(ok(0)?graph(90,ok(1)):has(0)?'<h2>★</h2>':'Limit CHF 100 · Plan CHF 90')
 if(i===4)h='<small>Audience · Slide '+(ok(2)?2:1)+'</small><h2>'+(ok(2)?'Approve the workshop plan':'CHF 90 of CHF 100')+'</h2>'+(has(0)&&!ok(0)?cue:'')+(!ok(1)?'<aside>Presenter notes · '+(ok(0)?cue:'Empty')+'</aside>':'')
 if(i===5)h='<b>Inbox</b><div class="line31">'+(has(1)&&!ok(1)?'Printing quote':(ok(2)?'⚑ ':'')+'Approval request')+'</div>'+(!has(1)?'Printing quote<br>':'')+(has(2)&&!ok(2)?'⚑ ':'')+'Newsletter<aside>'+choice(0,'New folder')+'　/　'+(has(1)?ok(1)?'Printing quote':'Approval request':'Empty')+'</aside>'
 if(i===6)h='<small>Tuesday · Bern · Draft</small><h3>'+choice(1,'Untitled event')+'</h3><div class="line31">09:00–09:30　Team call</div><aside>'+choice(0,'Choose a time')+'　'+(has(0)&&!ok(0)?'⚠ Overlap':'')+'</aside>Location · '+choice(2,'Pending')
 if(i===7)h='<small>'+choice(0,'Draft')+'</small><h3>Workshop report</h3>Planned cost · '+(has(2)&&!ok(2)?'<del>CHF 90</del> CHF 95':'CHF 90')+'<aside>Access · '+choice(1,'Only me')+'</aside>'+(ok(2)?'Comment · Sara, can you confirm the source?':'')
 if(i===8)h='<small>'+(ok(2)?'Final copy':'Review · Workshop report')+'</small><h3>'+(has(0)?ok(0)?'Room 2':'Room 1':'<del>Room 1</del> → Room 2')+'</h3>Cost · '+(has(1)?ok(1)?'CHF 90':'CHF 95':'CHF 90 → CHF 95')+(!ok(2)?'<aside>Suggestions · Room 1 → 2　 /　 CHF 90 → 95</aside>':'')
 if(i===9){
 if(ok(2))return '<div id="deck31" aria-live="polite">'+deck()+'</div><label>Printing cost · CHF <output id="cost31">'+cost+'</output><input aria-label="Printing cost in CHF" type="range" min="10" max="70" step="5" value="'+cost+'" oninput="studio.price(this.value)"></label>'
 h='<small>Report draft · Limit CHF 100</small><h2>'+choice(0,'Total pending')+'</h2>'+choice(1,'Balance pending')+'<aside>'+choice(2,'Decision pending')+'</aside>'
 }
 return '<div class="stage31">'+h+'</div>'
}
function show(){
 const q=step(k),right=ok(k),picked=chosen[k]!=null,rehearse=i===9&&k===2&&right
 return '<div class="studio31"><div class="head31">'+(i<5?'Slide studio':i===9?'Presentation rehearsal':'Team workspace')+'　 /　 Simulation</div><div class="pad31"><small>Step '+(k+1)+' of 3 · '+(t?'Practice':'Walkthrough')+'</small><h3>'+(rehearse?'Rehearse your proposal':q.task)+'</h3>'+
 (rehearse?'':q.opts.map((x,j)=>'<button aria-pressed="'+(chosen[k]===j)+'" onclick="studio.pick('+j+')">'+x+'</button>').join(''))+
 '<div role="status" class="'+(picked&&!right?'retry31':'')+'">'+(picked?(right?q.yes:q.no+' Try the other option.'):t?'Choose an option to see its effect.':'Try “'+q.opts[q.key]+'” or compare both choices.')+'</div>'+preview()+
 '<div class="row">'+(right?'<button class="suggest" onclick="studio.next()">'+(k<2?'Continue →':t?'Take the quiz →':'Practise independently →')+'</button>':'')+'<button onclick="officeLab.go('+t+')">Restart exercise</button></div></div></div>'
}
function draw(){let b=document.querySelector('.olab');b.innerHTML=show();b.focus({preventScroll:true})}
function pick(j){chosen[k]=j;if(t&&k===2&&ok(k))officeLab.finishSheet();draw()}
function next(){if(!ok(k))return;if(k===2)return officeLab.go(t?2:1);k++;draw()}
function move(d){slide=Math.max(0,Math.min(2,slide+d));document.querySelector('#deck31').innerHTML=deck()}
function price(v){cost=Number(v);document.querySelector('#cost31').textContent=cost;move(0)}
return {units,reset,show,pick,next,move,price}
})()
