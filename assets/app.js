/* Offline clickable copy. Everything stays in this browser (localStorage). Nothing is sent anywhere. */
(function(){
var NF = window.NF;
var P = "nfcopy:";
NF.get = function(k, d){ try{ var v = localStorage.getItem(P+k); return v==null ? d : JSON.parse(v); }catch(e){ return d; } };
NF.set = function(k, v){ localStorage.setItem(P+k, JSON.stringify(v)); };
NF.esc = function(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); };
NF.money = function(n){ return "$" + Number(n).toFixed(2); };
NF.byId = function(id){ for(var i=0;i<NF.PRODUCTS.length;i++) if(NF.PRODUCTS[i].id===String(id)) return NF.PRODUCTS[i]; return null; };
NF.qs = function(k){ return new URLSearchParams(location.search).get(k); };

var I = {
  scan:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3M7 8v8M10 8v8M13 8v8M16 8v8"/></svg>',
  bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/></svg>',
  bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6z"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  grid:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h5v5H3zM9.5 3h5v5h-5zM16 3h5v5h-5zM3 9.5h5v5H3zM9.5 9.5h5v5h-5zM16 9.5h5v5h-5zM3 16h5v5H3zM9.5 16h5v5h-5zM16 16h5v5h-5z"/></svg>',
  gift:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9h18v4H3zM5 13h14v8H5zM11 9h2v12h-2zM12 9C9 9 7 4 10 4c2 0 2 5 2 5s0-5 2-5c3 0 1 5-2 5z"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z"/></svg>',
  dollar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 2v20M17 6H10a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6H6"/></svg>',
  globe:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M6 8c3 0 3 3 5 3s1 4-1 5-2 3-2 3M14 3c0 3 3 3 4 5s-2 4 0 6 3 0 3 0" stroke="#fff" stroke-width="1.6" fill="none"/></svg>',
  redo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M20 12a8 8 0 1 1-3-6.2M20 4v5h-5"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/></svg>',
  truck:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 5h12v10H2zM14 8h4l4 4v3h-8z"/><circle cx="6" cy="17" r="2"/><circle cx="18" cy="17" r="2"/></svg>',
  filter:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 4h18l-7 8v6l-4 2v-8z"/></svg>',
  pin:'<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  phone:'<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
  mail:'<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 5h18v14H3zM3 6l9 7 9-7"/></svg>',
  box:'<svg viewBox="0 0 24 24" width="22" fill="currentColor"><path d="M12 2l9 5v10l-9 5-9-5V7zm0 2.2L5.5 7.8 12 11.4l6.5-3.6zM4.5 9.3v6.9l6.8 3.8v-6.9z"/></svg>'
};
NF.ICON = I;

/* carton illustrations (drawn, not copied product photos) */
var LOOK = {white:["#f4f6f8","#22a34a"],pink:["#f7c7d3","#d64f7b"],yellow:["#f7ee9b","#c9a400"],teal:["#a9e6ea","#1f9aa5"],
  tan:["#e9dcc0","#9b7a3c"],gold:["#f5c542","#c23b22"],green:["#d9ecd2","#2e7d32"],pulp:["#cdbfa6","#6b5a3b"],blue:["#d7e7f4","#3a6ea5"]};
NF.img = function(p){
  var s;
  if(p.look==="flatw"||p.look==="flatb"||p.look==="quail"||p.look==="duck"){
    var egg = p.look==="flatw"?"#fbfbfb":p.look==="flatb"?"#d9b38c":p.look==="quail"?"#e8dcc8":"#eef2ec";
    var c=""; for(var y=0;y<4;y++) for(var x=0;x<6;x++){
      c+='<ellipse cx="'+(22+x*19)+'" cy="'+(22+y*17)+'" rx="8" ry="7" fill="'+egg+'" stroke="#999" stroke-width=".6"/>';
      if(p.look==="quail") c+='<circle cx="'+(20+x*19)+'" cy="'+(20+y*17)+'" r="2" fill="#6b4f2a"/>';
    }
    s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 90"><rect x="6" y="8" width="128" height="76" rx="6" fill="#cfcfcf"/>'+c+'</svg>';
  } else {
    var L = LOOK[p.look]||LOOK.white;
    s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 90"><rect x="6" y="30" width="128" height="44" rx="8" fill="'+L[0]+'" stroke="#bbb"/>'+
      '<rect x="10" y="16" width="120" height="34" rx="6" fill="#fff" stroke="#ccc"/>'+
      '<rect x="16" y="20" width="40" height="22" rx="3" fill="'+L[1]+'"/><text x="36" y="34" font-size="7" fill="#fff" text-anchor="middle" font-family="Arial">SAMPLE</text>'+
      '<text x="94" y="30" font-size="7.5" fill="#333" text-anchor="middle" font-family="Arial" font-weight="bold">#'+p.num+'</text>'+
      '<text x="94" y="41" font-size="6" fill="'+L[1]+'" text-anchor="middle" font-family="Arial">One Dozen Eggs</text></svg>';
  }
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
};

/* real product photo (hotlinked from the vendor's image server), with the drawn carton as fallback if it fails to load */
NF.pimg = function(p){ return 'src="'+NF.esc(p.photo||NF.img(p))+'" data-pid="'+p.id+'" loading="lazy" referrerpolicy="no-referrer"'; };
document.addEventListener("error",function(e){
  var t=e.target; if(!t||t.tagName!=="IMG"||!t.dataset.pid||t.dataset.fb) return;
  var p=NF.byId(t.dataset.pid); if(!p) return; t.dataset.fb="1"; t.src=NF.img(p);
}, true);
/* state */
if(!NF.get("seeded2")){ NF.set("wish",["101","102","201"]); NF.set("cart",{}); NF.set("orders",NF.SEED_ORDERS); NF.set("seeded2",1); }
NF.cart = function(){ return NF.get("cart",{}); };
NF.cartCount = function(){ var c=NF.cart(),n=0; for(var k in c) n+=c[k]; return n; };
NF.addToCart = function(id, q){ var c=NF.cart(); c[id]=(c[id]||0)+(q||1); NF.set("cart",c); NF.refreshBadge(); NF.toast("Added to cart (local copy only)"); };
NF.wish = function(){ return NF.get("wish",[]); };
NF.toggleWish = function(id){ var w=NF.wish(),i=w.indexOf(id); if(i>=0) w.splice(i,1); else w.push(id); NF.set("wish",w); return i<0; };
NF.orders = function(){ return NF.get("orders",[]); };

NF.toast = function(msg){ var t=document.createElement("div"); t.className="toast"; t.textContent=msg; document.body.appendChild(t); setTimeout(function(){t.remove();},2200); };
NF.modal = function(title, html){
  var b=document.createElement("div"); b.className="modal-back";
  b.innerHTML='<div class="modal" role="dialog"><div class="mh"><span>'+title+'</span><button aria-label="Close">&times;</button></div><div class="mb">'+html+'</div></div>';
  b.addEventListener("click",function(e){ if(e.target===b||e.target.closest(".mh button")||e.target.closest("[data-close]")) b.remove(); });
  document.body.appendChild(b); return b;
};

/* delivery date per the posted rule: 2:30 PM cutoff for next day; Monday needs Friday 2:30 PM; no Sunday delivery */
NF.nextDelivery = function(now){
  now = now || new Date();
  var d = new Date(now), cut = new Date(now); cut.setHours(14,30,0,0);
  var day = now.getDay(), add;
  if(day===6||day===0) add = day===6?3:2;           /* Sat/Sun -> Tuesday */
  else if(day===5) add = now<cut?1:4;               /* Fri -> Sat, or Tue after cutoff */
  else add = now<cut?1:2;
  d.setDate(d.getDate()+add); d.setHours(0,0,0,0);
  return {date:d, cutoff:cut, beforeCutoff: now<cut && day!==6 && day!==0};
};
NF.fmtDate = function(d){ d=new Date(d); return ("0"+(d.getMonth()+1)).slice(-2)+"/"+("0"+d.getDate()).slice(-2)+"/"+d.getFullYear(); };
NF.fmtStamp = function(s){ var d=new Date(s); var days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var h=d.getHours(),m=("0"+d.getMinutes()).slice(-2),ap=h>=12?"Pm":"Am"; h=h%12||12;
  return days[d.getDay()]+" "+NF.fmtDate(d)+" At "+("0"+h).slice(-2)+":"+m+" "+ap; };

/* header / footer / menu */
NF.chrome = function(opts){
  opts = opts || {};
  var page = document.body.dataset.page;
  var hdr = document.getElementById("hdr");
  if(hdr){
    if(opts.loginHeader){
      hdr.innerHTML='<header class="hdr"><a class="logo" href="login.html"><img src="assets/logo.png" alt="Natural Foods"></a><nav class="main"></nav><div class="icons"><button id="darkBtn" title="Dark mode">'+I.moon+'</button></div></header>';
    } else {
      var nav=[["products.html","PRODUCTS","catalog"],["contact.html","CONTACT US","contact"],["wishlist.html","WISHLIST","wishlist"]];
      hdr.innerHTML='<header class="hdr"><a class="logo" href="products.html"><img src="assets/logo.png" alt="Natural Foods"></a><nav class="main">'+
        nav.map(function(n){return '<a href="'+n[0]+'"'+(n[2]===page?' class="active"':'')+'>'+n[1]+'</a>';}).join("")+'</nav>'+
        '<div class="icons"><button title="Barcode scanner (not wired up on the real site either)" id="scanBtn" style="color:#aaa">'+I.scan+'</button>'+
        '<button title="Notifications" id="bellBtn">'+I.bell+'</button>'+
        (page==="cart"?'':'<a href="cart.html" title="Cart">'+I.bag+'<span class="badge" id="cartBadge">0</span></a>')+
        '<a href="account.html" title="Account">'+I.user+'</a><button id="darkBtn" title="Dark mode">'+I.moon+'</button>'+
        '<button id="menuBtn" title="Menu">'+I.menu+'</button></div></header>'+
        (opts.title?'<div class="titlebar">'+opts.title+'</div>':'');
      var m=document.createElement("div");
      m.innerHTML='<aside class="menu" id="menu"><button class="close" aria-label="Close menu">&times;</button><h4>Menu</h4>'+
        '<a href="home.html">Home</a><a href="about.html">About</a><a href="products.html">Products</a>'+
        '<a href="discount.html">Discount</a><a href="#" data-bug="customers-menu">Customers</a><a href="orders.html">Orders</a>'+
        '<a href="wishlist.html">Wishlist</a><a href="contact.html">Contact Us</a><a href="account.html">Account</a>'+
        '<a href="login.html" data-bug="signin-shown">Sign In</a><a href="login.html?signout=1">Sign Out</a>'+
        '<a href="review.html" style="color:#f08c00">Review summary (copy only)</a></aside><div class="menu-back" id="menuBack"></div>';
      document.body.appendChild(m);
      var menu=document.getElementById("menu"),back=document.getElementById("menuBack");
      function close(){menu.classList.remove("open");back.classList.remove("open");}
      document.getElementById("menuBtn").onclick=function(){menu.classList.add("open");back.classList.add("open");};
      back.onclick=close; menu.querySelector(".close").onclick=close;
      menu.querySelector('[data-bug="customers-menu"]').addEventListener("click",function(e){e.preventDefault();close();NF.toast("On the real site, Customers links to '#' and does nothing.");});
      document.getElementById("bellBtn").onclick=function(){NF.toast("No notifications (the real bell shows nothing either).");};
      document.getElementById("scanBtn").onclick=function(){NF.toast("Scanner icon: no action on the real site.");};
    }
    var dk=document.getElementById("darkBtn");
    if(NF.get("dark")) document.body.classList.add("dark");
    dk.onclick=function(){ document.body.classList.toggle("dark"); NF.set("dark",document.body.classList.contains("dark")); };
  }
  var ftr=document.getElementById("ftr");
  if(ftr) ftr.innerHTML='<footer class="ftr"><div class="links"><a href="#" data-bug="terms">Terms Of Service</a><a href="#" data-bug="privacy">Privacy Note</a></div>'+
    '<div class="mid"><img src="assets/logo.png" alt="">Copyright &copy; '+NF.COMPANY.name+' All rights reserved.</div>'+
    '<div class="right"><b>PHONE :</b> '+NF.COMPANY.phone+'<br><b>EMAIL :</b> '+NF.COMPANY.email+'</div></footer>';
  document.querySelectorAll('.ftr [data-bug]').forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();NF.toast("On the real site this link goes nowhere.");});});
  NF.refreshBadge();
};
NF.refreshBadge = function(){ var b=document.getElementById("cartBadge"); if(b) b.textContent=NF.cartCount(); };
NF.requireLogin = function(){ if(!NF.get("auth")){ location.replace("login.html"); return false; } return true; };

