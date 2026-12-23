let practiceDone=false;
function account(r){
 const reg=r==='register',reset=r==='reset'
 function field(id,label,type='text'){
 const pw=type==='password'
 return `<div class="field"><label for="${id}">${label} <span>Required</span></label><div class="inputrow"><input id="${id}" type="${type}" required autocomplete="${pw?'new-password':'off'}" spellcheck="false" ${id==='mail'?'pattern=".+@example[.]org" placeholder="alex@example.org"':''} ${reg&&pw?'minlength="15"':''} aria-describedby="${id}Error ${id==='pass'?'guide':id==='confirm'?'match':''}">${pw?'<button type="button" class="soft" aria-label="Show '+label.toLowerCase()+'" onclick="reveal(this)">Show</button>':''}</div><div class="err" id="${id}Error"></div></div>`
 }
 return `<small>Practice only · No real accounts</small><h1>${reset?'Reset password':reg?'Create a practice account':'Practise signing in'}</h1>
 <aside class="practiceNote"><b>Use made-up details only.</b> Never enter your real password. Use an address ending in @example.org. This exercise does not send or save your entries. If your browser asks to save a password, choose No.</aside>
 <form id="practiceForm" class="window" autocomplete="off" novalidate onsubmit="event.preventDefault();submitDemo(this,'${r}')" oninput="updateDemo(this,event.target)" onfocusout="if(event.target.required)validateDemo(event.target)">
 <button class="soft" type="button" onclick="exampleDemo(this.form)">Use sample details</button>
 ${reg?field('given','First name')+field('family','Last name'):''}
 ${field('mail','Practice email','email')}
 ${reset?'':field('pass','Password','password')+'<div id="guide" class="guide">'+(reg?'Use at least 15 characters. Spaces count. Try several unrelated words, such as <b>river spoon blue kite</b>. This example is for practice only.':'Use a made-up password. Show lets you check what you typed. Hide covers it again.')+'<div id="length" aria-live="polite"></div></div>'}
 ${reg?field('confirm','Confirm password','password')+'<div class="guide" id="match" aria-live="polite">Type the same password again.</div><label for="preferred">Preferred language <span>Required</span></label><select required id="preferred" aria-describedby="preferredError"><option value="">Choose a language</option><option>English</option><option>Deutsch</option><option>Français</option><option>ትግርኛ</option></select><div class="err" id="preferredError"></div><label>Learning goal (optional)<select><option>Choose a goal</option><option>Everyday independence</option><option>Prepare for work</option></select></label>':''}
 <div id="notice" role="alert"></div><button>${reset?'Simulate reset email':reg?'Preview registration':'Enter demo dashboard'}</button>
 <p>${!reg&&!reset?'<a class="textlink" href="#register">Register</a> · ':''}<a class="textlink" href="#${reg||reset?'login':'reset'}">${reg||reset?'Sign in':'Forgot password?'}</a></p></form>`
}
function reveal(b){let t=b.previousElementSibling,show=t.type==='password';t.type=show?'text':'password';b.textContent=show?'Hide':'Show';b.setAttribute('aria-label',b.textContent+(t.id==='pass'?' password':' confirm password'))}
function validateDemo(t){
 let msg='',v=t.value
 if(!v.trim())msg={given:'Please add a practice first name.',family:'Please add a practice last name.',mail:'Please enter a practice email.',pass:'Enter a made-up password.',confirm:'Please type the password again.',preferred:'Choose a language to continue.'}[t.id]
 else if(t.id==='mail'&&!t.validity.valid)msg='Try an address like alex@example.org.'
 else if(t.id==='pass'&&el('confirm')&&Array.from(v).length<15)msg='Add a few more characters to reach 15.'
 else if(t.id==='confirm'&&v!==el('pass').value)msg='These entries differ. Use Show to compare them.'
 el(t.id+'Error').textContent=msg;t.setAttribute('aria-invalid',String(!!msg));return !msg
}
function updateDemo(f,t){
 el('notice').textContent=''
 if(el('confirm')){
 let v=el('pass').value,n=Array.from(v).length,c=el('confirm').value
 el('length').textContent=n+(n===1?' character':' characters')+(n>=15?' · Length reached':' · '+(15-n)+' more to go')
 el('match').textContent=!c?'Type the same password again.':c===v?'The passwords match.':'Check the two entries.'
 if(c)validateDemo(el('confirm'))
 }
 if(t?.required&&t.getAttribute('aria-invalid')==='true')validateDemo(t)
}
function exampleDemo(f){for(let [id,v] of Object.entries({given:'Alex',family:'Demo',mail:'alex@example.org',pass:'river spoon blue kite',confirm:'river spoon blue kite',preferred:'English'}))if(el(id)){el(id).value=v;validateDemo(el(id))}updateDemo(f)}
function submitDemo(f,r){let errors=Array.from(f.querySelectorAll('[required]')).filter(t=>!validateDemo(t))
 if(errors.length){el('notice').textContent='Take your time. Please check the highlighted fields.';errors[0].focus();return}
 f.reset()
 if(r==='reset'){el('notice').textContent='Practice complete. No email was sent.';return}
 practiceDone=true;location.hash='dashboard'
}
