/* Suggested changes that can be previewed on the page. Off by default; state in localStorage.
   nfcopy:sugOn = {id:true}, nfcopy:sugDeleted = [id]. Pages ask NF.sugOn(id) when they render. */
(function(){
var NF=window.NF; if(!NF||!window.jQuery) return;
function on(){ return NF.get("sugOn",{}); }
function deleted(){ return NF.get("sugDeleted",[]); }
NF.sugOn=function(id){ return !!on()[id] && deleted().indexOf(id)<0; };
function rerender(){ $(document).trigger("nf:suggest"); }
function keepText(sel, txt){ return { apply:function(){ $(sel).each(function(){ if(this.dataset.sgOrig==null) this.dataset.sgOrig=this.textContent; this.textContent=txt; }); },
  revert:function(){ $(sel).each(function(){ if(this.dataset.sgOrig!=null){ this.textContent=this.dataset.sgOrig; delete this.dataset.sgOrig; } }); } }; }
function keepAttr(sel, attr, val){ return { apply:function(){ $(sel).each(function(){ if(this.dataset.sgOrigAttr==null) this.dataset.sgOrigAttr=this.getAttribute(attr)||""; this.setAttribute(attr,val); }); },
  revert:function(){ $(sel).each(function(){ if(this.dataset.sgOrigAttr!=null){ this.setAttribute(attr,this.dataset.sgOrigAttr); delete this.dataset.sgOrigAttr; } }); } }; }
var R=function(){ return {apply:rerender, revert:rerender}; };
/* page: the page key where the change shows; "global" = every page. */
var S=[
 {id:"wish-hash", hl:"#wishlist_tbl .product-num div", page:"wishlist", title:"Show one '#' in product numbers", desc:"'##1001 SS REG JB' becomes '#1001 SS REG JB'.", fx:R()},
 {id:"wish-case", hl:"#wishlist_tbl .product-name div", page:"wishlist", title:"Same name capitalization as the catalog", desc:"'Sunshine Jb White Foam' becomes 'Sunshine JB White Foam'.", fx:R()},
 {id:"wish-title", hl:".breadcrumb-content h2", page:"wishlist", title:"Call the page 'Wishlist' (the menu's name)", desc:"The page heading says 'Product Guide'.", fx:keepText(".breadcrumb-content h2","Wishlist")},
 {id:"cat-active", hl:"#category-list li.active > a", page:"catalog", title:"Highlight the category you're viewing", desc:"The sidebar never marks the current special category.", fx:R()},
 {id:"card-qty", hl:".sg-cardqty", page:"catalog", title:"Quantity box on each product card", desc:"Type how many before Add to Cart, instead of adding 1 per click.", fx:R()},
 {id:"cart-empty", hl:"#ProceedToBuy_btn", page:"cart", title:"Turn off 'Proceed To Buy' when the cart is empty", desc:"It stays clickable on an empty cart.", fx:R()},
 {id:"order-labels", hl:"#placedorderlist_tbl td i.fa-repeat,#placedorderlist_tbl td i.fa-eye,#placedorderlist_tbl td i.fa-truck,#completedorderlist_tbl td i.fa-repeat,#completedorderlist_tbl td i.fa-eye,#completedorderlist_tbl td i.fa-truck", page:"orders", title:"Words next to the order action icons", desc:"Reorder / View / Track instead of three bare icons.", fx:{apply:function(){},revert:function(){}}, css:true},
 {id:"contact-subject", hl:"#Contact_Title", page:"contact", title:"Rename 'Your Title' to 'Subject'", desc:"On the Get In Touch form.", fx:keepAttr("#Contact_Title","placeholder","Subject")},
 {id:"acct-tooltip", hl:".isc-ion-person", page:"global", title:"Account icon tooltip says 'My Account'", desc:"Hovering the person icon says 'Sign In' while signed in.", fx:keepAttr(".isc-ion-person","title","My Account")},
 {id:"header-search", hl:"#sg-hsearch", page:"global", title:"Product search in the header on every page", desc:"Search is only in the catalog sidebar today.", fx:{
   apply:function(){ if($("#sg-hsearch").length) return; var f=$('<form id="sg-hsearch" class="sg-hsearch" onsubmit="return false"><input type="search" placeholder="Search products..." aria-label="Search products"><button type="submit" aria-label="Search"><i class="ion-ios-search-strong"></i></button></form>');
     f.on("submit",function(){ var q=$(this).find("input").val().trim(); location.href="products.html?splProd=All"+(q?"&q="+encodeURIComponent(q):""); });
     $(".main-menu").first().after(f); },
   revert:function(){ $("#sg-hsearch").remove(); } }},
 {id:"login-showpw", hl:"#userpassword_txt,#sg-eye", page:"login", title:"Show-password eye on the login form", desc:"Lets the user check what they typed.", fx:{
   apply:function(){ var i=$("#userpassword_txt"); if(!i.length||$("#sg-eye").length) return; i.wrap('<div class="sg-pw"></div>').after('<button type="button" id="sg-eye" aria-label="Show password"><i class="fa fa-eye"></i></button>');
     $("#sg-eye").on("click",function(){ var t=i.attr("type")==="password"; i.attr("type",t?"text":"password"); $(this).find("i").toggleClass("fa-eye",!t).toggleClass("fa-eye-slash",t); }); },
   revert:function(){ var i=$("#userpassword_txt"); $("#sg-eye").remove(); if(i.parent().hasClass("sg-pw")) i.unwrap(); i.attr("type","password"); } }},
 {id:"product-dark", hl:".product-categories", page:"product", title:"Dark mode: dark Categories strip on the product page", desc:"In dark mode the strip under the product stays white. Turn on dark mode (moon) to see it.", fx:{apply:function(){},revert:function(){}}, css:true}
];
NF.SUGGESTIONS=S;
function find(id){ return S.filter(function(s){return s.id===id;})[0]; }
function currentPage(){ return document.body.dataset.page||""; }
function appliesHere(s){
  if(!s || s.page==="global") return true;
  var cur=currentPage();
  if(s.page==="wishlist") return cur==="wishlist";
  return s.page===cur;
}
function applyOne(s,v){
  if(!s) return;
  var onHere=!!v && appliesHere(s);
  document.documentElement.classList.toggle("sg-"+s.id, onHere);
  try{ onHere?s.fx.apply():s.fx.revert(); }catch(e){}
}
NF.setSuggestion=function(id,v){ var o=on(); if(v) o[id]=true; else delete o[id]; NF.set("sugOn",o); applyOne(find(id),!!v&&deleted().indexOf(id)<0); changed(); };
NF.deleteSuggestion=function(id){ var d=deleted(); if(d.indexOf(id)<0) d.push(id); NF.set("sugDeleted",d); var o=on(); delete o[id]; NF.set("sugOn",o); applyOne(find(id),false); changed(); };
NF.restoreSuggestions=function(){ NF.set("sugDeleted",[]); changed(); };
NF.keptSuggestions=function(){ var o=on(), d=deleted(); return S.filter(function(s){return d.indexOf(s.id)<0;}).map(function(s){ return {id:s.id,page:s.page,title:s.title,desc:s.desc,preview:!!o[s.id]}; }); };
var L=[]; NF.onSuggestionsChange=function(f){ L.push(f); }; function changed(){ L.forEach(function(f){ try{f();}catch(e){} }); }
NF.suggestionsHTML=function(pages){
  var d=deleted(), o=on(), cur=document.body.dataset.page, kept=S.filter(function(s){
    if(d.indexOf(s.id)>=0) return false;
    if(s.page==="wishlist" && cur!=="wishlist" && cur!=="global") return false;
    return true;
  });
  kept.sort(function(a,b){ var x=(a.page===cur?0:a.page==="global"?1:2), y=(b.page===cur?0:b.page==="global"?1:2); return x-y; });
  var h='<h4 class="sg-h">Suggestions <span>('+kept.length+')</span></h4><p class="sg-intro">Our ideas, off by default. Switch on <b>Preview</b> to see one on its page; <b>Delete</b> the ones you don\'t want.</p>';
  h+=kept.map(function(s){ var pn=s.page==="global"?"Every page":((pages&&pages[s.page])||s.page), here=s.page===cur||s.page==="global";
    return '<div class="sg-row'+(o[s.id]?' is-on':'')+'" data-sid="'+s.id+'"><div class="sg-main"><div class="sg-t">'+NF.esc(s.title)+'</div><div class="sg-d">'+NF.esc(s.desc)+'</div><div class="sg-p">'+NF.esc(pn)+(here?'':' &middot; preview shows on that page')+'</div></div>'+
      '<label class="sg-tg" title="Preview"><input type="checkbox" class="sg-cb"'+(o[s.id]?' checked':'')+'><span class="sg-sw"></span><span class="sg-lab">Preview</span></label><button type="button" class="sg-del" title="Delete this suggestion">Delete</button></div>'; }).join("");
  if(!kept.length) h+='<p class="sg-intro">All suggestions deleted.</p>';
  if(d.length) h+='<p class="sg-restore"><a href="#" data-sgrestore>Restore deleted suggestions ('+d.length+')</a></p>';
  return h;
};
NF.bindSuggestionList=function(root){
  root.addEventListener("mouseover",function(e){ var row=e.target.closest(".sg-row"); if(!row||row===root._hov) return; root._hov=row;
    var sg=find(row.dataset.sid); if(!sg||!NF.sugOn(sg.id)||!NF.highlight){ NF.unhighlight&&NF.unhighlight(); return; }
    var els=document.querySelectorAll(sg.hl); if(!NF.highlight(els)) NF.unhighlight(); });
  root.addEventListener("mouseleave",function(){ root._hov=null; NF.unhighlight&&NF.unhighlight(); });
  root.addEventListener("change",function(e){ if(!e.target.classList.contains("sg-cb")) return; var r=e.target.closest(".sg-row"); NF.setSuggestion(r.dataset.sid,e.target.checked); });
  root.addEventListener("click",function(e){
    var del=e.target.closest(".sg-del"); if(del){ NF.deleteSuggestion(del.closest(".sg-row").dataset.sid); return; }
    if(e.target.closest("[data-sgrestore]")){ e.preventDefault(); NF.restoreSuggestions(); }
  });
};
$(function(){ S.forEach(function(s){ if(NF.sugOn(s.id)) applyOne(s,true); }); });
})();
