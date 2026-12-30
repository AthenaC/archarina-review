(function(){
var NF=window.NF;
function card(p){
  var name=NF.esc(NF.formatName(p.name)), url="product.html?productid="+p.id+"&Brand="+encodeURIComponent(p.brand)+(p.sub?"&Sub="+encodeURIComponent(p.sub):"");
  var act='<div class="isc-pl-actions nf-pl-actions">'+NF.cartControl(p)+'</div>';
  return '<article class="isc-pl-card single-product isc-sale-product isc-pl-clickable" data-prod-redirect="'+url+'" tabindex="0">'+
    '<div class="isc-pl-img"><img '+NF.src(p)+' alt="'+name+'" class="isc-out-img" loading="lazy"></div>'+
    '<div class="isc-pl-badges">'+(p.inStock?'<span class="isc-stock-badge isc-stock-in">In Stock</span>':'<span class="isc-stock-badge isc-stock-out">Out of Stock</span>')+'</div>'+
    '<h3 class="isc-pl-name" title="'+name+'">'+name+'</h3><div class="isc-pl-price">$'+NF.fmt(p.price)+'</div>'+act+'</article>';
}
function sidebar(){
  if(NF.fillCategoryRails) NF.fillCategoryRails();
}
/* sidebar open/close: same behavior as the page's inline script (desktop sidebar, drawer below 992px) */
function drawerView(){ return window.matchMedia("(max-width: 991px)").matches; }
function ensureBackdrop(){ if(!$(".isc-sidebar-drawer-backdrop").length) $("body").append('<div class="isc-sidebar-drawer-backdrop" aria-hidden="true"></div>'); }
function setOpen(open){
  var dv=drawerView();
  $(".Maindiv.isc-product-360").toggleClass("sidebar-collapsed",!open);
  $("#mySidenav").css("width","").attr("aria-hidden",open?"false":"true"); $("#Breadcrumbs").css("width","");
  if(!dv) $("#Product_360_div").toggleClass("isc-right-side-parent",open); else $("#Product_360_div").addClass("isc-right-side-parent");
  if(dv){ ensureBackdrop(); $("body").toggleClass("isc-sidebar-drawer-open",open); $(".isc-sidebar-drawer-backdrop").toggleClass("is-visible",open).attr("aria-hidden",open?"false":"true"); }
  else { $("body").removeClass("isc-sidebar-drawer-open"); $(".isc-sidebar-drawer-backdrop").removeClass("is-visible").attr("aria-hidden","true"); }
  $(".nf-cats").toggleClass("is-open", !!(dv && open)).toggleClass("isc-side-bar-hide", !open && dv);
  $("#sidebar-toggle, #nf-cat-toggle").attr({"aria-expanded":open?"true":"false",title:"Categories","aria-label":"Categories"});
}
function productDrawerOpen(){
  return $("body").hasClass("isc-sidebar-drawer-open") || $(".nf-cats").hasClass("is-open");
}
function syncSidebar(){ if(drawerView()){ ensureBackdrop(); setOpen(false); } else setOpen(true); }
window.toggleCatNav=function(){ setOpen(!productDrawerOpen()); };
window.closeCatNav=function(){ setOpen(false); }; window.openCatNav=function(){ setOpen(true); };
$(document).on("click",".isc-sidebar-drawer-backdrop",function(){ setOpen(false); });
$(window).on("resize",function(){ syncSidebar(); });
/* minimal owl-carousel behavior: slide by one item, disable arrows at the ends, mark visible items active */
var owlPos=0;
function owl(pos){
  var $c=$("#Product_Categoryrelatedlist"), $st=$c.find(".owl-stage"), $it=$st.children(".owl-item"); if(!$it.length) return;
  var xs=[], w=0; $it.each(function(){ xs.push(w); w+=$(this).outerWidth()+10; });
  $st.css("width",Math.ceil(w)+"px");
  var view=$c.find(".owl-stage-outer").width()||$c.width(), max=0; while(max<xs.length-1 && w-xs[max]>view+10) max++;
  owlPos=Math.max(0,Math.min(pos,max)); var x=xs[owlPos]||0;
  $st.css({transform:"translate3d("+(-x)+"px, 0px, 0px)",transition:"all 0.25s ease 0s"});
  $it.each(function(i){ $(this).toggleClass("active", xs[i]>=x-1 && xs[i]+$(this).outerWidth()<=x+view+1); });
  $c.find(".owl-prev").toggleClass("disabled",owlPos===0); $c.find(".owl-next").toggleClass("disabled",owlPos>=max);
}
$(document).on("click","#Product_Categoryrelatedlist .owl-next",function(){ owl(owlPos+1); });
$(document).on("click","#Product_Categoryrelatedlist .owl-prev",function(){ owl(owlPos-1); });
$(window).on("resize",function(){ owl(owlPos); });
function zoomSrc(p){ return (p && (p.photo||NF.fallback(p))) || ""; }
function bindZoom(src){
  var pic=document.querySelector(".picZoomer-pic"), zoom=document.querySelector(".picZoomer-zoom-pic");
  if(pic && src){ pic.src=src; pic.setAttribute("referrerpolicy","no-referrer"); }
  if(zoom && src){ zoom.src=src; zoom.setAttribute("referrerpolicy","no-referrer"); zoom.alt=""; }
}
/* picZoomer hover: lens follows the mouse and the zoom box shows the current product photo */
$(document).on("mousemove",".picZoomer-pic-wp",function(e){
  var pic=this.querySelector(".picZoomer-pic"), zoom=document.querySelector(".picZoomer-zoom-pic");
  if(pic && zoom && (!zoom.getAttribute("src") || zoom.getAttribute("src")==="")) bindZoom(pic.currentSrc||pic.src);
  var o=$(this).offset(), w=$(this).width(), h=$(this).height(), cw=100, x=Math.max(0,Math.min(e.pageX-o.left-cw/2,w-cw)), y=Math.max(0,Math.min(e.pageY-o.top-cw/2,h-cw));
  $(this).find(".picZoomer-cursor").css({left:x,top:y});
  var z=$(this).siblings(".picZoomer-zoom-wp"), zw=w, zh=h, k=800/w;
  z.css({left:0,top:0,width:w,height:h}).show().find(".picZoomer-zoom-pic").css({width:800,height:800,left:-(x+cw/2)*k+zw/2,top:-(y+cw/2)*k+zh/2});
}).on("mouseleave",".picZoomer-pic-wp",function(){ $(this).siblings(".picZoomer-zoom-wp").hide(); });
$(document).on("click","#Product_Smallimage a",function(e){
  e.preventDefault();
  var img=this.querySelector("img"); if(!img) return;
  $("#Product_Smallimage a").removeClass("active").attr("aria-selected","false");
  $(this).addClass("active").attr("aria-selected","true");
  bindZoom(img.currentSrc||img.src);
});
function render(){
  var p=NF.byId(NF.qs("productid"))||NF.PRODUCTS[0], nav=NF.productNav(p);
  document.title=NF.formatName(p.name);
  $("#Product_Name").text(NF.formatName(p.name));
  $("#breadcrumb-item").html('<li><a href="products.html">Products</a></li><span aria-hidden="true" class="breadcrumb-separator">/</span><li'+(nav.sub?'':' class="actives"')+'><a href="'+NF.catalogHref(nav.brand)+'">'+NF.esc(nav.brandName)+'</a></li>'+(nav.sub?'<span aria-hidden="true" class="breadcrumb-separator">/</span><li class="actives"><a href="'+nav.href+'">'+NF.esc(nav.subName)+'</a></li>':''));
  $("#availability_status").html(p.inStock?'<span class="isc-stock-badge isc-stock-in">In Stock</span>':'<span class="isc-stock-badge isc-stock-out">Out of Stock</span>');
  $("#Product_Percentage").html(" &nbsp;<span class='isc-amount' id='Product_Price'>$"+NF.fmt(p.price)+"</span>"); $(".isc-deal span").text("Price");
  $("#Product_Description").prev().css("display","none");
  $("#Product_MinimumOrderQuantity").text(1); $("#Product360_Quantityinput").val(1).attr("data-minimumquantity",1);
  /* the full description is the product name again, in the same capital-and-lowercase form */
  $("#pro-desc").html("<p>"+NF.esc(NF.formatName(p.name))+"<p>"); $("#pro-productnum").html(p.item?"<p>#"+p.item+" "+NF.esc(p.code)+"<p>":"<p><p>");
  $("#Wishlist_btn").hide();
  $("#Product_Smallimage").html(' <a aria-selected="true" class="active mb-10 small-imgicon" data-toggle="tab" href="#pro-details1" role="tab"> <img alt="'+NF.esc(NF.formatName(p.name))+'" '+NF.src(p)+'/> </a>');
  var photo=zoomSrc(p);
  $("#Product_Largeimage").html('<div class="tab-pane active show fade picZoomer" id="pro-details1" role="tabpanel"> <div class="picZoomer-pic-wp" style="width: 320px; height: 320px;"><img alt="'+NF.esc(NF.formatName(p.name))+'" class="picZoomer-pic" height="320" '+NF.src(p)+' width="320"/><div class="picZoomer-cursor" style=""><i class="f-is picZoomCursor-ico"></i></div></div><div class="picZoomer-zoom-wp" style="width: 320px; height: 320px; top: 0px; left: 340px;"><img alt="" class="picZoomer-zoom-pic" src="'+NF.esc(photo)+'" data-pid="'+p.id+'" referrerpolicy="no-referrer" style="width: 800px; height: 800px;"/></div></div>');
  $("#Product_Ratings").html('<i class="ion-android-star-outline"></i><i class="ion-android-star-outline"></i><i class="ion-android-star-outline"></i><i class="ion-android-star-outline"></i><i class="ion-android-star-outline"></i>');
  $("#Product_Categories").html('<li class="categories-title">Categories :</li><li><a href="'+NF.catalogHref(nav.brand)+'">'+NF.esc(nav.brandName)+'</a></li>'+(nav.sub?'<li><a href="'+nav.href+'">'+NF.esc(nav.subName)+'</a></li>':''));
  $("#product_tags").empty(); $("#TagRelated_Product_div").hide();
  /* live config: ShowRatingandMinOrder = 0, showProductNum = 0 */
  $(".rating-number,.minorderqty,.hideProductNum").hide();
  var rel=NF.PRODUCTS.filter(function(x){ if(x.id===p.id) return false; return x.brand===p.brand && x.sub===p.sub; });
  /* owl-carousel markup as rendered live: auto-width items, 10px gap, prev/next */
  $("#Product_Categoryrelatedlist").addClass("owl-carousel owl-loaded owl-drag").html('<div class="owl-stage-outer"><div class="owl-stage" style="transform: translate3d(0px, 0px, 0px); transition: all; width: 0px;">'+
    rel.map(function(x){ return '<div class="owl-item" style="width: auto; margin-right: 10px;">'+card(x)+'</div>'; }).join("")+
    '</div></div><div class="owl-nav"><div class="owl-prev disabled">Prev</div><div class="owl-next">Next</div></div><div class="owl-dots disabled"></div>');
  owl(0);
  $("#Related_Product_div").toggle(rel.length>0);
  /* one control: "Add to Cart", which becomes the inline quantity stepper once the item is in the cart */
  $(".isc-product-360 .cart-plus-minus").remove();
  $(".isc-product-360 .quickview-btn-cart").html(NF.cartControl(p,"page"));
  return p;
}
NF.initProductPage = function(){
  if(!NF.get("auth")) return;
  if((document.documentElement.getAttribute("data-copy-page")||"")!=="product") return;
  /* old links to products that were removed from the catalog land on the products page instead */
  var asked=NF.qs("productid");
  if(asked && !NF.byId(asked)){ location.replace(NF.catalogHref(NF.catalogNav().brand)); return; }
  sidebar(); var p=render(); syncSidebar(); $(".isc-product-360").addClass("is-ready");
  if(NF._productBound) return;
  NF._productBound=true;
  $(document).on("click.nfProduct",".isc-pl-card[data-prod-redirect]",function(e){ if((document.documentElement.getAttribute("data-copy-page")||"")!=="product") return; if($(e.target).closest(".isc-pl-actions").length) return; if(NF.spaGo) NF.spaGo(this.dataset.prodRedirect); else location.href=this.dataset.prodRedirect; });
  $(document).on("click.nfProduct",".categories_lst",function(){ if((document.documentElement.getAttribute("data-copy-page")||"")!=="product") return; var href=NF.catalogHref(this.dataset.brandid, this.dataset.subid||""); if(NF.spaGo) NF.spaGo(href); else location.href=href; });
  var go=function(){ if(NF.runSideSearch) NF.runSideSearch($("#searchproducts_txt").val()); };
  $("#Reviewmodal_btn").on("click",function(){ return; });
};
$(function(){ NF.initProductPage(); });
})();
