

let SEL=[];
const face=p=>p.skin<0?man(p.c):`<img src="${SKINS[p.skin][1]}" alt="" style="height:34px;border-bottom:3px solid ${p.c}">`;
let LG=0;try{LG=+localStorage.getItem('lg')||0}catch(e){}
const tr=(...a)=>a[LG];
const $=s=>document.querySelector(s), app=$('#app');
const COL=['#e5484d','#2f7de1','#1fa463','#d98200','#8e4ec6','#d6409f'];
const man=c=>`<svg viewBox="0 0 24 34" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"><circle cx="12" cy="7" r="5"/><path d="M12 12v11M4 18l8-3 8 3M12 23l-6 9M12 23l6 9"/></svg>`;
const SPECIAL={};
[[7,12],[14,6],[9,11],[5,15],[13,8],[10,5],[15,7],[6,14],[11,9],[8,13]].forEach((lens,r)=>lens.forEach((k,n)=>{const a=r*25+(n?24-k-r%2:1+r%3);
if((r+n)%2)SPECIAL[a+k]=['-'+k];else SPECIAL[a]=['+'+k]}));
for(let i=9;i<245;i+=13)SPECIAL[i]=SPECIAL[i]||['bomb'];for(let i=20;i<240;i+=31)SPECIAL[i]=SPECIAL[i]||['heart'];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let SUB=load('sub',0),MAP=load('map',0),AV=load('av',0),CUSTOM=load('bank',null);
if(!CUSTOM&&SUB==2)SUB=0;
const bank=()=>[PROG,MATH,CUSTOM][SUB]||PROG;
const download=(name,data)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download=name;a.click()};
let P=[],turn=0,round=1,timers=[],bags={};
const later=(f,ms)=>timers.push(setTimeout(f,ms));
const stop=()=>{timers.forEach(t=>{clearTimeout(t);clearInterval(t)});timers=[]};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const draw=(k,a)=>{if(!bags[k]?.length)bags[k]=shuffle(a);return bags[k].pop()};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

