(function(){
var NF=window.NF, sortCol="", sortDir="", qty={};
function rows(){
  var q=($("#Wishlist_Searchtxtbox").val()||"").trim().toLowerCase();
  var a=NF.wish().map(NF.byId).filter(Boolean).filter(function(p){ return !q||(p.name+" "+p.code+" "+p.item).toLowerCase().indexOf(q)>=0; });
  if(sortCol){ var k={ProductNum:function(p){return +p.item;},ProductName:function(p){return p.name.toLowerCase();},Price:function(p){return p.price;}}[sortCol];
    a.sort(function(x,y){ var u=k(x),v=k(y); return (u<v?-1:u>v?1:0)*(sortDir==="desc"?-1:1); }); }
  return a;
}
function render(){
  var h="";
  rows().forEach(function(p){ var n=qty[p.id]||1;
    /* copied bug: productNum already starts with '#', and the page adds another */
    var productNum="#"+p.item+" "+p.code;
    h+='<tr class="isc-sale-product" data-div="'+p.id+'"><td class="product-no"></td>'+
      '<td class="product-thumbnail"><a href="product.html?productid='+p.id+'"><img '+NF.src(p)+' alt=""></a></td>'+
      '<td class="product-num"><div>'+(p.item?(NF.sugOn&&NF.sugOn("wish-hash")?"":"#")+NF.esc(productNum):"")+'</div></td>'+
      '<td class="product-name"><div>'+NF.esc(NF.sugOn&&NF.sugOn("wish-case")?NF.formatName(p.name):NF.apiCase(p.name))+'</div></td>'+
      '<td class="product-price"><span class="amount">$'+NF.fmt(p.price)+'</span></td>'+
      '<td class="product-quantity"><div class="quantity"><a href="#" class="quantity__minus minus1" data-pid="'+p.id+'"'+(n>1?'':' style="cursor: not-allowed;"')+'><span>-</span></a>'+
      '<input name="quantity" maxlength="3" type="text" class="quantity__input input1" data-pid="'+p.id+'" value="'+n+'"><a href="#" class="quantity__plus plus1" data-pid="'+p.id+'"><span>+</span></a></div></td>'+
      '<td class="product-subtotal" data-pid="'+p.id+'">$'+NF.fmt(n*p.price)+'</td>'+
      '<td><div id="begin-button"><button type="button" id="button" class="Add_cart" data-pid="'+p.id+'">Add To Cart</button></div></td>'+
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
  $(document).on("click",".plus1,.minus1",function(e){ e.preventDefault(); var id=this.dataset.pid; qty[id]=Math.max(1,(qty[id]||1)+($(this).hasClass("plus1")?1:-1)); render(); });
  $(document).on("change",".input1",function(){ qty[this.dataset.pid]=Math.max(1,parseInt(this.value,10)||1); render(); });
  $(document).on("click","#wishlist_tbl .Add_cart",function(){ NF.addToCart(this.dataset.pid,qty[this.dataset.pid]||1); });
  $(document).on("click",".product-remove",function(e){ e.preventDefault(); NF.toggleWish(this.dataset.remove); render(); NF.toast("success","Product removed from wishlist","Success"); });
});
})();
