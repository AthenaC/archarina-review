/* Submit feedback: no server, no keys. Opens a prefilled GitHub issue in AthenaC/archarina-review
   (the owner presses "Submit new issue" there) and downloads the full list for the bMobile team:
   a printable/Word-openable .html report with element screenshots, plus a .md copy.
   Crops are taken in this browser with html2canvas (MIT, assets/copy/lib) and kept in localStorage "nfcopy:crops". */
(function(){
var NF=window.NF; if(!NF) return;
var REPO="AthenaC/archarina-review", MAXURL=7000;
var h2c=null;
function lib(){ if(window.html2canvas) return Promise.resolve(window.html2canvas); if(h2c) return h2c;
  h2c=new Promise(function(res,rej){ var s=document.createElement("script"); s.src="assets/copy/lib/html2canvas.min.js"; s.onload=function(){ res(window.html2canvas); }; s.onerror=rej; document.head.appendChild(s); }); return h2c; }
function crops(){ return NF.get("crops",{}); }
NF.captureCrop=function(id, el){
  if(!el||!el.getBoundingClientRect) return Promise.resolve(null);
  return lib().then(function(H){
    var r=el.getBoundingClientRect(), pad=12, x=Math.max(0,r.left+scrollX-pad), y=Math.max(0,r.top+scrollY-pad),
        w=Math.min(r.width+pad*2, document.documentElement.scrollWidth-x), h=Math.min(r.height+pad*2, 700);
    if(w<4||h<4) return null;
    return H(document.body,{x:x,y:y,width:w,height:h,scale:Math.min(1,560/w),logging:false,useCORS:true,backgroundColor:null,
      ignoreElements:function(n){ return n.id==="rv"||n.id==="rv-btn"||(n.classList&&(n.classList.contains("nfc-ui")||n.classList.contains("nfc-hl"))); }})
    .then(function(c){ var u=c.toDataURL("image/jpeg",0.72); var C=crops(); C[id]=u; try{ NF.set("crops",C); }catch(e){ return null; } return u; });
  }).catch(function(){ return null; });
};
function esc(s){ return NF.esc(String(s==null?"":s)); }
function today(){ var d=new Date(); return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2); }
function pn(k){ var P=NF.REVIEW_PAGES||{}; return (P[k]&&P[k].name)||k; }
function md(D){
  var t="# Feedback on the Natural Foods ordering site\n\nFrom the owner's review of the copy at https://athenac.github.io/archarina-review/ , "+today()+".\n\n## Comments ("+D.comments.length+")\n";
  if(!D.comments.length) t+="\nNone.\n";
  var cur=null,n=0; D.comments.forEach(function(c){ if(c.page!==cur){ cur=c.page; n=0; t+="\n### "+c.page_name+" (`"+c.page+"`)\n\n"; } n++;
    t+=n+". **"+c.comment.replace(/\n/g," ")+"**  \n   "+(c.type==="element"?"Element: "+c.element:"Note for the whole page")+"\n"; });
  var S=D.suggestions; t+="\n## Suggested changes the owner kept ("+S.length+")\n\n";
  if(!S.length) t+="None.\n"; else S.forEach(function(s,i){ t+=(i+1)+". **"+s.suggestion+"** ("+s.page+"). "+s.details+(s.preview_on?" _Previewed: on_":"")+"\n"; });
  var E=D.errors||[]; t+="\n## Errors found on the live site ("+E.length+")\n\n";
  if(!E.length) t+="None.\n"; else E.forEach(function(e,i){ t+=(i+1)+". **"+e.error+"** ("+e.page+", "+e.type+"). "+e.details+"\n"; });
  return t;
}
function html(D, C){
  var css="body{font:14px/1.45 Calibri,Arial,sans-serif;color:#222;max-width:900px;margin:24px auto;padding:0 18px}h1{font-size:22px;margin:0 0 4px}h2{font-size:18px;border-bottom:2px solid #f5a623;padding-bottom:3px;margin-top:28px}h3{font-size:15px;margin:20px 0 6px;color:#444}"+
    ".it{border:1px solid #ddd;border-radius:6px;padding:10px 12px;margin:0 0 10px;page-break-inside:avoid}.n{display:inline-block;background:#f5a623;color:#fff;border-radius:10px;min-width:20px;text-align:center;font-weight:bold;margin-right:6px}"+
    ".c{font-weight:bold;font-size:15px}.el{color:#666;font-size:12px;margin:3px 0 6px}img{max-width:100%;border:1px solid #ccc;border-radius:4px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:6px 8px;text-align:left;vertical-align:top;font-size:13px}th{background:#f5f5f5}"+
    ".meta{color:#666;font-size:12px}.pb{margin:10px 0}@media print{.pb{display:none}}";
  var h='<!DOCTYPE html><html><head><meta charset="utf-8"><title>Feedback: Natural Foods ordering site '+today()+'</title><style>'+css+'</style></head><body>'+
    '<h1>Feedback on the Natural Foods ordering site</h1><p class="meta">From the owner\'s review of the copy at https://athenac.github.io/archarina-review/ &middot; '+today()+' &middot; '+D.comments.length+' comments &middot; '+D.suggestions.length+' suggested changes kept &middot; '+(D.errors||[]).length+' errors found</p>'+
    '<p class="pb"><button onclick="print()">Print / Save as PDF</button> &nbsp;This file also opens in Word.</p><h2>Comments</h2>';
  if(!D.comments.length) h+='<p>None.</p>';
  var cur=null,n=0; D.comments.forEach(function(c,i){ if(c.page!==cur){ cur=c.page; n=0; h+='<h3>'+esc(c.page_name)+' <span class="meta">('+esc(c.page)+')</span></h3>'; } n++;
    h+='<div class="it"><div class="c"><span class="n">'+n+'</span>'+esc(c.comment).replace(/\n/g,"<br>")+'</div><div class="el">'+(c.type==="element"?'Element: '+esc(c.element):'Note for the whole page')+'</div>'+(C[c.id]?'<img src="'+C[c.id]+'" alt="Screenshot of the element">':(c.type==="element"?'<div class="meta">(No screenshot: open that page with the Feedback drawer to add one.)</div>':''))+'</div>'; });
  h+='<h2>Suggested changes the owner kept</h2>';
  if(!D.suggestions.length) h+='<p>None.</p>'; else h+='<table><tr><th>#</th><th>Change</th><th>Page</th><th>Details</th><th>Previewed</th></tr>'+D.suggestions.map(function(s,i){ return '<tr><td>'+(i+1)+'</td><td><b>'+esc(s.suggestion)+'</b></td><td>'+esc(s.page)+'</td><td>'+esc(s.details)+'</td><td>'+(s.preview_on?'On':'Off')+'</td></tr>'; }).join("")+'</table>';
  var E=D.errors||[]; h+='<h2>Errors found on the live site</h2>';
  if(!E.length) h+='<p>None.</p>'; else h+='<table><tr><th>#</th><th>Error</th><th>Type</th><th>Page</th><th>Details</th></tr>'+E.map(function(e,i){ return '<tr><td>'+(i+1)+'</td><td><b>'+esc(e.error)+'</b></td><td>'+esc(e.type)+'</td><td>'+esc(e.page)+'</td><td>'+esc(e.details)+'</td></tr>'; }).join("")+'</table>';
  return h+'</body></html>';
}
function dl(name,text,type){ var a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([text],{type:type})); a.download=name; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); },800); }
NF.issueURL=function(D, files){
  var title="Owner feedback "+today()+": "+D.comments.length+" comments, "+D.suggestions.length+" suggestions, "+(D.errors||[]).length+" errors";
  var body=md(D), tail="\n\n---\nThe full list with screenshots was downloaded as `"+files+"`. Drag the .md file into this box to attach it.";
  var base="https://github.com/"+REPO+"/issues/new?title="+encodeURIComponent(title)+"&body=";
  if((base+encodeURIComponent(body+tail)).length<=MAXURL) return {url:base+encodeURIComponent(body+tail), cut:false};
  var note="\n\n_(Cut to fit. The full list is in the downloaded file; please attach it.)_";
  var lo=0, hi=body.length; while(lo<hi){ var m=(lo+hi+1)>>1; if((base+encodeURIComponent(body.slice(0,m)+note+tail)).length<=MAXURL) lo=m; else hi=m-1; }
  return {url:base+encodeURIComponent(body.slice(0,lo)+note+tail), cut:true};
};
NF.submitFeedback=function(){
  var D=NF.exportData(); if(!D.comments.length&&!D.suggestions.length&&!(D.errors||[]).length){ NF.toast("info","Nothing to submit yet."); return; }
  var stem="nfi-feedback-"+today(), I=NF.issueURL(D, stem+".md / "+stem+".html");
  var w=window.open(I.url,"_blank"); if(w) try{ w.opener=null; }catch(e){} /* opened first, while the click still counts as a user action */
  var ids={}; D.comments.forEach(function(c){ ids[c.id]=1; });
  var C=crops(); Object.keys(C).forEach(function(k){ if(!ids[k]) delete C[k]; }); try{ NF.set("crops",C); }catch(e){}
  var here=(NF.allComments?NF.allComments():[]).filter(function(c){ return c.selector&&!C[c.id]&&NF.commentEl&&NF.commentEl(c.id); });
  var rv=document.getElementById("rv"); if(rv) rv.style.visibility="hidden";
  here.reduce(function(pr,c){ return pr.then(function(){ return NF.captureCrop(c.id, NF.commentEl(c.id)); }); }, Promise.resolve()).then(function(){
    if(rv) rv.style.visibility="";
    var Cr=crops(); dl(stem+".html", html(D,Cr), "text/html"); setTimeout(function(){ dl(stem+".md", md(D), "text/markdown"); },300);
    NF.submitStatus&&NF.submitStatus(!!w, I.cut, stem);
  });
};
})();
