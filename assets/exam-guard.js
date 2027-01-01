// Per-exam access guard: student's code unlocks only their exam(s).
(function(){
  try{
    var m=location.pathname.match(/\/exam\/([^\/]+)\//);
    if(!m) return;
    var slug=m[1];
    var allowed=JSON.parse(localStorage.getItem('examprep-exams-v1')||'null');
    if(!allowed) return; // not logged in yet: hub gate handles entry
    if(allowed.indexOf('all')>=0||allowed.indexOf(slug)>=0) return;
    document.documentElement.innerHTML='<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Exam band hai</title></head>'+
    '<body style="font-family:system-ui,sans-serif;background:#0f172a;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:16px;text-align:center">'+
    '<div><h1>🔒 Ye exam tumhare code mein nahi hai</h1>'+
    '<p>Tumhara code sirf tumhare exam ke liye hai. Dusra exam chahiye to 10 doston ko share karke screenshot bhejo, us exam ka code mil jayega.</p>'+
    '<p><a href="../../" style="color:#93c5fd;font-weight:700">← Apne exam par wapas jao</a></p></div></body>';
  }catch(e){}
})();
