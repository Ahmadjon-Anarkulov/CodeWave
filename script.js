'use strict';

/* 1. CUSTOM CURSOR */
(function(){
  const dot=document.getElementById('cursor'),trail=document.getElementById('cursorTrail');
  if(!dot||!trail)return;
  let mx=0,my=0,tx=0,ty=0;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px'});
  (function anim(){tx+=(mx-tx)*.12;ty+=(my-ty)*.12;trail.style.left=tx+'px';trail.style.top=ty+'px';requestAnimationFrame(anim)})();
  document.querySelectorAll('a,button,.service-card,.team-card,.project-card').forEach(el=>{
    el.addEventListener('mouseenter',()=>{dot.style.width='16px';dot.style.height='16px';trail.style.width='50px';trail.style.height='50px';trail.style.borderColor='rgba(179,71,255,.5)'});
    el.addEventListener('mouseleave',()=>{dot.style.width='8px';dot.style.height='8px';trail.style.width='32px';trail.style.height='32px';trail.style.borderColor='rgba(0,245,255,.4)'});
  });
})();

/* 2. PARTICLE CANVAS */
(function(){
  const canvas=document.getElementById('particleCanvas');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  let W,H,particles=[];
  const N=window.innerWidth<768?40:80;
  function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight}
  resize();window.addEventListener('resize',resize);
  class P{
    constructor(){this.reset(true)}
    reset(init=false){
      this.x=Math.random()*W;this.y=init?Math.random()*H:H+10;
      this.vx=(Math.random()-.5)*.3;this.vy=-(Math.random()*.6+.2);
      this.size=Math.random()*1.5+.5;this.life=Math.random()*.5+.1;this.maxLife=this.life;
      this.color=Math.random()>.6?`rgba(0,245,255,${this.life})`:Math.random()>.5?`rgba(179,71,255,${this.life})`:`rgba(255,45,120,${this.life})`;
    }
    update(){this.x+=this.vx;this.y+=this.vy;this.life-=.003;if(this.life<=0||this.y<-10)this.reset()}
    draw(){ctx.save();ctx.globalAlpha=this.life/this.maxLife;ctx.fillStyle=this.color;ctx.shadowBlur=6;ctx.shadowColor=this.color;ctx.beginPath();ctx.arc(this.x,this.y,this.size,0,Math.PI*2);ctx.fill();ctx.restore()}
  }
  function drawLines(){
    for(let i=0;i<particles.length;i++)for(let j=i+1;j<particles.length;j++){
      const dx=particles[i].x-particles[j].x,dy=particles[i].y-particles[j].y,d=Math.sqrt(dx*dx+dy*dy);
      if(d<120){ctx.save();ctx.globalAlpha=(1-d/120)*.08;ctx.strokeStyle='rgba(0,245,255,.8)';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(particles[i].x,particles[i].y);ctx.lineTo(particles[j].x,particles[j].y);ctx.stroke();ctx.restore()}
    }
  }
  for(let i=0;i<N;i++)particles.push(new P());
  (function loop(){ctx.clearRect(0,0,W,H);drawLines();particles.forEach(p=>{p.update();p.draw()});requestAnimationFrame(loop)})();
})();

/* 3. NAVBAR SCROLL */
(function(){
  const nav=document.getElementById('navbar');
  if(!nav)return;
  window.addEventListener('scroll',()=>nav.classList.toggle('scrolled',window.scrollY>60));
})();

/* 4. MOBILE MENU */
(function(){
  const btn=document.getElementById('menuBtn'),menu=document.getElementById('mobileMenu'),close=document.getElementById('closeMenu');
  if(!btn||!menu)return;
  btn.addEventListener('click',()=>{menu.classList.remove('hidden');document.body.style.overflow='hidden'});
  if(close)close.addEventListener('click',closeMobileMenu);
})();
function closeMobileMenu(){const m=document.getElementById('mobileMenu');if(m)m.classList.add('hidden');document.body.style.overflow=''}

/* 5. SCROLL REVEAL */
(function(){
  const els=document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right');
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.1,rootMargin:'0px 0px -40px 0px'});
  els.forEach(el=>obs.observe(el));
})();

/* 6. COUNTERS */
(function(){
  const els=document.querySelectorAll('.counter');
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting&&!e.target.dataset.done){
      e.target.dataset.done='1';
      const target=parseInt(e.target.dataset.target,10),start=performance.now();
      (function tick(now){
        const p=Math.min((now-start)/1200,1),ease=1-Math.pow(1-p,3);
        e.target.textContent=Math.round(target*ease);
        if(p<1)requestAnimationFrame(tick);
      })(start);
    }
  }),{threshold:.5});
  els.forEach(el=>obs.observe(el));
})();

