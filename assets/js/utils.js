/* أدوات مساعدة */
(function(){
  window.$  = (s,r)=> (r||document).querySelector(s);
  window.$$ = (s,r)=> Array.from((r||document).querySelectorAll(s));
  window.esc = (s)=> String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  window.debounce = (fn,ms)=>{let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),ms)}};
  window.clamp = (v,a,b)=> Math.max(a,Math.min(b,v));

  // data helpers
  window.D = {
    domains: ()=> APP_DATA.domains,
    domain: (id)=> APP_DATA.domains.find(d=>d.id===id),
    lessons: ()=> window.LESSONS,
    lesson: (id)=> window.LESSONS.find(l=>l.id===id),
    byDomain: (id)=> window.LESSONS.filter(l=>l.domain===id),
    allQuiz: ()=>{ // flatten lesson quizzes for exam mode
      const out=[];
      window.LESSONS.forEach(l=> (l.quiz||[]).forEach(q=> out.push(Object.assign({},q,{lesson:l.id,domain:l.domain}))));
      return out;
    },
    glossary: ()=> APP_DATA.glossary,
    tools: ()=> APP_DATA.tools,
    notes: ()=> window.NOTES_INDEX
  };

  window.shuffle = (arr)=>{const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
})();
