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
function qtyStepper(p){
  var q=draftQty(p.id);
  return '<div class="nf-qty" data-draft="'+p.id+'">'+
    '<button type="button" class="nf-draft-minus" data-id="'+p.id+'" aria-label="Decrease quantity">-</button>'+
    '<input type="text" inputmode="numeric" maxlength="3" class="nf-draft-qty" data-id="'+p.id+'" value="'+q+'" aria-label="Quantity">'+
    '<button type="button" class="nf-draft-plus" data-id="'+p.id+'" aria-label="Increase quantity">+</button></div>';
}
function actions(p){
  if(!p.inStock) return '<div class="isc-pl-actions isc-pl-actions--atc-only"><button type="button" class="isc-pl-btn isc-pl-btn-disabled" disabled aria-label="Out of stock">Add to cart</button></div>';
  return '<div class="isc-pl-actions nf-pl-actions isc-pl-actions--atc-only">'+
    '<button type="button" class="isc-pl-btn Add_cart" data-id="'+p.id+'" aria-label="Add to cart">Add to cart</button></div>';
}
function priceRow(p){
  var price='<div class="isc-pl-price">$'+NF.fmt(p.price)+'</div>';
  if(!p.inStock) return price;
  return '<div class="nf-pl-price-row">'+price+qtyStepper(p)+'</div>';
}
function render(){
  var all=list(), n=all.length, rows=all, h="";
  $("#homepage_productlist").attr("class","isc-product-grid");
  $("#home_totalcount").text(n);
  rows.forEach(function(p){
    var name=NF.esc(NF.formatName(p.name)), url="product.html?productid="+p.id+"&Brand="+encodeURIComponent(p.brand)+(p.sub?"&Sub="+encodeURIComponent(p.sub):"");
    var img='<img '+NF.src(p)+' alt="'+name+'" class="isc-out-img" width="300" height="300">';
    var badge='<div class="isc-pl-badges">'+(p.inStock?'<span class="isc-stock-badge isc-stock-in">In Stock</span>':'<span class="isc-stock-badge isc-stock-out">Out of Stock</span>')+'</div>';
    h+='<article class="isc-pl-card single-product isc-sale-product isc-pl-clickable" data-prod-redirect="'+url+'" tabindex="0">'+'<div class="isc-pl-img">'+img+'</div>'+badge+'<h3 class="isc-pl-name" title="'+name+'">'+name+'</h3>'+priceRow(p)+actions(p)+'</article>';
  });
  if(!rows.length) h='<p class="isc-no-products">No products found</p>';
  $("#homepage_productlist").html(h);
  $("#pagination").hide();
}
function sidebar(){
  if(NF.fillCategoryRails) NF.fillCategoryRails();
  if(st.q) $("#searchproducts_txt").val(st.q);
}
function mobileView(){ return window.matchMedia("(max-width: 991px)").matches; }
function setDrawer(open){
  var mobile=mobileView();
  if(open){
    $("#isc-side-bar-close, #nf-cat-toggle").attr("aria-expanded","true");
    $("#isc-side-bar-open").show();
    $(".shop-product-wrapper").removeClass("isc-product-cont");
    $(".shop-sidebar").removeClass("isc-side-bar-hide").addClass("is-open");
  }else{
    $("#isc-side-bar-close, #nf-cat-toggle").attr("aria-expanded","false");
    $("#isc-side-bar-open").hide();
    $(".shop-sidebar").addClass("isc-side-bar-hide").removeClass("is-open");
    $(".shop-product-wrapper").addClass("isc-product-cont");
  }
  $("body").toggleClass("isc-sidebar-drawer-open", !!(mobile && open));
  $(".isc-sidebar-drawer-backdrop").toggleClass("is-visible", !!(mobile && open)).attr("aria-hidden", mobile && open ? "false" : "true");
}
function closeMobileNav(){
  if(!mobileView()) return;
  setDrawer(false);
}
function brandHasSubsP(brand){ var b=NF.brandById(brand); return !!(b && b.subs && b.subs.length); }
function applyNav(brand, sub){
  if(!sub && NF.openBrandSubs) NF.openBrandSubs(brand);
  var href=NF.catalogHref(brand, sub, st.q?"q="+encodeURIComponent(st.q):"");
  history.replaceState(null,"",href);
  $(".categories_lst").removeClass("active");
  st.page=1; sidebar(); render();
  var keepOpen=mobileView() && !sub && brandHasSubsP(brand);
  if(!keepOpen) closeMobileNav();
  if(NF.holdPageTop) NF.holdPageTop();
}
function onCatalog(){ return (document.documentElement.getAttribute("data-copy-page")||"")==="products"; }
NF.initProductsPage = function(){
  if(!NF.requireLogin()) return;
  if(!onCatalog() || !document.getElementById("homepage_productlist")) return;
  st.q = (new URLSearchParams(location.search).get("q")||"");
  $("#orderInfoBanner").addClass("is-visible");
  $("#searchproducts_txt").val(st.q);
  $("#slt_home_sortproducts").val(st.sort);
  sidebar(); render();
  var spl=NF.qs("splCateg"), all=NF.qs("splProd"), cur=nav();
  if(mobileView()){
    if(NF._openCatDrawerAfterNav){ NF._openCatDrawerAfterNav=false; setDrawer(true); }
    else setDrawer(false);
  }
  else if(spl||all||cur.brand!=="all"||NF.qs("CategoryId")||NF.qs("Brand")) setDrawer(true);
  $("#slt_home_sortproducts").off("change.nfProducts").on("change.nfProducts",function(){ st.sort=this.value; st.page=1; render(); });
  NF.applyProductSearch = function(q){
    if(!onCatalog()) return;
    st.q=String(q||"").trim();
    st.page=1;
    $("#searchproducts_txt").val(st.q);
    var href=NF.catalogHref(nav().brand, nav().sub, st.q?"q="+encodeURIComponent(st.q):"");
    history.replaceState(history.state||{nfSpa:1}, "", href);
    render();
    if(NF.holdPageTop) NF.holdPageTop();
  };
  if(NF._productsBound) return;
  NF._productsBound = true;
  $(document).on("nf:suggest.nfProducts",function(){ if(!onCatalog()) return; sidebar(); render(); });
  function drawerOpen(){ return $("body").hasClass("isc-sidebar-drawer-open") || $(".nf-cats, .shop-sidebar").hasClass("is-open"); }
  NF.toggleCatalogDrawer = function(){ if(!onCatalog()) return; setDrawer(!drawerOpen()); };
  $(document).on("click.nfProducts","#isc-side-bar-close",function(){ if(!onCatalog()) return; setDrawer(!drawerOpen()); });
  $(document).on("click.nfProducts","#isc-side-bar-open,.isc-sidebar-drawer-backdrop",function(){ if(!onCatalog()) return; setDrawer(false); });
  $(window).on("resize.nfProducts",function(){ if(!mobileView()){ $("body").removeClass("isc-sidebar-drawer-open"); $(".isc-sidebar-drawer-backdrop").removeClass("is-visible").attr("aria-hidden","true"); } });
  var go=function(){ NF.applyProductSearch($("#searchproducts_txt").val()); };
  $(document).on("click.nfProducts","#searchproducts_btn",function(e){ e.preventDefault(); go(); });
  $(document).on("keyup.nfProducts","#searchproducts_txt",function(e){ if(e.key==="Enter") go(); });
  $(document).on("click.nfProducts",".categories_lst",function(){ if(!onCatalog()) return; applyNav(this.dataset.brandid, this.dataset.subid||""); if(NF.syncCategoryOpen) NF.syncCategoryOpen(); });
  $(document).on("click.nfProducts",".isc-pl-card[data-prod-redirect],.isc-pl-btn-details",function(e){ if(!onCatalog()) return; if($(e.target).closest(".Add_cart,.isc-pl-actions,.nf-qty,.nf-draft-qty,.nf-pl-price-row").length&&!$(e.target).closest(".isc-pl-btn-details").length) return; if(NF.spaGo) NF.spaGo(this.dataset.prodRedirect); else location.href=this.dataset.prodRedirect; });
  $(document).on("click.nfProducts",".Add_cart",function(e){ if(!onCatalog()) return; e.stopPropagation(); var id=this.dataset.id, q=draftQty(id)||1; NF.addToCart(id, q); draft[id]=0; render(); });
  $(document).on("click.nfProducts",".nf-draft-plus,.nf-draft-minus",function(e){ if(!onCatalog()) return; e.preventDefault(); e.stopPropagation(); var id=this.dataset.id; draft[id]=Math.max(0, draftQty(id)+($(this).hasClass("nf-draft-plus")?1:-1)); $(this).siblings(".nf-draft-qty").val(draft[id]); });
  $(document).on("change.nfProducts",".nf-draft-qty",function(){ if(!onCatalog()) return; draft[this.dataset.id]=Math.max(0, parseInt(this.value,10)||0); this.value=draft[this.dataset.id]; });
  $(document).on("click.nfProducts",".nf-draft-qty,.nf-qty",function(e){ e.stopPropagation(); });
};
$(function(){ NF.initProductsPage(); });
})();
