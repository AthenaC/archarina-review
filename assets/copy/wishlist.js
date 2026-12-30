(function(){
var NF=window.NF, sortCol="", sortDir="";
function rows(){
  var q=($("#Wishlist_Searchtxtbox").val()||"").trim().toLowerCase();
  var a=NF.wish().map(NF.byId).filter(Boolean).filter(function(p){ return !q||(p.name+" "+p.code+" "+p.item).toLowerCase().indexOf(q)>=0; });
  if(sortCol){ var k={ProductNum:function(p){return +p.item;},ProductName:function(p){return p.name.toLowerCase();},Price:function(p){return p.price;}}[sortCol];
    a.sort(function(x,y){ var u=k(x),v=k(y); return (u<v?-1:u>v?1:0)*(sortDir==="desc"?-1:1); }); }
  return a;
}
function render(){
  var h="";
  rows().forEach(function(p){ var n=NF.cart()[p.id]||1;
    /* copied bug: productNum already starts with '#', and the page adds another */
    var productNum="#"+p.item+" "+p.code;
    h+='<tr class="isc-sale-product" data-div="'+p.id+'"><td class="product-no"></td>'+
      '<td class="product-thumbnail"><a href="product.html?productid='+p.id+'"><img '+NF.src(p)+' alt=""></a></td>'+
      '<td class="product-num"><div>'+(p.item?(NF.sugOn&&NF.sugOn("wish-hash")?"":"#")+NF.esc(productNum):"")+'</div></td>'+
      '<td class="product-name"><div>'+NF.esc(NF.sugOn&&NF.sugOn("wish-case")?NF.formatName(p.name):NF.apiCase(p.name))+'</div></td>'+
      '<td class="product-price"><span class="amount">$'+NF.fmt(p.price)+'</span></td>'+
      '<td class="product-quantity">'+NF.cartControl(p)+'</td>'+
      '<td class="product-subtotal" data-pid="'+p.id+'">$'+NF.fmt(n*p.price)+'</td>'+
      '<td></td>'+
      '<td class="product-remove" data-remove="'+p.id+'" title="Remove"><a href="#"><i class="ion-android-close"></i></a></td></tr>'; });
  if(!h) h='<tr><td colspan="9" style="text-align:center">No Data Found</td></tr>';
  $("#wishlist_tbl").html(h);
}
$(function(){
  if(!NF.get("auth")) return;
  $(document).on("nf:suggest",render);
  $(".check,.selectall").hide(); $("#addtocart_bulkupdate").hide();
  render();
  $("#Wishlist_Searchtxtbox_btn").on("click",function(e){ e.preventDefault(); render(); });
  $("#Wishlist_Searchtxtbox").on("keyup",render);
  $(document).on("click","[action-sortable]",function(){ var c=this.dataset.thColumName; sortDir=(sortCol===c&&sortDir==="asc")?"desc":"asc"; sortCol=c;
    $("[action-sortable]").attr("sort-dir","").removeClass("sorting_asc sorting_desc").addClass("sorting"); $(this).attr("sort-dir",sortDir).removeClass("sorting").addClass("sorting_"+sortDir); render(); });
  $(document).on("nf:cart",render);
  $(document).on("click",".product-remove",function(e){ e.preventDefault(); NF.toggleWish(this.dataset.remove); render(); NF.toast("success","Product removed from wishlist","Success"); });
});
})();
