/* تتبّع التقدّم عبر localStorage */
(function(){
  const KEY='secplus_progress_v1';
  let state = load();
  function load(){
    try{ return JSON.parse(localStorage.getItem(KEY)) || base(); }
    catch(e){ return base(); }
  }
  function base(){ return {done:{}, quiz:{}, exam:null, seen:0}; }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} document.dispatchEvent(new CustomEvent('progress')); }

  window.Store = {
    isDone:(id)=> !!state.done[id],
    markDone:(id,v=true)=>{ if(v) state.done[id]=Date.now(); else delete state.done[id]; save(); },
    toggleDone:(id)=>{ Store.markDone(id, !state.done[id]); return !!state.done[id]; },
    doneCount:()=> Object.keys(state.done).length,
    setQuiz:(id,score,total)=>{ const prev=state.quiz[id]; const pct=Math.round(score/total*100);
      if(!prev || pct>prev.pct) state.quiz[id]={score,total,pct,at:Date.now()}; save(); },
    quiz:(id)=> state.quiz[id]||null,
    setExam:(r)=>{ state.exam=r; save(); },
    exam:()=> state.exam,
    domainProgress:(did)=>{ const ls=D.byDomain(did); if(!ls.length) return 0;
      const d=ls.filter(l=>state.done[l.id]).length; return Math.round(d/ls.length*100); },
    overall:()=>{ const t=D.lessons().length; return t? Math.round(Store.doneCount()/t*100):0; },
    avgQuiz:()=>{ const v=Object.values(state.quiz); if(!v.length) return 0;
      return Math.round(v.reduce((s,x)=>s+x.pct,0)/v.length); },
    reset:()=>{ state=base(); save(); }
  };
})();
