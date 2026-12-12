const roles=['Android Developer','Web Developer','Full-Stack Builder'];
const typed=document.getElementById('typed');
let r=0,c=0,del=false;
(function tick(){
  const w=roles[r];
  typed.textContent=w.slice(0,c);
  if(!del&&c===w.length){del=true;return setTimeout(tick,1400)}
  if(del&&c===0){del=false;r=(r+1)%roles.length}
  c+=del?-1:1;
  setTimeout(tick,del?40:85);
})();

const menu=document.getElementById('menu'),burger=document.getElementById('burger');
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
menu.querySelectorAll('a').forEach(a=>a.onclick=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)});

const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target;el.classList.add('in');rv.unobserve(el);setTimeout(()=>el.classList.add('done'),1600)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>rv.observe(el));
const sb=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.width=e.target.dataset.w+'%';sb.unobserve(e.target)}}),{threshold:.4});
document.querySelectorAll('.fill').forEach(f=>sb.observe(f));
const links=[...document.querySelectorAll('nav a.link')];
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section').forEach(s=>spy.observe(s));

const bar=document.getElementById('progress'),spot=document.getElementById('spot');
addEventListener('scroll',()=>{bar.style.width=(scrollY/(document.body.scrollHeight-innerHeight)*100)+'%'},{passive:true});
addEventListener('pointermove',e=>{spot.style.left=e.clientX+'px';spot.style.top=e.clientY+'px'});

document.querySelectorAll('.card').forEach(card=>{
  card.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    const b=card.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
    card.style.transform=`perspective(800px) rotateX(${-y*7}deg) rotateY(${x*7}deg) translateY(-4px)`;
  });
  card.addEventListener('pointerleave',()=>card.style.transform='');
});

const cv=document.getElementById('net'),ctx=cv.getContext('2d');
let W,H,pts=[],mouse={x:-999,y:-999};
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;
  pts=Array.from({length:Math.min(80,Math.floor(W*H/18000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))}
size();addEventListener('resize',size);
addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function draw(){
  ctx.clearRect(0,0,W,H);
  for(const p of pts){
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    ctx.fillStyle='rgba(180,170,255,.6)';ctx.beginPath();ctx.arc(p.x,p.y,1.5,0,6.283);ctx.fill();
  }
  for(let i=0;i<pts.length;i++){
    for(let j=i+1;j<pts.length;j++){
      const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);
      if(d<130){ctx.strokeStyle=`rgba(139,92,246,${.25*(1-d/130)})`;ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.stroke()}
    }
    const m=Math.hypot(pts[i].x-mouse.x,pts[i].y-mouse.y);
    if(m<170){ctx.strokeStyle=`rgba(34,211,238,${.5*(1-m/170)})`;ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(mouse.x,mouse.y);ctx.stroke()}
  }
  if(!still)requestAnimationFrame(draw);
}
draw();

document.querySelectorAll('.facts,.skills,.projects').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--d',(i%2)*.15+'s')));
document.querySelectorAll('.edu').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--d',i*.12+'s')));
document.querySelectorAll('.chips,.exp ul,.links').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--i',i)));

const mq=document.querySelector('.mq');mq.innerHTML+=mq.innerHTML;

const cu=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;cu.unobserve(e.target);
  const el=e.target,to=+el.dataset.to,dec=+(el.dataset.dec||0),suf=el.dataset.suf||'',t0=performance.now();
  (function f(t){const p=Math.min((t-t0)/1400,1);el.textContent=(to*(1-Math.pow(1-p,3))).toFixed(dec)+suf;if(p<1)requestAnimationFrame(f)})(t0);
}),{threshold:.6});
document.querySelectorAll('[data-to]').forEach(el=>cu.observe(el));

document.querySelectorAll('.tile').forEach(t=>t.addEventListener('click',()=>t.classList.toggle('flip')));
document.querySelectorAll('.tiles,.concepts').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--d',i*.08+'s')));

