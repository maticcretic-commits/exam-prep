// Per-exam access guard: student's code unlocks only their exam(s).
(function(){
  try{
    var m=location.pathname.match(/\/exam\/([^\/]+)\//);
    if(!m) return;
    var slug=m[1];
    var allowed=JSON.parse(localStorage.getItem('examprep-exams-v1')||'null');
    if(!allowed||allowed.indexOf('all')>=0||allowed.indexOf(slug)>=0){
      // Report-wrong-question link (footer) — engine/shuffle untouched
      document.addEventListener('DOMContentLoaded',function(){
        var f=document.createElement('p');
        f.style.cssText='text-align:center;padding:18px;font-size:.9rem';
        f.innerHTML='Koi question galat laga? <a href="https://docs.google.com/forms/d/e/1FAIpQLSe_y6AOeVbHz6YceEYh-3iAEXZvVvlb2FDOK4i3M1bf40dd4A/viewform" target="_blank" rel="noopener">⚠️ Galat question report karo</a> — exam ka naam aur question likh kar bhejo, hum theek karenge.';
        document.body.appendChild(f);
      });
      return;
    }
    document.documentElement.innerHTML='<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Exam band hai</title></head>'+
    '<body style="font-family:system-ui,sans-serif;background:#0f172a;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:16px;text-align:center">'+
    '<div><h1>🔒 Ye exam tumhare code mein nahi hai</h1>'+
    '<p>Tumhara code sirf tumhare exam ke liye hai. Dusra exam chahiye to 10 doston ko share karke screenshot bhejo, us exam ka code mil jayega.</p>'+
    '<p><a href="../../" style="color:#93c5fd;font-weight:700">← Apne exam par wapas jao</a></p></div></body>';
  }catch(e){}
})();
