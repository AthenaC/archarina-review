(function(){
var NF=window.NF;
function card(p){
  var name=NF.esc(NF.formatName(p.name)), url="product.html?productid="+p.id+"&categoryId="+p.cat, w=NF.inWish(p.id), c=NF.cart();
  var act=!p.inStock?'<div class="isc-pl-actions isc-pl-actions--atc-only"><button type="button" class="isc-pl-btn isc-pl-btn-disabled" disabled>Add to cart</button></div>':
    c[p.id]?'<div class="isc-pl-actions isc-pl-actions--incart"><div class="isc-qty-stepper product-categori isc-add-categori"><a href="#" class="quantity__minus minus" data-pid="'+p.id+'"><span>-</span></a><input type="text" maxlength="3" class="quantity__input input isc-card-qty-input" data-pid="'+p.id+'" value="'+c[p.id]+'"><a href="#" class="quantity__plus plus" data-pid="'+p.id+'"><span>+</span></a></div></div>':
    '<div class="isc-pl-actions isc-pl-actions--atc-only"><button type="button" class="isc-pl-btn Add_cart" data-id="'+p.id+'">Add to cart</button></div>';
  return '<article class="isc-pl-card single-product isc-sale-product isc-pl-clickable" data-prod-redirect="'+url+'" tabindex="0">'+
    '<button type="button" class="isc-pl-wish Wishlist '+(w?'is-on':'')+'" data-id="'+p.id+'"><i class="fa fa-heart" aria-hidden="true"></i></button>'+
    '<div class="isc-pl-img"><img '+NF.src(p)+' alt="'+name+'" class="isc-out-img" loading="lazy"></div>'+
    '<div class="isc-pl-badges">'+(p.inStock?'<span class="isc-stock-badge isc-stock-in">In Stock</span>':'<span class="isc-stock-badge isc-stock-out">Out of Stock</span>')+'</div>'+
    '<h3 class="isc-pl-name" title="'+name+'">'+name+'</h3><div class="isc-pl-price">$'+NF.fmt(p.price)+'</div>'+act+'</article>';
}
function sidebar(){
  var s='<li data-splcat="All"><a class="special-category-link" href="products.html?splProd=All"><i class="fa fa-th category-icon"></i><span>All Products</span></a></li>';
  [["PG_New","fa-gift","New Products"],["PG_BestSeller","fa-star","Best Sellers"],["PG_OnSpecial","fa-usd","On Special"],["PG_Seasonal","fa-globe","Seasonal"]].forEach(function(x){
    s+='<li data-splcat="'+x[0]+'"><a class="special-category-link" href="products.html?splCateg='+x[0]+'"><i class="fa '+x[1]+' category-icon"></i><span>'+x[2]+'</span></a></li>'; });
  $("#category-list").html(s);
  $("#homepage_categories").html(NF.CATEGORIES.map(function(x){ return '<label class="isc-s1-tab-label isc-var-ttl isc-tab-bg categories_lst" data-categoryid="'+x.id+'" title="'+NF.esc(x.name)+'">'+(x.img?'<img class="cat-thumb" src="'+x.img+'" alt="" />':'')+'<span class="cat-name">'+NF.esc(x.name)+'</span></label>'; }).join(""));
}
/* sidebar open/close, as the page's inline script does */
function setOpen(open){ $(".Maindiv.isc-product-360").toggleClass("sidebar-collapsed",!open); $("#mySidenav").attr("aria-hidden",open?"false":"true");
  $("#Product_360_div").toggleClass("isc-right-side-parent",open);
  $("#sidebar-toggle").attr({"aria-expanded":open?"true":"false",title:open?"Collapse sidebar":"Expand sidebar","aria-label":open?"Collapse sidebar":"Expand sidebar"}); }
window.toggleCatNav=function(){ setOpen($(".Maindiv.isc-product-360").hasClass("sidebar-collapsed")); };
window.closeCatNav=function(){ setOpen(false); }; window.openCatNav=function(){ setOpen(true); };
function render(){
  var p=NF.byId(NF.qs("productid"))||NF.PRODUCTS[0], cat=NF.CATEGORIES.filter(function(c){return c.id===p.cat;})[0]||{id:p.cat,name:p.cat};
  document.title=NF.formatName(p.name);
  $("#Product_Name").text(NF.formatName(p.name));
  $("#breadcrumb-item").html('<li><a href="products.html">Products</a></li><span aria-hidden="true" class="breadcrumb-separator">/</span><li class="actives"><a href="products.html?CategoryId='+cat.id+'">'+NF.esc(cat.name)+'</a></li>');
  $("#availability_status").html(p.inStock?'<span class="isc-stock-badge isc-stock-in">In Stock</span>':'<span class="isc-stock-badge isc-stock-out">Out of Stock</span>');
  $("#Product_Percentage").html(" &nbsp;<span class='isc-amount' id='Product_Price'>$"+NF.fmt(p.price)+"</span>"); $(".isc-deal span").text("Price");
  $("#Product_Description").prev().css("display","none");
  $("#Product_MinimumOrderQuantity").text(1); $("#Product360_Quantityinput").val(1).attr("data-minimumquantity",1);
  /* copied bug: the full description is just the product name again, in capitals */
  $("#pro-desc").html("<p>"+NF.esc(p.name.toUpperCase())+"<p>"); $("#pro-productnum").html("<p>#"+p.item+" "+NF.esc(p.code)+"<p>");
  $("#Wishlist_btn a").attr("class",NF.inWish(p.id)?"link23 red":"link23").css("color",NF.inWish(p.id)?"red":"");
  $("#Product_Smallimage").html('<a class="active mb-10 small-imgicon" href="#pro-details1" data-toggle="tab" role="tab" aria-selected="true"><img '+NF.src(p)+' alt="'+NF.esc(p.name)+'"></a>');
  $("#Product_Largeimage").html('<div class="tab-pane active show fade picZoomer" id="pro-details1" role="tabpanel"><img '+NF.src(p)+' height="320" width="320" alt="'+NF.esc(p.name)+'"></div>');
  $("#Product_Ratings").html('<i class="ion-ios-star-outline"></i><i class="ion-ios-star-outline"></i><i class="ion-ios-star-outline"></i><i class="ion-ios-star-outline"></i><i class="ion-ios-star-outline"></i>');
  $("#Product_Categories").html('<li class="categories-title">Categories :</li><li><a href="products.html?CategoryId='+cat.id+'">'+NF.esc(cat.name)+'</a></li>');
  $("#product_tags").empty(); $("#TagRelated_Product_div").hide();
  /* live config: ShowRatingandMinOrder = 0, showProductNum = 0 */
  $(".rating-number,.minorderqty,.hideProductNum").hide();
  var rel=NF.PRODUCTS.filter(function(x){return x.cat===p.cat&&x.id!==p.id;});
  $("#Product_Categoryrelatedlist").removeClass("owl-carousel").addClass("nf-related-row").html(rel.map(card).join(""));
  $("#Related_Product_div").toggle(rel.length>0);
  $(".Add_cart.btn-hover-black").toggleClass("nf-disabled",!p.inStock);
  return p;
}
$(function(){
  if(!NF.get("auth")) return;
  sidebar(); var p=render(); setOpen(window.matchMedia("(min-width: 992px)").matches); $(".isc-product-360").addClass("is-ready");
  $(document).on("nf:cart",render);
  $(".inc.qtybutton,.dec.qtybutton").on("click",function(){ var i=$("#Product360_Quantityinput"); i.val(Math.max(1,(parseInt(i.val(),10)||1)+($(this).hasClass("inc")?1:-1))); });
  $(".quickview-btn-cart .Add_cart").on("click",function(e){ e.preventDefault(); if(!p.inStock){ NF.toast("error","Product is out of stock","Error"); return; } NF.addToCart(p.id,Math.max(1,parseInt($("#Product360_Quantityinput").val(),10)||1)); });
  $("#Wishlist_btn a").on("click",function(e){ e.preventDefault(); var on=NF.toggleWish(p.id); render(); NF.toast("success",on?"Product added to wishlist":"Product removed from wishlist","Success"); });
  $(document).on("click",".isc-pl-card[data-prod-redirect]",function(e){ if($(e.target).closest(".isc-pl-wish,.isc-pl-actions").length) return; location.href=this.dataset.prodRedirect; });
  $(document).on("click","#Product_Categoryrelatedlist .Add_cart",function(e){ e.stopPropagation(); NF.addToCart(this.dataset.id,1); });
  $(document).on("click","#Product_Categoryrelatedlist .isc-pl-wish",function(e){ e.stopPropagation(); NF.toggleWish(this.dataset.id); render(); });
  $(document).on("click","#Product_Categoryrelatedlist .plus,#Product_Categoryrelatedlist .minus",function(e){ e.preventDefault(); e.stopPropagation(); var id=this.dataset.pid,c=NF.cart(),q=(c[id]||0)+($(this).hasClass("plus")?1:-1); if(q<=0) delete c[id]; else c[id]=q; NF.setCart(c); });
  $(document).on("click",".categories_lst",function(){ location.href="products.html?CategoryId="+this.dataset.categoryid; });
  var go=function(){ location.href="products.html?splProd=All&q="+encodeURIComponent($("#searchproducts_txt").val().trim()); };
  $("#searchproducts_btn").on("click",go); $("#searchproducts_txt").on("keyup",function(e){ if(e.key==="Enter") go(); });
  $("#Reviewmodal_btn").on("click",function(){ NF.toast("info","Reviews are off in the review copy.","Review copy"); });
});
})();