let ROS=[{name:'Player 1',skin:0},{name:'Bot 1',skin:1,bot:true}],open=-1;
const look=k=>k<0?'Stickman':SKINS[k][0],thumb=(k,c)=>k<0?man(c):`<img src="${SKINS[k][1]}" alt="" style="max-width:100%;max-height:100%">`;
function home(){stop();
app.innerHTML=`<div class="row">${['English','O‘zbek','Русский'].map((n,i)=>`<button data-lg="${i}" class="${i==LG?'main':''}">${n}</button>`).join('')}</div><h1>Code Party</h1><p>${tr('Beat a coding challenge, roll the die and reach the treasure.','Topshiriqni yeching, shoshqol tashlang va xazinaga yeting.','Решите задание, бросьте кубик и дойдите до сокровища.')}</p><div class="card"><h2>${tr('Who is playing?','Kimlar o‘ynaydi?','Кто играет?')}</h2><div id="ros"></div><div class="row"><button id="addP">${tr('+ Add player','+ O‘yinchi','+ Игрок')}</button><button id="addB">${tr('+ Add bot','+ Bot','+ Бот')}</button></div><div class="row"><select id="sub" aria-label="Subject"></select><select id="map" aria-label="Map"></select><select id="av" aria-label="Avatars"></select></div>
<div class="row"><button id="tpl">${tr('Question template','Savol shabloni','Шаблон вопросов')}</button><button id="exp">${tr('Export questions','Savollarni eksport','Экспорт вопросов')}</button><button id="imp">${tr('Import questions','Savollarni import','Импорт вопросов')}</button><input type="file" id="file" accept=".json" hidden></div><p id="note" class="msg"></p><button class="main" id="go">${tr('Start game','Boshlash','Начать')}</button></div>`;
document.querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>{LG=+b.dataset.lg;try{localStorage.setItem('lg',LG)}catch(e){}home()});
const names_=[tr('Programming','Dasturlash','Программирование'),tr('Mathematics','Matematika','Математика'),...(CUSTOM?[CUSTOM.name]:[])];
const fill=(id,list,v,set)=>{$(id).innerHTML=list.map((n,i)=>`<option value="${i}">${esc(n)}</option>`).join('');$(id).value=v;$(id).onchange=e=>set(+e.target.value)};
fill('#sub',names_,SUB,v=>{SUB=v;save('sub',v)});fill('#map',MAPS.map(m=>m.name),MAP,v=>{MAP=v;save('map',v)});fill('#av',['2D','3D'],AV,v=>{AV=v;save('av',v)});
$('#tpl').onclick=()=>download('questions-template.json',TEMPLATE);
$('#exp').onclick=()=>download('questions.json',toJSON(bank(),names_[SUB]));
$('#imp').onclick=()=>$('#file').click();
$('#file').onchange=async e=>{try{CUSTOM=fromJSON(JSON.parse(await e.target.files[0].text()));SUB=2;save('bank',CUSTOM);save('sub',2);home()}catch(err){$('#note').textContent=tr('Could not import this file. Use the template format.','Fayl import qilinmadi. Shablon formatidan foydalaning.','Не удалось импортировать файл. Используйте шаблон.')}};
const sq='width:52px;height:60px;padding:3px';
const show=()=>{$('#ros').innerHTML=ROS.map((r,i)=>`<div class="row" data-i="${i}"><button data-a="look" style="${sq};border-color:${COL[i]}" aria-label="Choose look: ${look(r.skin)}">${thumb(r.skin,COL[i])}</button><input value="${esc(r.name)}" aria-label="Name" style="flex:1;min-width:0"><button data-a="del" aria-label="Remove">✕</button></div>`+(open==i?`<div class="row" data-i="${i}">${[...SKINS.keys()].map(k=>`<button data-a="set" data-k="${k}" style="${sq};border-width:${k==r.skin?4:1}px" aria-label="${look(k)}" title="${look(k)}">${thumb(k,COL[i])}</button>`).join('')}</div>`:'')).join('');
$('#addP').disabled=$('#addB').disabled=ROS.length>=6};
const add=bot=>{const n=ROS.filter(r=>!!r.bot==bot).length+1;ROS.push({name:(bot?'Bot ':'Player ')+n,skin:(ROS.length*3)%10,bot});open=bot?-1:ROS.length-1;show()};
$('#addP').onclick=()=>add(false);$('#addB').onclick=()=>add(true);
$('#ros').oninput=e=>ROS[e.target.closest('[data-i]').dataset.i].name=e.target.value;
$('#ros').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.closest('[data-i]').dataset.i,a=b.dataset.a;
if(a=='look')open=open==i?-1:i;if(a=='set'){ROS[i].skin=+b.dataset.k;open=-1}if(a=='del'){ROS.splice(i,1);open=-1}show()};
$('#go').onclick=()=>{if(!ROS.length)return;music(true);document.documentElement.requestFullscreen?.()?.catch(()=>{});
P=ROS.map((r,i)=>({...r,name:r.name.trim()||'Player '+(i+1),c:COL[i],pos:0,hp:3,out:false}));turn=0;round=1;bags={};board();ready()};show()}

function board(){
app.innerHTML=`<h2 id="rnd"></h2><div class="game"><div class="board" id="board"></div><div><div class="card" id="panel" aria-live="polite"></div><ul id="list"></ul><button id="new">${tr('New game','Yangi o‘yin','Новая игра')}</button><button class="main" id="open">${tr('Show panel','Oynani ochish','Открыть окно')}</button></div></div>`;
$('#new').onclick=home;
$('#open').onclick=()=>$('#panel').classList.remove('min');$('#panel').onclick=e=>{if(e.target.closest('.x'))$('#panel').classList.add('min')};
try{G=G||{};const m=G[MAP]||(G[MAP]={...world(),cv});cv=m.cv;$('#board').append(cv);m.reset()}catch(e){$('#board').textContent='3D could not start on this device. Positions are listed beside the board.'}
paint()}
function paint(){$('#rnd').textContent=tr('Round ','Raund ','Раунд ')+round;
$('#list').innerHTML=P.map(p=>`<li>${face(p)}<span>${esc(p.name)}: ${tr('tile','katak','клетка')} ${p.pos+1}, ${p.out?tr('resting until next game','keyingi o‘yingacha dam olmoqda','отдыхает до следующей игры'):'❤️'.repeat(p.hp)}</span></li>`).join('')}
const panel=h=>{const e=$('#panel');e.classList.remove('hide','min');e.innerHTML='<button class="x" aria-label="Close and view map" style="float:right">✕</button>'+h};
const title=p=>`<h2 style="color:${p.c}">${esc(p.name)}</h2>`;

