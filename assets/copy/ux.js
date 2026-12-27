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
function applyNav(){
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
  if(!document.getElementById("nfMobileNav")){
    var bar=document.createElement("nav"); bar.id="nfMobileNav"; bar.className="nf-mobile-nav"; bar.setAttribute("aria-label","Buyer pages");
    bar.innerHTML='<a href="products.html?splProd=All">Products</a><a href="account.html#orders">Reorder</a><a href="contact.html">Contact Us</a>';
    var hs=document.querySelector(".header-space"); if(hs) hs.insertAdjacentElement("afterend", bar); else document.body.insertBefore(bar, document.body.firstChild);
  }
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

function catLabel(x, active, extra){
  return '<label class="isc-s1-tab-label isc-var-ttl isc-tab-bg categories_lst'+(active?' active':'')+(extra||'')+'" title="'+NF.esc(x.name)+'" data-brandid="'+x.id+'"'+(x.sub?' data-subid="'+x.sub+'"':'')+'>'+(x.img?'<img class="cat-thumb" src="'+x.img+'"'+(x.fallback?' onerror="this.onerror=null;this.src=\''+x.fallback+'\'"':'')+' alt="" />':'')+'<span class="cat-name">'+NF.esc(x.name)+'</span></label>';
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
  if(p==="product"){
    var prod=NF.byId(NF.qs("productid"))||NF.PRODUCTS[0];
    nav=NF.productNav(prod);
    saveSideNav(nav);
    return nav;
  }
  nav=readSideNav();
  if(nav && NF.brandById(nav.brand)) return {brand:nav.brand, sub:nav.brand==="sunshine"?(nav.sub||""):""};
  return {brand:"all", sub:""};
};
NF.categoryRailHtml = function(){
  var cur=NF.sidebarNav();
  var q=NF.esc(page()==="products"?(NF.qs("q")||readSideSearch()):readSideSearch());
  var s='<div class="sidebar-widget mb-20"><div class="sidebar-search"><form onsubmit="return false" novalidate>'+
    '<input class="nf-side-search" id="searchproducts_txt" placeholder="Search Products..." type="text" value="'+q+'"/>'+
    '<button class="nf-side-search-btn" id="searchproducts_btn" type="button"><i class="ion-ios-search-strong"></i></button></form></div></div>';
  var c='<div class="sidebar-widget mb-45"><h3 class="sidebar-title">Categories</h3><div class="sidebar-categories isc-style-1"><div id="homepage_categories">';
  NF.CATEGORIES.forEach(function(x){
    var on=cur.brand===x.id;
    c+=catLabel(x, on && !(x.id==="sunshine"&&cur.sub), on && x.id==="sunshine" && cur.sub ? " is-parent" : "");
    if(x.id==="sunshine" && cur.brand==="sunshine" && x.subs){
      c+='<div class="nf-side-subs" role="group" aria-label="Sunshine Farms subcategories">';
      x.subs.forEach(function(sub){ c+=catLabel({id:"sunshine", name:sub.name, sub:sub.id}, cur.sub===sub.id, " nf-side-sub"); });
      c+="</div>";
    }
  });
  return s+c+"</div></div></div>";
};
NF.fillCategoryRails = function(){
  var html=NF.categoryRailHtml();
  document.querySelectorAll(".nf-cats").forEach(function(cats){
    cats.setAttribute("data-cat-sig", html);
    if(cats.innerHTML!==html) cats.innerHTML=html;
  });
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
  var c=NF.cart(), ids=Object.keys(c), html="", total=0, qty=0;
  ids.forEach(function(id){
    var p=NF.byId(id); if(!p) return; var q=c[id]; total+=p.price*q; qty+=q;
    html+='<div class="nf-cart-line" data-id="'+id+'"><div class="nf-cart-line-name">'+NF.esc(NF.formatName(p.name))+'</div>'+
      '<div class="nf-cart-line-price">'+money(p.price*q)+'</div>'+
      '<div class="nf-cart-line-qty"><button type="button" data-side-minus="'+id+'" aria-label="Decrease quantity">-</button>'+
      '<input type="text" inputmode="numeric" maxlength="3" value="'+q+'" data-side-qty="'+id+'" aria-label="Quantity">'+
      '<button type="button" data-side-plus="'+id+'" aria-label="Increase quantity">+</button></div>'+
      '<button type="button" class="nf-cart-text-link nf-cart-remove" data-side-remove="'+id+'" aria-label="Delete item">Delete</button></div>';
  });
  return {html:html, total:total, qty:qty, empty:!ids.length};
}
function cartPanelInner(){
  var d=cartLinesHtml();
  var body=d.empty?'<p class="nf-cart-empty">No items in the cart.</p>':'<div class="nf-cart-lines">'+d.html+"</div>";
  return '<div class="nf-cart-head"><h3>Cart Details</h3>'+(d.empty?"":'<button type="button" class="nf-cart-text-link nf-cart-clear" data-side-clear>Clear All</button>')+"</div>"+body+
    '<div class="nf-cart-side-foot"><div class="nf-cart-total"><span>Order Total</span><strong>'+money(d.total)+'</strong></div>'+
    '<div class="nf-cart-actions"><a class="nf-btn nf-btn-outline'+(d.empty?" is-disabled":"")+'" href="cart.html">View Cart</a>'+
    '<a class="nf-btn nf-btn-primary'+(d.empty?" is-disabled":"")+'" href="checkout.html">Proceed to Checkout</a></div></div>';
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
function ensurePageRail(){
  var p=page();
  if(p==="products" || p==="product" || p==="cart" || p==="checkout") return;
  if(document.querySelector(".nf-cats")) return;
  var host=document.querySelector(".nf-account-page") || document.querySelector(".isc-scroll-body-cont") || document.querySelector(".isc-product-contain") || document.body;
  var layout=document.createElement("div");
  layout.className="nf-layout nf-page-with-cats";
  layout.id="nfLayout";
  var cats=document.createElement("aside");
  cats.className="nf-cats shop-sidebar";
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
function ensureCatToggle(){
  if(document.getElementById("nf-cat-toggle")) return;
  if(page()==="products" || page()==="product" || isCheckout()) return;
  var btn=document.createElement("button");
  btn.type="button";
  btn.id="nf-cat-toggle";
  btn.className="nf-cat-toggle";
  btn.setAttribute("aria-label","Categories");
  btn.setAttribute("aria-expanded","false");
  btn.innerHTML='<i class="fa fa-bars" aria-hidden="true"></i>';
  var host=document.querySelector(".nf-layout") || document.querySelector(".shop-page-wrapper .container-fluid") || document.body;
  host.insertBefore(btn, host.firstChild);
}
function setCatDrawer(open){
  var mobile=!desktop();
  document.body.classList.toggle("isc-sidebar-drawer-open", !!(mobile && open));
  document.querySelectorAll(".nf-cats").forEach(function(el){ el.classList.toggle("is-open", !!(mobile && open)); });
  var btn=document.getElementById("nf-cat-toggle");
  if(btn) btn.setAttribute("aria-expanded", open?"true":"false");
  var back=document.querySelector(".isc-sidebar-drawer-backdrop");
  if(!back && mobile){
    back=document.createElement("div");
    back.className="isc-sidebar-drawer-backdrop";
    document.body.appendChild(back);
  }
  if(back){ back.classList.toggle("is-visible", !!(mobile && open)); back.setAttribute("aria-hidden", mobile && open ? "false":"true"); }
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
  ensureCatToggle();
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
  ensureCatToggle();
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
  $(document).on("click",".nf-cats .categories_lst, .nf-layout .categories_lst",function(){
    if(page()==="products") return;
    location.href=NF.catalogHref(this.dataset.brandid, this.dataset.subid||"");
  });
  $(document).on("click","#nf-cat-toggle",function(){ setCatDrawer(!document.body.classList.contains("isc-sidebar-drawer-open")); });
  $(document).on("click",".isc-sidebar-drawer-backdrop",function(){ if(page()!=="products") setCatDrawer(false); });
  $(window).on("resize", function(){ if(desktop()) setCatDrawer(false); });
  function goSideSearch(el){
    var q=($(el).closest(".sidebar-search").find(".nf-side-search, #searchproducts_txt").val()||"").trim();
    if(page()==="products") return;
    location.href="products.html?splProd=All"+(q?"&q="+encodeURIComponent(q):"");
  }
  $(document).on("click",".nf-side-search-btn",function(){ goSideSearch(this); });
  $(document).on("keyup",".nf-side-search",function(e){ if(e.key==="Enter") goSideSearch(this); });
  $(document).on("input",".nf-side-search, #searchproducts_txt",function(){ saveSideSearch((this.value||"").trim()); });
  $(window).on("resize", function(){ ensureChrome(); NF.renderCartSide(); });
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
  ensureCatToggle();
  var cached="";
  try{ cached=sessionStorage.getItem("nfcopy:cartSide")||""; }catch(e){}
  var side=document.getElementById("nfCartSide");
  if(side && cached && !side.getAttribute("data-cart-sig")) side.innerHTML=cached;
  NF.renderCartSide();
};
NF.bootCartChrome();
})();
