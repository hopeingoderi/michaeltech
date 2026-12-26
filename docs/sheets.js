const sheets30=(()=>{
const units=[
['A spreadsheet is a grid for organising information and making calculations. A workbook is the file. Inside it, each sheet is a separate grid.',
'Start a spending record. Put one purchase on each row so you can change it later.',
'In Excel, choose New → Blank workbook. Double-click a sheet tab to rename it. Press Tab to move right after an entry.',
[['Start a blank workbook.','New workbook','You have an empty grid. The tab below identifies the sheet.'],['Give this sheet a useful name.','Rename to Expenses','Expenses tells you what belongs here.'],['Enter 45 for food in B2.','45','You recorded a number you can use in calculations.']],
['What holds several sheets?|Workbook|Cell|0|The workbook is the file.','How should you record two purchases?|In one long sentence|On separate rows|1|Separate rows make each purchase easy to change.','What moves you one cell right after typing?|Tab|Backspace|0|Tab advances to the next cell.']],
['A cell is one box. Its address starts with a column letter and ends with a row number. B3 means column B, row 3.',
'Find the transport price. Follow B down and 3 across until they meet.',
'Click a cell to see its address above the grid. Arrow keys move between neighbouring cells. In Excel, F2 edits the selected cell.',
[['Select the label in column A, row 3.','A3','A3 contains the word Transport.'],['Move right to the amount in B3.','B3','You found the number beside Transport.'],['Correct the transport amount to 35.','35','Only the value at B3 changed.']],
['Which part of B3 is the column?|3|B|1|Letters label columns.','Which cell is below B3?|B4|C3|0|Move down one row and keep B.','Where is the value beside A2?|A3|B2|1|Move right one column on the same row.']],
['A number format changes how a value looks. Currency adds a money label. A date format can spell out the month to avoid confusion.',
'Make a receipt easy to read for a colleague who uses a different date format.',
'In Excel select the cells and press Ctrl+1 to open Format Cells. Choose Currency or Date. Check the currency symbol before sharing.',
[['Show the amounts in Swiss francs.','CHF currency','The numbers now show CHF and two decimal places.'],['Make the month clear in the date column.','Written month','The month name removes the ambiguity of a numeric date.'],['Enter 12.5 for food to test the format.','12.5','The stored number 12.5 displays as CHF 12.50.']],
['Does formatting change francs into euros?|Yes|No|1|A currency label does not convert the amount.','Which date is clearer internationally?|5 March 2026|05/03/26|0|Writing the month avoids reversing day and month.','How does 7 look with two decimal places?|7.00|700|0|Trailing zeros show precision without changing the amount.']],
['A formula is a calculation that starts with =. Cell addresses tell the spreadsheet where to get the numbers.',
'Add food and transport. Change one price and see why a formula is useful.',
'In Excel select an empty cell, type =B2+B3 and press Enter. The cell shows the answer. The formula bar shows the calculation.',
[['Select the empty result cell B5.','B5','The answer will appear here.'],['Add the amounts in B2 and B3. Type =B2+B3.','=B2+B3','The result uses two cell addresses. Books is excluded.'],['Change food in B2 to 60.','60','The result updated without retyping the formula.']],
['Which starts a formula?|=|?|0|The equals sign introduces a calculation.','What does =B2+B3 add?|The row numbers|The values in those cells|1|Addresses point to values.','What happens when B2 changes?|The result recalculates|The formula disappears|0|The formula keeps its references.']],
['A function is a named calculation. SUM adds values. AVERAGE divides their total by the number of numeric entries. B2:B4 includes both ends and every cell between.',
'Compare the total spent with the average amount per category.',
'Type =SUM(B2:B4) in B5 and =AVERAGE(B2:B4) in B6. Keep totals outside the range. This simulator uses English formula names.',
[['Total all three amounts in B5 with =SUM(B2:B4).','=SUM(B2:B4)','The total includes food, transport and books.'],['Calculate the mean in B6 with =AVERAGE(B2:B4).','=AVERAGE(B2:B4)','The average is the total divided by three.'],['Set Books in B4 to 0.','0','Zero counts as a numeric entry, so the divisor is still three.']],
['Which function adds amounts?|AVERAGE|SUM|1|SUM returns the total.','How many cells are in B2:B4?|Three|Two|0|The range includes B2, B3 and B4.','What is the average of 6, 3 and 0?|4.5|3|1|Nine divided by three is three.']],
['A relative reference moves when you copy a formula. A fixed reference such as $B$5 keeps the same column and row. The dollar signs here mean “stay here”.',
'Estimate a 10% reserve for each cost. Every row uses the same rate.',
'In Excel, select a reference while editing and try F4 to cycle reference types. The star * means multiply.',
[['In C2 multiply food by the fixed rate. Enter =B2*$B$5.','=B2*$B$5','B2 supplies the cost. B5 holds the rate.'],['Copy the calculation into C3 and C4.','Fill down','C3 uses B3 and C4 uses B4. Both keep $B$5. Select a result to inspect its formula.'],['Change the rate in B5 to 20%.','20%','Every reserve doubled because each formula uses B5.']],
['Which stays fixed when copied?|$B$5|B5|0|Both the column and row are locked.','Copy =B2*$B$5 down once. What changes?|B5 becomes B6|B2 becomes B3|1|The relative cost moves down.','What does * do?|Multiply|Divide|0|Multiplication calculates the share of each cost.']],
['Sorting rearranges whole rows. Filtering temporarily hides rows that do not match a condition.',
'Find the largest costs while keeping every price beside the correct label.',
'In Excel select the entire table before sorting. Use Data → Filter to show a subset. Clear the filter to see everything again.',
[['Put the largest cost first.','Largest first','The labels travelled with their amounts.'],['Show only amounts of CHF 30 or more.','At least 30','The smaller amount is hidden. Its row number is missing.'],['Bring back all rows.','Clear filter','All entries are visible again in sorted order.']],
['What should move with a sorted price?|Its label|Only the price|0|Keep each record together.','What does a filter do?|Deletes rows|Hides some rows|1|Clearing it restores the view.','Does CHF 30 meet “at least 30”?|Yes|No|0|The boundary is included.']],
['A bar chart turns numbers into lengths. Each bar begins at zero. A longer bar represents a larger amount on the same scale.',
'Show which category costs the most. Change one amount and watch the comparison change.',
'Select the labels and amounts together. Choose Insert → Bar Chart. Give the chart a title and include the unit. Leave the total out of the categories.',
[['Select the labels and amounts together.','Select A1:B4','The highlighted range includes both headings and all three categories.'],['Display spending as horizontal bars.','Insert bar chart','Each bar has a label and an exact amount in CHF.'],['Change Books in B4 to 75.','75','Books now has the longest bar. The scale adjusts to the largest value.']],
['What does a longer bar mean here?|A larger amount|A later date|0|Length represents spending.','Which data belongs in the chart?|Amounts alone|Labels and amounts|1|The label identifies each bar.','Why exclude the total?|It repeats the combined categories|It is always zero|0|A total is not a fourth category.']],
['A budget compares money available with planned spending. The balance is what remains after subtracting expenses. A negative balance means the plan costs more than the amount available.',
'Plan a fictional month with CHF 100 for three categories. Test a change and bring the plan back within the limit.',
'Add expenses first. Subtract the total in B5 from the limit in B6. Change one amount at a time and observe the balance. Use sample numbers only.',
[['Total the expenses in B5 using =SUM(B2:B4).','=SUM(B2:B4)','Compare this total with the CHF 100 limit.'],['In B7 enter =B6-B5 to find the balance.','=B6-B5','A minus sign means the plan is over the limit.'],['Try a lower book cost of CHF 15 in B4.','15','The revised plan fits. Try another cost to see when the balance goes negative.']],
['How do you calculate the balance?|Limit minus expenses|Expenses plus limit|0|Subtract spending from the available amount.','What does a balance of −10 mean?|10 left|10 over the limit|1|Spending exceeds the limit by 10.','What happens if spending drops by 5?|Balance rises by 5|Balance falls by 5|0|Less spending leaves more available.']]
]
let i,t,k,done,sel,values,rate,undo,free
const amount=x=>x.toFixed(2),labels=['Food','Transport','Books']
function reset(id,tab){
 i=id-11;t=tab;k=0;done=false;free=false;sel='A1';values=[45,30,i===8?40:15];rate=10;undo=[]
 if(t)values[1]=i===1?25:40
}
function grid(){
 const z=k+Number(done),sum=values.reduce((a,b)=>a+b,0),rows=[],form={},extra=i===2||i===5
 let order=i===6&&z?[0,1,2].sort((a,b)=>values[b]-values[a]):[0,1,2]
 const add=(r,...v)=>rows.push([r,v])
 add(1,'Item',i===2?'Amount':'CHF',i===2?'Date':'Reserve')
 for(let [idx,j] of order.entries()){
 let r=idx+2
 if(i===6&&z===2&&values[j]<30)continue
 let calc=i===5&&(z>=2||z===1&&!idx)
 if(calc)form['C'+r]='=B'+r+'*$B$5'
 add(r,labels[j],i===0&&z<3?'':i===2&&z?'CHF '+amount(values[j]):values[j],i===2?(z>=2?(5+j)+' March 2026':'0'+(5+j)+'/03/26'):calc?amount(values[j]*rate/100):'')
 }
 if(i===0&&z===3&&!free)rows.slice(2).forEach(([,v])=>v[1]='')
 if(i===0&&z<2)rows.forEach(([r,v])=>v.fill(''))
 if(i===3){add(5,'First two',z>=2?amount(values[0]+values[1]):'');if(z>=2)form.B5='=B2+B3'}
 if(i===4||i===8){add(5,'Total',z?amount(sum):'');if(z)form.B5='=SUM(B2:B4)'}
 if(i===4){add(6,'Average',z>=2?amount(sum/3):'');if(z>=2)form.B6='=AVERAGE(B2:B4)'}
 if(i===5)add(5,'Rate',rate+'%')
 if(i===8){add(6,'Limit',100);add(7,'Balance',z>=2?amount(100-sum):'');if(z>=2)form.B7='=B6-B5'}
 let current=''
 let html='<table><thead><tr><th></th><th>A</th><th>B</th>'+(extra?'<th>C</th>':'')+'</tr></thead><tbody>'
 for(let [r,v] of rows){
 html+='<tr><th>'+r+'</th>'
 for(let c=0;c<(extra?3:2);c++){
 let a='ABC'[c]+r,x=v[c]??''
 if(a===sel)current=form[a]??x
 html+='<td><button class="'+(sel===a?'selected':i===7&&z?'range':'')+'" aria-label="'+a+' '+x+'" aria-pressed="'+(sel===a)+'" onclick="sheets30.cell(\''+a+'\')" onkeydown="sheets30.arrow(event)">'+x+'</button></td>'
 }
 html+='</tr>'
 }
 let balance=i===8&&z>=2?'<div class="balance '+(sum>100?'over':'')+'">'+(sum>100?'Over limit':'Remaining')+' · CHF '+amount(Math.abs(100-sum))+'</div>':''
 let chart=(i===7||i===8)&&z>=2?'<div class="bars"><b>Monthly spending · CHF</b>'+values.map((x,j)=>'<div>'+labels[j]+'<span><i style="width:'+100*x/Math.max(...values,1)+'%"></i></span>'+amount(x)+'</div>').join('')+'</div>':''
 return '<div class="formula"><b>'+sel+'</b><em>ƒx</em>'+current+'</div>'+html+'</tbody></table><div class="sheetname">'+(i===0&&z<2?'Sheet1':'Expenses')+'</div>'+balance+chart
}
function show(){
 let u=units[i],step=u[3][k],target=step[1],last=k===u[3].length-1,entry=/^(=|\d)/.test(target),choice=/^[AB]\d$/.test(target)
 let buttons=u[3].map(x=>x[1]).filter(x=>!/^([AB]\d|=|\d)/.test(x))
 let addr=['B2','B3','B2',k===1?'B5':'B2',['B5','B6','B4'][k],k?'B5':'C2','','B4',['B5','B7','B4'][k]][i]
 let controls=entry?'<form onsubmit="sheets30.apply(this.elements[0].value);return false"><label>'+addr+' <input aria-label="Value for '+addr+'" maxlength="32" autocomplete="off" value="'+(t?'':target)+'"></label><button>Apply to '+addr+'</button></form>':choice?'Select the cell in the grid.':buttons.map(x=>'<button class="'+(!t&&x===target?'suggest':'')+'" onclick="sheets30.apply(\''+x+'\')">'+x+'</button>').join('')
 let next=last?'officeLab.go('+(t?2:1)+')':'sheets30.next()'
 if(done)controls='<button class="suggest" onclick="'+next+'">'+(last?t?'Take the quiz →':'Practise independently →':'Continue →')+'</button>'
 let more=last&&done&&i!==6&&i!==0?'<form onsubmit="sheets30.change(this);return false"><label>Try another amount <select aria-label="Category">'+labels.map((x,j)=>'<option value="'+j+'">'+x+'</option>').join('')+'</select></label><input type="number" aria-label="Amount in CHF" required min="0" max="99999" step=".01" placeholder="CHF"><button>Update</button>'+(undo.length?'<button type="button" onclick="sheets30.back()">Undo</button>':'')+'</form>':''
 return '<div class="xl"><div class="xlhead">▦　Spreadsheet practice　 /　 '+(t?'Your turn':'Walkthrough')+'</div><div class="xlbody"><small>Step '+(k+1)+' of '+u[3].length+'</small><h3>'+(done?(free?'Explore the numbers':target+' ✓'):step[0])+'</h3>'+controls+'<div role="status" id="xlmsg">'+(done?(free?'Your sample has changed. Check the updated values below.':step[2]):'')+'</div><div id="xlgrid">'+(i===0&&!k&&!done?'<div class="emptyxl">Choose New workbook to begin.</div>':grid())+'</div>'+more+'<button onclick="officeLab.go('+t+')">Restart exercise</button></div></div>'
}
function draw(){let b=document.querySelector('.olab');b.innerHTML=show();b.focus({preventScroll:true})}
function apply(x){
 let steps=units[i][3],target=steps[k][1]
 if(done)return
 if(x.trim().replace(/\s/g,'').toUpperCase()!==target.replace(/\s/g,'').toUpperCase()){document.querySelector('#xlmsg').textContent='Try '+target+'. The sheet has not changed.';return}
 if(/^\d/.test(target)){
 if(i===5){sel='B5';rate=20}
 else{let j=[0,1,0,0,2,0,0,2,2][i];values[j]=Number(target);sel='B'+(j+2)}
 }else if(target.startsWith('='))sel=i===5?'C2':i===8&&k?'B7':i===4&&k?'B6':'B5'
 else if(i===6)sel='A1'
 else if(i===2)sel=k?'C2':'B2'
 else if(i===5)sel='C3'
 done=true
 if(t&&k===steps.length-1)officeLab.finishSheet()
 draw()
}
function cell(a){
 sel=a
 if(!done&&/^[AB]\d$/.test(units[i][3][k][1])&&units[i][3][k][1]===a)return apply(a)
 document.querySelector('#xlgrid').innerHTML=grid()
 document.querySelector('#xlgrid .selected')?.focus({preventScroll:true})
 if(!done)document.querySelector('#xlmsg').textContent=a+' selected. '+units[i][3][k][0]
}
function arrow(e){
 let cells=[...document.querySelectorAll('#xlgrid button')],d={ArrowUp:-(i===2||i===5?3:2),ArrowDown:i===2||i===5?3:2,ArrowLeft:-1,ArrowRight:1}[e.key]
 if(!d)return
 e.preventDefault();let b=cells[cells.indexOf(e.target)+d];if(b&&(Math.abs(d)>1||b.closest('tr')===e.target.closest('tr')))b.click()
}
function change(f){undo.push(values.slice());let j=+f.elements[0].value;values[j]=Number(f.elements[1].value);sel='B'+(j+2);free=true;draw()}
function back(){if(undo.length){values=undo.pop();free=!!undo.length;draw()}}
return {units,reset,show,cell,arrow,apply,change,back,next(){if(done){k++;done=false;draw()}}}
})()