function ready(){stop();const p=P[turn];paint();
if(P.some(x=>!x.bot)&&!P.some(x=>!x.bot&&!x.out)){panel('<h2>'+tr('Game over','O‘yin tugadi','Игра окончена')+'</h2>');return}
if(p.bot){panel(title(p)+'<p>'+tr('Thinking…','O‘ylayapti…','Думает…')+'</p>');later(()=>Math.random()<.65?roll(p):fail(p,tr('missed it','xato qildi','ошибся')),900);return}
let s=20;panel(title(p)+`<p>${tr('Press Continue or sit out. Seconds left:','Davom etishni bosing, aks holda dam olasiz. Soniya:','Нажмите «Продолжить» или пропустите игру. Секунды:')} <b id="s">20</b></p><div class="row"><button class="main" id="c">${tr('Continue','Davom etish','Продолжить')}</button><button id="r">${tr('Rest this game','Dam olaman','Пропустить игру')}</button></div>`);
const rest=()=>{stop();p.out=true;next()};
$('#c').onclick=()=>challenge(p);$('#r').onclick=rest;
timers.push(setInterval(()=>{$('#s').textContent=--s;if(!s)rest()},1000))}

function challenge(p){stop();const B_=bank(),type=draw(SUB+'type',['quiz','solve','order','bug'].filter(t=>B_[t].length));let s=45;
const head=t=>title(p)+`<p><b>${t}</b> ${tr('Time left:','Qolgan vaqt:','Осталось:')} <span id="s">45</span>s</p>`;
const done=ok=>{stop();ok?roll(p):fail(p,tr('missed it','xato qildi','ошибся'))};
if(type=='quiz'){const [q,...o]=draw(SUB+'q',B_.quiz);panel(head(tr('Quiz.','Test.','Тест.'))+`<p>${esc(Array.isArray(q)?q[LG]:q)}</p><div class="opts">${shuffle(o).map(x=>`<button>${esc(x)}</button>`).join('')}</div>`);
document.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>done(b.textContent==o[0]))}
if(type=='solve'){const [code,a]=draw(SUB+'s',B_.solve);panel(head(SUB?tr('Solve it.','Yeching.','Решите.'):tr('What does this print?','Bu kod nima chiqaradi?','Что выведет код?'))+`<pre>${esc(code)}</pre><div class="row"><input id="a" aria-label="Your answer" autocomplete="off"><button class="main" id="ok">${tr('Check answer','Tekshirish','Проверить')}</button></div>`);
const check=()=>done($('#a').value.trim().toLowerCase()==a.trim().toLowerCase());$('#ok').onclick=check;$('#a').onkeydown=e=>{if(e.key=='Enter')check()};$('#a').focus()}
if(type=='order'){const lines=draw(SUB+'o',B_.order);let n=0;panel(head(tr('Tap the lines in the right order.','Qatorlarni to‘g‘ri tartibda bosing.','Нажмите строки по порядку.'))+`<div class="opts">${shuffle(lines).map(x=>`<button>${esc(x)}</button>`).join('')}</div>`);
document.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{if(b.textContent!=lines[n])return done(false);b.disabled=true;b.style.opacity=.4;b.textContent=++n+'.  '+b.textContent;if(n==lines.length)done(true)})}
if(type=='bug'){const [lines,k]=draw(SUB+'b',B_.bug);panel(head(SUB?tr('Tap the wrong line.','Xato qatorni bosing.','Найдите неверную строку.'):tr('Tap the line with the bug.','Xatoli qatorni bosing.','Найдите строку с ошибкой.'))+`<div class="opts">${lines.map(x=>`<button>${esc(x)}</button>`).join('')}</div>`);
document.querySelectorAll('.opts button').forEach((b,i)=>b.onclick=()=>done(i==k))}
timers.push(setInterval(()=>{$('#s').textContent=--s;if(!s)done(false)},1000))}

