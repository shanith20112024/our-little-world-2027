'use strict';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const make = (tag, cls, txt) => { const el=document.createElement(tag); if(cls)el.className=cls; if(txt!==undefined)el.textContent=txt;return el; };
const chapters=["Welcome","Our story","Memories","Letters","Quiz","Surprise","Finale"];
const PAGE=Object.freeze({welcome:0, story:1, memories:2, letters:3, quiz:4, surprise:5, finale:6});
const storage = {
  get(key, fallback){try {const v=localStorage.getItem('sha-story-2027:'+key);return v===null?fallback:JSON.parse(v);}catch{return fallback;}},
  set(key,value){try{localStorage.setItem('sha-story-2027:'+key,JSON.stringify(value));}catch{}},
  remove(key){try{localStorage.removeItem('sha-story-2027:'+key);}catch{}}
};
let page=0, unlocked=storage.get('unlocked',false)===true;
let failed=Number(storage.get('failed',0)); if(!Number.isSafeInteger(failed)||failed<0)failed=0;
let questionIndex=0, selection=[], optionOrder=[], quizFinished=false;
const pages=$$('.page');
const voice=$('#voice');
const mobileNav=$('#mobile-nav');
const menuButton=$('#menu-button');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function shuffle(arr){const result=[...arr]; for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
function navBuild(){
  for(const nav of [$('#desktop-nav'),mobileNav]){
    nav.replaceChildren();
    chapters.forEach((label,i)=>{
      const b=make('button','nav-item'+(i===page?' active':''),label+(i>=PAGE.surprise&&!unlocked?' 🔒':''));
      b.type='button';b.disabled=i>=PAGE.surprise&&!unlocked;b.dataset.go=String(i);
      if(i===page)b.setAttribute('aria-current','page');
      nav.append(b);
    });
  }
  $('#journey-progress').style.width=((page+1)/chapters.length*100)+'%';
  $('#footer-label').textContent=page===0?'With love, your Sha':chapters[page]+' · '+(page+1)+' / '+chapters.length;
  $('#back-button').disabled=page===0;
  $('#next-button').disabled=page===PAGE.finale||(!unlocked&&page===PAGE.quiz);
}
function closeMenu(){mobileNav.hidden=true;menuButton.setAttribute('aria-expanded','false');}
function go(index,focus=true){
  if(!Number.isInteger(index)||index<0||index>=pages.length)return;
  if(index>=PAGE.surprise&&!unlocked)index=PAGE.quiz;
  if(page===PAGE.surprise&&index!==PAGE.surprise)voice.pause();
  page=index;
  pages.forEach((p,i)=>p.hidden=i!==index);
  closeMenu();navBuild();
  if(index===PAGE.quiz&&unlocked&&!quizFinished)showAlreadyUnlocked();
  window.scrollTo({top:0,behavior:'instant'});
  if(focus)$('#main').focus({preventScroll:true});
  if(index===PAGE.welcome||index===PAGE.finale)celebrate(index===PAGE.finale?10:4);
}
menuButton.addEventListener('click',()=>{mobileNav.hidden=!mobileNav.hidden;menuButton.setAttribute('aria-expanded',String(!mobileNav.hidden));});
$('#back-button').addEventListener('click',()=>go(page-1));
$('#next-button').addEventListener('click',()=>go(page+1));
document.addEventListener('click',e=>{
  const goButton=e.target.closest('[data-go]');
  if(goButton&&!goButton.disabled)go(Number(goButton.dataset.go));
  if(e.target.closest('[data-open-music]'))$('#music-dialog').showModal();
  const close=e.target.closest('[data-close]');
  if(close)document.getElementById(close.dataset.close).close();
  const photo=e.target.closest('[data-photo]');
  if(photo)openPhoto(photo.dataset.photo);
  if(!e.target.closest('#mobile-nav, #menu-button')&&!mobileNav.hidden)closeMenu();
});
$('#music-button').addEventListener('click',()=>$('#music-dialog').showModal());
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}));

// Memories & photo lightbox
const monthPath=i=>'assets/photos/'+String(i+1).padStart(2,'0')+'.webp';
STORY.months.forEach(([month,caption],i)=>{
  const f=make('article','memory-card');
  const b=make('button','photo-open');b.type='button';b.dataset.photo=String(i);b.setAttribute('aria-label','Open '+month+' memory');
  const image=make('img');image.src=monthPath(i);image.alt='Our '+month+' 2026 photograph';image.loading='lazy';b.append(image);
  f.append(b,make('h3','',month),make('p','',caption));$('#memory-grid').append(f);
});
let currentPhoto=0;
function openPhoto(v){
  if(v==='special'&&!unlocked)return;
  currentPhoto=v==='special'?'special':Number(v);
  renderPhoto();
  if(!$('#photo-dialog').open)$('#photo-dialog').showModal();
}
function renderPhoto(){
  const special=currentPhoto==='special';
  const photo=$('#dialog-photo');
  photo.src=special?'assets/photos/special.webp':monthPath(currentPhoto);
  photo.alt=special?'Our special photograph':'Our '+STORY.months[currentPhoto][0]+' memory';
  $('#dialog-caption').textContent=special?'My favourite place is right here with you.':STORY.months[currentPhoto].join(' — ');
  $('.dialog-controls').hidden=special;
  $('#photo-prev').disabled=currentPhoto===0;
  $('#photo-next').disabled=currentPhoto===11;
}
$('#photo-prev').addEventListener('click',()=>{if(typeof currentPhoto==='number'&&currentPhoto>0){currentPhoto--;renderPhoto();}});
$('#photo-next').addEventListener('click',()=>{if(typeof currentPhoto==='number'&&currentPhoto<11){currentPhoto++;renderPhoto();}});
$('#photo-dialog').addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('#photo-next').click();if(e.key==='ArrowLeft')$('#photo-prev').click();});