const P=[
{i:'fa-seedling',t:'Virtual Plant Care Assistant',k:'Web app',d:'A smart assistant that monitors plant health through automated care schedules and reminders.',f:['Care schedules for each plant','Watering and sunlight reminders based on species','Plant data stored in SQLite'],c:['Django','JavaScript','SQLite','CSS3']},
{i:'fa-file-lines',t:'AutoQPaper',k:'Desktop app',d:'A standalone desktop generator that compiles blueprint-compliant state board question papers.',f:['Works offline with zero setup','Built-in SQLite micro-engine','Packaged as one app with PyInstaller','Creates Word documents with python-docx'],c:['Python 3.14','SQLite','python-docx','PyInstaller']},
{i:'fa-id-card',t:'AI Resume Builder',k:'Web app',d:'An automated generator that structures your details into professional, ATS-friendly resume templates.',f:['Turns form details into a clean layout','ATS-friendly templates'],c:['Django','HTML5','JavaScript']},
{i:'fa-globe',t:'Professional Portfolio Website',k:'Website',d:'A responsive personal branding site that shows my projects and certifications.',f:['Works across browsers','Mobile-friendly with CSS Grid and Flexbox','Hosted on GitHub Pages'],c:['HTML5','CSS3','JavaScript','GitHub Pages']}];
const pp=document.getElementById('ppanel');
function showProject(k){
  const p=P[k];
  document.getElementById('pIcon').className='pico fa-solid '+p.i;
  document.getElementById('pType').textContent=p.k;
  document.getElementById('pTitle').textContent=p.t;
  document.getElementById('pDesc').textContent=p.d;
  document.getElementById('pList').innerHTML=p.f.map(x=>'<li>'+x+'</li>').join('');
  document.getElementById('pChips').innerHTML=p.c.map(x=>'<span class="chip">'+x+'</span>').join('');
  pp.classList.remove('swap');void pp.offsetWidth;pp.classList.add('swap');
}
document.querySelectorAll('.ptab').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.ptab').forEach(x=>x.classList.remove('on'));
  b.classList.add('on');showProject(+b.dataset.i);
});
showProject(0);

const cf=document.getElementById('cflow'),cs=[...document.getElementById('cstage').children],cdots=document.getElementById('dots'),n=cs.length;
let ci=0,hold=false;
function layout(){
  const gap=cs[0].offsetWidth*.62;
  cs.forEach((c,i)=>{
    let o=((i-ci)%n+n)%n;if(o>n/2)o-=n;
    const a=Math.abs(o);
    c.style.transform=`translateX(${o*gap}px) translateZ(${-a*150}px) rotateY(${-o*32}deg)`;
    c.style.opacity=a>2?0:1-a*.3;
    c.style.zIndex=10-a;
    c.style.pointerEvents=a>2?'none':'auto';
    c.classList.toggle('active',o===0);
    c.tabIndex=o===0?0:-1;
  });
  [...cdots.children].forEach((d,i)=>d.classList.toggle('on',i===ci));
}
function go(i){ci=(i+n)%n;layout()}
cs.forEach((c,i)=>{
  c.addEventListener('click',e=>{if(i!==ci){e.preventDefault();go(i)}});
  const b=document.createElement('button');b.setAttribute('aria-label','Show certificate '+(i+1));b.onclick=()=>go(i);cdots.appendChild(b);
});
cf.querySelector('.cf-next').onclick=()=>go(ci+1);
cf.querySelector('.cf-prev').onclick=()=>go(ci-1);
cf.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(ci+1);if(e.key==='ArrowLeft')go(ci-1)});
let sx=null;
cf.addEventListener('pointerdown',e=>{sx=e.clientX});
cf.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50)go(ci+(e.clientX<sx?1:-1));sx=null});
['pointerenter','focusin'].forEach(ev=>cf.addEventListener(ev,()=>hold=true));
['pointerleave','focusout'].forEach(ev=>cf.addEventListener(ev,()=>hold=false));
addEventListener('resize',layout);
layout();
if(!still)setInterval(()=>{if(!hold)go(ci+1)},4000);

document.getElementById('form').onsubmit=e=>{
  e.preventDefault();
  const f={name:document.getElementById('name'),email:document.getElementById('email'),msg:document.getElementById('msg')};
  const m={
    name:f.name.value.trim()?'':'Enter your name.',
    email:/^\S+@\S+\.\S+$/.test(f.email.value)?'':'Enter a valid email address.',
    msg:f.msg.value.trim().length>=10?'':'Write at least 10 characters.'
  };
  let ok=true;
  for(const k in m){document.getElementById('e-'+k).textContent=m[k];f[k].setAttribute('aria-invalid',!!m[k]);if(m[k])ok=false}
  const s=document.getElementById('status');
  if(!ok){s.textContent='';return}
  const sub=encodeURIComponent('Portfolio message from '+f.name.value.trim());
  const body=encodeURIComponent(f.msg.value.trim()+'\n\n'+f.name.value.trim()+' ('+f.email.value.trim()+')');
  location.href='mailto:puttarashmi6906@gmail.com?subject='+sub+'&body='+body;
  s.textContent='Thanks! Your email app should open with the message ready to send.';
};
document.getElementById('yr').textContent=new Date().getFullYear();