function fail(p,why){sfx('no');panel(title(p)+`<p class="msg" style="color:var(--bad)">${esc(p.name)} ${why}. ${tr('No roll this turn.','Bu safar yurish yo‘q.','Ход пропущен.')}</p>`);after(p)}
let D=null;
function dieBox(){
const T=THREE,R=new T.WebGLRenderer({antialias:true,alpha:true});R.setSize(200,200);R.domElement.style.cssText='display:block;margin:auto;cursor:pointer';
const S=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,20);cam.position.z=5.5;S.add(new T.AmbientLight('#fff',.65));const l=new T.DirectionalLight('#fff',.5);l.position.set(2,3,4);S.add(l);
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},VAL=[1,6,2,5,3,4],N=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const cube=new T.Mesh(new T.BoxGeometry(1.6,1.6,1.6),VAL.map(v=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#f7f5ea';x.fillRect(0,0,128,128);x.strokeStyle='#93a58f';x.lineWidth=8;x.strokeRect(0,0,128,128);x.fillStyle='#18202b';PIPS[v].forEach(i=>{x.beginPath();x.arc(32+i%3*32,32+(i/3|0)*32,11,0,7);x.fill()});return new T.MeshLambertMaterial({map:new T.CanvasTexture(c)})}));S.add(cube);
let anim=null;const tilt=new T.Quaternion().setFromEuler(new T.Euler(.3,-.35,0)),axis=new T.Vector3(1,1,.3).normalize();
const loop=t=>{requestAnimationFrame(loop);if(!R.domElement.isConnected)return;
if(anim){const u=Math.min(1,(t-anim.t0)/1500),e=1-Math.pow(1-u,3);cube.quaternion.setFromAxisAngle(axis,(1-e)*Math.PI*8).premultiply(tilt).multiply(anim.q)}else cube.rotation.set(t/600,t/450,0);R.render(S,cam)};requestAnimationFrame(loop);
return{el:R.domElement,spin(){anim=null},throw(n){anim={t0:performance.now(),q:new T.Quaternion().setFromUnitVectors(new T.Vector3(...N[VAL.indexOf(n)]),new T.Vector3(0,0,1))}}}}
function roll(p){sfx('ok');panel(title(p)+'<p class="msg" style="color:var(--go)">'+tr('Correct!','To‘g‘ri!','Верно!')+'</p><div id="d"></div><p class="msg" id="m" style="text-align:center"></p>'+(p.bot?'':'<button class="main" id="roll">'+tr('Roll the die','Shoshqol tashlash','Бросить кубик')+'</button>'));
try{D=D||dieBox();D.spin();$('#d').append(D.el)}catch(e){D=null}
let thrown=false;
const go=()=>{if(thrown)return;thrown=true;const b=$('#roll');if(b)b.remove();const n=1+Math.random()*6|0;let steps=0;sfx('dice');if(D){D.throw(n);D.el.onclick=null}later(()=>$('#m').textContent='🎲 '+n,D?1500:0);
const step=()=>{$('#panel').classList.add('hide');$('#rnd').textContent=p.name+': '+n;if(steps<n&&p.pos<249){p.pos++;steps++;paint();sfx('step');$('#rnd').textContent=p.name+' rolled '+n;later(step,230)}else later(()=>land(p),350)};later(step,D?2500:900)};
if(D)D.el.onclick=p.bot?null:go;p.bot?later(go,900):$('#roll').onclick=go}
function land(p){$('#panel').classList.remove('hide');const s=SPECIAL[p.pos];let t='';
if(s){const [k]=s;
if(k=='bomb'){sfx('bomb');p.hp--;t=tr('Boom! You lost a life.','Portlash! Bitta jon ketdi.','Взрыв! Минус жизнь.');if(!p.hp){p.hp=3;p.pos=0;t=tr('No lives left. Back to the start.','Jon qolmadi. Boshidan boshlang.','Жизни кончились. На старт.')}}
else if(k=='heart'){sfx('heart');p.hp=Math.min(3,p.hp+1);t=tr('Extra life.','Qo‘shimcha jon.','Дополнительная жизнь.')}
else{sfx(+k>0?'jump':'back');p.jump={a:p.pos,t0:performance.now()};p.pos+=+k;t=+k>0?tr('Forward ','Oldinga ','Вперёд ')+ +k+'.':tr('Back ','Orqaga ','Назад ')+ -k+'.'}}
paint();if(t)$('#m').textContent=t;
if(p.jump){$('#panel').classList.add('hide');later(()=>{$('#panel').classList.remove('hide');finish(p)},2100)}else finish(p)}
function finish(p){
if(p.pos>=249){sfx('win');panel(title(p)+`<p class="msg">🏆 ${esc(p.name)} ${tr('wins the treasure!','xazinani oldi!','забирает сокровище!')}</p><button class="main" id="again">${tr('Play again','Yana o‘ynash','Играть снова')}</button>`);$('#again').onclick=home;return}
after(p)}
function after(p){later(next,p.bot?1600:2500)}
function next(){stop();do{turn=(turn+1)%P.length;if(!turn)round++}while(P[turn].out&&P.some(x=>!x.out));ready()}
home();
