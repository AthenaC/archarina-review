(function(){
var NF=window.NF, st={page:1, size:50, sort:"productNum", q:(new URLSearchParams(location.search).get("q")||""), view:"grid"};
try{ st.view=localStorage.getItem("productListingView")==="table"?"table":"grid"; }catch(e){}
var SPL={PG_New:"n",PG_BestSeller:"b",PG_OnSpecial:"s",PG_Seasonal:"z"};
var CATNAME={}; NF.CATEGORIES.forEach(function(c){CATNAME[c.id]=c.name;});

function list(){
  var spl=NF.qs("splCateg"), cat=NF.qs("CategoryId"), q=st.q.toLowerCase();
  var a=NF.PRODUCTS.filter(function(p){
    if(spl&&SPL[spl]&&p.flags.indexOf(SPL[spl])<0) return false;
    if(cat&&p.cat!==cat) return false;
    if(q&&(p.name+" "+p.code).toLowerCase().indexOf(q)<0) return false;
    return true; });
  var s=st.sort, desc=/ desc$/.test(s), k=s.replace(/ desc$/,"");
  var key={productNum:function(p){return p.position;},Name:function(p){return p.name.toLowerCase();},Price:function(p){return p.price;},Category:function(p){return (CATNAME[p.cat]||"").toLowerCase()+"|"+String(1e4+p.position);}}[k];
  a.sort(function(x,y){ var u=key(x),v=key(y); return (u<v?-1:u>v?1:0)*(desc?-1:1); });
  return a;
}
function actions(p){
  var c=NF.cart();
  if(!p.inStock) return '<div class="isc-pl-actions isc-pl-actions--atc-only"><button type="button" class="isc-pl-btn isc-pl-btn-disabled" disabled aria-label="Out of stock">Add to cart</button></div>';
  if(c[p.id]) return '<div class="isc-pl-actions isc-pl-actions--incart"><div class="isc-qty-stepper product-categori isc-add-categori">'+
    '<a href="#" class="quantity__minus minus" data-pid="'+p.id+'" aria-label="Decrease quantity"><span>-</span></a>'+
    '<label class="sr-only" for="qty-cart-'+p.id+'">Quantity</label><input id="qty-cart-'+p.id+'" name="quantity" maxlength="3" type="text" class="quantity__input input isc-card-qty-input" data-pid="'+p.id+'" value="'+c[p.id]+'" aria-label="Quantity">'+
    '<a href="#" class="quantity__plus plus" data-pid="'+p.id+'" aria-label="Increase quantity"><span>+</span></a></div></div>';
  return '<div class="isc-pl-actions isc-pl-actions--atc-only"><button type="button" class="isc-pl-btn Add_cart" data-id="'+p.id+'" aria-label="Add to cart">Add to cart</button></div>';
}
function render(){
  var all=list(), n=all.length, pages=Math.max(1,Math.ceil(n/st.size)); if(st.page>pages) st.page=pages;
  var rows=all.slice((st.page-1)*st.size, st.page*st.size), table=st.view==="table", h="";
  $("#homepage_productlist").attr("class",table?"isc-product-table":"isc-product-grid");
  $(".isc-view-btn").each(function(){ var on=this.dataset.view===st.view; $(this).toggleClass("is-active",on).attr("aria-pressed",on?"true":"false"); });
  $("#home_pagesize").text(rows.length); $("#home_totalcount").text(n);
  if(table) h+='<div class="isc-pl-table-head" aria-hidden="true"><span class="isc-pl-th-img">Image</span><span class="isc-pl-th-info">Product</span><span class="isc-pl-th-price">Price</span><span class="isc-pl-th-actions">Actions</span></div>';
  rows.forEach(function(p){
    var name=NF.esc(NF.formatName(p.name)), url="product.html?productid="+p.id+"&categoryId="+p.cat, w=NF.inWish(p.id);
    var wish='<button type="button" class="isc-pl-wish Wishlist '+(w?'is-on':'')+'" data-id="'+p.id+'" aria-label="'+(w?'Remove from wishlist':'Add to wishlist')+'"><i class="fa fa-heart" aria-hidden="true"></i></button>';
    var img='<img '+NF.src(p)+' alt="'+name+'" loading="lazy" class="isc-out-img" width="300" height="300">';
    var badge='<div class="isc-pl-badges">'+(p.inStock?'<span class="isc-stock-badge isc-stock-in">In Stock</span>':'<span class="isc-stock-badge isc-stock-out">Out of Stock</span>')+'</div>';
    var price='<div class="isc-pl-price">$'+NF.fmt(p.price)+'</div>';
    if(table) h+='<article class="isc-pl-row single-product isc-sale-product"><div class="isc-pl-row-img">'+img+'</div><div class="isc-pl-row-info"><h3 class="isc-pl-name" title="'+name+'">'+name+'</h3>'+badge+'</div><div class="isc-pl-row-price">'+price+'</div><div class="isc-pl-row-actions"><button type="button" class="isc-pl-btn isc-pl-btn-details" data-prod-redirect="'+url+'" aria-label="View product details">Details</button>'+actions(p)+wish+'</div></article>';
    else h+='<article class="isc-pl-card single-product isc-sale-product isc-pl-clickable" data-prod-redirect="'+url+'" tabindex="0">'+wish+'<div class="isc-pl-img">'+img+'</div>'+badge+'<h3 class="isc-pl-name" title="'+name+'">'+name+'</h3>'+price+actions(p)+'</article>';
  });
  if(!rows.length) h='<p class="isc-no-products">No products found</p>';
  $("#homepage_productlist").html(h);
  /* pagination, same markup as the original */
  var cp=st.page, m="";
  m+="<a class='isc-page-count-s1 gradient' style='"+(cp>1?"cursor:pointer;":"cursor:not-allowed;")+"' data-current-page='1' data-first='true'>First&nbsp;</a>&nbsp;<a class='isc-page-count-s1 gradient' style='"+(cp>1?"cursor:pointer;":"cursor:not-allowed;")+"' data-current-page='"+(cp-1)+"' data-prev='true'> Prev&nbsp;</a>&nbsp;";
  for(var i=1;i<=pages;i++) m+="<a style='cursor: pointer;' class='"+(i===cp?"isc-page-count-s1 active":"isc-page-count-s1 gradient")+"' data-current-page='"+i+"'>"+i+"</a>&nbsp;";
  m+="<a class='isc-page-count-s1 gradient' style='"+(cp<pages?"cursor:pointer;":"cursor:not-allowed;")+"' data-current-page='"+(cp+1)+"' data-next='true'>Next </a>&nbsp;<a class='isc-page-count-s1 gradient' style='"+(cp<pages?"":"cursor:not-allowed;")+"' data-current-page='"+pages+"' data-last='true'>Last </a>";
  $("#ul-pagination").html(m); $("#pagination").show();
}
function sidebar(){
  var spl=NF.qs("splCateg"), all=NF.qs("splProd");
  var s='<li data-splcat="All"><a class="special-category-link" href="products.html?splProd=All"><i class="fa fa-th category-icon"></i><span>All Products</span></a></li>';
  [["PG_New","fa-gift","New Products"],["PG_BestSeller","fa-star","Best Sellers"],["PG_OnSpecial","fa-usd","On Special"],["PG_Seasonal","fa-globe","Seasonal"]].forEach(function(x){
    s+='<li data-splcat="'+x[0]+'"><a class="special-category-link" href="products.html?splCateg='+x[0]+'"><i class="fa '+x[1]+' category-icon"></i><span>'+x[2]+'</span></a></li>'; });
  $("#category-list").html(s);
  var c=""; NF.CATEGORIES.forEach(function(x){ c+='<label class="isc-s1-tab-label isc-var-ttl isc-tab-bg categories_lst'+(NF.qs("CategoryId")===x.id?' active':'')+'" title="'+NF.esc(x.name)+'" data-categoryid="'+x.id+'">'+(x.img?'<img class="cat-thumb" src="'+x.img+'" alt="" />':'')+'<span class="cat-name">'+NF.esc(x.name)+'</span></label>'; });
  $("#homepage_categories").html(c);
}
function countdown(){
  var b=$("#nf-countdown"); if(!b.length){ $("#orderInfoBanner .order-info-banner-section").first().append('<div id="nf-countdown" class="nf-proposed" title="PROPOSED addition, not on the live site"></div>'); b=$("#nf-countdown"); }
  var d=NF.nextDelivery(), now=new Date(), txt;
  if(d.beforeCutoff){ var ms=d.cutoff-now, h=Math.floor(ms/36e5), mi=Math.floor(ms%36e5/6e4); txt="Order in the next <strong>"+h+"h "+mi+"m</strong> for delivery on <strong>"+d.date.toDateString().slice(0,10)+"</strong>."; }
  else txt="Today's cutoff has passed. Orders now deliver <strong>"+d.date.toDateString().slice(0,10)+"</strong>.";
  b.html('<span class="nf-proposed-tag">PROPOSED</span> '+txt);
}
$(function(){
  if(!NF.requireLogin()) return;
  $("#orderInfoBanner").addClass("is-visible");
  $(".isc-loader-heading").closest(".page-block").remove();
  $("#searchproducts_txt").val(st.q); sidebar(); render(); countdown(); setInterval(countdown,30000);
  $(document).on("nf:cart",render);
  /* sidebar open/close (the page's own inline script) */
  function openSB(){ $("#isc-side-bar-close").hide(); $("#isc-side-bar-open").show(); $(".shop-product-wrapper").removeClass("isc-product-cont"); $(".shop-sidebar").removeClass("isc-side-bar-hide"); }
  function closeSB(){ $("#isc-side-bar-close").show(); $("#isc-side-bar-open").hide(); $(".shop-sidebar").addClass("isc-side-bar-hide"); $(".shop-product-wrapper").addClass("isc-product-cont"); }
  $(document).on("click","#isc-side-bar-open",closeSB); $(document).on("click","#isc-side-bar-close",openSB);
  var spl=NF.qs("splCateg"), all=NF.qs("splProd"), cat=NF.qs("CategoryId");
  /* the live page tries to mark the current special category but runs before the list exists, so nothing is highlighted */
  if((spl||all||cat)&&!window.matchMedia("(max-width: 991px)").matches) openSB();
  $(document).on("click",".isc-view-btn",function(){ st.view=this.dataset.view; try{localStorage.setItem("productListingView",st.view);}catch(e){} render(); });
  $("#slt_home_sortproducts").on("change",function(){ st.sort=this.value; st.page=1; render(); });
  $("#slt_home_showitems").on("change",function(){ st.size=+this.value; st.page=1; render(); });
  $(document).on("click","#ul-pagination a",function(){ var p=+this.dataset.currentPage; if(p>=1&&p!==st.page&&p<=Math.ceil(list().length/st.size)){ st.page=p; render(); } });
  var go=function(){ st.q=$("#searchproducts_txt").val().trim(); st.page=1; render(); };
  $("#searchproducts_btn").on("click",go); $("#searchproducts_txt").on("keyup",function(e){ if(e.key==="Enter") go(); });
  $(document).on("click",".categories_lst",function(){ history.replaceState(null,"","products.html?CategoryId="+this.dataset.categoryid); $(".categories_lst").removeClass("active"); $(this).addClass("active"); $("#category-list li").removeClass("active"); st.page=1; render(); });
  $(document).on("click",".isc-pl-card[data-prod-redirect],.isc-pl-btn-details",function(e){ if($(e.target).closest(".Add_cart,.isc-pl-wish,.isc-pl-actions,.isc-qty-stepper").length&&!$(e.target).closest(".isc-pl-btn-details").length) return; location.href=this.dataset.prodRedirect; });
  $(document).on("click",".Add_cart",function(e){ e.stopPropagation(); NF.addToCart(this.dataset.id,1); });
  $(document).on("click",".isc-pl-wish",function(e){ e.stopPropagation(); var on=NF.toggleWish(this.dataset.id); $(this).toggleClass("is-on",on); NF.toast("success",on?"Product added to wishlist":"Product removed from wishlist","Success"); });
  $(document).on("click",".isc-qty-stepper .plus,.isc-qty-stepper .minus",function(e){ e.preventDefault(); e.stopPropagation(); var id=this.dataset.pid,c=NF.cart(),q=(c[id]||0)+($(this).hasClass("plus")?1:-1); if(q<=0){ delete c[id]; NF.toast("success","Product removed from cart","Success"); } else c[id]=q; NF.setCart(c); });
  $(document).on("change",".isc-card-qty-input",function(){ var c=NF.cart(),q=parseInt(this.value,10)||0; if(q<=0) delete c[this.dataset.pid]; else c[this.dataset.pid]=q; NF.setCart(c); });
  $(document).on("click",".isc-card-qty-input",function(e){ e.stopPropagation(); });
});
})();