/* 7. TERMINAL TYPING */
(function(){
  const lines=[
    {id:'t1',text:'CodeWave — 4 devs, 16 y.o., Uzbekistan 🇺🇿',delay:500},
    {id:'t2',text:'Python · Aiogram · Node.js · React · PostgreSQL',delay:1800},
    {id:'t3',text:'[ ONLINE ] Ready to build your next project ✓',delay:3200}
  ];
  const terminal=document.getElementById('terminal-text');
  if(!terminal)return;
  const obs=new IntersectionObserver(entries=>{
    if(entries[0].isIntersecting&&!entries[0].target.dataset.typed){
      entries[0].target.dataset.typed='1';
      lines.forEach(l=>setTimeout(()=>typeText(l.id,l.text),l.delay));
    }
  },{threshold:.3});
  obs.observe(terminal);
})();
function typeText(id,text,speed=28){
  const el=document.getElementById(id);if(!el)return;el.textContent='';let i=0;
  const iv=setInterval(()=>{el.textContent+=text[i++];if(i>=text.length)clearInterval(iv)},speed);
}

/* 8. CONTACT MODAL */
function openContactModal(){const m=document.getElementById('contactModal');if(!m)return;m.classList.remove('hidden');m.classList.add('flex');document.body.style.overflow='hidden'}
function closeContactModal(){const m=document.getElementById('contactModal');if(!m)return;m.classList.remove('flex');m.classList.add('hidden');document.body.style.overflow=''}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeContactModal();closeMobileMenu()}});

/* 9. FORM SUBMIT */
function handleFormSubmit(e){
  e.preventDefault();
  const btn=e.target.querySelector('button[type="submit"]'),suc=document.getElementById('formSuccess');
  btn.textContent='Sending...';btn.disabled=true;btn.style.opacity='.6';
  setTimeout(()=>{
    btn.textContent='✓ Sent!';btn.style.borderColor='#00ff88';btn.style.color='#00ff88';
    if(suc)suc.classList.remove('hidden');e.target.reset();
    setTimeout(()=>{btn.textContent='Send Message →';btn.disabled=false;btn.style.opacity='';btn.style.borderColor='';btn.style.color='';if(suc)suc.classList.add('hidden')},4000);
  },1200);
}

/* 10. SMOOTH SCROLL */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'})}});
});

/* 11. PARALLAX ORBS */
(function(){
  const orbs=document.querySelectorAll('.glow-orb');
  document.addEventListener('mousemove',e=>{
    const cx=window.innerWidth/2,cy=window.innerHeight/2;
    const dx=(e.clientX-cx)/cx,dy=(e.clientY-cy)/cy;
    orbs.forEach((o,i)=>{const f=i%2===0?18:-12;o.style.transform=`translate(${dx*f}px,${dy*f}px)`});
  });
})();

/* 12. CARD GLOW */
document.querySelectorAll('.service-card,.team-card,.project-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    card.style.setProperty('--mx',e.clientX-r.left+'px');
    card.style.setProperty('--my',e.clientY-r.top+'px');
  });
});

/* 13. ACTIVE NAV LINKS */
(function(){
  const sections=document.querySelectorAll('section[id]'),links=document.querySelectorAll('.nav-link');
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){const id=e.target.id;links.forEach(l=>{l.style.color=l.getAttribute('href')==='#'+id?'rgba(0,245,255,1)':''})}
  }),{threshold:.4});
  sections.forEach(s=>obs.observe(s));
})();

/* 14. MARQUEE PAUSE ON HOVER */
(function(){
  const t=document.getElementById('marqueeTrack');if(!t)return;
  t.addEventListener('mouseenter',()=>t.style.animationPlayState='paused');
  t.addEventListener('mouseleave',()=>t.style.animationPlayState='running');
})();

/* 15. MATRIX RAIN */
(function(){
  const hero=document.getElementById('hero');if(!hero||window.innerWidth<768)return;
  const chars='01アイウエオカキクケコ';const N=10;
  for(let i=0;i<N;i++){
    const d=document.createElement('div');
    d.style.cssText=`position:absolute;top:${Math.random()*100}%;left:${(i/N)*100+Math.random()*8}%;font-family:'Share Tech Mono',monospace;font-size:10px;color:rgba(0,245,255,.1);pointer-events:none;animation:mDrop ${4+Math.random()*6}s linear ${Math.random()*4}s infinite;z-index:1;white-space:pre`;
    d.textContent=Array.from({length:8},()=>chars[Math.floor(Math.random()*chars.length)]).join('\n');
    hero.appendChild(d);
  }
  const s=document.createElement('style');
  s.textContent='@keyframes mDrop{0%{opacity:0;transform:translateY(-60px)}10%{opacity:1}80%{opacity:1}100%{opacity:0;transform:translateY(200px)}}';
  document.head.appendChild(s);
})();

/* 16. FLOAT BTN PULSE ON LOAD */
window.addEventListener('load',()=>{
  setTimeout(()=>{
    const b=document.getElementById('floatingContactBtn');
    if(b){b.style.transform='scale(1.1)';setTimeout(()=>{b.style.transform=''},300)}
  },2000);
});