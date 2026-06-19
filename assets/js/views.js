/* صفحات المنصة */
(function(){
  const Views={};
  const secHead=(tag,h,p)=>`<div class="sec-head reveal"><div class="tag">${esc(tag)}</div><h2>${esc(h)}</h2>${p?`<p>${esc(p)}</p>`:''}</div>`;

  /* ---------------- HOME ---------------- */
  Views.home=function(){
    const M=APP_DATA.meta;
    const featured=['social-eng','crypto-keys','siem','pentest','firewalls','risk'].map(D.lesson).filter(Boolean);
    return {html:`
      <section class="hero">
        <div class="container">
          <span class="eyebrow"><span class="dot"></span> CompTIA Security+ • ${esc(M.exam)}</span>
          <h1>أتقن <span class="grad-text">الأمن السيبراني</span><br>وانطلق نحو شهادة +Security</h1>
          <p class="sub">${esc(M.tagline)} — منصة تفاعلية مبنية على ${M.totalNotes} لوحة من ملاحظات المنهج، موزّعة على 5 مجالات و20 درساً مع اختبارات وبطاقات ومكتبة بصرية.</p>
          <div class="cta">
            <a class="btn btn-primary" href="#/domains">${icon('play',18)} ابدأ التعلّم الآن</a>
            <a class="btn" href="#/gallery">${icon('grid',18)} تصفّح المكتبة البصرية</a>
          </div>
          <div class="terminal"><div class="term"><div class="term-bar"><i></i><i></i><i></i><span>security@plus: ~</span></div>
            <div class="term-body" id="hterm"></div></div></div>
          <div class="stats">
            <div class="stat reveal"><div class="n" data-count="5">0</div><div class="l">مجالات معتمدة</div></div>
            <div class="stat reveal"><div class="n" data-count="20">0</div><div class="l">درس تفاعلي</div></div>
            <div class="stat reveal"><div class="n" data-count="170">0</div><div class="l">لوحة بصرية</div></div>
            <div class="stat reveal"><div class="n" data-count="60" data-suffix="+">0</div><div class="l">سؤال تدريبي</div></div>
          </div>
        </div>
      </section>

      <section class="block"><div class="container">
        ${secHead('المنهج','مجالات اختبار SY0-701','المجالات الخمسة الرسمية وأوزانها في الاختبار — ابدأ من أي مجال.')}
        <div class="dgrid">${D.domains().map(Comp.domainCard).join('')}</div>
      </div></section>

      <section class="block"><div class="container">
        ${secHead('مختارات','دروس بارزة','نماذج من الدروس التفاعلية الغنية بالأمثلة والاختبارات.')}
        <div class="lgrid">${featured.map(Comp.lessonCard).join('')}</div>
      </div></section>

      <section class="block"><div class="container">
        <div class="dcard reveal" style="--dc:var(--cyan);cursor:default">
          <div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap;justify-content:space-between">
            <div style="max-width:560px">
              <h3 style="font-size:1.6rem">جاهز لاختبار نفسك؟</h3>
              <p>اخض اختباراً شاملاً يحاكي أسلوب أسئلة +Security مع شرح فوري لكل إجابة، أو راجع المصطلحات عبر البطاقات التعليمية.</p>
            </div>
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <a class="btn btn-primary" href="#/exam">${icon('target',18)} الاختبار الشامل</a>
              <a class="btn" href="#/flashcards">${icon('cards',18)} البطاقات التعليمية</a>
            </div>
          </div>
        </div>
      </div></section>
    `, after(){
      FX.type($('#hterm'),[
        {t:'$ whoami', raw:'$ whoami', html:t=>'<span class="c-g">$</span> '+esc(t.slice(2)), speed:34, pause:260},
        {t:'> متعلّم الأمن السيبراني', raw:'> متعلّم الأمن السيبراني', html:t=>'<span class="c-c">'+esc(t)+'</span>', speed:34, pause:280},
        {t:'$ ./start --exam SY0-701', raw:'$ ./start --exam SY0-701', html:t=>'<span class="c-g">$</span> '+esc(t.slice(2)), speed:30, pause:240},
        {t:'[OK] تحميل 5 مجالات أمنية', raw:'[OK] تحميل 5 مجالات أمنية', html:t=>'<span class="c-v">[OK]</span> '+esc(t.slice(4)), speed:26, pause:180},
        {t:'[OK] 20 درساً تفاعلياً + 170 لوحة', raw:'[OK] 20 درساً تفاعلياً + 170 لوحة', html:t=>'<span class="c-v">[OK]</span> '+esc(t.slice(4)), speed:24, pause:240},
        {t:'> بالتوفيق في رحلتك 🚀', raw:'> بالتوفيق في رحلتك 🚀', html:t=>'<span class="c-c">'+esc(t)+'</span>', speed:36}
      ]);
    }};
  };

  /* ---------------- DOMAINS ---------------- */
  Views.domains=function(){
    return {html:`<section class="block"><div class="container">
      ${secHead('المنهج الكامل','المجالات الخمسة','اختر مجالاً لاستعراض دروسه واختباره.')}
      <div class="dgrid">${D.domains().map(Comp.domainCard).join('')}</div>
    </div></section>`};
  };

  /* ---------------- DOMAIN DETAIL ---------------- */
  Views.domain=function(id){
    const d=D.domain(id); if(!d) return Views.notfound();
    const ls=D.byDomain(id), prog=Store.domainProgress(id);
    return {html:`<section class="block"><div class="container">
      <div class="reader" style="max-width:none">
        <div class="crumb"><a href="#/domains">المجالات</a> ${icon('chevl',14)} <span>${esc(d.title)}</span></div>
        <div class="dcard" style="--dc:${d.color};cursor:default;margin-bottom:30px">
          <div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
            <div class="ico" style="width:64px;height:64px">${icon(d.icon,32)}</div>
            <div style="flex:1;min-width:240px">
              <span class="code">DOMAIN ${d.code} • وزن ${d.weight}%</span>
              <h1 style="font-size:2rem;margin:4px 0">${esc(d.title)}</h1>
              <p style="color:var(--muted)">${esc(d.desc)}</p>
              <div class="pbar" style="max-width:340px"><i style="--v:${prog}%"></i></div>
              <small style="color:var(--faint)">أكملت ${prog}% من هذا المجال</small>
            </div>
            <a class="btn btn-primary" href="#/exam/${id}">${icon('target',18)} اختبار المجال</a>
          </div>
        </div>
      </div>
      ${secHead('الدروس','دروس '+d.title, null)}
      <div class="lgrid">${ls.map(Comp.lessonCard).join('')}</div>
    </div></section>`};
  };

  /* ---------------- LESSON READER ---------------- */
  Views.lesson=function(id){
    const l=D.lesson(id); if(!l) return Views.notfound();
    const d=D.domain(l.domain);
    const idx=D.lessons().findIndex(x=>x.id===id);
    const prev=D.lessons()[idx-1], next=D.lessons()[idx+1];
    const done=Store.isDone(id);
    return {html:`<section class="block"><div class="container"><article class="reader" style="--accent:${d.color}">
      <div class="crumb"><a href="#/">الرئيسية</a> ${icon('chevl',14)} <a href="#/domain/${d.id}">${esc(d.title)}</a> ${icon('chevl',14)} <span>${esc(l.title)}</span></div>
      <span class="chip" style="--dc:${d.color}">${icon(l.icon,16)} ${esc(d.title)}</span>
      <h1 style="margin-top:12px">${esc(l.title)}</h1>
      <div class="en-title">${esc(l.en)}</div>
      <div style="display:flex;gap:14px;color:var(--faint);font-size:.9rem;margin-top:12px">
        <span style="display:flex;gap:5px;align-items:center">${icon('clock',15)} ${l.minutes} دقائق</span>
        <span style="display:flex;gap:5px;align-items:center">${icon('book',15)} ${l.pages.length} لوحات أصلية</span>
      </div>
      ${l.blocks.map(Comp.block).join('')}
      <div id="lquiz"></div>
      <button class="btn ${done?'':'btn-primary'}" id="markdone" style="margin-top:28px">${icon('check',18)} <span>${done?'تم الإنجاز ✓':'وضع علامة "أنجزت"'}</span></button>
      <div class="reader-nav">
        ${prev?`<a class="btn btn-ghost" href="#/lesson/${prev.id}">${icon('chevr',18)} ${esc(prev.title)}</a>`:'<span></span>'}
        ${next?`<a class="btn" href="#/lesson/${next.id}">${esc(next.title)} ${icon('chevl',18)}</a>`:'<span></span>'}
      </div>
    </article></div></section>`,
    after(){
      // quiz
      if(l.quiz&&l.quiz.length){
        const h=$('#lquiz');
        Quiz.mount(h, l.quiz, {title:'اختبر فهمك للدرس', lessonId:l.id,
          backHref: next?'#/lesson/'+next.id:'#/domain/'+d.id,
          onDone:()=>{ Store.markDone(l.id); upDone(); }});
      }
      const btn=$('#markdone');
      function upDone(){ const v=Store.isDone(l.id); btn.classList.toggle('btn-primary',!v);
        $('span',btn).textContent=v?'تم الإنجاز ✓':'وضع علامة "أنجزت"'; }
      btn.onclick=()=>{ Store.toggleDone(l.id); upDone(); };
      // note thumbnails -> lightbox
      bindNotes($('article.reader'));
    }};
  };

  function bindNotes(root){
    $$('.noteref figure',root).forEach(fig=>{
      fig.onclick=()=>{
        const figs=$$('.noteref figure',root);
        const list=figs.map(f=>{const p=+f.dataset.note;const n=Comp.noteByPage[p];return{full:n.full,cap:'لوحة '+p+' — '+n.title};});
        LB.open(list, figs.indexOf(fig));
      };
    });
  }

  /* ---------------- EXAM ---------------- */
  Views.exam=function(scope){
    const d = scope?D.domain(scope):null;
    let pool = scope? D.allQuiz().filter(q=>q.domain===scope) : D.allQuiz();
    pool = shuffle(pool); if(!scope) pool=pool.slice(0, Math.min(25,pool.length));
    return {html:`<section class="block"><div class="container"><div class="reader">
      <div class="crumb"><a href="#/">الرئيسية</a> ${icon('chevl',14)} <span>الاختبار</span></div>
      <h1>${scope?('اختبار: '+esc(d.title)):'الاختبار الشامل'}</h1>
      <div class="en-title">${pool.length} سؤالاً • شرح فوري لكل إجابة</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        <a class="btn ${!scope?'btn-primary':''}" href="#/exam">شامل</a>
        ${D.domains().map(x=>`<a class="btn ${scope===x.id?'btn-primary':''}" href="#/exam/${x.id}">${esc(x.title)}</a>`).join('')}
      </div>
      <div id="exambox"></div>
    </div></div></section>`,
    after(){ Quiz.mount($('#exambox'), pool, {title: scope?d.title:'الاختبار الشامل', shuffle:true,
      onDone:(s,t)=>Store.setExam({pct:Math.round(s/t*100),at:Date.now(),scope:scope||'all'})}); }};
  };

  /* ---------------- FLASHCARDS ---------------- */
  Views.flashcards=function(scope){
    let terms = scope? D.glossary().filter(t=>t.d===scope): D.glossary();
    return {html:`<section class="block"><div class="container"><div class="reader" style="max-width:720px">
      <div class="crumb"><a href="#/">الرئيسية</a> ${icon('chevl',14)} <span>البطاقات التعليمية</span></div>
      <h1>البطاقات التعليمية</h1>
      <div class="en-title">${D.glossary().length} مصطلحاً جوهرياً — اقلب البطاقة لرؤية التعريف</div>
      <div class="filters" style="margin-top:18px">
        <a class="filt ${!scope?'active':''}" href="#/flashcards">الكل</a>
        ${D.domains().map(x=>`<a class="filt ${scope===x.id?'active':''}" href="#/flashcards/${x.id}">${esc(x.title)}</a>`).join('')}
      </div>
      <div id="fc"></div>
    </div></div></section>`,
    after(){ Cards.mount($('#fc'), shuffle(terms)); }};
  };

  /* ---------------- GALLERY ---------------- */
  Views.gallery=function(){
    const notes=D.notes();
    const filters=[['all','الكل'],['d1','المفاهيم العامة'],['d2','التهديدات'],['d3','الهندسة'],['d4','العمليات'],['d5','الإدارة'],['tool','الأدوات'],['cover','الأغلفة']];
    const fig=n=>`<figure data-type="${n.type}" data-domain="${n.domain}" data-p="${n.p}">
      <span class="badge ${n.type}">${n.type==='cover'?'غلاف':n.type==='tool'?'أداة':'لوحة '+n.p}</span>
      <img loading="lazy" src="${n.th}" alt="${esc(n.title)}">
      <div class="ov"><div class="t">${esc(n.title)}</div></div></figure>`;
    return {html:`<section class="block"><div class="container">
      ${secHead('المكتبة البصرية','الملاحظات الأصلية كاملة','جميع الـ170 لوحة من المنهج — اضغط أي لوحة لعرضها بالحجم الكامل. تنقّل بالأسهم.')}
      <div class="filters">${filters.map(f=>`<button class="filt ${f[0]==='all'?'active':''}" data-f="${f[0]}">${esc(f[1])}</button>`).join('')}</div>
      <div class="gal" id="gal">${notes.map(fig).join('')}</div>
    </div></section>`,
    after(){
      const gal=$('#gal');
      function visible(){ return $$('#gal figure').filter(f=>f.style.display!=='none'); }
      $$('#gal figure').forEach(f=> f.onclick=()=>{
        const vis=visible(); const list=vis.map(v=>{const p=+v.dataset.p;const n=Comp.noteByPage[p];return{full:n.full,cap:n.title}});
        LB.open(list, vis.indexOf(f));
      });
      $$('.filt[data-f]').forEach(b=> b.onclick=()=>{
        $$('.filt[data-f]').forEach(x=>x.classList.remove('active')); b.classList.add('active');
        const f=b.dataset.f;
        $$('#gal figure').forEach(fig=>{ const show = f==='all' || fig.dataset.type===f || fig.dataset.domain===f;
          fig.style.display=show?'':'none'; });
      });
    }};
  };

  /* ---------------- TOOLS ---------------- */
  Views.tools=function(){
    return {html:`<section class="block"><div class="container">
      ${secHead('الترسانة','أدوات ومواقع المنهج','الأدوات والمواقع المذكورة في الدورة — مصنّفة وجاهزة.')}
      <div class="toolgrid">${D.tools().map(t=>`<div class="tool reveal">
        <div class="tic">${esc(t.name[0])}</div>
        <div><h5>${esc(t.name)} <span class="cat">${esc(t.cat)}</span></h5>
        <p>${esc(t.desc)}</p>
        <a href="${t.url}" target="_blank" rel="noopener">زيارة الموقع ${icon('external',14)}</a></div>
      </div>`).join('')}</div>
    </div></section>`};
  };

  /* ---------------- ABOUT ---------------- */
  Views.about=function(){
    const M=APP_DATA.meta;
    return {html:`<section class="block"><div class="container"><div class="reader">
      <h1>عن المنصة</h1>
      <p class="lead">${esc(M.sourceNote)}</p>
      <h3>تقدّمك</h3>
      <div class="dash">
        <div class="kpi"><div class="ring2" style="--p:${Store.overall()}"><b>${Store.overall()}%</b></div><div><div class="kt">إنجاز الدروس</div><div class="kn">${Store.doneCount()}/${D.lessons().length}</div></div></div>
        <div class="kpi"><div class="ring2" style="--p:${Store.avgQuiz()}"><b>${Store.avgQuiz()}%</b></div><div><div class="kt">متوسط الاختبارات</div><div class="kn">${Store.avgQuiz()}%</div></div></div>
        <div class="kpi"><div class="ring2" style="--p:${Store.exam()?Store.exam().pct:0}"><b>${Store.exam()?Store.exam().pct+'%':'—'}</b></div><div><div class="kt">آخر اختبار شامل</div><div class="kn">${Store.exam()?Store.exam().pct+'%':'لم يبدأ'}</div></div></div>
      </div>
      <div class="callout info"><div class="ci">${icon('info',20)}</div><div><b>المصدر</b><div class="ctext">المحتوى الأصلي من سلسلة ملاحظات +Security بإعداد ${esc(M.source)}. أُعيد بناؤه وتنظيمه تفاعلياً مع الحفاظ على اللوحات الأصلية في المكتبة البصرية.</div></div></div>
      <h3>إدارة البيانات</h3>
      <p>يُحفظ تقدّمك محلياً في متصفحك فقط (localStorage).</p>
      <button class="btn" id="reset">${icon('refresh',18)} إعادة تعيين التقدّم</button>
    </div></div></section>`,
    after(){ $('#reset').onclick=()=>{ if(confirm('هل تريد مسح كل تقدّمك؟')){ Store.reset(); location.hash='#/'; } }; }};
  };

  Views.notfound=function(){ return {html:`<section class="block"><div class="container"><div class="reader" style="text-align:center;padding:60px 0">
    <h1>404</h1><p>الصفحة غير موجودة.</p><a class="btn btn-primary" href="#/">${icon('home',18)} العودة للرئيسية</a></div></div></section>`}; };

  window.Views=Views;
})();
