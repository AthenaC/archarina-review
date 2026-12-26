(function(){
var NF=window.NF, st={page:1, size:999, sort:"All", q:(new URLSearchParams(location.search).get("q")||""), view:"grid"}, draft={};
var SPL={PG_New:"n",PG_BestSeller:"b",PG_OnSpecial:"s",PG_Seasonal:"z"};
function nav(){ return NF.catalogNav(); }
function list(){
  var spl=NF.qs("splCateg"), cur=nav(), q=st.q.toLowerCase();
  var a=NF.PRODUCTS.filter(function(p){
    if(spl&&SPL[spl]&&p.flags.indexOf(SPL[spl])<0) return false;
    if(!spl&&cur.brand&&cur.brand!=="all"&&p.brand!==cur.brand) return false;
    if(!spl&&cur.sub&&p.sub!==cur.sub) return false;
    if(q&&(p.name+" "+p.code).toLowerCase().indexOf(q)<0) return false;
    return true; });
  var s=st.sort||"All";
  if(s==="All" || s==="Featured" || s==="Default"){
    var tier=function(p){ return p.brand==="sunshine"?0:p.brand==="sunrise"?1:2; };
    a.sort(function(x,y){
      var d=tier(x)-tier(y); if(d) return d;
      d=(x.num||0)-(y.num||0); if(d) return d;
      return (x.position||0)-(y.position||0);
    });
    return a;
  }
  var desc=/ desc$/.test(s), k=s.replace(/ desc$/,"");
  var key={Name:function(p){return NF.formatName(p.name).replace(/^#+\d+\s*/,"").toLowerCase();},Price:function(p){return p.price;}}[k] || function(p){return NF.formatName(p.name).replace(/^#+\d+\s*/,"").toLowerCase();};
  a.sort(function(x,y){ var u=key(x),v=key(y); return (u<v?-1:u>v?1:0)*(desc?-1:1); });
  return a;
}
function draftQty(id){ return Math.max(0, parseInt(draft[id],10)||0); }
function actions(p){
  if(!p.inStock) return '<div class="isc-pl-actions isc-pl-actions--atc-only"><button type="button" class="isc-pl-btn isc-pl-btn-disabled" disabled aria-label="Out of stock">Add to cart</button></div>';
  var q=draftQty(p.id);
  return '<div class="isc-pl-actions nf-pl-actions"><div class="nf-qty" data-draft="'+p.id+'">'+
    '<button type="button" class="nf-draft-minus" data-id="'+p.id+'" aria-label="Decrease quantity">-</button>'+
    '<input type="text" inputmode="numeric" maxlength="3" class="nf-draft-qty" data-id="'+p.id+'" value="'+q+'" aria-label="Quantity">'+
    '<button type="button" class="nf-draft-plus" data-id="'+p.id+'" aria-label="Increase quantity">+</button></div>'+
    '<button type="button" class="isc-pl-btn Add_cart" data-id="'+p.id+'" aria-label="Add to cart">Add to cart</button></div>';
}
function render(){
  var all=list(), n=all.length, rows=all, h="";
  $("#homepage_productlist").attr("class","isc-product-grid");
  $("#home_totalcount").text(n);
  rows.forEach(function(p){
    var name=NF.esc(NF.formatName(p.name)), url="product.html?productid="+p.id+"&Brand="+encodeURIComponent(p.brand)+(p.sub?"&Sub="+encodeURIComponent(p.sub):"");
    var img='<img '+NF.src(p)+' alt="'+name+'" class="isc-out-img" width="300" height="300">';
    var badge='<div class="isc-pl-badges">'+(p.inStock?'<span class="isc-stock-badge isc-stock-in">In Stock</span>':'<span class="isc-stock-badge isc-stock-out">Out of Stock</span>')+'</div>';
    var price='<div class="isc-pl-price">$'+NF.fmt(p.price)+'</div>';
    h+='<article class="isc-pl-card single-product isc-sale-product isc-pl-clickable" data-prod-redirect="'+url+'" tabindex="0">'+'<div class="isc-pl-img">'+img+'</div>'+badge+'<h3 class="isc-pl-name" title="'+name+'">'+name+'</h3>'+price+actions(p)+'</article>';
  });
  if(!rows.length) h='<p class="isc-no-products">No products found</p>';
  $("#homepage_productlist").html(h);
  $("#pagination").hide();
}
function catLabel(x, active, extra){
  return '<label class="isc-s1-tab-label isc-var-ttl isc-tab-bg categories_lst'+(active?' active':'')+(extra||'')+'" title="'+NF.esc(x.name)+'" data-brandid="'+x.id+'"'+(x.sub?' data-subid="'+x.sub+'"':'')+'>'+(x.img?'<img class="cat-thumb" src="'+x.img+'"'+(x.fallback?' onerror="this.onerror=null;this.src=\''+x.fallback+'\'"':'')+' alt="" />':'')+'<span class="cat-name">'+NF.esc(x.name)+'</span></label>';
}
function specialCats(){
  var spl=NF.qs("splCateg"), all=NF.qs("splProd"), cur=nav();
  var items=[["All","fa-th","All Products","products.html?splProd=All"],["PG_New","fa-gift","New Products","products.html?splCateg=PG_New"],["PG_BestSeller","fa-star","Best Sellers","products.html?splCateg=PG_BestSeller"],["PG_OnSpecial","fa-usd","On Special","products.html?splCateg=PG_OnSpecial"],["PG_Seasonal","fa-globe","Seasonal","products.html?splCateg=PG_Seasonal"]];
  var s=""; items.forEach(function(x){
    s+='<li data-splcat="'+x[0]+'"><a class="special-category-link" href="'+x[3]+'"><i class="fa '+x[1]+' category-icon"></i><span>'+x[2]+"</span></a></li>";
  });
  $("#category-list").html(s);
  var curSpl=spl||((all||(!spl&&cur.brand==="all"))?"All":"");
  if(curSpl) $('#category-list li[data-splcat="'+curSpl+'"]').addClass("active");
}
function sidebar(){
  var spl=NF.qs("splCateg"), cur=nav();
  specialCats();
  var c=""; NF.CATEGORIES.forEach(function(x){
    var on=!spl && cur.brand===x.id;
    c+=catLabel(x, on && !(x.id==="sunshine"&&cur.sub), on && x.id==="sunshine" && cur.sub ? " is-parent" : "");
    if(x.id==="sunshine" && cur.brand==="sunshine" && x.subs){
      c+='<div class="nf-side-subs" role="group" aria-label="Sunshine Farms subcategories">';
      x.subs.forEach(function(sub){ c+=catLabel({id:"sunshine", name:sub.name, sub:sub.id}, cur.sub===sub.id, " nf-side-sub"); });
      c+="</div>";
    }
  });
  $("#homepage_categories").html(c);
}
function mobileView(){ return window.matchMedia("(max-width: 991px)").matches; }
function setDrawer(open){
  var mobile=mobileView();
  if(open){
    $("#isc-side-bar-close").attr("aria-expanded","true");
    $("#isc-side-bar-open").show();
    $(".shop-product-wrapper").removeClass("isc-product-cont");
    $(".shop-sidebar").removeClass("isc-side-bar-hide");
  }else{
    $("#isc-side-bar-close").attr("aria-expanded","false");
    $("#isc-side-bar-open").hide();
    $(".shop-sidebar").addClass("isc-side-bar-hide");
    $(".shop-product-wrapper").addClass("isc-product-cont");
  }
  $("body").toggleClass("isc-sidebar-drawer-open", !!(mobile && open));
  $(".isc-sidebar-drawer-backdrop").toggleClass("is-visible", !!(mobile && open)).attr("aria-hidden", mobile && open ? "false" : "true");
}
function closeMobileNav(){
  if(!mobileView()) return;
  setDrawer(false);
}
function applyNav(brand, sub){
  var href=NF.catalogHref(brand, sub, st.q?"q="+encodeURIComponent(st.q):"");
  history.replaceState(null,"",href);
  $(".categories_lst").removeClass("active");
  st.page=1; sidebar(); render(); closeMobileNav();
}
$(function(){
  if(!NF.requireLogin()) return;
  $("#orderInfoBanner").addClass("is-visible");
  $("#searchproducts_txt").val(st.q);
  $("#slt_home_sortproducts").val(st.sort);
  sidebar(); render();
  $(document).on("nf:suggest",function(){ sidebar(); render(); });
  /* sidebar open/close: hamburger toggles the Categories drawer on phone/tablet */
  function drawerOpen(){ return !$(".shop-sidebar").hasClass("isc-side-bar-hide"); }
  $(document).on("click","#isc-side-bar-close",function(){ setDrawer(!drawerOpen()); });
  $(document).on("click","#isc-side-bar-open,.isc-sidebar-drawer-backdrop",function(){ setDrawer(false); });
  $(window).on("resize",function(){ if(!mobileView()){ $("body").removeClass("isc-sidebar-drawer-open"); $(".isc-sidebar-drawer-backdrop").removeClass("is-visible").attr("aria-hidden","true"); } });
  var spl=NF.qs("splCateg"), all=NF.qs("splProd"), cur=nav();
  /* the live page tries to mark the current special category but runs before the list exists, so nothing is highlighted */
  if(mobileView()) setDrawer(false);
  else if(spl||all||cur.brand!=="all"||NF.qs("CategoryId")||NF.qs("Brand")) setDrawer(true);
  $("#slt_home_sortproducts").on("change",function(){ st.sort=this.value; st.page=1; render(); });
  var go=function(){ st.q=$("#searchproducts_txt").val().trim(); st.page=1; render(); };
  $("#searchproducts_btn").on("click",go); $("#searchproducts_txt").on("keyup",function(e){ if(e.key==="Enter") go(); });
  $(document).on("click",".categories_lst",function(){ applyNav(this.dataset.brandid, this.dataset.subid||""); });
  $(document).on("click",".isc-pl-card[data-prod-redirect],.isc-pl-btn-details",function(e){ if($(e.target).closest(".Add_cart,.isc-pl-actions,.nf-qty,.nf-draft-qty").length&&!$(e.target).closest(".isc-pl-btn-details").length) return; location.href=this.dataset.prodRedirect; });
  $(document).on("click",".Add_cart",function(e){ e.stopPropagation(); var id=this.dataset.id, q=draftQty(id)||1; NF.addToCart(id, q); draft[id]=0; render(); });
  $(document).on("click",".nf-draft-plus,.nf-draft-minus",function(e){ e.preventDefault(); e.stopPropagation(); var id=this.dataset.id; draft[id]=Math.max(0, draftQty(id)+($(this).hasClass("nf-draft-plus")?1:-1)); $(this).siblings(".nf-draft-qty").val(draft[id]); });
  $(document).on("change",".nf-draft-qty",function(){ draft[this.dataset.id]=Math.max(0, parseInt(this.value,10)||0); this.value=draft[this.dataset.id]; });
  $(document).on("click",".nf-draft-qty,.nf-qty",function(e){ e.stopPropagation(); });
});
})();