/* product card (catalog + related) */
NF.card = function(p){
  var w = NF.wish().indexOf(p.id)>=0;
  return '<div class="card"><button class="heart'+(w?' on':'')+'" data-wish="'+p.id+'" title="Wishlist">'+(w?'&#9829;':'&#9825;')+'</button>'+
    '<a class="img" href="product.html?id='+p.id+'"><img '+NF.pimg(p)+' alt=""></a>'+
    '<span class="stock '+(p.inStock?'in">In Stock':'out">Out of Stock')+'</span>'+
    '<a class="nm" href="product.html?id='+p.id+'">'+NF.esc(p.name)+'</a><div class="pr">'+NF.money(p.price)+'</div>'+
    '<button class="btn-dark" data-add="'+p.id+'"'+(p.inStock?'':' disabled')+'>ADD TO CART</button></div>';
};
NF.bindCards = function(root){
  root.addEventListener("click",function(e){
    var h=e.target.closest("[data-wish]"); if(h){ var on=NF.toggleWish(h.dataset.wish); h.classList.toggle("on",on); h.innerHTML=on?'&#9829;':'&#9825;'; NF.toast(on?"Added to wishlist":"Removed from wishlist"); return; }
    var a=e.target.closest("[data-add]"); if(a&&!a.disabled){ NF.addToCart(a.dataset.add,1); }
  });
};
NF.sidebar = function(active){
  return '<aside class="side"><form class="search" action="products.html"><input name="q" placeholder="Search Products..." value="'+NF.esc(NF.qs("q")||"")+'"><button title="Search">&#128269;</button></form>'+
    '<h3>Special Categories</h3>'+NF.SPECIALS.map(function(s){return '<a class="sp'+(active==="s:"+s.id?' active':'')+'" href="products.html'+(s.id==="all"?'':'?special='+s.id)+'">'+I[s.icon]+s.name+'</a>';}).join("")+
    '<h3 style="margin-top:22px">Categories</h3>'+NF.CATEGORIES.map(function(c){return '<a class="cat'+(active==="c:"+c.id?' active':'')+'" href="products.html?cat='+c.id+'">'+(c.img?'<img src="'+c.img+'" alt="">':'')+c.name+'</a>';}).join("")+'</aside>';
};
})();
