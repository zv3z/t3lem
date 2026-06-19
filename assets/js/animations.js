/* محرّك الأنميشن: خلفية شبكية تفاعلية + تأثيرات */
(function(){
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  window.FX = {};

  /* ---- Particle network background ---- */
  FX.background = function(){
    const cv = document.getElementById('bg-canvas');
    if(!cv || reduce) return;
    const ctx = cv.getContext('2d');
    let w,h,dpr,nodes=[],mouse={x:-999,y:-999};
    const COLORS=['34,211,238','167,139,250','52,211,153'];
    function resize(){
      dpr=Math.min(devicePixelRatio||1,2); w=cv.width=innerWidth*dpr; h=cv.height=innerHeight*dpr;
      cv.style.width=innerWidth+'px'; cv.style.height=innerHeight+'px';
      const count=Math.min(96, Math.floor(innerWidth*innerHeight/16000));
      nodes=[]; for(let i=0;i<count;i++) nodes.push({
        x:Math.random()*w, y:Math.random()*h,
        vx:(Math.random()-.5)*.28*dpr, vy:(Math.random()-.5)*.28*dpr,
        r:(Math.random()*1.6+.6)*dpr, c:COLORS[i%COLORS.length]
      });
    }
    addEventListener('mousemove',e=>{mouse.x=e.clientX*dpr;mouse.y=e.clientY*dpr});
    addEventListener('mouseout',()=>{mouse.x=mouse.y=-9999});
    const LINK=140;
    function tick(){
      ctx.clearRect(0,0,w,h);
      for(const n of nodes){
        n.x+=n.vx; n.y+=n.vy;
        if(n.x<0||n.x>w)n.vx*=-1; if(n.y<0||n.y>h)n.vy*=-1;
        const dxm=n.x-mouse.x, dym=n.y-mouse.y, dm=Math.hypot(dxm,dym);
        if(dm<160*dpr){ n.x+=dxm/dm*1.1; n.y+=dym/dm*1.1; }
        ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,7); ctx.fillStyle='rgba('+n.c+',.9)'; ctx.fill();
      }
      const L=LINK*dpr;
      for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
        const a=nodes[i],b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<L){ ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
          ctx.strokeStyle='rgba('+a.c+','+(.16*(1-d/L))+')'; ctx.lineWidth=dpr*.6; ctx.stroke(); }
      }
      requestAnimationFrame(tick);
    }
    resize(); addEventListener('resize', debounce(resize,200)); tick();
  };

  /* ---- typing terminal ---- */
  FX.type = function(host, lines){
    if(!host) return;
    if(reduce){ host.innerHTML = lines.map(l=>'<div class="ln">'+l.t+'</div>').join(''); return; }
    host.innerHTML=''; let li=0;
    function line(){
      if(li>=lines.length){ host.insertAdjacentHTML('beforeend','<span class="cursor"></span>'); return; }
      const spec=lines[li], div=document.createElement('div'); div.className='ln'; host.appendChild(div);
      const txt=spec.raw||spec.t.replace(/<[^>]+>/g,''); let ci=0;
      const cur=document.createElement('span'); cur.className='cursor';
      (function ch(){
        if(ci<=txt.length){
          div.innerHTML = spec.html ? spec.html(txt.slice(0,ci)) : esc(txt.slice(0,ci));
          div.appendChild(cur); ci++; setTimeout(ch, spec.speed||26);
        } else { cur.remove(); li++; setTimeout(line, spec.pause||320); }
      })();
    }
    line();
  };

  /* ---- count up ---- */
  FX.count = function(el){
    const target=+el.dataset.count; if(reduce){el.textContent=target+(el.dataset.suffix||'');return;}
    let cur=0; const step=target/55;
    (function go(){ cur+=step; if(cur>=target){el.textContent=target+(el.dataset.suffix||'');}
      else{ el.textContent=Math.floor(cur)+(el.dataset.suffix||''); requestAnimationFrame(go); } })();
  };

  /* ---- reveal on scroll ---- */
  let io;
  FX.reveal = function(root){
    if(reduce){ $$('.reveal',root).forEach(e=>e.classList.add('in')); return; }
    io && io.disconnect();
    io = new IntersectionObserver((ents)=>{ ents.forEach(en=>{ if(en.isIntersecting){
      en.target.classList.add('in');
      if(en.target.dataset.count) FX.count(en.target);
      io.unobserve(en.target);
    }}); },{threshold:.12});
    $$('.reveal',root).forEach((e,i)=>{ e.style.transitionDelay=Math.min(i*40,260)+'ms'; io.observe(e); });
    $$('[data-count]',root).forEach(e=>io.observe(e));
  };

  /* ---- scroll progress ---- */
  FX.scrollbar = function(){
    const bar=document.getElementById('scroll-prog'); if(!bar) return;
    addEventListener('scroll',()=>{ const st=scrollY, dh=document.body.scrollHeight-innerHeight;
      bar.style.setProperty('--sp', dh>0?(st/dh):0); },{passive:true});
  };
})();
