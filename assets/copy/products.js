(function(){
var NF=window.NF, st={page:1, size:50, sort:"productNum", q:(new URLSearchParams(location.search).get("q")||""), view:"grid"}, draft={};
try{ st.view=localStorage.getItem("productListingView")==="table"?"table":"grid"; }catch(e){}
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
  var s=st.sort, desc=/ desc$/.test(s), k=s.replace(/ desc$/,"");
  var key={productNum:function(p){return p.position;},Name:function(p){return p.name.toLowerCase();},Price:function(p){return p.price;},Category:function(p){return NF.categorySortKey(p);}}[k];
  a.sort(function(x,y){ var u=key(x),v=key(y); return (u<v?-1:u>v?1:0)*(desc?-1:1); });
  return a;
}
function draftQty(id){ return Math.max(0, parseInt(draft[id],10)||0); }
function draftCount(){ var n=0; Object.keys(draft).forEach(function(id){ if(draftQty(id)>0) n++; }); return n; }
function syncAddAll(){
  var n=draftCount(), bar=$("#nfAddAllBar");
  if(!bar.length){
    bar=$('<div class="nf-addall-bar" id="nfAddAllBar"><div><strong id="nfAddAllCount">0</strong> items ready to add</div><button type="button" class="nf-btn nf-btn-primary" id="nfAddAllBtn">Add All</button></div>');
    $("#homepage_productlist").before(bar);
  }
  $("#nfAddAllCount").text(n);
  $("#nfAddAllBtn").prop("disabled", !n).toggleClass("is-disabled", !n);
}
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
  var all=list(), n=all.length, pages=Math.max(1,Math.ceil(n/st.size)); if(st.page>pages) st.page=pages;
  var rows=all.slice((st.page-1)*st.size, st.page*st.size), table=st.view==="table", h="";
  $("#homepage_productlist").attr("class",table?"isc-product-table":"isc-product-grid");
  $(".isc-view-btn").each(function(){ var on=this.dataset.view===st.view; $(this).toggleClass("is-active",on).attr("aria-pressed",on?"true":"false"); });
  $("#home_pagesize").text(rows.length); $("#home_totalcount").text(n);
  if(table) h+='<div class="isc-pl-table-head" aria-hidden="true"><span class="isc-pl-th-img">Image</span><span class="isc-pl-th-info">Product</span><span class="isc-pl-th-price">Price</span><span class="isc-pl-th-actions">Actions</span></div>';
  rows.forEach(function(p){
    var name=NF.esc(NF.formatName(p.name)), url="product.html?productid="+p.id+"&Brand="+encodeURIComponent(p.brand)+(p.sub?"&Sub="+encodeURIComponent(p.sub):""), w=NF.inWish(p.id);
    var wish='<button type="button" class="isc-pl-wish Wishlist '+(w?'is-on':'')+'" data-id="'+p.id+'" aria-label="'+(w?'Remove from wishlist':'Add to wishlist')+'"><i class="fa fa-heart" aria-hidden="true"></i></button>';
    var img='<img '+NF.src(p)+' alt="'+name+'" loading="lazy" class="isc-out-img" width="300" height="300">';
    var badge='<div class="isc-pl-badges">'+(p.inStock?'<span class="isc-stock-badge isc-stock-in">In Stock</span>':'<span class="isc-stock-badge isc-stock-out">Out of Stock</span>')+'</div>';
    var price='<div class="isc-pl-price">$'+NF.fmt(p.price)+'</div>';
    if(table) h+='<article class="isc-pl-row single-product isc-sale-product"><div class="isc-pl-row-img">'+img+'</div><div class="isc-pl-row-info"><h3 class="isc-pl-name" title="'+name+'">'+name+'</h3>'+badge+'</div><div class="isc-pl-row-price">'+price+'</div><div class="isc-pl-row-actions"><button type="button" class="isc-pl-btn isc-pl-btn-details" data-prod-redirect="'+url+'" aria-label="View product details">Details</button>'+actions(p)+wish+'</div></article>';
    else h+='<article class="isc-pl-card single-product isc-sale-product isc-pl-clickable" data-prod-redirect="'+url+'" tabindex="0">'+wish+'<div class="isc-pl-img">'+img+'</div>'+badge+'<h3 class="isc-pl-name" title="'+name+'">'+name+'</h3>'+price+actions(p)+'</article>';
  });
  if(!rows.length) h='<p class="isc-no-products">No products found</p>';
  $("#homepage_productlist").html(h);
  syncAddAll();
  /* pagination, same markup as the original */
  var cp=st.page, m="";
  m+="<a class='isc-page-count-s1 gradient' style='"+(cp>1?"cursor:pointer;":"cursor:not-allowed;")+"' data-current-page='1' data-first='true'>First&nbsp;</a>&nbsp;<a class='isc-page-count-s1 gradient' style='"+(cp>1?"cursor:pointer;":"cursor:not-allowed;")+"' data-current-page='"+(cp-1)+"' data-prev='true'> Prev&nbsp;</a>&nbsp;";
  for(var i=1;i<=pages;i++) m+="<a style='cursor: pointer;' class='"+(i===cp?"isc-page-count-s1 active":"isc-page-count-s1 gradient")+"' data-current-page='"+i+"'>"+i+"</a>&nbsp;";
  m+="<a class='isc-page-count-s1 gradient' style='"+(cp<pages?"cursor:pointer;":"cursor:not-allowed;")+"' data-current-page='"+(cp+1)+"' data-next='true'>Next </a>&nbsp;<a class='isc-page-count-s1 gradient' style='"+(cp<pages?"":"cursor:not-allowed;")+"' data-current-page='"+pages+"' data-last='true'>Last </a>";
  $("#ul-pagination").html(m); $("#pagination").show();
}
function catLabel(x, active, extra){
  return '<label class="isc-s1-tab-label isc-var-ttl isc-tab-bg categories_lst'+(active?' active':'')+(extra||'')+'" title="'+NF.esc(x.name)+'" data-brandid="'+x.id+'"'+(x.sub?' data-subid="'+x.sub+'"':'')+'>'+(x.img?'<img class="cat-thumb" src="'+x.img+'"'+(x.fallback?' onerror="this.onerror=null;this.src=\''+x.fallback+'\'"':'')+' alt="" />':'')+'<span class="cat-name">'+NF.esc(x.name)+'</span></label>';
}
function sidebar(){
  var spl=NF.qs("splCateg"), all=NF.qs("splProd"), cur=nav();
  var s='<li data-splcat="All"><a class="special-category-link" href="products.html?splProd=All"><i class="fa fa-th category-icon"></i><span>All Products</span></a></li>';
  [["PG_New","fa-gift","New Products"]].forEach(function(x){
    s+='<li data-splcat="'+x[0]+'"><a class="special-category-link" href="products.html?splCateg='+x[0]+'"><i class="fa '+x[1]+' category-icon"></i><span>'+x[2]+'</span></a></li>'; });
  $("#category-list").html(s);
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
  renderSubs();
  /* suggestion preview: highlight the current special category (the live page never manages to) */
  if(NF.sugOn&&NF.sugOn("cat-active")){ var curSpl=all?"All":spl; if(curSpl) $('#category-list li[data-splcat="'+curSpl+'"]').addClass("active"); }
}
function renderSubs(){
  var cur=nav(), box=$("#nf-brand-subs");
  if(!box.length){
    box=$('<div id="nf-brand-subs" class="nf-brand-subs" hidden></div>');
    $("#homepage_productlist").before(box);
  }
  if(cur.brand!=="sunshine"){ box.attr("hidden",true).empty(); return; }
  var brand=NF.brandById("sunshine"), h='<div class="nf-brand-subs-label">Sunshine Farms</div><div class="nf-brand-pills" role="tablist" aria-label="Sunshine Farms subcategories">';
  h+='<button type="button" class="nf-brand-pill'+(!cur.sub?' is-active':'')+'" data-brandid="sunshine" role="tab" aria-selected="'+(!cur.sub?'true':'false')+'">All Sunshine Farms</button>';
  (brand.subs||[]).forEach(function(sub){
    h+='<button type="button" class="nf-brand-pill'+(cur.sub===sub.id?' is-active':'')+'" data-brandid="sunshine" data-subid="'+sub.id+'" role="tab" aria-selected="'+(cur.sub===sub.id?'true':'false')+'">'+NF.esc(sub.name)+'</button>';
  });
  h+="</div>";
  box.removeAttr("hidden").html(h);
}
function mobileView(){ return window.matchMedia("(max-width: 991px)").matches; }
function closeMobileNav(){
  if(!mobileView()) return;
  $("#isc-side-bar-close").show(); $("#isc-side-bar-open").hide();
  $(".shop-sidebar").addClass("isc-side-bar-hide"); $(".shop-product-wrapper").addClass("isc-product-cont");
}
function applyNav(brand, sub){
  var href=NF.catalogHref(brand, sub, st.q?"q="+encodeURIComponent(st.q):"");
  history.replaceState(null,"",href);
  $(".categories_lst").removeClass("active");
  $("#category-list li").removeClass("active");
  st.page=1; sidebar(); render(); closeMobileNav();
}
$(function(){
  if(!NF.requireLogin()) return;
  $("#orderInfoBanner").addClass("is-visible");
  $("#searchproducts_txt").val(st.q); sidebar(); render();
  $(document).on("nf:suggest",function(){ sidebar(); render(); });
  /* sidebar open/close (the page's own inline script) */
  function openSB(){ $("#isc-side-bar-close").hide(); $("#isc-side-bar-open").show(); $(".shop-product-wrapper").removeClass("isc-product-cont"); $(".shop-sidebar").removeClass("isc-side-bar-hide"); }
  function closeSB(){ $("#isc-side-bar-close").show(); $("#isc-side-bar-open").hide(); $(".shop-sidebar").addClass("isc-side-bar-hide"); $(".shop-product-wrapper").addClass("isc-product-cont"); }
  $(document).on("click","#isc-side-bar-open",closeSB); $(document).on("click","#isc-side-bar-close",openSB);
  var spl=NF.qs("splCateg"), all=NF.qs("splProd"), cur=nav();
  /* the live page tries to mark the current special category but runs before the list exists, so nothing is highlighted */
  if(mobileView()) closeSB();
  else if(spl||all||cur.brand!=="all"||NF.qs("CategoryId")||NF.qs("Brand")) openSB();
  $(document).on("click",".isc-view-btn",function(){ st.view=this.dataset.view; try{localStorage.setItem("productListingView",st.view);}catch(e){} render(); });
  $("#slt_home_sortproducts").on("change",function(){ st.sort=this.value; st.page=1; render(); });
  $("#slt_home_showitems").on("change",function(){ st.size=+this.value; st.page=1; render(); });
  $(document).on("click","#ul-pagination a",function(){ var p=+this.dataset.currentPage; if(p>=1&&p!==st.page&&p<=Math.ceil(list().length/st.size)){ st.page=p; render(); } });
  var go=function(){ st.q=$("#searchproducts_txt").val().trim(); st.page=1; render(); };
  $("#searchproducts_btn").on("click",go); $("#searchproducts_txt").on("keyup",function(e){ if(e.key==="Enter") go(); });
  $(document).on("click",".categories_lst, .nf-brand-pill",function(){ applyNav(this.dataset.brandid, this.dataset.subid||""); });
  $(document).on("click",".isc-pl-card[data-prod-redirect],.isc-pl-btn-details",function(e){ if($(e.target).closest(".Add_cart,.isc-pl-wish,.isc-pl-actions,.nf-qty,.nf-draft-qty").length&&!$(e.target).closest(".isc-pl-btn-details").length) return; location.href=this.dataset.prodRedirect; });
  $(document).on("click",".Add_cart",function(e){ e.stopPropagation(); var id=this.dataset.id, q=draftQty(id)||1; NF.addToCart(id, q); draft[id]=0; render(); });
  $(document).on("click",".isc-pl-wish",function(e){ e.stopPropagation(); var on=NF.toggleWish(this.dataset.id); $(this).toggleClass("is-on",on); NF.toast("success",on?"Product added to wishlist":"Product removed from wishlist","Success"); });
  $(document).on("click",".nf-draft-plus,.nf-draft-minus",function(e){ e.preventDefault(); e.stopPropagation(); var id=this.dataset.id; draft[id]=Math.max(0, draftQty(id)+($(this).hasClass("nf-draft-plus")?1:-1)); $(this).siblings(".nf-draft-qty").val(draft[id]); syncAddAll(); });
  $(document).on("change",".nf-draft-qty",function(){ draft[this.dataset.id]=Math.max(0, parseInt(this.value,10)||0); this.value=draft[this.dataset.id]; syncAddAll(); });
  $(document).on("click",".nf-draft-qty,.nf-qty",function(e){ e.stopPropagation(); });
  $(document).on("click","#nfAddAllBtn",function(){
    $(".nf-draft-qty").each(function(){ draft[this.dataset.id]=Math.max(0, parseInt(this.value,10)||0); });
    var items=[]; Object.keys(draft).forEach(function(id){ var q=draftQty(id); if(q>0) items.push({id:id, qty:q}); });
    if(!NF.addManyToCart(items)) return;
    draft={}; render();
  });
});
})();
