/* مكوّنات العرض + المحرّكات التفاعلية */
(function(){
  const noteByPage = {};
  function buildNoteMap(){ (window.NOTES_INDEX||[]).forEach(n=> noteByPage[n.p]=n); }

  const CALL_ICON={info:'info',tip:'bulb',warn:'warn',key:'sparkle'};
  const CALL_TITLE={info:'معلومة',tip:'نصيحة',warn:'تنبيه',key:'فكرة محورية'};

  /* ---------- content block renderer ---------- */
  function block(b){
    switch(b.type){
      case 'lead': return `<p class="lead">${b.text}</p>`;
      case 'h':    return `<h3>${esc(b.text)}</h3>`;
      case 'p':    return `<p>${b.text}</p>`;
      case 'list': return `<ul class="list">${b.items.map(i=>`<li>${i}</li>`).join('')}</ul>`;
      case 'numbered': return `<ol class="num">${b.items.map(i=>`<li>${i}</li>`).join('')}</ol>`;
      case 'callout': return `<div class="callout ${b.variant}"><div class="ci">${icon(CALL_ICON[b.variant]||'info',20)}</div>
        <div><b>${esc(b.title||CALL_TITLE[b.variant]||'')}</b><div class="ctext">${b.text}</div></div></div>`;
      case 'table': return `<div class="tbl-wrap"><table class="dtable"><thead><tr>${b.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${b.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      case 'cards': return `<div class="bcards">${b.items.map(c=>`<div class="bc reveal"><div class="bi">${icon(c.icon||'sparkle',21)}</div>
        <h5>${esc(c.title)}</h5><p>${c.text}</p></div>`).join('')}</div>`;
      case 'compare': return `<div class="compare">
        <div class="col a"><h5><span class="ci2">${icon(b.a.icon||'blocks',18)}</span>${esc(b.a.title)}</h5><ul>${b.a.items.map(i=>`<li>${i}</li>`).join('')}</ul></div>
        <div class="col b"><h5><span class="ci2">${icon(b.b.icon||'blocks',18)}</span>${esc(b.b.title)}</h5><ul>${b.b.items.map(i=>`<li>${i}</li>`).join('')}</ul></div></div>`;
      case 'steps': return `<div class="steps">${b.items.map((s,i)=>`<div class="st"><div class="num">${i+1}</div>
        <div class="sc"><h5>${esc(s.title)}</h5><p>${s.text}</p></div></div>`).join('')}</div>`;
      case 'note-ref':
        const figs=b.pages.map(p=>{const n=noteByPage[p]; if(!n) return '';
          return `<figure data-note="${p}"><img loading="lazy" src="${n.th}" alt="${esc(n.title)}"><figcaption>لوحة ${p} — ${esc(n.title)}</figcaption></figure>`;}).join('');
        return `<div class="noteref"><div class="nr-h">${icon('book',18)} من ملاحظات المنهج الأصلية</div><div class="nr-grid">${figs}</div></div>`;
      default: return '';
    }
  }

  /* ---------- cards ---------- */
  function domainCard(d){
    const prog=Store.domainProgress(d.id), n=D.byDomain(d.id).length;
    return `<article class="dcard reveal" style="--dc:${d.color}" data-go="#/domain/${d.id}">
      <div class="ico">${icon(d.icon,27)}</div>
      <span class="code">DOMAIN ${d.code}</span>
      <h3>${esc(d.title)}</h3><p>${esc(d.desc)}</p>
      <div class="pbar"><i style="--v:${prog}%"></i></div>
      <div class="meta"><span class="wt">الوزن في الاختبار <b>${d.weight}%</b> • ${n} دروس</span>
      <span class="arrow">${icon('arrow',20)}</span></div></article>`;
  }
  function lessonCard(l){
    const d=D.domain(l.domain), done=Store.isDone(l.id), q=Store.quiz(l.id);
    return `<article class="lcard reveal ${done?'is-done':''}" style="--dc:${d.color}" data-go="#/lesson/${l.id}">
      <div class="top"><div class="ico">${icon(l.icon,22)}</div>
        <span class="chip">${esc(d.title)}</span>
        <span class="done">${icon('check',22)}</span></div>
      <h4>${esc(l.title)}</h4><div class="en">${esc(l.en)}</div>
      <p>${esc(l.summary)}</p>
      <div class="foot"><span>${icon('clock',14)} ${l.minutes} دقائق</span>
        <span>${icon('book',14)} ${l.pages.length} لوحات</span>
        ${q?`<span>${icon('check',14)} ${q.pct}%</span>`:''}</div></article>`;
  }

  /* ---------- QUIZ engine ---------- */
  const Quiz={};
  Quiz.mount=function(host, questions, opts){
    opts=opts||{}; let i=0, score=0, answered=false;
    const qs = opts.shuffle? shuffle(questions): questions;
    const wrap=document.createElement('div'); wrap.className='quizbox'; host.appendChild(wrap);
    function render(){
      answered=false;
      if(i>=qs.length){ return result(); }
      const q=qs[i];
      wrap.innerHTML=`<div class="qh"><b>${opts.title||'اختبر نفسك'}</b><span class="mono">${i+1} / ${qs.length}</span></div>
        <div class="qprog"><i style="width:${i/qs.length*100}%"></i></div>
        <div class="q-q">${esc(q.q)}</div>
        <div class="q-opts">${q.options.map((o,k)=>`<button class="q-opt" data-k="${k}"><span class="k">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>
        <div class="q-ex"></div>
        <div style="margin-top:18px;display:flex;justify-content:flex-end"><button class="btn btn-primary nextq" disabled>${i+1<qs.length?'التالي':'إنهاء'} ${icon('arrow',18)}</button></div>`;
      const ex=$('.q-ex',wrap), next=$('.nextq',wrap);
      $$('.q-opt',wrap).forEach(btn=> btn.onclick=()=>{
        if(answered) return; answered=true; const k=+btn.dataset.k; const correct=q.a;
        $$('.q-opt',wrap).forEach(b=>{ b.disabled=true;
          if(+b.dataset.k===correct) b.classList.add('correct');
          else if(b===btn) b.classList.add('wrong'); });
        if(k===correct) score++;
        ex.innerHTML=`<b>${k===correct?'إجابة صحيحة ✓':'الإجابة الصحيحة: '+'ABCD'[correct]}</b><br>${esc(q.ex||'')}`;
        ex.classList.add('show'); next.disabled=false;
        $('.qprog i',wrap).style.width=((i+1)/qs.length*100)+'%';
      });
      next.onclick=()=>{ i++; render(); wrap.scrollIntoView({behavior:'smooth',block:'nearest'}); };
    }
    function result(){
      const pct=Math.round(score/qs.length*100);
      if(opts.lessonId) Store.setQuiz(opts.lessonId,score,qs.length);
      if(opts.onDone) opts.onDone(score,qs.length);
      const msg = pct>=80?'ممتاز! أنت جاهز 🔥' : pct>=50?'جيد، راجع وكرّر 💪':'تحتاج مراجعة أعمق 📚';
      wrap.innerHTML=`<div class="quiz-result"><div class="ring" style="--p:${pct}"><b>${pct}%</b><small>${score}/${qs.length}</small></div>
        <h3 style="justify-content:center">${msg}</h3>
        <div style="display:flex;gap:12px;justify-content:center;margin-top:18px">
          <button class="btn retry">${icon('refresh',18)} إعادة</button>
          ${opts.backHref?`<a class="btn btn-primary" href="${opts.backHref}">متابعة</a>`:''}</div></div>`;
      $('.retry',wrap).onclick=()=>{ i=0;score=0; render(); };
    }
    render();
  };

  /* ---------- FLASHCARDS ---------- */
  const Cards={};
  Cards.mount=function(host, terms){
    let i=0, list=terms;
    host.innerHTML=`<div class="fc-toolbar">
        <button class="btn fc-shuffle">${icon('refresh',18)} خلط البطاقات</button>
        <span class="mono" style="color:var(--muted)">${list.length} مصطلح</span></div>
      <div class="fc-stage"><div class="flashcard" id="fcard"></div></div>
      <div class="fc-controls">
        <button class="icon-btn" id="fcprev">${icon('chevr',22)}</button>
        <span class="count" id="fccount"></span>
        <button class="icon-btn" id="fcnext">${icon('chevl',22)}</button></div>`;
    const card=$('#fcard',host), count=$('#fccount',host);
    function draw(){
      const t=list[i]; card.classList.remove('flip');
      card.innerHTML=`<div class="face front"><div><div class="term-ar">${esc(t.ar)}</div><div class="term-en">${esc(t.en)}</div></div><div class="hint">اضغط للقلب ${icon('flip',14)}</div></div>
        <div class="face back"><div class="def">${esc(t.def)}</div></div>`;
      count.textContent=`${i+1} / ${list.length}`;
    }
    card.onclick=()=>card.classList.toggle('flip');
    $('#fcprev',host).onclick=()=>{ i=(i-1+list.length)%list.length; draw(); };
    $('#fcnext',host).onclick=()=>{ i=(i+1)%list.length; draw(); };
    $('.fc-shuffle',host).onclick=()=>{ list=shuffle(list); i=0; draw(); };
    draw();
  };

  /* ---------- LIGHTBOX ---------- */
  const LB={list:[],i:0};
  LB.ensure=function(){
    if($('#lightbox')) return;
    const d=document.createElement('div'); d.id='lightbox'; d.className='lightbox';
    d.innerHTML=`<button class="lb-close" aria-label="إغلاق">${icon('x',22)}</button>
      <button class="lb-btn lb-prev">${icon('chevr',24)}</button>
      <img id="lb-img" alt="">
      <button class="lb-btn lb-next">${icon('chevl',24)}</button>
      <div class="lb-cap" id="lb-cap"></div>`;
    document.body.appendChild(d);
    $('.lb-close',d).onclick=LB.close; d.onclick=e=>{if(e.target===d)LB.close();};
    $('.lb-prev',d).onclick=()=>LB.step(-1); $('.lb-next',d).onclick=()=>LB.step(1);
    addEventListener('keydown',e=>{ if(!d.classList.contains('open'))return;
      if(e.key==='Escape')LB.close(); if(e.key==='ArrowRight')LB.step(-1); if(e.key==='ArrowLeft')LB.step(1); });
  };
  LB.open=function(list,idx){ LB.ensure(); LB.list=list; LB.i=idx; LB.draw(); $('#lightbox').classList.add('open'); };
  LB.draw=function(){ const it=LB.list[LB.i]; $('#lb-img').src=it.full; $('#lb-cap').textContent=it.cap||''; };
  LB.step=function(d){ LB.i=(LB.i+d+LB.list.length)%LB.list.length; LB.draw(); };
  LB.close=function(){ $('#lightbox').classList.remove('open'); };

  buildNoteMap();
  window.Comp={block,domainCard,lessonCard,noteByPage};
  window.Quiz=Quiz; window.Cards=Cards; window.LB=LB;
})();
