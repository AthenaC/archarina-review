/* Owner feedback drawer: the owner's own comments (pins + typed notes) and our suggestions as previewable toggles.
   Everything lives in this browser's localStorage. Nothing is sent anywhere. */
(function(){
var NF = window.NF;
var PAGES = {global:{name:"All pages"}, login:{name:"Login"}, catalog:{name:"Products (catalog)"}, product:{name:"Product detail"},
  wishlist:{name:"Wishlist"}, cart:{name:"Cart"}, checkout:{name:"Checkout"}, orders:{name:"Orders"},
  guide:{name:"Product Guide"}, previous:{name:"Previous Orders"}, account:{name:"Account"},
  contact:{name:"Contact Us"}, home:{name:"Home (mobile menu)"}, about:{name:"view online store / About (mobile menu)"}, discount:{name:"Discount (mobile menu)"}};
NF.REVIEW_PAGES = PAGES;
var PN={}; Object.keys(PAGES).forEach(function(k){ PN[k]=PAGES[k].name; });
/* one-time: notes typed into the old per-page lists become page notes */
(function migrate(){ var C=NF.get("reviewCustom",null); if(!C||!C.length||!NF.addNote) return;
  var F={global:"products.html",login:"login.html",catalog:"products.html",product:"product.html",wishlist:"wishlist.html",cart:"checkout.html",orders:"orders.html",account:"account.html",contact:"contact.html"};
  C.forEach(function(c){ NF.addNote(c.title+(c.desc?" ("+c.desc+")":""), F[c.page]||"products.html", PN[c.page]||c.page); }); NF.set("reviewCustom",[]); })();

function download(name, text, type){
  var blob=new Blob([text],{type:type}), a=document.createElement("a");
  a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);
}
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function cms(){ return NF.allComments?NF.allComments():[]; }
function sugs(){ return NF.keptSuggestions?NF.keptSuggestions():[]; }
function errs(){ return NF.keptErrors?NF.keptErrors():[]; }
function data(){ return {C:cms(), S:sugs(), E:errs()}; }
NF.exportData = function(){ var D=data();
  return {exported:new Date().toISOString(), source:"Natural Foods ordering site review copy",
    comments:D.C.map(function(c){return {id:c.id,page:c.page,page_name:c.pageName,type:c.selector?"element":"page note",element:c.selector?c.desc:"",selector:c.selector||"",comment:c.text,created:new Date(c.ts).toISOString(),updated:c.updated?new Date(c.updated).toISOString():null};}),
    suggestions:D.S.map(function(s){return {id:s.id,page:PN[s.page]||s.page,suggestion:s.title,details:s.desc,preview_on:s.preview};}),
    errors:D.E.map(function(e){return {id:e.id,page:PN[e.page]||e.page,type:e.type,error:e.title,details:e.desc};})}; };
NF.exportJSON = function(){ download("owner-feedback-"+today()+".json", JSON.stringify(NF.exportData(),null,2), "application/json"); };
NF.exportMD = function(){
  var D=data(), d=today(), md="# Natural Foods ordering site: owner's feedback\n\nExported "+d+" from the review copy.\n\n## Your comments\n";
  if(!D.C.length) md+="\nNone.\n";
  var cur=null, n=0;
  D.C.forEach(function(c){ if(c.page!==cur){ cur=c.page; n=0; md+="\n### "+c.pageName+" ("+c.page+")\n\n"; } n++;
    md+=n+". **"+String(c.text).replace(/\n/g," ")+"**  \n   "+(c.selector?"Element: "+c.desc+"  \n   Selector: `"+c.selector+"`":"Note for the whole page")+"  \n   Added: "+new Date(c.ts).toLocaleString()+"\n"; });
  md+="\n## Suggestions kept\n\nSuggestions the owner deleted are left out. \"Preview\" is whether the toggle was on at export.\n\n";
  if(!D.S.length) md+="None kept.\n"; else { md+="| Suggestion | Page | Details | Preview |\n|---|---|---|---|\n";
    D.S.forEach(function(s){ var c=function(x){return String(x||"").replace(/\|/g,"/");}; md+="| "+c(s.title)+" | "+c(PN[s.page]||s.page)+" | "+c(s.desc)+" | "+(s.preview?"On":"Off")+" |\n"; }); }
  md+="\n## Errors found on the live site (kept)\n\n";
  if(!D.E.length) md+="None kept.\n"; else { md+="| Error | Type | Page | Details |\n|---|---|---|---|\n";
    D.E.forEach(function(e){ var c=function(x){return String(x||"").replace(/\|/g,"/");}; md+="| "+c(e.title)+" | "+c(e.type)+" | "+c(PN[e.page]||e.page)+" | "+c(e.desc)+" |\n"; }); }
  download("owner-feedback-"+d+".md", md, "text/markdown");
};
NF.exportCSV = function(){
  var D=data(), q=function(s){return '"'+String(s==null?"":s).replace(/"/g,'""')+'"';};
  var csv="kind,page,item,details,selector,preview_on,created\n"+
    D.C.map(function(c){return [c.selector?"Comment on element":"Page note",c.pageName,c.text,c.selector?c.desc:"",c.selector||"","",new Date(c.ts).toISOString()].map(q).join(",");}).concat(
    D.S.map(function(s){return ["Suggestion",PN[s.page]||s.page,s.title,s.desc,"",s.preview?"on":"off",""].map(q).join(",");})).concat(
    D.E.map(function(e){return ["Error found ("+e.type+")",PN[e.page]||e.page,e.title,e.desc,"","",""].map(q).join(",");})).join("\n");
  download("owner-feedback-"+today()+".csv", "\ufeff"+csv, "text/csv");
};
function noteBox(){ return '<div class="rv-note"><textarea id="rvNote" placeholder="Type a note about this page..." aria-label="Note about this page"></textarea><button type="button" id="rvNoteAdd">Add note</button></div>'; }
function wire(root, cm, sg, er){
  function rcm(){ cm.innerHTML=NF.commentsHTML?NF.commentsHTML():""; }
  function rsg(){ sg.innerHTML=NF.suggestionsHTML?NF.suggestionsHTML(PN):""; }
  if(NF.bindCommentList){ NF.bindCommentList(cm); NF.onCommentsChange(rcm); } rcm();
  if(NF.bindSuggestionList){ NF.bindSuggestionList(sg); NF.onSuggestionsChange(rsg); } rsg();
  if(er){ var rer=function(){ er.innerHTML=NF.errorsHTML?NF.errorsHTML(PN):""; }; if(NF.bindErrorList){ NF.bindErrorList(er); NF.onErrorsChange(rer); } rer(); }
  var add=root.querySelector("#rvNoteAdd"); if(add) add.onclick=function(){ var t=root.querySelector("#rvNote"); if(NF.addNote(t.value)){ t.value=""; NF.toast("info","Note saved in this browser.","Saved"); } else NF.toast("info","Type a note first."); };
}
NF.reviewAll = function(container){
  container.innerHTML='<div class="nfc-list" id="rvAllCm"></div><div id="rvAllSg"></div><div id="rvAllEr"></div>';
  wire(container, container.querySelector("#rvAllCm"), container.querySelector("#rvAllSg"), container.querySelector("#rvAllEr"));
};
NF.review = function(){
  var pk=document.body.dataset.review||document.body.dataset.page;
  var btn=document.createElement("button"); btn.id="rv-btn"; btn.textContent="Feedback"; document.body.appendChild(btn);
  var d=document.createElement("div"); d.id="rv";
  d.innerHTML='<div class="rv-head"><h3>Feedback: '+NF.esc(PAGES[pk]?PAGES[pk].name:pk)+'</h3><p>Click parts of the page to comment, or type a note. Saved in this browser. Nothing is sent anywhere.</p><button class="x" aria-label="Close">&times;</button>'+
    '<button type="button" id="rvCmToggle" aria-pressed="false"><span class="nfc-tg-sw"></span><span class="nfc-tg-txt">Comment on page</span></button></div>'+
    '<div class="body">'+noteBox()+'<div class="nfc-list" id="rvCm"></div><div id="rvSg"></div><div id="rvEr"></div></div><div class="rv-foot"><button class="pri rv-submit" id="rvSubmit">Submit feedback</button><button id="rvMD">Export .md</button><button id="rvCSV">.csv</button><button id="rvJSON">.json</button><a href="review.html">All pages</a></div>';
  document.body.appendChild(d);
  wire(d, d.querySelector("#rvCm"), d.querySelector("#rvSg"), d.querySelector("#rvEr"));
  btn.onclick=function(){d.classList.add("open");}; d.querySelector(".x").onclick=function(){d.classList.remove("open"); NF.unhighlight&&NF.unhighlight();};
  d.querySelector("#rvSubmit").onclick=function(){ NF.submitFeedback&&NF.submitFeedback(); };
  d.querySelector("#rvMD").onclick=NF.exportMD; d.querySelector("#rvCSV").onclick=NF.exportCSV; d.querySelector("#rvJSON").onclick=NF.exportJSON;
  d.querySelector("#rvCmToggle").onclick=function(){ if(NF.commentMode) NF.commentMode(this.getAttribute("aria-pressed")!=="true"); };
  if(NF.qs("feedback")==="open") d.classList.add("open");
  /* close on a click/tap outside the drawer or on Esc. The closing gesture is swallowed (capture phase) so it doesn't
     also press whatever is underneath. The tab, comment boxes, pins and outlines count as inside. */
  var swallow=false, swT=0;
  function inside(t){ return !!(t&&t.closest&&t.closest("#rv,#rv-btn,.nfc-ui,#toast-container")); }
  function close(){ d.classList.remove("open"); NF.unhighlight&&NF.unhighlight(); }
  function startGesture(e){ if(!d.classList.contains("open")||inside(e.target)) return;
    close(); swallow=true; clearTimeout(swT); swT=setTimeout(function(){ swallow=false; },700);
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
  function eat(e){ if(!swallow) return; e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); if(e.type==="click"){ swallow=false; clearTimeout(swT); } }
  window.addEventListener("pointerdown",startGesture,true);
  window.addEventListener("touchstart",function(e){ if(swallow) eat(e); else startGesture(e); },{capture:true,passive:false});
  window.addEventListener("mousedown",function(e){ if(swallow) eat(e); else startGesture(e); },true);
  ["pointerup","mouseup","touchend","click","dblclick","contextmenu"].forEach(function(t){ window.addEventListener(t,eat,t.indexOf("touch")===0?{capture:true,passive:false}:true); });
  window.addEventListener("keydown",function(e){ if(e.key==="Escape"&&d.classList.contains("open")){ close(); e.stopPropagation(); } },true);
  NF.closeFeedback=close;
};
NF.submitStatus=function(opened, cut, stem){
  var box=document.getElementById("rvSubmitted"); if(!box){ box=document.createElement("div"); box.id="rvSubmitted"; var b=document.querySelector("#rv .body")||document.getElementById("all"); if(!b) return; b.insertBefore(box,b.firstChild); }
  box.className="rv-submitted";
  box.innerHTML='<b>Almost done</b><ol>'+(opened?'<li>A GitHub tab opened with your feedback filled in'+(cut?' (shortened to fit)':'')+'. Press <b>Submit new issue</b> there. It needs a free GitHub account, and the issue is public.</li>':'<li>Your browser blocked the GitHub tab. <a href="'+NF.esc(NF.issueURL(NF.exportData(),stem+".md").url)+'" target="_blank" rel="noopener">Open it here</a>, then press <b>Submit new issue</b>.</li>')+
    '<li>The full list for bMobile, with screenshots, downloaded as <b>'+NF.esc(stem)+'.html</b> (opens in Word or prints to PDF) and <b>'+NF.esc(stem)+'.md</b>. Drag the .md into the GitHub issue'+(cut?' (the issue text was shortened)':'')+', or email the files to Athena if you don\'t use GitHub.</li></ol><a href="#" onclick="this.parentNode.remove();return false">Dismiss</a>';
};
document.addEventListener("DOMContentLoaded",function(){ if(document.body.dataset.noreview===undefined) NF.review(); });
})();
