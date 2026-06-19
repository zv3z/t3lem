/* التهيئة والتوجيه (Router) */
(function(){
  const view=()=>document.getElementById('view');

  const routes=[
    [/^#\/$/,                       ()=>Views.home()],
    [/^#\/domains$/,                ()=>Views.domains()],
    [/^#\/domain\/(\w+)$/,          m=>Views.domain(m[1])],
    [/^#\/lesson\/([\w-]+)$/,       m=>Views.lesson(m[1])],
    [/^#\/exam$/,                   ()=>Views.exam(null)],
    [/^#\/exam\/(\w+)$/,            m=>Views.exam(m[1])],
    [/^#\/flashcards$/,             ()=>Views.flashcards(null)],
    [/^#\/flashcards\/(\w+)$/,      m=>Views.flashcards(m[1])],
    [/^#\/gallery$/,                ()=>Views.gallery()],
    [/^#\/tools$/,                  ()=>Views.tools()],
    [/^#\/about$/,                  ()=>Views.about()]
  ];

  function render(){
    const hash=location.hash||'#/';
    let res=null;
    for(const [re,fn] of routes){ const m=hash.match(re); if(m){ res=fn(m); break; } }
    if(!res) res=Views.notfound();
    const host=view(); host.innerHTML=res.html;
    // re-trigger view animation
    host.style.animation='none'; void host.offsetWidth; host.style.animation='';
    if(res.after) try{ res.after(); }catch(e){ console.error(e); }
    bindGo(host);
    FX.reveal(host);
    setActive(hash);
    if(!/exam|gallery|flashcards/.test(hash)) scrollTo({top:0,behavior:'instant'in document.documentElement.style?'instant':'auto'});
    else scrollTo({top:0});
    closeMenu();
  }

  // delegate [data-go]
  function bindGo(root){
    $$('[data-go]',root).forEach(elm=> elm.addEventListener('click',e=>{
      if(e.target.closest('a'))return; location.hash=elm.dataset.go;
    }));
  }
  function setActive(hash){
    $$('.nav-links a').forEach(a=>{
      const h=a.getAttribute('href');
      a.classList.toggle('active', h===hash || (h!=='#/'&&hash.startsWith(h)));
    });
  }

  /* ---------- navbar ---------- */
  function buildNav(){
    const nav=document.getElementById('nav');
    nav.innerHTML=`<div class="container nav-in">
      <a class="brand" href="#/"><span class="logo">${icon('shield',21)}</span> منصة<b>+Security</b></a>
      <button class="burger" id="burger" aria-label="القائمة">${icon('grid',20)}</button>
      <nav class="nav-links" id="navlinks">
        <a href="#/">الرئيسية</a>
        <a href="#/domains">المجالات</a>
        <a href="#/exam">الاختبارات</a>
        <a href="#/flashcards">البطاقات</a>
        <a href="#/gallery">المكتبة</a>
        <a href="#/tools">الأدوات</a>
        <a href="#/about">عن المنصة</a>
      </nav>
      <div class="nav-search" id="navsearch">${icon('search',17)}<input id="q" placeholder="ابحث…" autocomplete="off"></div>
    </div>
    <div id="searchpanel"></div>`;
    $('#burger').onclick=()=>$('#navlinks').classList.toggle('open');
    bindSearch();
  }
  function closeMenu(){ const n=$('#navlinks'); n&&n.classList.remove('open'); hideSearch(); }

  /* ---------- search ---------- */
  function bindSearch(){
    const inp=$('#q');
    inp.addEventListener('input', debounce(()=>doSearch(inp.value.trim()),120));
    inp.addEventListener('focus',()=>{ if(inp.value.trim())doSearch(inp.value.trim()); });
    document.addEventListener('click',e=>{ if(!e.target.closest('#navsearch')&&!e.target.closest('#searchpanel'))hideSearch(); });
  }
  function panel(){ let p=$('#searchpanel'); return p; }
  function hideSearch(){ const p=panel(); if(p){p.innerHTML='';p.style.display='none';} }
  function doSearch(qv){
    const p=panel(); if(!qv){hideSearch();return;}
    const q=qv.toLowerCase();
    const ls=D.lessons().filter(l=>(l.title+l.en+l.summary).toLowerCase().includes(q)).slice(0,6)
      .map(l=>({t:l.title,s:D.domain(l.domain).title,h:'#/lesson/'+l.id,i:l.icon}));
    const gs=D.glossary().filter(t=>(t.ar+t.en+t.def).toLowerCase().includes(q)).slice(0,5)
      .map(t=>({t:t.ar+' — '+t.en,s:t.def.slice(0,46)+'…',h:'#/flashcards/'+t.d,i:'key'}));
    const all=ls.concat(gs);
    p.style.display='block';
    p.innerHTML=`<div class="container"><div class="search-results">${
      all.length? all.map(r=>`<a class="sr" href="${r.h}"><span class="sri">${icon(r.i,18)}</span><span><b>${esc(r.t)}</b><small>${esc(r.s)}</small></span></a>`).join('')
      : '<div class="sr-empty">لا نتائج لـ «'+esc(qv)+'»</div>'}</div></div>`;
    $$('#searchpanel a').forEach(a=>a.onclick=()=>{ $('#q').value=''; hideSearch(); });
  }

  /* ---------- boot ---------- */
  function boot(){
    buildNav();
    FX.background();
    FX.scrollbar();
    addEventListener('hashchange',render);
    document.addEventListener('progress',()=>{ /* refresh dynamic bits if on relevant page */
      if(/#\/(domains|domain|about)/.test(location.hash)||location.hash==='#/'){} });
    render();
  }
  if(document.readyState!=='loading') boot(); else addEventListener('DOMContentLoaded',boot);
})();
