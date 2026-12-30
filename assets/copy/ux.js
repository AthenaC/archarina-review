/* Shared wholesale buyer chrome: nav, category rail, live cart sidebar, mobile cart. */
(function(){
var NF=window.NF; if(!NF) return;
var UX_PAGES={products:1,product:1,previous:1,checkout:1,cart:1,wishlist:1,orders:1,account:1,contact:1,review:1};
function page(){ return document.documentElement.getAttribute("data-copy-page")||""; }
function file(){ return (location.pathname.split("/").pop()||"products.html"); }
function money(n){ return "$"+NF.fmt(n); }
function desktop(){ return window.matchMedia("(min-width: 992px)").matches; }
function isCheckout(){ return page()==="checkout" || file()==="checkout.html"; }

NF.banner = function(){};

NF.scrollPageTop = function(){
  try{ window.scrollTo(0, 0); }catch(e){}
  try{ window.scrollTo({top:0, left:0, behavior:"auto"}); }catch(e){}
  var html=document.documentElement, body=document.body;
  if(html) html.scrollTop=0;
  if(body) body.scrollTop=0;
  if(document.scrollingElement) document.scrollingElement.scrollTop=0;
  document.querySelectorAll(".wrapper, .nf-main, .nf-layout, .isc-scroll-body-cont, .shop-page-wrapper, .shop-product-wrapper, .body-content").forEach(function(el){
    if(el && el.scrollTop) el.scrollTop=0;
  });
};
NF.holdPageTop = function(){
  NF.scrollPageTop();
  var ae=document.activeElement;
  if(ae && ae!==document.body && ae!==document.documentElement && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)){
    try{ ae.blur(); }catch(e){}
    NF.scrollPageTop();
  }
  var n=0;
  function tick(){
    NF.scrollPageTop();
    n++;
    if(n<6) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  setTimeout(NF.scrollPageTop, 0);
  setTimeout(NF.scrollPageTop, 80);
};
function isPageNavHref(href){
  if(!href || href.charAt(0)==="#" || /^(mailto:|tel:|javascript:)/i.test(href)) return false;
  try{
    var u=new URL(href, location.href);
    if(u.origin!==location.origin) return false;
    return /\.html?$/i.test(u.pathname.split("/").pop()||"") || u.pathname.slice(-1)==="/";
  }catch(e){ return false; }
}
NF.bindPageTopNav = function(){
  if(NF._pageTopBound) return;
  NF._pageTopBound=true;
  if("scrollRestoration" in history) history.scrollRestoration="manual";
  NF.holdPageTop();
  window.addEventListener("pageshow", function(){ NF.holdPageTop(); });
  document.addEventListener("click", function(e){
    if(e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a=e.target.closest("a[href]"); if(!a) return;
    if(!isPageNavHref(a.getAttribute("href"))) return;
    NF.holdPageTop();
  }, true);
};

function navHtml(){
  var f=file();
  function item(href, label, util){
    var on = f===href.split("?")[0].split("#")[0] || (href.indexOf("products.html")===0 && (f==="products.html"||f==="product.html"));
    if(href.indexOf("account.html")===0 && (f==="account.html"||f==="previous-orders.html"||f==="orders.html")) on=true;
    if(href.indexOf("checkout")===0 && (f==="checkout.html"||f==="cart.html")) on=false;
    return '<li class="'+(util?"nf-nav-util":"nf-nav-core")+(on?" is-active":"")+'"><a href="'+href+'">'+label+"</a></li>";
  }
  return item("products.html?splProd=All","Products")+item("account.html#orders","Reorder")+
    item("contact.html","Contact Us");
}
function mobileNavHtml(){
  return '<button type="button" class="nf-cat-toggle" id="nf-cat-toggle" aria-label="Categories" aria-expanded="false" aria-controls="homepage_categories"><i class="fa fa-bars" aria-hidden="true"></i></button>'+
    '<div class="nf-mobile-nav-links"><a href="products.html?splProd=All">Products</a><a href="account.html#orders">Reorder</a><a href="contact.html">Contact Us</a></div>';
}
function liftProfileDropdown(){
  var dd=document.getElementById("SideBar");
  if(dd && dd.parentNode!==document.body) document.body.appendChild(dd);
}
function syncHeaderIcons(){
  var f=file();
  var cartOn=(f==="cart.html"||f==="checkout.html");
  var profOn=(f==="account.html"||f==="orders.html"||f==="previous-orders.html");
  [[document.getElementById("AddCart_Icon"), cartOn, ".sidebar-trigger-cart"],[document.getElementById("User_Icon"), profOn, ".sidebar-trigger-user a"]].forEach(function(t){
    var box=t[0]; if(!box) return;
    box.classList.toggle("is-current", t[1]);
    var ctl=box.querySelector(t[2])||box;
    if(t[1]) ctl.setAttribute("aria-current","page"); else ctl.removeAttribute("aria-current");
  });
}
function applyNav(){
  liftProfileDropdown();
  syncHeaderIcons();
  document.querySelectorAll(".isc-show-notification").forEach(function(el){ el.remove(); });
  document.querySelectorAll("#SideBar").forEach(function(menu){
    if(menu.querySelector('a[href="account.html"]')) return;
    var logout=menu.querySelector(".Signout_Header_Btn");
    var item=document.createElement("li");
    item.className="myprofile_btn";
    item.innerHTML='<a href="account.html"><i class="fa fa-user"></i> My Profile</a>';
    if(logout) menu.insertBefore(item, logout); else menu.appendChild(item);
  });
  var list=document.getElementById("navigation_list"); if(list) list.innerHTML=navHtml();
  var bar=document.getElementById("nfMobileNav");
  if(!bar){
    bar=document.createElement("nav"); bar.id="nfMobileNav"; bar.className="nf-mobile-nav"; bar.setAttribute("aria-label","Buyer pages");
    var hs=document.querySelector(".header-space"); if(hs) hs.insertAdjacentElement("afterend", bar); else document.body.insertBefore(bar, document.body.firstChild);
  }
  if(!bar.querySelector("#nf-cat-toggle") || !bar.querySelector(".nf-mobile-nav-links") || !bar.querySelector('a[href="products.html?splProd=All"]')) bar.innerHTML=mobileNavHtml();
  bar.classList.toggle("nf-mobile-nav-checkout", isCheckout());
  var navToggle=bar.querySelector("#nf-cat-toggle");
  if(navToggle){
    if(isCheckout()){ navToggle.setAttribute("hidden",""); navToggle.setAttribute("aria-hidden","true"); }
    else { navToggle.removeAttribute("hidden"); navToggle.removeAttribute("aria-hidden"); }
  }
  hideBodyCatToggles();
  syncMobileNavOffset();
  var side=document.querySelector("#largeModal .isc-sidebar-new ul");
  if(side) side.innerHTML='<li class="myprofile_btn"><a href="account.html">My Profile</a></li><li><a href="account.html#orders">Reorder</a></li><li><a href="products.html?splProd=All">Products</a></li><li class="mainsignout_btn"><a href="#">Sign Out</a></li>';
  document.querySelectorAll('a[href="orders.html"], a[href="previous-orders.html"]').forEach(function(a){ a.setAttribute("href","account.html#orders"); });
  document.querySelectorAll('a[href="account.html#orders"]').forEach(function(a){
    var label=(a.textContent||"").replace(/\s+/g," ").trim();
    if(!/^(Orders|Previous Orders|Reorder)$/i.test(label)) return;
    var icon=a.querySelector("i");
    if(icon) a.innerHTML=icon.outerHTML+"Reorder ";
    else a.textContent="Reorder";
  });
  document.querySelectorAll('#ProductGuide_Icon, a[href="product-guide.html"]').forEach(function(el){ el.remove(); });
  document.querySelectorAll('a[href="wishlist.html"], .wishlist_btn, .isc-pl-wish, #Wishlist_btn, .Addcart_Wishlist').forEach(function(el){
    var li=el.closest("li"); if(li && /wishlist/i.test(li.textContent||"")) li.remove(); else el.remove();
  });
}

/* Subcategory lists open and close on their own: tapping a brand name opens its list, the chevron toggles it. */
NF._catOpen = NF._catOpen || {};
function brandHasSubs(id){ var b=NF.brandById(id); return !!(b && b.subs && b.subs.length); }
function navKeyOf(nav){ return (nav.brand||"all")+"|"+(nav.sub||""); }
NF.openBrandSubs = function(brand){ if(brandHasSubs(brand)) NF._catOpen[brand]=true; };
NF.syncCategoryOpen = function(){
  var cur=NF.sidebarNav(), key=navKeyOf(cur);
  if(NF._catNavSeen===undefined){
    if(brandHasSubs(cur.brand)) NF._catOpen[cur.brand]=true;
  }else if(NF._catNavSeen!==key){
    var prev=NF._catNavSeen.split("|");
    if(cur.brand!==prev[0]){
      NF._catOpen={};
      if(brandHasSubs(cur.brand)) NF._catOpen[cur.brand]=true;
    }else if(cur.sub && cur.sub!==prev[1]){
      NF._catOpen[cur.brand]=true;
    }
  }
  NF._catNavSeen=key;
  document.querySelectorAll(".nf-cats .nf-side-subs[data-brand]").forEach(function(g){
    var open=!!NF._catOpen[g.getAttribute("data-brand")];
    if(open) g.removeAttribute("hidden"); else g.setAttribute("hidden","");
  });
  document.querySelectorAll(".nf-cats .nf-sub-toggle").forEach(function(btn){
    var open=!!NF._catOpen[btn.getAttribute("data-brand-toggle")], b=NF.brandById(btn.getAttribute("data-brand-toggle"));
    btn.setAttribute("aria-expanded", open?"true":"false");
    btn.setAttribute("aria-label", (open?"Hide ":"Show ")+(b?b.name:"")+" subcategories");
    var icon=btn.querySelector("i");
    if(icon) icon.className=open?"fa fa-angle-down":"fa fa-angle-right";
  });
};
function catLabel(x, active, extra){
  return '<label class="isc-s1-tab-label isc-var-ttl isc-tab-bg categories_lst'+(active?' active':'')+(extra||'')+'" title="'+NF.esc(x.name)+'" data-brandid="'+x.id+'"'+(x.sub?' data-subid="'+x.sub+'"':'')+'><span class="cat-name">'+NF.esc(x.name)+'</span></label>';
}
function readSideNav(){
  try{ return JSON.parse(sessionStorage.getItem("nfcopy:catNav")||"null"); }catch(e){ return null; }
}
function saveSideNav(nav){
  try{ sessionStorage.setItem("nfcopy:catNav", JSON.stringify({brand:nav.brand||"all", sub:nav.sub||""})); }catch(e){}
}
function readSideSearch(){
  try{ return sessionStorage.getItem("nfcopy:sideSearch")||""; }catch(e){ return ""; }
}
function saveSideSearch(q){
  try{ sessionStorage.setItem("nfcopy:sideSearch", q||""); }catch(e){}
}
NF.sidebarNav = function(){
  var p=page(), nav;
  if(p==="products"){
    nav=NF.catalogNav();
    saveSideNav(nav);
    return nav;
  }
  if(p==="product" && NF.productNav){
    var prod=NF.byId(NF.qs("productid"));
    if(prod){ var pn=NF.productNav(prod); return {brand:pn.brand, sub:pn.sub||""}; }
  }
  nav=readSideNav();
  if(nav && NF.brandById(nav.brand)){ var sv=nav.sub||""; return {brand:nav.brand, sub:sv && NF.subById(nav.brand, sv)?sv:""}; }
  return {brand:"all", sub:""};
};
NF.categoryRailHtml = function(){
  var cur=NF.sidebarNav();
  NF.syncCategoryOpen();
  var q=NF.esc(page()==="products"?(NF.qs("q")||readSideSearch()):readSideSearch());
  var s='<div class="sidebar-widget mb-20"><div class="sidebar-search"><form onsubmit="return false" novalidate>'+
    '<input class="nf-side-search" id="searchproducts_txt" placeholder="Search Products..." type="text" value="'+q+'"/>'+
    '<button class="nf-side-search-btn" id="searchproducts_btn" type="button"><i class="ion-ios-search-strong"></i></button></form></div></div>';
  var c='<div class="sidebar-widget mb-45"><h3 class="sidebar-title">Categories</h3><div class="sidebar-categories isc-style-1"><div id="homepage_categories">';
  NF.CATEGORIES.forEach(function(x){
    var on=cur.brand===x.id, hasSubs=!!(x.subs && x.subs.length);
    var label=catLabel(x, on && !(hasSubs&&cur.sub), on && hasSubs && cur.sub ? " is-parent" : "");
    if(hasSubs){
      var opened=!!NF._catOpen[x.id], sid="nf-subs-"+x.id;
      c+='<div class="nf-cat-brand">'+label+
        '<button type="button" class="nf-sub-toggle" data-brand-toggle="'+x.id+'" aria-expanded="'+(opened?"true":"false")+'" aria-controls="'+sid+'" aria-label="'+(opened?"Hide ":"Show ")+NF.esc(x.name)+' subcategories"><i class="fa '+(opened?"fa-angle-down":"fa-angle-right")+'" aria-hidden="true"></i></button></div>';
      c+='<div class="nf-side-subs" id="'+sid+'" data-brand="'+x.id+'" role="group" aria-label="'+NF.esc(x.name)+' subcategories"'+(opened?"":" hidden")+'>';
      x.subs.forEach(function(sub){ c+=catLabel({id:x.id, name:sub.name, sub:sub.id}, on && cur.sub===sub.id, " nf-side-sub"); });
      c+="</div>";
    }else{
      c+=label;
    }
  });
  return s+c+"</div></div></div>";
};
NF.runSideSearch = function(raw){
  var q=String(raw||"").trim();
  saveSideSearch(q);
  var input=document.getElementById("searchproducts_txt");
  if(input && input.value!==q) input.value=q;
  if(NF.holdPageTop) NF.holdPageTop();
  if(page()==="products" && NF.applyProductSearch){
    NF.applyProductSearch(q);
    return;
  }
  NF.spaGo("products.html?splProd=All"+(q?"&q="+encodeURIComponent(q):""));
};
NF.fillCategoryRails = function(){
  /* Product pages show the product's own brand expanded, so rebuild the kept rail when it shows another brand. */
  if(page()==="product"){
    var want=NF.sidebarNav(), grp=document.querySelector(".nf-cats #homepage_categories .nf-side-subs:not([hidden])");
    var shown=grp?(grp.getAttribute("aria-label")||"").replace(/ subcategories$/,""):"";
    var wantName=(NF.brandById(want.brand)||{}).name||"";
    if(want.brand!=="all" && shown!==wantName) NF._catsReady=false;
    if(want.brand==="all" && grp) NF._catsReady=false;
    if(shown!==wantName || (want.brand==="all" && grp)){
      var html0=NF.categoryRailHtml();
      document.querySelectorAll(".nf-cats").forEach(function(cats){ cats.setAttribute("data-cat-sig", html0); if(cats.innerHTML!==html0) cats.innerHTML=html0; });
      NF._catsReady=!!document.querySelector(".nf-cats #homepage_categories");
      if(NF.syncCategoryActive) NF.syncCategoryActive();
      NF.syncCategoryOpen();
      return;
    }
  }
  if(document.querySelector(".nf-cats #homepage_categories") && (NF._spaKeepCats || NF._catsReady)){
    var q=page()==="products"?(NF.qs("q")||readSideSearch()):readSideSearch();
    var input=document.getElementById("searchproducts_txt");
    if(input && q && input.value!==q) input.value=q;
    if(NF.syncCategoryActive) NF.syncCategoryActive();
    NF.syncCategoryOpen();
    return;
  }
  var html=NF.categoryRailHtml();
  document.querySelectorAll(".nf-cats").forEach(function(cats){
    cats.setAttribute("data-cat-sig", html);
    if(cats.innerHTML!==html) cats.innerHTML=html;
  });
  NF._catsReady=!!document.querySelector(".nf-cats #homepage_categories");
  NF.syncCategoryOpen();
  try{ sessionStorage.setItem("nfcopy:catSide", html); }catch(e){}
};
function restoreCategoryRails(){
  var cached="";
  try{ cached=sessionStorage.getItem("nfcopy:catSide")||""; }catch(e){}
  if(!cached) return;
  document.querySelectorAll(".nf-cats").forEach(function(cats){
    if(!cats.getAttribute("data-cat-sig") && !cats.innerHTML.trim()){
      cats.innerHTML=cached;
      cats.setAttribute("data-cat-sig", cached);
    }
  });
}

function cartLinesHtml(){
  var c=NF.cart(), ids=NF.cartIds(), html="", total=0, qty=0;
  ids.forEach(function(id){
    var p=NF.byId(id); if(!p) return; var q=c[id]; total+=p.price*q; qty+=q;
    html+='<div class="nf-cart-line" data-id="'+id+'"><div class="nf-cart-line-name">'+NF.esc(NF.formatName(p.name))+'</div>'+
      '<div class="nf-cart-line-price">'+money(p.price*q)+'</div>'+
      '<div class="nf-cart-line-qty nf-step nf-step--edit">'+(q>1?'<button type="button" class="nf-step-btn" data-side-minus="'+id+'" aria-label="Decrease quantity">&minus;</button>'
        :'<button type="button" class="nf-step-btn is-trash" data-side-minus="'+id+'" aria-label="Remove from cart">'+'<svg class="nf-step-trash" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3h6l1 2h4v2H4V5h4l1-2zM6 9h12l-1 12H7L6 9zm4 2v8h1.6v-8H10zm3.4 0v8H15v-8h-1.6z"/></svg>'+'</button>')+
      '<input type="text" inputmode="numeric" maxlength="3" value="'+q+'" data-side-qty="'+id+'" aria-label="Quantity">'+
      '<button type="button" class="nf-step-btn" data-side-plus="'+id+'" aria-label="Increase quantity">+</button></div>'+
      '<button type="button" class="nf-cart-remove nf-del-icon" data-side-remove="'+id+'" aria-label="Delete item" title="Delete"><svg class="nf-del-trash" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3h6l1 2h4v2H4V5h4l1-2zM6 9h12l-1 12H7L6 9zm4 2v8h1.6v-8H10zm3.4 0v8H15v-8h-1.6z"/></svg></button></div>';
  });
  return {html:html, total:total, qty:qty, empty:!ids.length};
}
function cartPanelInner(){
  var d=cartLinesHtml();
  var body=d.empty?'<p class="nf-cart-empty">No items in the cart.</p>':'<div class="nf-cart-lines">'+d.html+"</div>";
  return '<div class="nf-cart-head"><h3>Cart Details</h3>'+(d.empty?"":'<button type="button" class="nf-cart-text-link nf-cart-clear" data-side-clear>Clear All</button>')+"</div>"+body+
    '<div class="nf-cart-side-foot"><div class="nf-cart-total"><span>Order Total</span><strong>'+money(d.total)+'</strong></div>'+
    '<div class="nf-cart-actions"><a class="nf-btn nf-btn-primary'+(d.empty?" is-disabled":"")+'" href="checkout.html">Proceed to Checkout</a></div></div>';
}
NF.renderCartSide = function(){
  var html=cartPanelInner(), d=cartLinesHtml();
  var side=document.getElementById("nfCartSide");
  if(side){
    side.setAttribute("data-cart-sig", html);
    if(side.innerHTML!==html) side.innerHTML=html;
  }
  var drawer=document.getElementById("nfCartDrawerBody");
  if(drawer && drawer.innerHTML!==html) drawer.innerHTML=html;
  var bar=document.getElementById("nfCartBarLabel");
  if(bar) bar.textContent=d.empty?"Cart · No items":("Cart · "+d.qty+" item"+(d.qty===1?"":"s")+" · "+money(d.total));
  try{ sessionStorage.setItem("nfcopy:cartSide", html); }catch(e){}
};

function ensureChrome(){
  if(!isCheckout() && !document.getElementById("nfCartSide") && desktop()){
    var side=document.createElement("aside"); side.id="nfCartSide"; side.className="nf-cart-side"; side.setAttribute("aria-label","Cart Details");
    var host=document.querySelector(".nf-layout") || document.querySelector(".nf-account-page") || document.querySelector(".shop-page-wrapper .container-fluid") || document.querySelector(".Maindiv.isc-product-360") || document.body;
    if(host) host.appendChild(side);
  }
  if(!document.getElementById("nfCartBar")){
    var bar=document.createElement("div"); bar.className="nf-cart-bar"; bar.id="nfCartBar";
    bar.innerHTML='<button type="button" class="nf-btn nf-btn-outline" id="nfCartBarOpen"><span id="nfCartBarLabel">Cart · No items</span></button>'+
      '<a class="nf-btn nf-btn-primary" href="checkout.html">Checkout</a>';
    document.body.appendChild(bar);
    var back=document.createElement("div"); back.className="nf-cart-drawer-back"; back.id="nfCartDrawerBack"; document.body.appendChild(back);
    var drawer=document.createElement("div"); drawer.className="nf-cart-drawer"; drawer.id="nfCartDrawer";
    drawer.innerHTML='<div id="nfCartDrawerBody"></div>'; document.body.appendChild(drawer);
  }
}
function openDrawer(on){
  var d=document.getElementById("nfCartDrawer"), b=document.getElementById("nfCartDrawerBack");
  if(!d||!b) return; d.classList.toggle("is-on", !!on); b.classList.toggle("is-on", !!on);
}

function wrapExisting(){
  var p=page();
  if(p==="products"){
    var fluid=document.querySelector(".shop-page-wrapper .container-fluid");
    if(fluid && !document.getElementById("nfCartSide")){
      var side=document.createElement("aside"); side.id="nfCartSide"; side.className="nf-cart-side"; side.setAttribute("aria-label","Cart Details");
      fluid.appendChild(side);
    }
  }
  if(p==="product" && desktop() && !document.getElementById("nfCartSide")){
    var host=document.querySelector(".Maindiv.isc-product-360");
    if(host){
      var pside=document.createElement("aside"); pside.id="nfCartSide"; pside.className="nf-cart-side"; pside.setAttribute("aria-label","Cart Details");
      host.appendChild(pside);
    }
  }
}

function fillCategoryRails(){
  NF.fillCategoryRails();
}
function sidebarPage(){
  var p=page();
  return p==="products" || p==="product" || p==="account" || p==="contact" || p==="cart";
}
function normalizeCatsNode(cats){
  if(!cats) return null;
  if(cats.tagName!=="DIV"){
    var d=document.createElement("div");
    [].forEach.call(cats.attributes, function(attr){ d.setAttribute(attr.name, attr.value); });
    while(cats.firstChild) d.appendChild(cats.firstChild);
    cats.parentNode.replaceChild(d, cats);
    cats=d;
  }
  cats.classList.add("shop-sidebar","nf-cats");
  cats.classList.remove("shop-detailsidebar");
  if(desktop()) cats.classList.remove("isc-side-bar-hide");
  else if(!document.body.classList.contains("isc-sidebar-drawer-open")) cats.classList.add("isc-side-bar-hide");
  cats.setAttribute("aria-label","Categories");
  return cats;
}
function isBuyerChrome(el){
  if(!el || el.nodeType!==1) return true;
  if(persistNode(el)) return true;
  if(el.id==="nfBuyerShell" || el.id==="scrollUp" || el.id==="pageLoader") return true;
  if(el.classList && (el.classList.contains("modal") || el.classList.contains("page-block") || el.classList.contains("popup_wrapper") || el.classList.contains("nf-cart-bar") || el.classList.contains("nf-cart-drawer") || el.classList.contains("nf-cart-drawer-back") || el.classList.contains("main-search-active") || el.classList.contains("cur-lang-acc-active") || el.classList.contains("body-overlay"))) return true;
  return false;
}
function unwrapBuyerCenter(){
  var main=document.getElementById("nfBuyerMain");
  if(!main) return;
  [].slice.call(main.children).forEach(function(child){
    if(child.id!=="nfLayout" && !(child.classList && child.classList.contains("nf-layout"))) return;
    var inner=child.querySelector(":scope > .nf-main") || child;
    while(inner.firstChild){
      var node=inner.firstChild;
      if(node.nodeType===1 && ((node.classList && node.classList.contains("nf-cats")) || node.id==="nfCartSide")){
        inner.removeChild(node);
        continue;
      }
      main.insertBefore(node, child);
    }
    child.parentNode.removeChild(child);
  });
  var sides=document.querySelectorAll("#nfCartSide");
  for(var i=1;i<sides.length;i++) sides[i].parentNode.removeChild(sides[i]);
}
NF.ensureBuyerShell = function(){
  if(!sidebarPage() || isCheckout()) return;
  var cats=normalizeCatsNode(document.querySelector(".nf-cats"));
  var cart=document.getElementById("nfCartSide");
  var footer=document.querySelector("footer.isc-site-footer")||document.querySelector("footer");
  var after=document.getElementById("nfMobileNav")||document.querySelector(".header-space")||document.querySelector("header");
  var shell=document.getElementById("nfBuyerShell");
  if(!shell){
    shell=document.createElement("div");
    shell.id="nfBuyerShell";
    shell.className="nf-layout nf-page-with-cats";
    if(after && after.parentNode) after.parentNode.insertBefore(shell, after.nextSibling);
    else if(footer && footer.parentNode) footer.parentNode.insertBefore(shell, footer);
    else document.body.appendChild(shell);
  }
  var main=document.getElementById("nfBuyerMain");
  if(!main){
    main=document.createElement("div");
    main.id="nfBuyerMain";
    main.className="nf-main";
  }
  if(cats && cats.parentNode!==shell) shell.appendChild(cats);
  if(main.parentNode!==shell) shell.appendChild(main);
  var n=shell.nextSibling;
  while(n && n!==footer){
    var next=n.nextSibling;
    if(n.nodeType===1 && !isBuyerChrome(n)) main.appendChild(n);
    n=next;
  }
  unwrapBuyerCenter();
  var sideNav=document.getElementById("mySidenav");
  if(sideNav && !sideNav.querySelector(".nf-cats") && !sideNav.textContent.trim()) sideNav.style.display="none";
  cart=document.getElementById("nfCartSide");
  if(cart && desktop() && cart.parentNode!==shell) shell.appendChild(cart);
};
function ensurePageRail(){
  var p=page();
  if(p==="products" || p==="product" || p==="cart" || p==="checkout") return;
  if(document.querySelector(".nf-cats")) return;
  var host=document.querySelector(".nf-account-page") || document.querySelector(".isc-scroll-body-cont") || document.querySelector(".isc-product-contain") || document.body;
  var layout=document.createElement("div");
  layout.className="nf-layout nf-page-with-cats";
  layout.id="nfLayout";
  var cats=document.createElement("div");
  cats.className="shop-sidebar nf-cats";
  cats.setAttribute("aria-label","Categories");
  var main=document.createElement("div");
  main.className="nf-main";
  if(host===document.body){
    while(host.firstChild) main.appendChild(host.firstChild);
    host.appendChild(layout);
  }else{
    host.parentNode.insertBefore(layout, host);
    main.appendChild(host);
  }
  layout.appendChild(cats);
  layout.appendChild(main);
}
function hideBodyCatToggles(){
  document.querySelectorAll("#isc-side-bar-close, #sidebar-toggle, .nf-cat-toggle").forEach(function(el){
    if(el.closest("#nfMobileNav")) return;
    el.setAttribute("hidden","");
    el.setAttribute("aria-hidden","true");
    el.style.display="none";
  });
}
function syncMobileNavOffset(){
  var bar=document.getElementById("nfMobileNav");
  if(!bar || desktop()){
    document.documentElement.style.removeProperty("--nf-mobile-nav-bottom");
    return;
  }
  var bottom=Math.round(bar.getBoundingClientRect().bottom);
  if(bottom>0) document.documentElement.style.setProperty("--nf-mobile-nav-bottom", bottom+"px");
}
function ensureCatToggle(){
  applyNav();
  hideBodyCatToggles();
  document.querySelectorAll("#nf-cat-toggle").forEach(function(el){
    if(!el.closest("#nfMobileNav") && el.parentNode) el.parentNode.removeChild(el);
  });
}
function catDrawerOpen(){
  return document.body.classList.contains("isc-sidebar-drawer-open") || !!document.querySelector(".nf-cats.is-open");
}
function syncNavCatToggle(open){
  var btn=document.querySelector("#nfMobileNav #nf-cat-toggle");
  if(btn) btn.setAttribute("aria-expanded", open?"true":"false");
}
function setCatDrawer(open){
  var mobile=!desktop();
  document.body.classList.toggle("isc-sidebar-drawer-open", !!(mobile && open));
  document.querySelectorAll(".nf-cats").forEach(function(el){
    el.classList.toggle("is-open", desktop() || !!(mobile && open));
    el.classList.toggle("isc-side-bar-hide", !!(mobile && !open));
  });
  syncNavCatToggle(!!(mobile && open));
  var back=document.querySelector(".isc-sidebar-drawer-backdrop");
  if(!back && mobile){
    back=document.createElement("div");
    back.className="isc-sidebar-drawer-backdrop";
    document.body.appendChild(back);
  }
  if(back){ back.classList.toggle("is-visible", !!(mobile && open)); back.setAttribute("aria-hidden", mobile && open ? "false":"true"); }
}
function toggleMobileCatDrawer(){
  if(desktop() || isCheckout()) return;
  var p=page();
  if(p==="products"){
    if(typeof NF.toggleCatalogDrawer==="function") NF.toggleCatalogDrawer();
    else {
      var old=document.getElementById("isc-side-bar-close");
      if(old) old.click();
      else setCatDrawer(!catDrawerOpen());
    }
    syncNavCatToggle(catDrawerOpen());
    hideBodyCatToggles();
    return;
  }
  if(p==="product" && typeof window.toggleCatNav==="function"){
    window.toggleCatNav();
    syncNavCatToggle(catDrawerOpen());
    hideBodyCatToggles();
    return;
  }
  setCatDrawer(!catDrawerOpen());
}
NF.mountBuyerPage = function(opts){
  opts=opts||{};
  document.body.classList.add("nf-ux");
  applyNav();
  ensurePageRail();
  restoreCategoryRails();
  fillCategoryRails();
  var layout=document.getElementById("nfLayout");
  if(!isCheckout() && layout && !layout.querySelector("#nfCartSide") && desktop()){
    var side=document.createElement("aside"); side.id="nfCartSide"; side.className="nf-cart-side"; layout.appendChild(side);
  }
  wrapExisting();
  ensureChrome();
  NF.ensureBuyerShell();
  ensureCatToggle();
  if(desktop()) document.querySelectorAll(".nf-cats").forEach(function(el){ el.classList.add("is-open"); });
  NF.renderCartSide();
};

NF.initUx = function(){
  if(!NF.get("auth")) return;
  if(file()==="orders.html" || file()==="previous-orders.html"){ location.replace("account.html#orders"); return; }
  if(!UX_PAGES[page()] && file()!=="checkout.html") return;
  document.body.classList.add("nf-ux");
  applyNav();
  if(page()==="products" || page()==="product"){
    wrapExisting();
    restoreCategoryRails();
    fillCategoryRails();
  }else NF.mountBuyerPage();
  ensureChrome();
  NF.ensureBuyerShell();
  ensureCatToggle();
  if(desktop()) document.querySelectorAll(".nf-cats").forEach(function(el){ el.classList.add("is-open"); });
  NF.renderCartSide();
  document.addEventListener("click", function(e){
    if(desktop()) return;
    if(!e.target.closest("#nfCartBarOpen")) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); openDrawer(true);
  }, true);
  $(document).on("click","#nfCartBarOpen",function(e){
    if(desktop()) return;
    e.preventDefault(); e.stopPropagation(); openDrawer(true);
  });
  $(document).on("click","#nfCartDrawerBack",function(){ openDrawer(false); });
  $(document).on("click","[data-side-plus],[data-side-minus]",function(e){
    e.preventDefault(); var id=this.dataset.sidePlus||this.dataset.sideMinus, c=NF.cart();
    var q=(c[id]||0)+(this.dataset.sidePlus?1:-1); if(q<=0) delete c[id]; else c[id]=q; NF.setCart(c);
  });
  $(document).on("change","[data-side-qty]",function(){ var c=NF.cart(); var q=parseInt(this.value,10)||0; if(q<=0) delete c[this.dataset.sideQty]; else c[this.dataset.sideQty]=q; NF.setCart(c); });
  $(document).on("click","[data-side-remove]",function(e){ e.preventDefault(); var c=NF.cart(); delete c[this.dataset.sideRemove]; NF.setCart(c); });
  $(document).on("click","[data-side-clear]",function(e){ e.preventDefault(); if(!NF.cartCount()) return; NF.setCart({}); });
  $(document).on("click",".nf-btn.is-disabled",function(e){ e.preventDefault(); });
  $(document).on("click",".nf-cats .nf-sub-toggle",function(e){
    e.preventDefault();
    e.stopPropagation();
    var brand=this.getAttribute("data-brand-toggle");
    NF._catOpen[brand]=!NF._catOpen[brand];
    NF.syncCategoryOpen();
  });
  $(document).on("click",".nf-cats .categories_lst, .nf-layout .categories_lst",function(){
    var brand=this.dataset.brandid, sub=this.dataset.subid||"";
    if(!sub) NF.openBrandSubs(brand);
    else NF.openBrandSubs(brand);
    if(page()==="products"){ NF.syncCategoryOpen(); return; }
    if(!sub && brandHasSubs(brand) && !desktop()) NF._openCatDrawerAfterNav=true;
    NF.holdPageTop();
    NF.spaGo(NF.catalogHref(brand, sub));
  });
  $(document).on("click","#nfMobileNav #nf-cat-toggle",function(e){ e.preventDefault(); toggleMobileCatDrawer(); });
  $(document).on("click",".isc-sidebar-drawer-backdrop",function(){
    if(page()==="products") return;
    if(page()==="product" && typeof window.closeCatNav==="function"){ window.closeCatNav(); syncNavCatToggle(false); return; }
    setCatDrawer(false);
  });
  $(window).on("resize", function(){ if(desktop()) setCatDrawer(false); syncMobileNavOffset(); });
  function goSideSearch(el){
    var q=($(el).closest(".sidebar-search").find(".nf-side-search, #searchproducts_txt").val()||"").trim();
    NF.runSideSearch(q);
  }
  $(document).on("click",".nf-side-search-btn",function(e){ e.preventDefault(); goSideSearch(this); });
  $(document).on("keyup",".nf-side-search",function(e){ if(e.key==="Enter") goSideSearch(this); });
  $(document).on("input",".nf-side-search, #searchproducts_txt",function(){ saveSideSearch((this.value||"").trim()); });
  $(window).on("resize", function(){ ensureChrome(); NF.renderCartSide(); });
  NF.bindPageTopNav();
  NF.bindSpaNav();
};

var SPA_FILES={ "products.html":1, "account.html":1, "contact.html":1, "cart.html":1, "product.html":1, "index.html":1 };
var PAGE_CSS={
  products:["assets/orig/Product.css","assets/orig/Product-Listing-Grid.css"],
  catalog:["assets/orig/Product.css","assets/orig/Product-Listing-Grid.css"],
  account:["assets/orig/CustomerInformation.css"],
  contact:["assets/orig/Contact.css"],
  product:["assets/orig/Product360.css"],
  cart:[]
};
function spaFile(href){
  try{
    var u=new URL(href, location.href);
    if(u.origin!==location.origin) return "";
    return (u.pathname.split("/").pop()||"");
  }catch(e){ return ""; }
}
function isSpaHref(href){
  var f=spaFile(href);
  return !!SPA_FILES[f];
}
function spaHref(href){
  var f=spaFile(href);
  if(f==="index.html" || f==="") return "products.html?splProd=All";
  return href;
}
function currentSpaFile(){ return file(); }
function persistNode(el){
  if(!el) return false;
  if(el.id==="nfCartSide" || el.id==="nfBuyerShell" || el.id==="nfBuyerMain" || el.id==="nfMobileNav" || el.id==="nfCartBar" || el.id==="nfCartDrawer" || el.id==="nfCartDrawerBack" || el.id==="rv" || el.id==="rv-btn") return true;
  if(el.classList && (el.classList.contains("nf-cats") || el.classList.contains("header-space") || el.classList.contains("intelligent-header") || el.classList.contains("header") || el.classList.contains("isc-site-footer") || el.classList.contains("isc-sidebar-drawer-backdrop") || el.classList.contains("nf-cart-bar") || el.classList.contains("nf-cart-drawer") || el.classList.contains("nf-cart-drawer-back") || el.classList.contains("nf-mobile-nav"))) return true;
  if(el.tagName==="HEADER" || el.tagName==="FOOTER" || el.tagName==="SCRIPT") return true;
  return false;
}
function ensureStyles(parsed){
  parsed.querySelectorAll('link[rel="stylesheet"]').forEach(function(link){
    var href=link.getAttribute("href"); if(!href) return;
    var exists=[].some.call(document.querySelectorAll('link[rel="stylesheet"]'), function(l){ return l.getAttribute("href")===href; });
    if(!exists){
      var n=document.createElement("link"); n.rel="stylesheet"; n.href=href; document.head.appendChild(n);
    }
  });
  parsed.querySelectorAll("head style").forEach(function(st){
    var key=st.textContent.slice(0,80);
    var exists=[].some.call(document.querySelectorAll("head style"), function(s){ return s.textContent.slice(0,80)===key; });
    if(!exists) document.head.appendChild(st.cloneNode(true));
  });
}
function setPageCss(pageName){
  var keep={};
  (PAGE_CSS[pageName]||[]).forEach(function(h){ keep[h]=1; });
  var all=[];
  Object.keys(PAGE_CSS).forEach(function(k){ PAGE_CSS[k].forEach(function(h){ if(all.indexOf(h)<0) all.push(h); }); });
  all.forEach(function(href){
    var link=[].filter.call(document.querySelectorAll('link[rel="stylesheet"]'), function(l){ return l.getAttribute("href")===href; })[0];
    if(!link && keep[href]){
      link=document.createElement("link"); link.rel="stylesheet"; link.href=href; document.head.appendChild(link);
    }
    if(link) link.disabled=!keep[href];
  });
}
function loadScript(src){
  if([].some.call(document.scripts, function(s){ return (s.getAttribute("src")||"")===src; })) return Promise.resolve();
  return new Promise(function(resolve, reject){
    var s=document.createElement("script"); s.src=src; s.onload=resolve; s.onerror=reject; document.body.appendChild(s);
  });
}
NF.syncCategoryActive = function(){
  var cur=NF.sidebarNav();
  if(page()==="product"){
    var prod=NF.byId(NF.qs("productid"));
    if(prod && NF.productNav) cur=NF.productNav(prod);
  }
  document.querySelectorAll(".nf-cats .categories_lst").forEach(function(el){
    var brand=el.getAttribute("data-brandid"), sub=el.getAttribute("data-subid")||"";
    var parentWithSub=cur.brand===brand && !!cur.sub && !sub;
    var on=cur.brand===brand && (!sub || cur.sub===sub) && !parentWithSub;
    el.classList.toggle("active", !!on);
    el.classList.toggle("is-parent", !!parentWithSub);
  });
}
function extractCenter(parsed){
  var frag=document.createDocumentFragment();
  var p=parsed.documentElement.getAttribute("data-copy-page")||"";
  if(p==="products"){
    var contain=parsed.querySelector(".isc-product-contain")||parsed.querySelector(".shop-page-wrapper");
    if(contain){
      var prodNode=document.importNode(contain, true);
      prodNode.querySelectorAll(".nf-cats, #nfCartSide").forEach(function(el){ el.parentNode.removeChild(el); });
      frag.appendChild(prodNode);
    }
    return frag;
  }
  if(p==="product"){
    var crumbs=parsed.getElementById("Breadcrumbs");
    var detail=parsed.getElementById("Product_360_div");
    if(crumbs) frag.appendChild(document.importNode(crumbs, true));
    if(detail) frag.appendChild(document.importNode(detail, true));
    return frag;
  }
  var main=parsed.querySelector("#nfLayout .nf-main, .nf-layout .nf-main, .nf-main");
  if(main){
    [].forEach.call(main.childNodes, function(ch){
      if(ch.nodeType===1 && ((ch.classList && ch.classList.contains("nf-cats")) || ch.id==="nfCartSide")) return;
      frag.appendChild(document.importNode(ch, true));
    });
    return frag;
  }
  return frag;
}
function adoptParsedPage(parsed){
  NF.ensureBuyerShell();
  var cats=document.querySelector("#nfBuyerShell .nf-cats")||document.querySelector(".nf-cats");
  var cart=document.getElementById("nfCartSide");
  var catsScroll=cats?cats.scrollTop:0;
  var main=document.getElementById("nfBuyerMain");
  if(main){
    while(main.firstChild) main.removeChild(main.firstChild);
    main.appendChild(extractCenter(parsed));
  }
  document.querySelectorAll(".nf-cats, #nfCartSide").forEach(function(el){
    if(el!==cats && el!==cart) el.parentNode.removeChild(el);
  });
  if(cats){
    cats.scrollTop=catsScroll;
    if(cats.parentNode!==document.getElementById("nfBuyerShell")) NF.ensureBuyerShell();
  }
  if(cart && desktop() && cart.parentNode!==document.getElementById("nfBuyerShell")) NF.ensureBuyerShell();
  NF.scrollPageTop();
}
function initSwappedPage(){
  var p=page();
  applyNav();
  if(p==="products"){
    wrapExisting();
    var chain=Promise.resolve();
    if(!NF.initProductsPage) chain=loadScript("assets/copy/products.js");
    return chain.then(function(){ if(NF.initProductsPage) NF.initProductsPage(); hideBodyCatToggles(); syncMobileNavOffset(); });
  }
  NF.mountBuyerPage();
  if(p==="account"){
    var a=Promise.resolve();
    if(!NF.initAccountPage) a=a.then(function(){ return loadScript("assets/copy/account.js"); });
    if(!NF.initOrdersPage) a=a.then(function(){ return loadScript("assets/copy/previous-orders.js"); });
    return a.then(function(){
      if(NF.initAccountPage) NF.initAccountPage();
      if(NF.initOrdersPage) NF.initOrdersPage();
    });
  }
  if(p==="contact"){
    var c=NF.initContactPage ? Promise.resolve() : loadScript("assets/copy/contact.js");
    return c.then(function(){ if(NF.initContactPage) NF.initContactPage(); });
  }
  if(p==="cart"){
    var cartInit=NF.initCartPage ? Promise.resolve() : loadScript("assets/copy/checkout-min.js");
    return cartInit.then(function(){ if(NF.initCartPage) NF.initCartPage(); });
  }
  if(p==="product"){
    var prod=NF.initProductPage ? Promise.resolve() : loadScript("assets/copy/product.js");
    return prod.then(function(){ if(NF.initProductPage) NF.initProductPage(); });
  }
  return Promise.resolve();
}
NF.spaGo = function(href, push){
  if(!href) return Promise.resolve();
  href=spaHref(href);
  var url=new URL(href, location.href);
  if(!isSpaHref(url.href)){ NF.holdPageTop(); location.href=url.href; return Promise.resolve(); }
  NF.holdPageTop();
  if(push!==false) history.pushState({nfSpa:1}, "", url.pathname.split("/").pop()+url.search+url.hash);
  NF.scrollPageTop();
  return fetch(url.href, {credentials:"same-origin"}).then(function(r){ return r.text(); }).then(function(html){
    var parsed=new DOMParser().parseFromString(html, "text/html");
    ensureStyles(parsed);
    document.title=parsed.title;
    document.documentElement.setAttribute("data-copy-page", parsed.documentElement.getAttribute("data-copy-page")||"");
    document.body.className=parsed.body.className;
    if(parsed.body.getAttribute("data-page")) document.body.setAttribute("data-page", parsed.body.getAttribute("data-page"));
    setPageCss(document.body.getAttribute("data-page")||page());
    NF._spaKeepCats = true;
    adoptParsedPage(parsed);
    NF.ensureBuyerShell();
    NF.syncCategoryActive();
    if(NF.syncCategoryOpen) NF.syncCategoryOpen();
    return initSwappedPage();
  }).then(function(){
    NF._spaKeepCats = false;
    NF.renderCartSide();
    NF.holdPageTop();
  }).catch(function(){ NF._spaKeepCats=false; location.href=url.href; });
};
NF.bindSpaNav = function(){
  if(NF._spaBound) return;
  NF._spaBound=true;
  if(!history.state || !history.state.nfSpa) history.replaceState({nfSpa:1}, "", location.href);
  document.addEventListener("click", function(e){
    if(e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a=e.target.closest("a[href]"); if(!a) return;
    var href=a.getAttribute("href"); if(!href || href.charAt(0)==="#") return;
    if(!isSpaHref(href)) return;
    if(!SPA_FILES[currentSpaFile()]) return;
    e.preventDefault();
    NF.holdPageTop();
    NF.spaGo(a.href);
  }, true);
  window.addEventListener("popstate", function(){
    if(!isSpaHref(location.href)) return;
    NF.spaGo(location.href, false);
  });
};

NF.bootCartChrome = function(){
  if(!NF.get("auth")) return;
  if(file()==="orders.html" || file()==="previous-orders.html") return;
  if(!UX_PAGES[page()] && file()!=="checkout.html") return;
  document.body.classList.add("nf-ux");
  applyNav();
  if(page()!=="products" && page()!=="product"){
    ensurePageRail();
    restoreCategoryRails();
    fillCategoryRails();
    var layout=document.getElementById("nfLayout");
    if(!isCheckout() && layout && !layout.querySelector("#nfCartSide") && desktop()){
      var side=document.createElement("aside"); side.id="nfCartSide"; side.className="nf-cart-side"; side.setAttribute("aria-label","Cart Details");
      layout.appendChild(side);
    }
  }else{
    wrapExisting();
    restoreCategoryRails();
    fillCategoryRails();
  }
  ensureChrome();
  NF.ensureBuyerShell();
  ensureCatToggle();
  var cached="";
  try{ cached=sessionStorage.getItem("nfcopy:cartSide")||""; }catch(e){}
  var side=document.getElementById("nfCartSide");
  if(side && cached && !side.getAttribute("data-cart-sig")) side.innerHTML=cached;
  NF.renderCartSide();
  NF.bindPageTopNav();
};
NF.bootCartChrome();
})();