// Chapters and personal wishes
STORY.littleThings.forEach(([title,body])=>{const el=make('article');el.append(make('span','mini-icon','♡'),make('h3','',title),make('p','',body));$('#little-things').append(el);});
STORY.letters.forEach(([title,body])=>{
  const button=make('button','letter-btn');button.type='button';const copy=make('span');copy.append(make('strong','','Open when '+title.toLowerCase()),make('small','','A letter just for you'));
  button.append(make('span','letter-icon','✉'),copy,make('span','arrow','↗'));
  button.addEventListener('click',()=>{$('#letter-title').textContent='Open when '+title.toLowerCase();$('#letter-body').replaceChildren(make('p','',body));$('#letter-dialog').showModal();});
  $('#letters-grid').append(button);
});
function renderLetter(id,data){
  const el=$(id);el.append(make('p','eyebrow','A LETTER FROM YOUR SHA'),make('h3','',data.heading));
  data.paragraphs.forEach(p=>el.append(make('p','',p)));
  el.append(make('p','signature','Forever yours, Sha ♡'));
}
renderLetter('#deep-letter',STORY.deepLetter);renderLetter('#future-letter',STORY.futureLetter);renderLetter('#husband-letter',STORY.husbandLetter);
STORY.coupons.forEach(([title,body],i)=>{
  const b=make('button','coupon');b.type='button';b.setAttribute('aria-expanded','false');
  const render=()=>{const open=b.classList.contains('open');b.replaceChildren(make('small','','Love coupon '+String(i+1).padStart(2,'0')),make('strong','',open?title:'A little gift ♡'),make('span','',open?body:'Tap to reveal'));};
  b.addEventListener('click',()=>{const open=b.classList.toggle('open');b.setAttribute('aria-expanded',String(open));render();});render();$('#coupon-grid').append(b);
});

