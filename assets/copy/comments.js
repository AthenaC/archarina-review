/* Click-to-comment feedback mode for the review copy. Own code, no libraries.
   Storage: localStorage "nfcopy:comments" = [{id,page,pageName,selector,desc,text,ts,updated}] */
(function(){
var NF = window.NF; if(!NF) return;
var UI = "nfc-ui", on = false, hoverEl = null, sel = null, editing = null;
function all(){ return NF.get("comments",[]); }
function saveAll(a){ NF.set("comments",a); }
function file(){ var f=location.pathname.split("/").pop()||"index.html"; return f; }
function pageKey(){ var f=file(), pid=NF.qs("productid"); return f + (pid ? "?productid="+pid : ""); }
function pageName(){ var pk=document.body.dataset.page, P=NF.REVIEW_PAGES||{}; return (P[pk]&&P[pk].name) || document.title || file(); }
function mine(){ var k=pageKey(); return all().filter(function(c){return c.page===k&&c.selector;}).sort(function(a,b){return a.ts-b.ts;}); }
function isUI(el){ return !!(el && el.closest && el.closest("."+UI+",#rv,#rv-btn")); }

/* ---------- selector + description ---------- */
function cssSel(el){
  var parts=[];
  while(el && el.nodeType===1 && el!==document.body && el!==document.documentElement){
    if(el.id && /^[A-Za-z][\w-]*$/.test(el.id) && document.querySelectorAll("#"+el.id).length===1){ parts.unshift("#"+el.id); return parts.join(" > "); }
    var t=el.tagName.toLowerCase(), i=1, s=el; while((s=s.previousElementSibling)) if(s.tagName===el.tagName) i++;
    parts.unshift(t+":nth-of-type("+i+")"); el=el.parentElement;
  }
  parts.unshift("body"); return parts.join(" > ");
}
function snippet(el){
  var t=(el.getAttribute("aria-label")||el.getAttribute("title")||el.getAttribute("alt")||el.getAttribute("placeholder")||el.innerText||el.textContent||el.value||"").replace(/\s+/g," ").trim();
  return t.length>60 ? t.slice(0,57)+"..." : t;
}
function describe(el){
  var d=el.tagName.toLowerCase()+(el.id?"#"+el.id:"")+(el.classList.length?"."+el.classList[0]:"");
  var s=snippet(el); return s ? d+' "'+s+'"' : d;
}
function find(c){
  if(!c.selector) return null;
  var el=null; try{ el=document.querySelector(c.selector); }catch(e){}
  if(el) return el;
  var m=/^([a-z0-9]+)[^"]*(?:"(.*)")?$/i.exec(c.desc||""); if(!m||!m[2]) return null;
  var want=m[2].replace(/\.\.\.$/,""), L=document.getElementsByTagName(m[1]);
  for(var i=0;i<L.length;i++) if(!isUI(L[i]) && snippet(L[i]).indexOf(want)===0) return L[i];
  return null;
}
function visible(r){ return r.width>0 && r.height>0 && r.bottom>0 && r.right>0 && r.top<innerHeight && r.left<innerWidth; }

/* ---------- overlay elements (created only when needed) ---------- */
function mk(id, cls, html){ var e=document.getElementById(id); if(e) return e; e=document.createElement("div"); e.id=id; e.className=UI+" "+(cls||""); if(html) e.innerHTML=html; document.body.appendChild(e); return e; }
function place(box, r, pad){ pad=pad||0; box.style.left=(r.left-pad)+"px"; box.style.top=(r.top-pad)+"px"; box.style.width=(r.width+pad*2)+"px"; box.style.height=(r.height+pad*2)+"px"; }

function setMode(v){
  on=!!v; document.documentElement.classList.toggle("nfc-on",on);
  if(on){
    mk("nfc-frame");
    var pill=mk("nfc-pill","",'<span class="nfc-dot"></span><span>Capturing feedback<span class="nfc-long">, click any element</span></span><button type="button" class="nfc-done">Done <kbd>Esc</kbd></button>');
    pill.querySelector(".nfc-done").onclick=function(){ setMode(false); };
    var rv=document.getElementById("rv"); if(rv) rv.classList.remove("open");
  } else {
    ["nfc-frame","nfc-pill","nfc-hover"].forEach(function(id){ var e=document.getElementById(id); if(e) e.remove(); });
    hoverEl=null; if(!editing) clearSel();
  }
  var t=document.getElementById("rvCmToggle"); if(t){ t.setAttribute("aria-pressed",on); t.classList.toggle("is-on",on); t.querySelector(".nfc-tg-txt").textContent=on?"Comment on page: ON":"Comment on page"; }
}
NF.commentMode=setMode;

function showHover(el){
  hoverEl=el; var h=mk("nfc-hover"); if(!el){ h.style.display="none"; return; }
  h.style.display="block"; place(h, el.getBoundingClientRect(), 2);
}
function clearSel(){ sel=null; var s=document.getElementById("nfc-sel"); if(s) s.remove(); var b=document.getElementById("nfc-box"); if(b) b.remove(); editing=null; }

/* ---------- comment box ---------- */
function openBox(el, c){
  clearSel(); sel=el; editing=c||{id:null};
  var hl=mk("nfc-sel");
  var box=mk("nfc-box","",
    '<div class="nfc-box-h"><b>'+(c?"Comment "+(mine().findIndex(function(x){return x.id===c.id;})+1):"New comment")+'</b><span class="nfc-what"></span></div>'+
    '<textarea placeholder="What should change here?"></textarea>'+
    '<div class="nfc-box-f"><button type="button" class="nfc-save">Save</button><button type="button" class="nfc-cancel">Cancel</button>'+
    (c?'<button type="button" class="nfc-del">Delete</button>':'<button type="button" class="nfc-up" title="Select the surrounding element instead">Wider</button>')+'</div>');
  box.querySelector(".nfc-what").textContent=c?c.desc:describe(el);
  var ta=box.querySelector("textarea"); ta.value=c?c.text:"";
  box.querySelector(".nfc-save").onclick=function(){ save(ta.value); };
  box.querySelector(".nfc-cancel").onclick=function(){ clearSel(); };
  var del=box.querySelector(".nfc-del"); if(del) del.onclick=function(){ remove(c.id); };
  var up=box.querySelector(".nfc-up"); if(up) up.onclick=function(){ var p=sel.parentElement; if(p && p!==document.body && p!==document.documentElement){ openBox(p); } };
  ta.addEventListener("keydown",function(e){ if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)) save(ta.value); if(e.key==="Escape"){ e.stopPropagation(); clearSel(); } });
  hl.style.display="block"; layout(); setTimeout(function(){ ta.focus({preventScroll:true}); },0);
}
function positionBox(){
  var box=document.getElementById("nfc-box"), hl=document.getElementById("nfc-sel"); if(!box||!sel) return;
  var r=sel.getBoundingClientRect(); place(hl, r, 4);
  var bw=box.offsetWidth, bh=box.offsetHeight, m=8, W=innerWidth, H=innerHeight, x, y;
  if(r.right+12+bw<=W-m){ x=r.right+12; y=r.top; }
  else if(r.left-12-bw>=m){ x=r.left-12-bw; y=r.top; }
  else if(r.bottom+12+bh<=H-m){ x=r.left; y=r.bottom+12; }
  else { x=r.left; y=r.top-12-bh; }
  x=Math.max(m,Math.min(x,W-bw-m)); y=Math.max(m+ (on?34:0),Math.min(y,H-bh-m));
  box.style.left=x+"px"; box.style.top=y+"px";
}
function save(text){
  text=(text||"").trim(); if(!text){ NF.toast("info","Type what should change first."); return; }
  var a=all(), now=Date.now();
  if(editing && editing.id){ a.forEach(function(c){ if(c.id===editing.id){ c.text=text; c.updated=now; } }); }
  else a.push({id:"cm-"+now.toString(36)+Math.random().toString(36).slice(2,6), page:pageKey(), pageName:pageName(), selector:cssSel(sel), desc:describe(sel), text:text, ts:now});
  var tgt=sel, cid=editing&&editing.id?editing.id:a[a.length-1].id;
  saveAll(a); clearSel(); pins(); refreshLists(); NF.toast("info","Comment saved in this browser.","Saved");
  if(NF.captureCrop && tgt) setTimeout(function(){ NF.captureCrop(cid,tgt); },350);
}
function remove(id){ saveAll(all().filter(function(c){return c.id!==id;})); clearSel(); pins(); refreshLists(); }
NF.deleteComment=remove;
/* typed note for this page, not tied to an element (selector null, no pin) */
NF.addNote=function(text,page,name){ text=(text||"").trim(); if(!text) return false; var a=all(), now=Date.now();
  a.push({id:"nt-"+now.toString(36)+Math.random().toString(36).slice(2,6), page:page||pageKey(), pageName:name||pageName(), selector:null, desc:"Note for the whole page", text:text, ts:now});
  saveAll(a); refreshLists(); return true; };
/* orange outline over element(s) while the owner hovers a drawer row */
function hlBoxes(){ return [].slice.call(document.querySelectorAll(".nfc-hl")); }
NF.unhighlight=function(){ hlBoxes().forEach(function(b){ b.remove(); }); NF._hlEls=null; };
NF.highlight=function(els,scroll){ NF.unhighlight(); els=[].slice.call(els||[]).filter(function(e){ var r=e.getBoundingClientRect(); return r.width||r.height; }); if(!els.length) return 0;
  if(scroll!==false){ var r0=els[0].getBoundingClientRect(); if(r0.top<60||r0.bottom>innerHeight-20) els[0].scrollIntoView({block:"center"}); }
  NF._hlEls=els; els.slice(0,40).forEach(function(){ var b=document.createElement("div"); b.className=UI+" nfc-hl"; document.body.appendChild(b); }); hlLayout(); return els.length; };
function hlLayout(){ var E=NF._hlEls; if(!E) return; var B=hlBoxes(); E.slice(0,40).forEach(function(e,i){ var r=e.getBoundingClientRect(), b=B[i]; if(!b) return; b.style.left=(r.left-4)+"px"; b.style.top=(r.top-4)+"px"; b.style.width=(r.width+8)+"px"; b.style.height=(r.height+8)+"px"; }); }
NF.commentEl=function(id){ var c=all().filter(function(x){return x.id===id;})[0]; return c&&c.page===pageKey()?find(c):null; };

/* ---------- pins ---------- */
function pins(){
  var list=mine(), have={};
  list.forEach(function(c,i){
    var p=document.getElementById("nfc-pin-"+c.id);
    if(!p){ p=document.createElement("button"); p.type="button"; p.id="nfc-pin-"+c.id; p.className=UI+" nfc-pin"; document.body.appendChild(p);
      p.addEventListener("click",function(e){ e.preventDefault(); e.stopPropagation(); var cc=all().filter(function(x){return x.id===c.id;})[0], el=cc&&find(cc); if(el) openBox(el,cc); }); }
    p.textContent=i+1; p.title="Comment "+(i+1)+": "+c.text; have[p.id]=1;
  });
  [].slice.call(document.querySelectorAll(".nfc-pin")).forEach(function(p){ if(!have[p.id]) p.remove(); });
  layout();
}
function layout(){
  mine().forEach(function(c){
    var p=document.getElementById("nfc-pin-"+c.id); if(!p) return;
    var el=find(c), r=el&&el.getBoundingClientRect();
    if(!r||!visible(r)){ p.style.display="none"; return; }
    p.style.display="flex"; p.style.left=Math.min(innerWidth-26,Math.max(2,r.right-11))+"px"; p.style.top=Math.max(2,r.top-11)+"px";
    var o=document.getElementById("nfc-pin-o-"+c.id);
  });
  hlLayout();
  if(hoverEl && on) place(document.getElementById("nfc-hover"), hoverEl.getBoundingClientRect(), 2);
  positionBox();
}
var raf=0; function schedule(){ if(!raf) raf=requestAnimationFrame(function(){ raf=0; layout(); }); }

/* ---------- event interception (capture phase) ---------- */
function pick(t){ if(!t||t.nodeType!==1) return null; if(t.closest("svg")) t=t.closest("svg").parentElement||t; return t; }
function block(e){ if(!on || isUI(e.target)) return; e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
["mousedown","mouseup","pointerdown","pointerup","dblclick","auxclick","contextmenu","submit","dragstart"].forEach(function(t){ window.addEventListener(t,block,true); });
window.addEventListener("click",function(e){
  if(!on || isUI(e.target)) return;
  e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
  var el=pick(e.target); if(el && el!==document.documentElement && el!==document.body) { showHover(null); openBox(el); }
},true);
window.addEventListener("mousemove",function(e){ if(!on) return; var t=pick(e.target); if(!t||isUI(t)||t===document.body||t===document.documentElement){ showHover(null); return; } if(t!==hoverEl) showHover(t); },true);
window.addEventListener("keydown",function(e){
  if(e.key!=="Escape") return;
  if(document.getElementById("nfc-box")){ clearSel(); e.stopPropagation(); return; }
  if(on){ setMode(false); e.stopPropagation(); }
},true);
window.addEventListener("scroll",schedule,true); window.addEventListener("resize",schedule);
setInterval(layout,400); /* content that the page re-renders (product lists, panels) */

/* ---------- drawer list + export helpers (used by review.js) ---------- */
function groups(){ var g={}, order=[]; all().sort(function(a,b){return a.ts-b.ts;}).forEach(function(c){ if(!g[c.page]){ g[c.page]=[]; order.push(c.page);} g[c.page].push(c); }); return {g:g,order:order}; }
NF.commentsHTML=function(){
  var G=groups(), cur=pageKey(), order=G.order.slice().sort(function(a,b){ return (b===cur)-(a===cur); });
  var h='<h4 class="nfc-list-h">Your comments ('+all().length+')</h4>';
  if(!order.length) return h+'<p class="nfc-empty">None yet. Turn on <b>Comment on page</b> and click any part of the page, or type a note above.</p>';
  order.forEach(function(k){
    var L=G.g[k]; h+='<div class="nfc-grp"><div class="nfc-grp-h">'+NF.esc(L[0].pageName)+(k===cur?' <span>(this page)</span>':' <span>'+NF.esc(k)+'</span>')+'</div>';
    var pinN=0; L.forEach(function(c){ if(c.selector){ pinN++; c._n=pinN; } });
    L.forEach(function(c,i){ i=(c._n||0)-1;
      var note=!c.selector, here=k===cur;
      h+='<div class="nfc-row'+(note?' is-note':'')+'" data-cid="'+c.id+'" data-here="'+(here?1:0)+'"'+(here||note?'':' title="On another page. Click Open page to go there and see it outlined."')+'><span class="nfc-num">'+(note?'&#9998;':(i+1))+'</span><div class="nfc-body"><div class="nfc-txt">'+NF.esc(c.text)+'</div><div class="nfc-desc">'+NF.esc(c.desc)+'</div>'+
         '<div class="nfc-acts">'+(note?(here?'':'<a href="'+NF.esc(k)+'">Open page</a> · '):(here?'<a href="#" data-cshow="'+c.id+'">Show</a> · ':'<a href="'+NF.esc(k)+(k.indexOf("?")<0?"?":"&")+'nfc='+c.id+'">Open page</a> · '))+'<a href="#" data-cdel="'+c.id+'">Delete</a></div></div></div>';
    });
    h+='</div>';
  });
  return h;
};
NF.bindCommentList=function(root){
  root.addEventListener("mouseover",function(e){ var row=e.target.closest(".nfc-row"); if(!row||row===root._hov) return; root._hov=row;
    if(row.dataset.here!=="1"){ NF.unhighlight(); return; } var el=NF.commentEl(row.dataset.cid); if(el) NF.highlight([el]); else NF.unhighlight(); });
  root.addEventListener("mouseleave",function(){ root._hov=null; NF.unhighlight(); });
  root.addEventListener("click",function(e){
    var s=e.target.closest("[data-cshow]"), d=e.target.closest("[data-cdel]");
    if(s){ e.preventDefault(); showComment(s.dataset.cshow); }
    if(d){ e.preventDefault(); if(confirm("Delete this comment?")) remove(d.dataset.cdel); }
  });
};
function showComment(id){
  var c=all().filter(function(x){return x.id===id;})[0]; if(!c) return; var el=find(c);
  var rv=document.getElementById("rv"); if(rv) rv.classList.remove("open");
  if(!el){ NF.toast("info","That element isn't on the page right now. "+c.desc); return; }
  el.scrollIntoView({block:"center"}); setTimeout(function(){ openBox(el,c); },150);
}
var listeners=[]; NF.onCommentsChange=function(f){ listeners.push(f); };
function refreshLists(){ listeners.forEach(function(f){ try{f();}catch(e){} }); }
NF.allComments=function(){ return all().sort(function(a,b){ return a.page<b.page?-1:a.page>b.page?1:a.ts-b.ts; }); };

document.addEventListener("DOMContentLoaded",function(){
  if(document.body.dataset.noreview!==undefined) return;
  pins();
  var m=/[?&]nfc=([\w-]+)/.exec(location.search); if(m) setTimeout(function(){ showComment(m[1]); },600);
});
})();
