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

/* the original's formatProductName(): "#101 Sunshine JB White Foam" */
NF.formatName = function(name){
  var d=String(name||"").trim().replace(/\s+/g," "), pre="", m=d.match(/^(#+\s*\d+)\s+(.*)$/i);
  if(m){ pre=m[1].replace(/\s+/g,"")+" "; d=m[2]||""; }
  return pre + d.split(" ").map(function(w){ if(!w) return w; if(/^[A-Za-z]{2,3}$/.test(w)) return w.toUpperCase(); return w.charAt(0).toUpperCase()+w.slice(1).toLowerCase(); }).join(" ");
};
/* API-style name casing used on the wishlist ("Sunshine Jb White Foam") */
NF.apiCase = function(n){ return n.replace(/\b([A-Za-z])([A-Za-z]+)\b/g,function(m,a,b){ return a.toUpperCase()+b.toLowerCase(); }); };

/* drawn carton fallback when a hotlinked photo can't load */
NF.fallback = function(p){
  var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#fff"/><rect x="40" y="120" width="220" height="80" rx="12" fill="#f1efe9" stroke="#c9c4b8"/><rect x="50" y="95" width="200" height="55" rx="10" fill="#fff" stroke="#cfcfcf"/><rect x="62" y="104" width="60" height="36" rx="5" fill="#2e8b57"/><text x="190" y="122" font-size="14" fill="#333" text-anchor="middle" font-family="Arial" font-weight="bold">#'+p.num+'</text><text x="190" y="138" font-size="9" fill="#2e8b57" text-anchor="middle" font-family="Arial">photo unavailable</text></svg>';
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
};
NF.src = function(p){ return 'src="'+NF.esc(p.photo||NF.fallback(p))+'" data-pid="'+p.id+'" referrerpolicy="no-referrer"'; };
document.addEventListener("error",function(e){ var t=e.target; if(!t||t.tagName!=="IMG"||!t.dataset.pid||t.dataset.fb) return; var p=NF.byId(t.dataset.pid); if(!p) return; t.dataset.fb="1"; t.src=NF.fallback(p); },true);

/* state */
/* seeded4: the live account's data (earlier copies used sample data and other product ids, so it is replaced once) */
if(!NF.get("seeded4")){ NF.set("wish",NF.SEED_WISH.slice()); NF.set("cart",{}); NF.set("orders",NF.SEED_ORDERS); NF.set("seeded4",1); try{ localStorage.removeItem("nfcopy:seeded3"); }catch(e){} }
if(!NF.get("seeded5")){ NF.set("orders",NF.SEED_ORDERS); NF.set("seeded5",1); }
NF.cart = function(){ return NF.get("cart",{}); };
NF.setCart = function(c){ NF.set("cart",c); NF.renderCartPanel(); };
NF.cartCount = function(){ var c=NF.cart(),n=0; for(var k in c) n+=c[k]; return n; };
NF.wish = function(){ return NF.get("wish",[]); };
NF.inWish = function(id){ return NF.wish().indexOf(String(id))>=0; };
NF.toggleWish = function(id){ id=String(id); var w=NF.wish(),i=w.indexOf(id); if(i>=0) w.splice(i,1); else w.push(id); NF.set("wish",w); return i<0; };
NF.orders = function(){ return NF.get("orders",[]); };
NF.addToCart = function(id,q){ var c=NF.cart(); c[id]=(c[id]||0)+(q||1); NF.setCart(c); NF.toast("success","Product added to cart","Success"); };
NF.addManyToCart = function(items){
  var c=NF.cart(), n=0;
  (items||[]).forEach(function(it){ var q=Math.max(0,parseInt(it.qty,10)||0); if(!q) return; c[it.id]=(c[it.id]||0)+q; n+=q; });
  if(!n){ NF.toast("error","Enter a quantity for at least one item.","Cart"); return 0; }
  NF.setCart(c); NF.toast("success", n+" item"+(n===1?"":"s")+" added to cart","Success");
  return n;
};
NF.replaceCart = function(lines){
  var c={};
  (lines||[]).forEach(function(l){ var id=String(l[0]||l.id), q=Math.max(0,parseInt(l[1]||l.qty,10)||0); if(q) c[id]=q; });
  NF.setCart(c);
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

/* toastr-style toasts (uses the original toastr.css) */
NF.toast = function(type,msg,title){
  var c=document.getElementById("toast-container");
  if(!c){ c=document.createElement("div"); c.id="toast-container"; c.className="toast-top-right"; document.body.appendChild(c); }
  var t=document.createElement("div"); t.className="toast toast-"+(type||"info"); t.setAttribute("aria-live","polite");
  t.innerHTML='<button type="button" class="toast-close-button" role="button">&times;</button>'+(title?'<div class="toast-title">'+NF.esc(title)+'</div>':'')+'<div class="toast-message">'+NF.esc(msg)+'</div>';
  t.style.opacity="0.9"; c.appendChild(t);
  var kill=function(){ if(t.parentNode) t.parentNode.removeChild(t); };
  t.querySelector("button").onclick=kill; setTimeout(kill,2000);
};

NF.fmtDate = function(d){ d=new Date(d); return ("0"+(d.getMonth()+1)).slice(-2)+"/"+("0"+d.getDate()).slice(-2)+"/"+d.getFullYear(); };
NF.fmtTrack = function(s){ var d=new Date(s), days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var h=d.getHours(), m=("0"+d.getMinutes()).slice(-2), ap=h>=12?"Pm":"Am"; h=h%12||12;
  return days[d.getDay()]+" "+NF.fmtDate(d)+" At "+("0"+h).slice(-2)+":"+m+" "+ap; };

NF.requireLogin = function(){ if(!NF.get("auth")){ location.replace("login.html"); return false; } return true; };

/* ---------- header ---------- */
function applyTheme(t){ document.documentElement.setAttribute("data-theme",t); try{localStorage.setItem("site-theme",t);}catch(e){}
  var label=t==="dark"?"Switch to light theme":"Switch to dark theme";
  $("[data-theme-toggle]").attr({title:label,"aria-label":label,"aria-pressed":t==="dark"?"true":"false"}); }

NF.renderCartPanel = function(){
  var c=NF.cart(), ids=Object.keys(c), html="", price=0, qty=0;
  ids.forEach(function(id){ var p=NF.byId(id); if(!p) return; var q=c[id]; price+=p.price*q; qty+=q; var w=NF.inWish(id);
    html+='<div class="isc-cart-modal-whole" data-div="'+id+'"><div class="isc-cart-modal-left"><img '+NF.src(p)+' class="cart-img" /></div>'+
      '<div class="isc-cart-modal-right"><h4>'+NF.esc(NF.formatName(p.name))+'</h4><div class="quantity isc-quantity">'+
      '<a href="#" class="quantity__minus minus" data-cartminus="'+id+'"><span>-</span></a>'+
      '<input name="quantity" maxlength="3" type="text" class="quantity__input input" data-cartqty="'+id+'" value="'+q+'">'+
      '<a href="#" class="quantity__plus plus" data-cartplus="'+id+'"><span>+</span></a></div></div>'+
      '<div class="isc-cart-modal-last"><div class="isc-heart-icon Addcart_Wishlist"><a href="#" class="link '+(w?'red':'')+'" '+(w?'style="color:red"':'')+' data-cartwish="'+id+'" title="Wishlist"><i class="fa fa-heart"></i></a></div>'+
      '<button type="button" class="close isc-cart-close" data-cartremove="'+id+'" aria-label="Close"><span aria-hidden="true" title="Remove">&times;</span></button><br/>'+
      '<h5 class="price">$'+NF.fmt(q*p.price)+'</h5></div></div>'; });
  if(!html) html='<p>Your Cart is Empty!</p>';
  $("#Lst_Cartitems").html(html);
  $("#Cart_count").text(qty); $("#AddCart_Total_Items").text(qty);
  $("#AddCart_Total_Price").text("$ "+(qty?NF.fmt(price):"0"));
  if(NF.renderCartSide) NF.renderCartSide();
  $(document).trigger("nf:cart");
};

NF.initHeader = function(){
  var C=NF.CUSTOMER;
  applyTheme(document.documentElement.getAttribute("data-theme")==="dark"?"dark":"light");
  $(document).on("click","[data-theme-toggle]",function(e){ e.preventDefault(); e.stopPropagation();
    var r=document.documentElement; r.classList.add("theme-animating"); setTimeout(function(){r.classList.remove("theme-animating");},280);
    applyTheme(r.getAttribute("data-theme")==="dark"?"light":"dark"); });
  /* signed-in header state, as the original's Master.js sets it */
  $(".myprofile_btn,.orders_btn,.mainsignout_btn,.wishlist_btn").show(); $(".mainsignin_btn,.admin_btn").hide();
  $("#ProductGuide_Icon").hide(); $(".ChangePassword_Btn").hide(); $("#switchuser").hide();
  /* user dropdown */
  $("#User_Icon").on("click",function(e){ e.preventDefault(); $("#LoggedInUser").text(NF.CUSTOMER.store); $(".isc-logout-dropdown").toggleClass("isc-logout-dropdown-show"); });
  $(document).on("mouseup",function(e){ var $m=$(".isc-logout-dropdown"); if(!$m.is(e.target)&&$m.has(e.target).length===0&&!$(e.target).closest("#User_Icon").length) $m.removeClass("isc-logout-dropdown-show");
    var $n=$("#noticationarea"); if($n.is(":visible")&&!$n.is(e.target)&&$n.has(e.target).length===0&&!$(e.target).closest("#shownotifications_btn").length) $n.hide(); });
  $(document).on("click",".Signout_Header_Btn a,.mainsignout_btn a",function(e){ e.preventDefault(); NF.set("auth",0); location.href="login.html"; });
  /* notifications */
  $("#notifications_list").html("No data found");
  $(document).on("click","#shownotifications_btn",function(){ $("#noticationarea").show(); });
  $(document).on("click","#clearnotifications_btn",function(){ $("#noticationarea").hide(); });
  /* cart panel */
  NF.renderCartPanel();
  $(document).on("click","[data-cartplus],[data-cartminus]",function(e){ e.preventDefault(); var id=this.dataset.cartplus||this.dataset.cartminus, c=NF.cart(); var q=(c[id]||1)+(this.dataset.cartplus?1:-1); if(q<=0) delete c[id]; else c[id]=q; NF.setCart(c); });
  $(document).on("change","[data-cartqty]",function(){ var c=NF.cart(); var q=parseInt(this.value,10)||0; if(q<=0) delete c[this.dataset.cartqty]; else c[this.dataset.cartqty]=q; NF.setCart(c); });
  $(document).on("click","[data-cartremove]",function(){ var c=NF.cart(); delete c[this.dataset.cartremove]; NF.setCart(c); NF.toast("success","Product removed from cart","Success"); });
  $(document).on("click","[data-cartwish]",function(e){ e.preventDefault(); NF.toggleWish(this.dataset.cartwish); NF.renderCartPanel(); });
  $(document).on("click","#ClearAllCartitems_btn",function(){ if(!NF.cartCount()){ NF.toast("error","Your Cart is Empty!","Error"); return; } NF.setCart({}); });
  $("#Checkout_btn").attr("href","checkout.html").on("click",function(e){ if(!NF.cartCount()){ e.preventDefault(); NF.toast("error","Your Cart is Empty!","Error"); } });
  if(NF.initUx) NF.initUx();
  /* scanner: the device picker only shows once a camera is found */
  $(".camera-dropdown-area").hide();
  $(document).on("click","#scanproduct",function(){ $("#scaninfo").text("Camera scanning is turned off in this review copy."); });
  /* footer links do nothing on the real site either */
  $(".footer-link a").attr("href","#").on("click",function(e){ e.preventDefault(); });
};
})();
