/* Review copy runtime. Own code: no vendor site scripts, no API calls. Everything stays in this browser. */
(function(){
var NF = window.NF;
var P = "nfcopy:";
NF.get = function(k,d){ try{ var v=localStorage.getItem(P+k); return v==null?d:JSON.parse(v); }catch(e){ return d; } };
NF.set = function(k,v){ try{ localStorage.setItem(P+k, JSON.stringify(v)); }catch(e){} };
NF.esc = function(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); };
NF.fmt = function(n){ return Number(n).toFixed(2); };
NF.money = function(n){ return "$" + NF.fmt(n); };
NF.byId = function(id){ id=String(id); for(var i=0;i<NF.PRODUCTS.length;i++) if(NF.PRODUCTS[i].id===id) return NF.PRODUCTS[i]; return null; };
NF.qs = function(k){ return new URLSearchParams(location.search).get(k); };
NF.page = document.documentElement.getAttribute("data-copy-page");

/* Product names in capital-and-lowercase form: "#193 Land O'Lakes All Natural XL".
   Size/pack codes (JB, XL, LG, MED, JU, BR, OR, CF, WH, PR, ORG, 6pk, 18pk, 10ct) keep their usual form. */
var NAME_CODES={JB:1,XL:1,LG:1,MED:1,JU:1,BR:1,OR:1,CF:1,WH:1,PR:1,ORG:1,SS:1,REG:1};
NF.formatName = function(name){
  var d=String(name||"").trim().replace(/\s+/g," "), pre="", m=d.match(/^(#+\s*\d+)\s+(.*)$/i);
  if(m){ pre=m[1].replace(/\s+/g,"")+" "; d=m[2]||""; }
  d=d.replace(/Pete\s*&\s*Gerry/i,"Pete & Gerry").replace(/\bNellies\b/i,"Nellie's").replace(/\bNatures\b/i,"Nature's")
    .replace(/\bO'\s*lakes\b/i,"O'Lakes").replace(/\bSunShine\b/g,"Sunshine");
  return pre + d.split(" ").map(function(w){
    if(!w) return w;
    if(w==="&") return w;
    if(NAME_CODES[w.toUpperCase()]) return w.toUpperCase();
    if(/^O'Lakes$/i.test(w)) return "O'Lakes";
    var pk=w.match(/^(\d+)(pk|ct)$/i); if(pk) return pk[1]+pk[2].toLowerCase();
    if(/^\d/.test(w)) return w.replace(/PK\b/g,"pk").replace(/CT\b/g,"ct");
    return w.charAt(0).toUpperCase()+w.slice(1).toLowerCase();
  }).join(" ");
};
/* Same cleaned casing everywhere a product name is shown. */
NF.apiCase = function(n){ return NF.formatName(n); };

/* drawn carton fallback when a hotlinked photo can't load */
NF.fallback = function(p){
  var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#fff"/><rect x="40" y="120" width="220" height="80" rx="12" fill="#f1efe9" stroke="#c9c4b8"/><rect x="50" y="95" width="200" height="55" rx="10" fill="#fff" stroke="#cfcfcf"/><rect x="62" y="104" width="60" height="36" rx="5" fill="#2e8b57"/><text x="190" y="122" font-size="14" fill="#333" text-anchor="middle" font-family="Arial" font-weight="bold">#'+p.num+'</text><text x="190" y="138" font-size="9" fill="#2e8b57" text-anchor="middle" font-family="Arial">Photo Unavailable</text></svg>';
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
};
NF.src = function(p){ return 'src="'+NF.esc(p.photo||NF.fallback(p))+'" data-pid="'+p.id+'" referrerpolicy="no-referrer"'; };
document.addEventListener("error",function(e){ var t=e.target; if(!t||t.tagName!=="IMG"||!t.dataset.pid||t.dataset.fb) return; var p=NF.byId(t.dataset.pid); if(!p) return; t.dataset.fb="1"; t.src=NF.fallback(p); },true);

/* state */
/* seeded4: the live account's data (earlier copies used sample data and other product ids, so it is replaced once) */
if(!NF.get("seeded4")){ NF.set("wish",NF.SEED_WISH.slice()); NF.set("cart",{}); NF.set("orders",NF.SEED_ORDERS); NF.set("seeded4",1); try{ localStorage.removeItem("nfcopy:seeded3"); }catch(e){} }
if(!NF.get("seeded5")){ NF.set("orders",NF.SEED_ORDERS); NF.set("seeded5",1); }
/* Products removed from the catalog drop out of saved carts and wishlists silently (old browsers may still hold them). */
(function(){
  var c=NF.get("cart",null), changed=false;
  if(c && typeof c==="object"){
    Object.keys(c).forEach(function(id){ if(!NF.byId(id) || !(Number(c[id])>0)){ delete c[id]; changed=true; } });
    if(changed){ NF.set("cart",c); var o=NF.get("cartOrder",null); if(Array.isArray(o)) NF.set("cartOrder", o.map(String).filter(function(id){ return !!c[id]; })); }
  }
  var w=NF.get("wish",null);
  if(Array.isArray(w)){ var keep=w.filter(function(id){ return !!NF.byId(id); }); if(keep.length!==w.length) NF.set("wish",keep); }
})();
NF.cart = function(){ return NF.get("cart",{}); };
/* Cart display order = the order items were added. Product ids are numeric strings, so Object.keys(cart)
   would list them by id; the order is kept separately in "cartOrder" and survives page loads. */
function cartOrderList(){ var o=NF.get("cartOrder",null); return Array.isArray(o)?o.map(String):null; }
function syncCartOrder(c, append){
  c=c||{};
  var prev=cartOrderList(), next=[], seen={};
  if(!prev){ var old=NF.cart()||{}; prev=Object.keys(old).filter(function(id){ return !!old[id]; }); }
  prev.forEach(function(id){ if(c[id] && !seen[id]){ seen[id]=1; next.push(id); } });
  (append||[]).map(String).forEach(function(id){ if(c[id] && !seen[id]){ seen[id]=1; next.push(id); } });
  Object.keys(c).forEach(function(id){ if(c[id] && !seen[id]){ seen[id]=1; next.push(id); } });
  NF.set("cartOrder", next);
  return next;
}
NF.cartIds = function(){
  var c=NF.cart(), order=cartOrderList();
  if(!order) return Object.keys(c).filter(function(id){ return !!c[id]; });
  var seen={}, out=[];
  order.forEach(function(id){ if(c[id] && !seen[id]){ seen[id]=1; out.push(id); } });
  Object.keys(c).forEach(function(id){ if(c[id] && !seen[id]){ seen[id]=1; out.push(id); } });
  return out;
};
NF.setCart = function(c, append){ syncCartOrder(c, append); NF.set("cart",c); NF.renderCartPanel(); };
NF.cartCount = function(){ var c=NF.cart(),n=0; for(var k in c) n+=c[k]; return n; };
NF.wish = function(){ return NF.get("wish",[]); };
NF.inWish = function(id){ return NF.wish().indexOf(String(id))>=0; };
NF.toggleWish = function(id){ id=String(id); var w=NF.wish(),i=w.indexOf(id); if(i>=0) w.splice(i,1); else w.push(id); NF.set("wish",w); return i<0; };
NF.orders = function(){ return NF.get("orders",[]); };
NF.QTY_MAX = 999;
NF.addToCart = function(id,q){ id=String(id); if(!NF.byId(id)) return; var c=NF.cart(); c[id]=Math.min(NF.QTY_MAX,(c[id]||0)+(q||1)); NF.setCart(c, [id]); };
/* One step of the inline quantity stepper: +1, or -1 (removes the item at 0). */
NF.stepCart = function(id,delta){
  id=String(id); if(!NF.byId(id)) return;
  var c=NF.cart(), q=Math.min(NF.QTY_MAX,(c[id]||0)+delta);
  if(q<=0) delete c[id]; else c[id]=q;
  NF.setCart(c, delta>0?[id]:null);
};
NF.addManyToCart = function(items){
  var c=NF.cart(), n=0, seq=[];
  (items||[]).forEach(function(it){ var q=Math.max(0,parseInt(it.qty,10)||0); if(!q || !NF.byId(it.id)) return; c[it.id]=(c[it.id]||0)+q; seq.push(String(it.id)); n+=q; });
  if(!n) return 0;
  NF.setCart(c, seq);
  return n;
};
NF.replaceCart = function(lines){
  var c={};
  var seq=[];
  (lines||[]).forEach(function(l){ var id=String(l[0]||l.id), q=Math.max(0,parseInt(l[1]||l.qty,10)||0); if(q && NF.byId(id)){ c[id]=q; seq.push(id); } });
  NF.setCart(c, seq);
};
NF.cartTotal = function(){ var c=NF.cart(), t=0; Object.keys(c).forEach(function(id){ var p=NF.byId(id); if(p) t+=p.price*c[id]; }); return t; };
NF.orderTotal = function(o){ if(!o) return 0; if(o.subtotal!=null) return o.subtotal; return (o.lines||[]).reduce(function(s,l){ return s+l[1]*l[2]; },0); };
NF.nextOrderNumber = function(){
  var max=156800; NF.orders().forEach(function(o){ var n=+o.presale; if(n>max) max=n; });
  return String(max+1);
};
NF.saveOrders = function(list){ NF.set("orders", list); };
NF.nextDeliveryDate = function(now){
  now=now||new Date();
  var d=new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var after=now.getHours()>14 || (now.getHours()===14 && now.getMinutes()>=30);
  d.setDate(d.getDate()+(after?2:1));
  while(d.getDay()===0) d.setDate(d.getDate()+1);
  return d;
};
NF.isoDate = function(d){ d=d||new Date(); return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2); };
NF.isValidDelivery = function(iso){
  if(!iso) return false;
  var d=new Date(iso+"T12:00:00"); if(isNaN(d.getTime())||d.getDay()===0) return false;
  var min=NF.nextDeliveryDate(); min.setHours(0,0,0,0); d.setHours(0,0,0,0);
  return d>=min;
};

/* Toasts stay off in this review copy; cart badge and Cart Details update in place. */
NF.toast = function(){};
NF.banner = function(){};

NF.fmtDate = function(d){ d=new Date(d); return ("0"+(d.getMonth()+1)).slice(-2)+"/"+("0"+d.getDate()).slice(-2)+"/"+d.getFullYear(); };
NF.fmtTrack = function(s){ var d=new Date(s), days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var h=d.getHours(), m=("0"+d.getMinutes()).slice(-2), ap=h>=12?"Pm":"Am"; h=h%12||12;
  return days[d.getDay()]+" "+NF.fmtDate(d)+" At "+("0"+h).slice(-2)+":"+m+" "+ap; };

NF.requireLogin = function(){ if(!NF.get("auth")){ location.replace("login.html"); return false; } return true; };

/* ---------- header ---------- */
/* Light and dark mode removed: always the normal light look, and no theme toggle. */
function applyTheme(){ document.documentElement.setAttribute("data-theme","light"); try{localStorage.removeItem("site-theme");}catch(e){} }

NF.renderCartPanel = function(){
  var c=NF.cart(), ids=NF.cartIds(), html="", price=0, qty=0;
  ids.forEach(function(id){ var p=NF.byId(id); if(!p) return; var q=c[id]; price+=p.price*q; qty+=q;
    html+='<div class="isc-cart-modal-whole" data-div="'+id+'"><div class="isc-cart-modal-left"><img '+NF.src(p)+' class="cart-img" /></div>'+
      '<div class="isc-cart-modal-right"><h4>'+NF.esc(NF.formatName(p.name))+'</h4><div class="quantity isc-quantity">'+
      '<a href="#" class="quantity__minus minus" data-cartminus="'+id+'"><span>-</span></a>'+
      '<input name="quantity" maxlength="3" type="text" class="quantity__input input" data-cartqty="'+id+'" value="'+q+'">'+
      '<a href="#" class="quantity__plus plus" data-cartplus="'+id+'"><span>+</span></a></div></div>'+
      '<div class="isc-cart-modal-last">'+
      '<button type="button" class="close isc-cart-close" data-cartremove="'+id+'" aria-label="Close"><span aria-hidden="true" title="Remove">&times;</span></button><br/>'+
      '<h5 class="price">$'+NF.fmt(q*p.price)+'</h5></div></div>'; });
  if(!html) html='<p>Your Cart is Empty!</p>';
  $("#Lst_Cartitems").html(html);
  $("#Cart_count").text(qty); $("#AddCart_Total_Items").text(qty);
  $("#AddCart_Total_Price").text("$ "+(qty?NF.fmt(price):"0"));
  if(NF.renderCartSide) NF.renderCartSide();
  NF.syncCartControls();
  $(document).trigger("nf:cart");
};

/* ---------- Add to Cart / quantity stepper (works like Amazon's) ----------
   Not in the cart: an "Add to Cart" button. In the cart: an inline stepper in the same spot,
   trash (qty 1) or minus on the left, the quantity, plus on the right. Every change goes straight
   to the cart, and every control on the page is refreshed from the cart after each change. */
var TRASH_SVG='<svg class="nf-step-trash" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3h6l1 2h4v2H4V5h4l1-2zM6 9h12l-1 12H7L6 9zm4 2v8h1.6v-8H10zm3.4 0v8H15v-8h-1.6z"/></svg>';
NF.cartControlInner = function(p){
  var q=NF.cart()[p.id]||0;
  if(!p.inStock && !q) return '<button type="button" class="nf-atc" disabled aria-label="Out of stock">Add to Cart</button>';
  if(!q) return '<button type="button" class="nf-atc" data-atc="'+p.id+'">Add to Cart</button>';
  return '<div class="nf-step" role="group" aria-label="Quantity in cart">'+
    (q>1?'<button type="button" class="nf-step-btn nf-step-minus" data-step-minus="'+p.id+'" aria-label="Decrease quantity"><span aria-hidden="true">&minus;</span></button>'
        :'<button type="button" class="nf-step-btn nf-step-minus is-trash" data-step-minus="'+p.id+'" aria-label="Remove from cart">'+TRASH_SVG+'</button>')+
    '<span class="nf-step-qty" aria-live="polite">'+q+'</span>'+
    '<button type="button" class="nf-step-btn nf-step-plus" data-step-plus="'+p.id+'" aria-label="Increase quantity"'+(q>=NF.QTY_MAX?' disabled':'')+'><span aria-hidden="true">+</span></button></div>';
};
NF.cartControl = function(p, kind){
  var inner=NF.cartControlInner(p);
  return '<div class="nf-cartctl nf-cartctl--'+(kind||"card")+'" data-cartctl="'+p.id+'" data-sig="'+NF.esc(inner)+'">'+inner+'</div>';
};
NF.syncCartControls = function(){
  var act=document.activeElement, fHost=null, role="";
  if(act && act.closest && act.closest("[data-cartctl]")){
    fHost=act.closest("[data-cartctl]");
    role=act.hasAttribute("data-atc")?"atc":act.hasAttribute("data-step-plus")?"plus":act.hasAttribute("data-step-minus")?"minus":"";
  }
  document.querySelectorAll("[data-cartctl]").forEach(function(el){
    var p=NF.byId(el.getAttribute("data-cartctl")); if(!p) return;
    var inner=NF.cartControlInner(p);
    if(el.getAttribute("data-sig")===inner) return;
    el.setAttribute("data-sig", inner); el.innerHTML=inner;
    if(el===fHost && role){
      /* keep keyboard focus on the control: Add to Cart -> plus, trash -> Add to Cart */
      var t=el.querySelector(role==="minus"?"[data-step-minus]":"[data-step-plus]")||el.querySelector("[data-atc]")||el.querySelector("[data-step-plus]");
      if(t) t.focus();
    }
  });
};
document.addEventListener("click", function(e){
  var b=e.target && e.target.closest && e.target.closest("[data-atc],[data-step-plus],[data-step-minus]");
  if(!b || !b.closest("[data-cartctl]")) return;
  /* the control sits inside clickable product cards: never let the tap open the product */
  e.preventDefault(); e.stopPropagation();
  if(b.disabled) return;
  if(b.hasAttribute("data-atc")) NF.addToCart(b.getAttribute("data-atc"), 1);
  else if(b.hasAttribute("data-step-plus")) NF.stepCart(b.getAttribute("data-step-plus"), 1);
  else NF.stepCart(b.getAttribute("data-step-minus"), -1);
}, true);
/* another tab changed the cart: refresh this page's cart views and controls */
window.addEventListener("storage", function(e){ if(e.key===P+"cart" && NF._headerReady) NF.renderCartPanel(); });

NF.homeHref = function(){ return "index.html"; };
NF.linkHeaderLogo = function(){
  document.querySelectorAll(".header .logo a, .header-area .logo a, .logo.heading-hide a").forEach(function(a){
    a.setAttribute("href", NF.homeHref());
    a.setAttribute("title", "Home");
    a.style.cursor = "pointer";
    var img=a.querySelector("img");
    if(img){ img.style.cursor = "pointer"; if(!img.getAttribute("alt")) img.setAttribute("alt", "Natural Foods"); }
  });
};

NF.initHeader = function(){
  if(NF._headerReady) return;
  NF._headerReady = true;
  var C=NF.CUSTOMER;
  NF.linkHeaderLogo();
  applyTheme();
  $(".theme-toggle-wrap, .login-theme-toggle-wrap, [data-theme-toggle]").remove();
  /* footer logo removed */
  $("footer .footer-logo").remove();
  /* bag icon becomes a shopping cart icon */
  $(".ion-bag").removeClass("ion-bag").addClass("ion-android-cart");
  /* signed-in header state, as the original's Master.js sets it */
  $(".myprofile_btn,.orders_btn,.mainsignout_btn").show(); $(".wishlist_btn,.mainsignin_btn,.admin_btn").hide();
  $("#ProductGuide_Icon").remove(); $(".ChangePassword_Btn").hide(); $("#switchuser").hide();
  /* user dropdown */
  $("#User_Icon").on("click",function(e){ e.preventDefault(); $("#LoggedInUser").text(NF.CUSTOMER.store); $(".isc-logout-dropdown").toggleClass("isc-logout-dropdown-show"); });
  $(document).on("mouseup",function(e){ var $m=$(".isc-logout-dropdown"); if(!$m.is(e.target)&&$m.has(e.target).length===0&&!$(e.target).closest("#User_Icon").length) $m.removeClass("isc-logout-dropdown-show");
    var $n=$("#noticationarea"); if($n.is(":visible")&&!$n.is(e.target)&&$n.has(e.target).length===0&&!$(e.target).closest("#shownotifications_btn").length) $n.hide(); });
  $(document).on("click",".Signout_Header_Btn a,.mainsignout_btn a",function(e){ e.preventDefault(); NF.set("auth",0); location.href="login.html"; });
  /* notifications bell removed from the buyer header */
  $(".isc-show-notification").remove();
  /* cart panel */
  NF.renderCartPanel();
  $("#AddCart_Icon, #AddCart_Icon .sidebar-trigger-cart").attr({title:"Checkout","aria-label":"Checkout"}).css("cursor","pointer");
  document.addEventListener("click", function(e){
    if(!e.target.closest("#AddCart_Icon")) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    if(!/checkout\.html$/i.test(location.pathname.split("/").pop()||"")) location.href="checkout.html";
  }, true);
  $(document).on("click","[data-cartplus],[data-cartminus]",function(e){ e.preventDefault(); var id=this.dataset.cartplus||this.dataset.cartminus, c=NF.cart(); var q=(c[id]||1)+(this.dataset.cartplus?1:-1); if(q<=0) delete c[id]; else c[id]=q; NF.setCart(c); });
  $(document).on("change","[data-cartqty]",function(){ var c=NF.cart(); var q=parseInt(this.value,10)||0; if(q<=0) delete c[this.dataset.cartqty]; else c[this.dataset.cartqty]=q; NF.setCart(c); });
  $(document).on("click","[data-cartremove]",function(){ var c=NF.cart(); delete c[this.dataset.cartremove]; NF.setCart(c); });
  $(document).on("click","#ClearAllCartitems_btn",function(){ if(!NF.cartCount()) return; NF.setCart({}); });
  $("#Checkout_btn").attr("href","checkout.html").on("click",function(e){ if(!NF.cartCount()){ e.preventDefault(); } });
  if(NF.initUx) NF.initUx();
  /* footer links do nothing on the real site either */
  $(".footer-link a").attr("href","#").on("click",function(e){ e.preventDefault(); });
};
})();
