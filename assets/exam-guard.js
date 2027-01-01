// Per-exam access guard: student's code unlocks only their exam(s).
(function(){
  try{
    var m=location.pathname.match(/\/exam\/([^\/]+)\//);
    if(!m) return;
    var slug=m[1];
    var allowed=JSON.parse(localStorage.getItem('examprep-exams-v1')||'null');
    if(!allowed||allowed.indexOf('all')>=0||allowed.indexOf(slug)>=0){
      // Profile memory: last exam + score capture from engine result DOM (.revgrid)
      try{
        var prof=JSON.parse(localStorage.getItem('examprep-profile-v1')||'null')||{phone:'',exams:allowed||[],attempts:[],best:{},lastExam:'',totalAttempts:0};
        prof.lastExam=slug; localStorage.setItem('examprep-profile-v1',JSON.stringify(prof));
        var seenSig='';
        var capture=function(){
          try{
            var stats=document.querySelectorAll('.revgrid .revstat'); if(!stats.length)return;
            var vals={}; stats.forEach(function(st){var b=st.querySelector('b'),sp=st.querySelector('span');if(b&&sp)vals[sp.textContent.trim().toLowerCase()]=b.textContent.trim();});
            var att=parseInt(vals['attempted'],10), cor=parseInt(vals['correct'],10);
            if(!(att>0)||isNaN(cor))return;
            var pct=Math.round(100*cor/att);
            var sig=slug+'|'+att+'|'+cor+'|'+pct;
            if(sig===seenSig)return; seenSig=sig;
            var p=JSON.parse(localStorage.getItem('examprep-profile-v1')||'null')||{phone:'',exams:[],attempts:[],best:{},lastExam:'',totalAttempts:0};
            var now=new Date(), today=now.toISOString().slice(0,10);
            var last=p.attempts[p.attempts.length-1];
            if(last&&last.exam===slug&&last.score===cor&&last.total===att&&last.date===today&&(now-new Date(last.ts||0))<120000)return;
            p.attempts.push({exam:slug,date:today,score:cor,total:att,percent:pct,ts:now.toISOString()});
            p.attempts=p.attempts.slice(-50);
            p.totalAttempts=(p.totalAttempts||0)+1;
            p.best=p.best||{}; if(p.best[slug]==null||pct>p.best[slug])p.best[slug]=pct;
            p.lastExam=slug;
            localStorage.setItem('examprep-profile-v1',JSON.stringify(p));
          }catch(e){}
        };
        document.addEventListener('DOMContentLoaded',function(){
          capture();
          if(window.MutationObserver){new MutationObserver(capture).observe(document.body,{childList:true,subtree:true});}
        });
      }catch(e){}

      // Report-wrong-question link (footer) — engine/shuffle untouched
      document.addEventListener('DOMContentLoaded',function(){
        var f=document.createElement('p');
        f.style.cssText='text-align:center;padding:18px;font-size:.9rem';
        var hi=false; try{hi=localStorage.getItem('examprep-lang')==='hi';}catch(e){}
        f.innerHTML=(hi
          ? 'Koi question galat laga? <a href="https://docs.google.com/forms/d/e/1FAIpQLSe_y6AOeVbHz6YceEYh-3iAEXZvVvlb2FDOK4i3M1bf40dd4A/viewform" target="_blank" rel="noopener">⚠️ Galat question report karo</a> — exam ka naam aur question likh kar bhejo, hum theek karenge.<br><a href="https://docs.google.com/forms/d/e/1FAIpQLSfYhhiFVbI2zfcYHu226r6oz__pBiH993TzJ7lni7_5_kQQyA/viewform" target="_blank" rel="noopener">💡 सुझाव दें — app ko behtar banayein</a>'
          : 'Found a wrong question? <a href="https://docs.google.com/forms/d/e/1FAIpQLSe_y6AOeVbHz6YceEYh-3iAEXZvVvlb2FDOK4i3M1bf40dd4A/viewform" target="_blank" rel="noopener">⚠️ Report wrong question</a> — write the exam name and question, we will fix it.<br><a href="https://docs.google.com/forms/d/e/1FAIpQLSfYhhiFVbI2zfcYHu226r6oz__pBiH993TzJ7lni7_5_kQQyA/viewform" target="_blank" rel="noopener">💡 Suggestion Box — make this app better</a>');
        document.body.appendChild(f);
      });
      return;
    }
    document.documentElement.innerHTML='<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Exam band hai</title></head>'+
    '<body style="font-family:system-ui,sans-serif;background:#0f172a;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:16px;text-align:center">'+
    '<div><h1>🔒 Ye exam tumhare code mein nahi hai</h1>'+
    '<p>Tumhara code sirf tumhare exam ke liye hai. Dusra exam chahiye to us exam ka code lo.</p>'+
    '<p><a href="../../" style="color:#93c5fd;font-weight:700">← Apne exam par wapas jao</a></p></div></body>';
  }catch(e){}
})();
