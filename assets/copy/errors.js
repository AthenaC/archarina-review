/* Errors found on the live site, listed in the Feedback drawer. The owner can delete rows (kept in localStorage
   "nfcopy:errDeleted") and restore them. Security items are described generically: no values, no variable names, no company names. */
(function(){
var NF=window.NF; if(!NF) return;
var E=[
 {id:"e-key", page:"global", title:"Encryption key visible in page source", desc:"An encryption key is visible in every page's source code, including the public login page.", sev:"Security"},
 {id:"e-loginhelp", page:"login", title:"Another company's login help text on the login page", desc:"Hidden text on the login page tells people to sign in with another company's account and gives that company's phone number and billing email.", sev:"Security"},
 {id:"e-ipify", page:"global", title:"Visitor IP addresses sent to a third party", desc:"Every page asks an outside service (api.ipify.org) for the visitor's IP address before it loads.", sev:"Privacy"},
 {id:"e-console", page:"global", title:"Script errors in the browser console", desc:"The signed-in pages log JavaScript errors in the browser console.", sev:"Bug"},
 {id:"e-discount", page:"global", title:"Discount (mobile menu) opens a server error page", desc:"On narrow screens, Discount opens an ASP.NET 'resource cannot be found' error page (HTTP 404).", sev:"Bug", hl:".cur-lang-acc-dropdown a", txt:"Discount"},
 {id:"e-home", page:"global", title:"Home and 'view online store' go back to the login page", desc:"In the mobile menu, both send a signed-in user to the login page.", sev:"Bug", hl:".cur-lang-acc-dropdown a", txt:"Home"},
 {id:"e-customers", page:"global", title:"Customers (mobile menu) goes nowhere", desc:"The link only points to '#'.", sev:"Bug", hl:".cur-lang-acc-dropdown a", txt:"Customers"},
 {id:"e-terms", page:"global", title:"Terms Of Service and Privacy Note go nowhere", desc:"The footer links don't open anything.", sev:"Bug", hl:".footer-link a"},
 {id:"e-signin", page:"global", title:"Account icon says 'Sign In' while signed in", desc:"Hovering the person icon shows 'Sign In' even when signed in.", sev:"Inconsistency", hl:".isc-ion-person"},
 {id:"e-catactive", page:"catalog", title:"Current special category never highlighted", desc:"The sidebar doesn't mark All Products / New Products / ... as the one you're viewing.", sev:"Bug", hl:"#category-list"},
 {id:"e-desc", page:"product", title:"Description only repeats the product name", desc:"The Description section shows the product name again instead of a description.", sev:"Content", hl:"#pro-desc"},
 {id:"e-related", page:"product", title:"Some related product cards show no image", desc:"The first few related product cards were blank on the live page.", sev:"Bug", hl:"#Product_Categoryrelatedlist"},
 {id:"e-dark", page:"product", title:"Dark mode: Categories strip stays white", desc:"In dark mode the Categories strip under the product stays white (seen with the site's own CSS; needs a check on the live site).", sev:"Bug", hl:".product-categories"},
 {id:"e-hash", page:"wishlist", title:"Product numbers show a doubled '##'", desc:"For example '##1001 SS REG JB'.", sev:"Typo", hl:"#wishlist_tbl .product-num div"},
 {id:"e-case", page:"wishlist", title:"Product names capitalized differently from the catalog", desc:"'Sunshine Jb' / 'Xl' here, but 'JB' / 'XL' in the catalog.", sev:"Inconsistency", hl:"#wishlist_tbl .product-name div"},
 {id:"e-title", page:"wishlist", title:"Page titled 'Product Guide' but the menu says Wishlist", desc:"The menu link and the page heading use different names.", sev:"Inconsistency", hl:".breadcrumb-content h2"},
 {id:"e-proceed", page:"cart", title:"'Proceed To Buy' works on an empty cart", desc:"The button stays active when the cart is empty.", sev:"Bug", hl:"#ProceedToBuy_btn"},
 {id:"e-phone", page:"orders", title:"View Order shows '-' for Contact Number", desc:"The order window has no phone number for the account.", sev:"Bug", hl:"#oi_phone"},
 {id:"e-total", page:"orders", title:"Order 156642's lines don't add up to its Sub Total", desc:"The View window lists four lines adding to $242.25 but shows Sub Total $302.10 (more lines may be hidden behind its scroll bar).", sev:"Inconsistency", hl:"#oi_subtotal"},
 {id:"e-tabs", page:"orders", title:"Orders Placed lists a completed order, then 'No Data Found'", desc:"On load, Orders Placed shows completed order 156642; clicking the tab then shows No Data Found.", sev:"Inconsistency", hl:"a[data-statusid=\"10\"]"},
 {id:"e-daterange", page:"orders", title:"Date filter doesn't match the orders shown", desc:"The filter reads November 1 - November 30, 2026, but the list shows an order from 09/25/2026.", sev:"Inconsistency", hl:"#reportrange"},
 {id:"e-profile", page:"account", title:"Manage Profile does nothing", desc:"Clicking the Manage Profile card has no effect.", sev:"Bug", hl:".isc-about-story", txt:"Manage Profile"}
];
NF.ERRORS=E;
function deleted(){ return NF.get("errDeleted",[]); }
function find(id){ return E.filter(function(e){return e.id===id;})[0]; }
NF.keptErrors=function(){ var d=deleted(); return E.filter(function(e){return d.indexOf(e.id)<0;}).map(function(e){ return {id:e.id,page:e.page,title:e.title,desc:e.desc,type:e.sev}; }); };
var L=[]; NF.onErrorsChange=function(f){ L.push(f); }; function changed(){ L.forEach(function(f){ try{f();}catch(x){} }); }
NF.deleteError=function(id){ var d=deleted(); if(d.indexOf(id)<0) d.push(id); NF.set("errDeleted",d); NF.unhighlight&&NF.unhighlight(); changed(); };
NF.restoreErrors=function(){ NF.set("errDeleted",[]); changed(); };
function els(e){ if(!e.hl) return []; var a=[].slice.call(document.querySelectorAll(e.hl)); if(e.txt) a=a.filter(function(x){ return x.textContent.indexOf(e.txt)>=0; }); return a; }
NF.errorEls=function(id){ var e=find(id); return e?els(e):[]; };
NF.errorsHTML=function(pages){
  var d=deleted(), cur=document.body.dataset.page, kept=E.filter(function(e){
    if(d.indexOf(e.id)>=0) return false;
    if(e.page==="wishlist" && cur!=="wishlist" && cur!=="global") return false;
    return true;
  });
  var rank=function(e){ return e.page===cur?0:e.page==="global"?1:2; };
  kept=kept.map(function(e,i){return [e,i];}).sort(function(a,b){ return rank(a[0])-rank(b[0])||a[1]-b[1]; }).map(function(x){return x[0];});
  var h='<h4 class="er-h">Errors found <span>('+kept.length+')</span></h4><p class="sg-intro">Problems we found on the live site. Delete any you don\'t want sent to bMobile.</p>';
  h+=kept.map(function(e){ var pn=e.page==="global"?"Every page":((pages&&pages[e.page])||e.page);
    return '<div class="er-row" data-eid="'+e.id+'"><div class="sg-main"><div class="sg-t"><span class="er-sev">'+NF.esc(e.sev)+'</span> '+NF.esc(e.title)+'</div><div class="sg-d">'+NF.esc(e.desc)+'</div><div class="sg-p">'+NF.esc(pn)+'</div></div>'+
      '<button type="button" class="sg-del er-del" title="Delete this error">Delete</button></div>'; }).join("");
  if(!kept.length) h+='<p class="sg-intro">All errors deleted.</p>';
  if(d.length) h+='<p class="sg-restore"><a href="#" data-errrestore>Restore deleted errors ('+d.length+')</a></p>';
  return h;
};
NF.bindErrorList=function(root){
  root.addEventListener("mouseover",function(ev){ var row=ev.target.closest(".er-row"); if(!row||row===root._hov) return; root._hov=row;
    var a=NF.errorEls(row.dataset.eid); if(!NF.highlight||!NF.highlight(a)) NF.unhighlight&&NF.unhighlight(); });
  root.addEventListener("mouseleave",function(){ root._hov=null; NF.unhighlight&&NF.unhighlight(); });
  root.addEventListener("click",function(ev){
    var del=ev.target.closest(".er-del"); if(del){ root._hov=null; NF.deleteError(del.closest(".er-row").dataset.eid); return; }
    if(ev.target.closest("[data-errrestore]")){ ev.preventDefault(); NF.restoreErrors(); }
  });
};
})();
