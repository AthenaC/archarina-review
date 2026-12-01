/* Owner review drawer. Answers live in this browser's localStorage only. */
(function(){
var NF = window.NF;
/* kind: el = page element to keep/change, bug = found in the review, sug = suggested change. prio = priority GUESS. */
var PAGES = {
 global:{name:"All pages: header, menu and footer", items:[
  ["g-header","el","Header layout","Logo, PRODUCTS / CONTACT US / WISHLIST, and icons: bar code scanner, bell, cart, account, dark mode, menu."],
  ["g-menu","el","Right-side menu (☰): My Profile, Orders, Wishlist, Shop, Sign Out","Slides in from the right over a dimmed page."],
  ["g-panels","el","Header panels: Bar Code Scanner window, Notification panel ('No data found', Clear All), cart panel with CHECKOUT, account dropdown with Logout",""],
  ["g-signin","bug","Account icon's tooltip says 'Sign In' while signed in","Hovering the person icon shows 'Sign In' even when signed in. (The first review thought the menu offered Sign In; the full capture shows the ☰ menu hides it once the page has loaded.)","P3"],
  ["g-mobilemenu","bug","Hidden mobile menu has dead and broken items: Customers, Home, view online store, Discount","Only on narrow screens. Customers links to '#'. Home and 'view online store' (About) bounce a signed-in user to the login page. Discount opens a raw server error.","P2"],
  ["g-discount","bug","Discount (mobile menu) opens a raw server error","Links to /ecomm/OpenRegister.aspx, which returns an ASP.NET 'Server Error ... resource cannot be found' (HTTP 404) page with framework version info.","P1"],
  ["g-terms","bug","Terms Of Service and Privacy Note go nowhere","Footer links don't open anything.","P2"],
  ["g-console","bug","JavaScript console errors","The browser console shows script errors on the signed-in pages.","P2"],
  ["g-scan","sug","Bar code scanner: check it works on the phones and tablets buyers use","It asks for the camera. Not tested on a phone.","P3"],
  ["g-notif","sug","Use the bell for order updates (or hide it)","It only ever shows 'No data found'.","P3"],
  ["g-key","bug","Security: a secret setting is visible in the page source","Every page, including the login page, exposes a setting that should stay on the server. Details are in the change list for bMobile, not in this copy.","P1"],
  ["g-ip","sug","Pages send every visitor's IP lookup to a third party (api.ipify.org)","Confirm this is needed and covered by the privacy note.","P2"],
  ["g-dark","el","Dark mode (moon icon)",""],
  ["g-footer","el","Footer: terms/privacy, logo, phone and email",""],
  ["g-mobile","sug","Mobile and tablet layout","Make every page work on a phone. Reps and store buyers order from phones.","P1"],
  ["g-search","sug","Product search in the header on every page","Search is only in the catalog sidebar today.","P2"]]},
 login:{name:"Login", items:[
  ["l-form","el","Login form (email, password, Sign In)",""],
  ["l-forgot","sug","Self-service password reset","Forgot Password only opens a box saying to email accounting@naturalfoodsinc.com. (The first review said it went nowhere; the capture shows it opens this box.)","P2"],
  ["l-valley","bug","Login page source contains another company's login help text","Hidden text about logging in to another company's account, with that company's phone number and billing email, is in NFI's login page. (Left out of this copy; details are in the change list.) It's not visible, but it's another vendor client's content and should be removed.","P3"],
  ["l-errors","sug","Clear message for a wrong email or password","Confirm the real site explains failed sign-ins.","P2"],
  ["l-show","sug","Show-password toggle and 'remember me'","","P3"]]},
 catalog:{name:"Products (catalog)", items:[
  ["c-info","el","Info boxes: Order Scheduling, Inventory Availability, Customer Support",""],
  ["c-countdown","sug","Live order cutoff countdown and next delivery date","Show 'Order in 2h 10m for delivery Tue 12/01' and enforce the 2:30 PM / Friday cutoff on the server.","P1"],
  ["c-specials","el","Special categories: All, New, Best Sellers, On Special, Seasonal",""],
  ["c-cats","el","Categories list","Only Sunrise Valley and Commodity have images."],
  ["c-active","bug","The sidebar never highlights the special category you're viewing","The page's script tries to mark it (All Products, New Products...) before the list has loaded, so nothing is highlighted.","P3"],
  ["c-catimg","sug","Images for every category, or none","","P3"],
  ["c-view","el","Grid / Table view toggle",""],
  ["c-sort","el","Sort By, Show N items and paging","Default shows 50 of 68 with First/Prev/1/2/Next/Last."],
  ["c-card","el","Product card: stock badge, price, Add to Cart, wishlist heart",""],
  ["c-cardqty","sug","Quantity box on each card","Today every click adds 1.","P2"],
  ["c-pack","sug","Show item number and case pack on cards","","P3"],
  ["c-searchall","sug","Search by item number as well as name","","P2"]]},
 product:{name:"Product detail", items:[
  ["p-layout","el","Breadcrumb, image, price, availability, quantity, Add to Cart, heart",""],
  ["p-desc","bug","Description only repeats the product name","The Description section shows the name again in capitals.","P2"],
  ["p-descsug","sug","Real description: grade, size, pack, case count, storage","","P2"],
  ["p-related","el","Related products carousel",""],
  ["p-relimg","bug","Some related product cards show no image","Seen on the real page: the first few related cards were blank.","P3"],
  ["p-dark","bug","Dark mode: the Categories strip stays white and tab text is hard to read","Needs a check on the live site: seen in this copy, which uses the site's own CSS.","P3"],
  ["p-oneimg","sug","More than one product photo","","P3"]]},
 wishlist:{name:"Wishlist (titled 'Product Guide')", items:[
  ["w-hash","bug","Product numbers show a doubled '##'","For example '##1001 SS REG JB'. Cause: the product number already starts with '#', and the wishlist page adds another.","P2"],
  ["w-case","bug","Product name capitalization differs from the catalog","'Sunshine Jb' / 'Sunshine Xl' here, but 'JB' / 'XL' in the catalog.","P3"],
  ["w-title","sug","Page title says 'Product Guide', the menu says 'Wishlist'","Pick one name.","P3"],
  ["w-table","el","Table: image, product number, product, price, quantity, total, Add To Cart, remove",""],
  ["w-reorder","sug","Quick reorder: save quantities and 'Add all to cart'","Turn the wishlist into a standing order guide.","P1"]]},
 cart:{name:"Cart and checkout", items:[
  ["k-layout","el","Cart list and Order Details (Standard Price, Tax, Deposit, Total)",""],
  ["k-empty","bug","'Proceed to Buy' is still active when the cart is empty","","P3"],
  ["k-delivery","sug","Show the delivery date and cutoff before placing the order","","P1"],
  ["k-po","sug","PO number and delivery notes field","","P2"],
  ["k-confirm","sug","Order confirmation page and email with the order number","","P2"]]},
 orders:{name:"Orders", items:[
  ["o-tabs","el","Orders Placed / Completed Orders and the filter icon",""],
  ["o-table","el","Table: Presale #, Order Date, Delivery Date, Order Status, Action (sortable)",""],
  ["o-actions","el","Actions: reorder, view, track",""],
  ["o-icons","sug","Labels or tooltips on the action icons","Three bare icons are hard to tell apart.","P3"],
  ["o-view","el","View Order window: order #, delivery date, status, order info, totals, product lines",""],
  ["o-contact","bug","View Order shows '-' for Contact Number","","P3"],
  ["o-track","el","Track Order window: Placed, Picked, Out For Delivery, Completed",""],
  ["o-invoices","sug","Invoices and statements: view and download, open balance","The real site has none.","P1"],
  ["o-edit","sug","Edit or cancel an order before the cutoff","","P2"],
  ["o-total","sug","Order total column in the list","","P3"]]},
 account:{name:"Account", items:[
  ["a-cards","el","Two cards: Manage Profile, My Orders",""],
  ["a-profile","bug","Manage Profile does nothing","Clicking it has no effect.","P1"],
  ["a-edit","sug","Profile edit: contacts, delivery address, password change, extra users","","P1"],
  ["a-balance","sug","Account balance and statements on this page","","P2"]]},
 contact:{name:"Contact Us", items:[
  ["t-cards","el","Location, phone and mail boxes",""],
  ["t-form","el","Get In Touch form",""],
  ["t-title","sug","Rename 'Your Title' to 'Subject'","","P3"],
  ["t-sent","sug","Confirm where messages go, and show a 'sent' confirmation","","P2"],
  ["t-map","el","Map and address block",""]]},
 home:{name:"Home (mobile menu)", items:[
  ["h-redirect","bug","Home redirects a signed-in user to the login page","Home is only in the hidden mobile menu.","P2"],
  ["h-decide","sug","Decide: build a real home page (specials, reorder, cutoff) or remove the menu item","","P2"]]},
 about:{name:"view online store / About (mobile menu)", items:[
  ["b-redirect","bug","'view online store' (AboutUs.aspx) redirects a signed-in user to the login page","Only in the hidden mobile menu.","P2"],
  ["b-decide","sug","Decide: add an About page or remove the menu item","","P3"]]},
 discount:{name:"Discount (mobile menu)", items:[
  ["d-404","bug","Discount opens OpenRegister.aspx, which shows a raw ASP.NET 404","The error page also shows server framework versions, which shouldn't be public.","P1"],
  ["d-decide","sug","Decide: build a discounts/promotions page or remove the menu item","","P2"]]}
};
NF.REVIEW_PAGES = PAGES;
var KIND = {el:["el","Page element"],bug:["bug","Bug"],sug:["sug","Suggestion"],own:["own","Owner's item"]};
function answers(){ return NF.get("review",{}); }
function custom(){ return NF.get("reviewCustom",[]); }
function itemsFor(pk){
  var base = (PAGES[pk]?PAGES[pk].items:[]).map(function(r){return {id:r[0],kind:r[1],title:r[2],desc:r[3],prio:r[4]||"",page:pk};});
  return base.concat(custom().filter(function(c){return c.page===pk;}));
}
function itemHTML(it, a){
  a = a || {};
  var k=KIND[it.kind]||KIND.el, name="rv-"+it.id;
  return '<div class="rv-item'+(a.choice?' k-'+a.choice:'')+'" data-id="'+it.id+'">'+
    (it.kind==="own"?'<button class="rv-x" data-del="'+it.id+'" title="Delete my item">&times;</button>':'')+
    '<div class="t"><span class="tag '+k[0]+'">'+k[1]+(it.prio?' · '+it.prio+' (guess)':'')+'</span>'+NF.esc(it.title)+'</div>'+
    (it.desc?'<div class="d">'+NF.esc(it.desc)+'</div>':'')+
    '<div class="opts">'+["keep","change","fix"].map(function(c){return '<label><input type="radio" name="'+name+'" value="'+c+'"'+(a.choice===c?' checked':'')+'> '+c.charAt(0).toUpperCase()+c.slice(1)+'</label>';}).join("")+'</div>'+
    '<textarea placeholder="Notes for bMobile (optional)">'+NF.esc(a.note||"")+'</textarea></div>';
}
function groupHTML(pk){
  var A=answers();
  return '<h4 style="margin:12px 0 6px;color:#0c3c80">'+NF.esc(PAGES[pk].name)+'</h4>'+itemsFor(pk).map(function(it){return itemHTML(it,A[it.id]);}).join("")+
    '<div class="rv-add" data-page="'+pk+'"><b>Add my own item</b><input placeholder="What should change?" class="rv-nt"><textarea placeholder="Details" class="rv-nd"></textarea>'+
    '<button class="btn-blue rv-addbtn" style="font-size:12px;padding:5px 10px">Add item</button></div>';
}
function bind(root, rerender){
  root.addEventListener("change",function(e){
    var it=e.target.closest(".rv-item"); if(!it) return;
    var A=answers(), id=it.dataset.id; A[id]=A[id]||{};
    if(e.target.type==="radio"){ A[id].choice=e.target.value; it.className="rv-item k-"+e.target.value; }
    NF.set("review",A); updateCount();
  });
  root.addEventListener("input",function(e){
    if(e.target.tagName!=="TEXTAREA") return; var it=e.target.closest(".rv-item"); if(!it) return;
    var A=answers(), id=it.dataset.id; A[id]=A[id]||{}; A[id].note=e.target.value; NF.set("review",A); updateCount();
  });
  root.addEventListener("click",function(e){
    var b=e.target.closest(".rv-addbtn");
    if(b){ var box=b.closest(".rv-add"), t=box.querySelector(".rv-nt").value.trim(); if(!t){NF.toast("info","Type what should change first.");return;}
      var C=custom(); C.push({id:"own-"+Date.now(),kind:"own",title:t,desc:box.querySelector(".rv-nd").value.trim(),prio:"",page:box.dataset.page});
      NF.set("reviewCustom",C); rerender(); NF.toast("info","Item added"); return; }
    var d=e.target.closest("[data-del]");
    if(d && confirm("Delete this item?")){ NF.set("reviewCustom",custom().filter(function(c){return c.id!==d.dataset.del;})); var A=answers(); delete A[d.dataset.del]; NF.set("review",A); rerender(); }
  });
}
function rows(){
  var A=answers(), out=[];
  Object.keys(PAGES).forEach(function(pk){ itemsFor(pk).forEach(function(it){ var a=A[it.id]||{}; if(a.choice||(a.note&&a.note.trim())||it.kind==="own") out.push({page:PAGES[pk].name,it:it,a:a}); }); });
  return out;
}
function download(name, text, type){
  var blob=new Blob([text],{type:type}), a=document.createElement("a");
  a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);
}
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function cms(){ return NF.allComments?NF.allComments():[]; }
function cmText(){
  var C=cms(); if(!C.length) return "";
  var t="\n## Comments on page elements\n\nEach comment was made by clicking that part of the page in the review copy.\n", cur=null, n=0;
  C.forEach(function(c){ if(c.page!==cur){ cur=c.page; n=0; t+="\n### "+c.pageName+" ("+c.page+")\n\n"; } n++;
    t+=n+". **"+String(c.text).replace(/\n/g," ")+"**  \n   Element: "+c.desc+"  \n   Selector: `"+c.selector+"`  \n   Added: "+new Date(c.ts).toLocaleString()+"\n"; });
  return t;
}
NF.exportJSON = function(){
  var R=rows(), C=cms(); if(!R.length&&!C.length){NF.toast("info","Nothing marked or commented yet.");return;}
  var out={exported:new Date().toISOString(),source:"Natural Foods ordering site review copy",
    items:R.map(function(r){return {page:r.page,id:r.it.id,type:KIND[r.it.kind][1],item:r.it.title,details:r.it.desc||"",priority_guess:r.it.prio||"",pick:r.a.choice||"",notes:r.a.note||""};}),
    comments:C.map(function(c){return {page:c.page,page_name:c.pageName,element:c.desc,selector:c.selector,comment:c.text,created:new Date(c.ts).toISOString(),updated:c.updated?new Date(c.updated).toISOString():null};})};
  download("owner-change-list-"+today()+".json", JSON.stringify(out,null,2), "application/json");
};
NF.exportMD = function(){
  var R=rows(), C=cms(); if(!R.length&&!C.length){NF.toast("info","Nothing marked or commented yet. Pick Keep, Change or Fix, or turn on Comment on page.");return;}
  var d=today(), md="# Natural Foods ordering site: owner's change list\n\nExported "+d+" from the review copy. Priorities are guesses unless the owner changed them in notes.\n\n";
  var cnt={keep:0,change:0,fix:0}; R.forEach(function(r){ if(r.a.choice) cnt[r.a.choice]++; });
  md+="Fix: "+cnt.fix+" · Change: "+cnt.change+" · Keep: "+cnt.keep+"\n";
  var cur=null;
  R.forEach(function(r){ if(r.page!==cur){ cur=r.page; md+="\n## "+cur+"\n\n| Pick | Type | Item | Priority (guess) | Owner notes |\n|---|---|---|---|---|\n"; }
    var c=function(s){return String(s||"").replace(/\|/g,"/").replace(/\n/g," ");};
    md+="| "+(r.a.choice?r.a.choice.toUpperCase():"-")+" | "+KIND[r.it.kind][1]+" | "+c(r.it.title)+(r.it.desc?" ("+c(r.it.desc)+")":"")+" | "+(r.it.prio||"-")+" | "+c(r.a.note)+" |\n"; });
  md+=cmText();
  download("owner-change-list-"+d+".md", md, "text/markdown");
};
NF.exportCSV = function(){
  var R=rows(), C=cms(); if(!R.length&&!C.length){NF.toast("info","Nothing marked or commented yet.");return;}
  var q=function(s){return '"'+String(s||"").replace(/"/g,'""')+'"';};
  var csv="page,item_id,type,item,details,priority_guess,pick,owner_notes\n"+R.map(function(r){return [r.page,r.it.id,KIND[r.it.kind][1],r.it.title,r.it.desc,r.it.prio,r.a.choice||"",r.a.note||""].map(q).join(",");}).concat(C.map(function(c){return [c.pageName,c.id,"Comment on element",c.desc,c.selector,"","",c.text].map(q).join(",");})).join("\n");
  download("owner-change-list-"+today()+".csv", "\ufeff"+csv, "text/csv");
};
function updateCount(){ var el=document.getElementById("rvCount"); if(!el) return; var A=answers(),n=0; for(var k in A) if(A[k].choice) n++; el.textContent=n+" marked"; }
NF.reviewAll = function(container){
  var cm=document.createElement("div"); cm.className="nfc-list"; container.parentNode.insertBefore(cm,container);
  function rcm(){ if(NF.commentsHTML) cm.innerHTML=NF.commentsHTML(); }
  if(NF.bindCommentList){ NF.bindCommentList(cm); NF.onCommentsChange(rcm); } rcm();
  function render(){ container.innerHTML=Object.keys(PAGES).map(groupHTML).join(""); updateCount(); }
  bind(container, render); render();
};
NF.review = function(){
  var pk=document.body.dataset.review||document.body.dataset.page;
  var btn=document.createElement("button"); btn.id="rv-btn"; btn.textContent="Feedback"; document.body.appendChild(btn);
  var d=document.createElement("div"); d.id="rv";
  d.innerHTML='<div class="rv-head"><h3>Feedback: '+NF.esc(PAGES[pk]?PAGES[pk].name:pk)+'</h3><p>Mark each item Keep, Change or Fix and add notes. Answers save in this browser. Nothing is sent anywhere.</p><button class="x" aria-label="Close">&times;</button>'+
    '<button type="button" id="rvCmToggle" aria-pressed="false"><span class="nfc-tg-sw"></span><span class="nfc-tg-txt">Comment on page</span></button></div>'+
    '<div class="body"><div class="nfc-list" id="rvCm"></div><div id="rvBody"></div></div><div class="rv-foot"><button class="pri" id="rvMD">Export change list (.md)</button><button id="rvCSV">Export .csv</button><button id="rvJSON">.json</button><a href="review.html" style="font-size:12px">All pages</a><span class="count" id="rvCount"></span></div>';
  document.body.appendChild(d);
  var body=d.querySelector("#rvBody");
  function render(){ body.innerHTML=(PAGES[pk]?groupHTML(pk):"")+(pk!=="global"?groupHTML("global"):""); updateCount(); }
  bind(body, render); render();
  btn.onclick=function(){d.classList.add("open");}; d.querySelector(".x").onclick=function(){d.classList.remove("open");};
  d.querySelector("#rvMD").onclick=NF.exportMD; d.querySelector("#rvCSV").onclick=NF.exportCSV; d.querySelector("#rvJSON").onclick=NF.exportJSON;
  var cm=d.querySelector("#rvCm"); function rcm(){ if(NF.commentsHTML) cm.innerHTML=NF.commentsHTML(); }
  if(NF.bindCommentList){ NF.bindCommentList(cm); NF.onCommentsChange(rcm); } rcm();
  d.querySelector("#rvCmToggle").onclick=function(){ if(NF.commentMode) NF.commentMode(this.getAttribute("aria-pressed")!=="true"); };
  if(NF.qs("feedback")==="open") d.classList.add("open");
};
document.addEventListener("DOMContentLoaded",function(){ if(document.body.dataset.noreview===undefined) NF.review(); });
})();