// Quiz: only completed failed submissions are counted. No answers stored.
const qs=STORY.questions;
const quizPlay=$('#quiz-play'),quizResult=$('#quiz-result'),quizError=$('#quiz-error');
function startQuiz(){
  questionIndex=0;selection=Array(qs.length).fill(null);optionOrder=qs.map(q=>shuffle(q.opts.map((_,i)=>i)));quizFinished=false;
  quizPlay.hidden=false;quizResult.hidden=true;quizResult.replaceChildren();drawQuestion();
}
function drawQuestion(){
  const q=qs[questionIndex];
  $('#quiz-progress').textContent='Question '+(questionIndex+1)+' of '+qs.length;
  $('#quiz-attempt').textContent=selection.filter(a=>a!==null).length+' answered';
  $('#quiz-meter').style.width=((questionIndex+1)/qs.length*100)+'%';
  $('#question-text').textContent=q.q;
  $('#answer-options').replaceChildren();
  optionOrder[questionIndex].forEach((index,i)=>{
    const b=make('button','answer-option');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked',String(selection[questionIndex]===index));b.dataset.option=String(index);
    b.append(make('span','letter','ABCD'[i]),make('span','',q.opts[index]));
    b.addEventListener('click',()=>{selection[questionIndex]=index;$$('.answer-option').forEach(o=>o.setAttribute('aria-checked',String(Number(o.dataset.option)===index)));$('#quiz-attempt').textContent=selection.filter(a=>a!==null).length+' answered';quizError.hidden=true;});
    b.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
      e.preventDefault();const choices=$$('.answer-option');const step=['ArrowLeft','ArrowUp'].includes(e.key)?-1:1;const n=(choices.indexOf(b)+step+choices.length)%choices.length;choices[n].focus();choices[n].click();
    });
    $('#answer-options').append(b);
  });
  $('#quiz-prev').disabled=questionIndex===0;$('#quiz-next').textContent=questionIndex===qs.length-1?'Submit all answers →':'Next question →';quizError.hidden=true;
}
$('#quiz-prev').addEventListener('click',()=>{if(questionIndex>0){questionIndex--;drawQuestion();}});
$('#quiz-next').addEventListener('click',()=>{
  if(quizFinished)return;
  if(selection[questionIndex]===null){quizError.textContent='Choose an answer before continuing.';quizError.hidden=false;return;}
  if(questionIndex<qs.length-1){questionIndex++;drawQuestion();return;}
  const missing=selection.findIndex(a=>a===null);
  if(missing!==-1){questionIndex=missing;drawQuestion();quizError.textContent='Please answer all ten questions before submitting.';quizError.hidden=false;return;}
  submitQuiz();
});
function submitQuiz(){
  if(quizFinished||selection.some(a=>a===null))return;
  const wrong=qs.map((q,i)=>selection[i]===q.correct?null:i).filter(i=>i!==null);
  const score=qs.length-wrong.length;const attempt=failed+1;
  quizFinished=true;
  if(score===10){unlocked=true;storage.set('unlocked',true);navBuild();}
  else {failed++;storage.set('failed',failed);}
  quizPlay.hidden=true;quizResult.hidden=false;quizResult.replaceChildren();
  quizResult.append(make('p','eyebrow','Attempt '+attempt),make('strong','score-number',score+'/10'));
  let heading,message;
  if(score===10){
    if(attempt===1){heading="That's my Puni!";message="Perfect ten on your first try! Your Sha is so happy. Your little surprise is waiting.";}
    else if(attempt<=3){heading="Finally, my Sullkutty!";message="You did it in "+attempt+" attempts! Your girl forgives you this time. Come discover your surprise.";}
    else{heading="Enna Kumaruu, finally!";message=attempt+" attempts to get a perfect ten? We need a little revision session! But you did it, my love.";}
  }else if(failed>=10){heading="A little help for my Sullkutty!";message="Paavam, you've tried "+failed+" times. Here's a clue from your Sha — not the answers.";}
  else if(score>=9){heading="Awww, Kunjikutty!";message="Just one answer away, baby! Your surprise is still locked. Try again.";}
  else if(score>=6){heading="Come on, Sullll!";message="Not bad, but your Sha is expecting a little more from you. You got "+wrong.length+" questions wrong.";}
  else{heading="Enna Kumaruu?!";message="Think carefully, my love. No surprise just yet! Try again.";}
  quizResult.append(make('h3','',heading),make('p','',message));
  if(score<10&&failed>=10){
    const box=make('div','clues');box.append(make('h4','','Reconsider these questions:'));const list=make('ul');
    wrong.forEach(i=>list.append(make('li','','Question '+(i+1)+': '+qs[i].q)));box.append(list,make('p','quiz-small','Just clues, not answers. No cheating!'));quizResult.append(box);
  }
  const action=make('button','primary',score===10?'Unlock my surprise ♡':'Try again, my love ↻');action.type='button';
  action.addEventListener('click',()=>score===10?go(PAGE.surprise):startQuiz());quizResult.append(action);
  if(score===10)celebrate(6);
}
function showAlreadyUnlocked(){
  quizFinished=true;quizPlay.hidden=true;quizResult.hidden=false;quizResult.replaceChildren(make('p','eyebrow','CHALLENGE COMPLETED'),make('strong','score-number','10/10'),make('h3','','Your surprise is unlocked!'),make('p','','Welcome back, my Sullkutty.'));
  const b=make('button','primary','Open your surprise ♡');b.addEventListener('click',()=>go(PAGE.surprise));quizResult.append(b);
  const reset=make('button','text-button','Play the quiz again (re-lock surprise)');reset.style.display='block';reset.style.margin='12px auto 0';reset.addEventListener('click',()=>{unlocked=false;failed=0;storage.remove('unlocked');storage.remove('failed');navBuild();startQuiz();});quizResult.append(reset);
}
startQuiz();

// Finale and explicit replay (keeps memories, restarts the quiz).
$$('[data-final-answer]').forEach(b=>b.addEventListener('click',()=>{$('#final-message').hidden=false;celebrate(10);$('#final-message').scrollIntoView({behavior:reduced?'instant':'smooth',block:'nearest'});}));
$('#replay').addEventListener('click',()=>{unlocked=false;failed=0;storage.remove('unlocked');storage.remove('failed');$('#final-message').hidden=true;startQuiz();go(0);});

// Lightweight, original visual fireworks. No sound and no external assets.
const canvas=$('#fireworks'),ctx=canvas.getContext('2d');
let particles=[],raf=0;let w=0,h=0,dpr=1;
function resize(){dpr=Math.min(window.devicePixelRatio||1,2);w=window.innerWidth;h=window.innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
window.addEventListener('resize',resize);resize();
function burst(x,y){const colors=['#f6d78b','#eab74e','#83b9ff','#b3d7ff'];for(let i=0;i<44;i++){const a=i*Math.PI*2/44+(Math.random()-.5)*.08,s=1.1+Math.random()*3.8;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,decay:.012+Math.random()*.014,color:colors[Math.floor(Math.random()*colors.length)]});}}
function frame(){ctx.clearRect(0,0,w,h);particles=particles.filter(p=>p.life>0);for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.life-=p.decay;ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,1.7,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;if(particles.length)raf=requestAnimationFrame(frame);else{raf=0;ctx.clearRect(0,0,w,h);}}
function celebrate(count){if(reduced)return;for(let i=0;i<count;i++){setTimeout(()=>{burst(w*(.15+Math.random()*.7),h*(.12+Math.random()*.44));if(!raf)raf=requestAnimationFrame(frame);},i*180);}}
go(0,false);
