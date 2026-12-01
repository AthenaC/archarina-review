(function(){
var NF=window.NF;
function render(){
  var c=NF.cart(), h="", total=0;
  Object.keys(c).forEach(function(id){ var p=NF.byId(id); if(!p) return; var q=c[id]; total+=q*p.price;
    h+='<li class="box isc-new-box-box" style="border:none;" data-div="'+id+'"><div class="isc-timeline-content"><div class="isc-timeline-left"><img class="isc-time-img" '+NF.src(p)+'></div>'+
      '<div class="isc-timeline-right"><div class="title">'+NF.esc(NF.apiCase(p.name))+' <span class="isc-order-close" data-remove1="'+id+'" title="Remove"><i class="ionicons ion-close"></i></span></div>'+
      '<div class="info-isc"><p><strong class="price" data-pid="'+id+'">Price : $ '+NF.fmt(p.price*q)+'</strong>&nbsp;</p></div>'+
      '<div class="isc-quan"><strong>Quantity</strong><div class="quantity"><a href="#" class="quantity__minus minus1" data-pid="'+id+'"'+(q>1?'':' style="cursor: not-allowed;"')+'><span>-</span></a>'+
      '<input name="quantity" maxlength="3" type="text" class="quantity__input input1" data-pid="'+id+'" value="'+q+'"><a href="#" class="quantity__plus plus1" data-pid="'+id+'"><span>+</span></a></div></div></div></div></li>'; });
  if(!h) h="<p>Your Cart is Empty!</p>";
  $("#OrderSummary").html(h);
  $("#Total_ProductPrice").text("$ "+NF.fmt(total)); $("#discount-div").hide();
  $("#taxamount").text("$ "+NF.fmt(0)); $("#Deposit_Amount").text("$ "+NF.fmt(0)); $("#deposit_div").hide(); /* live config: show a zero tax line, hide zero deposit and discount */ $("#Grand_Total").text("$ "+NF.fmt(total));
}
$(function(){
  if(!NF.get("auth")) return;
  render(); $(document).on("nf:cart",render);
  $(".Checkout1_Backbtn").on("click",function(e){ e.preventDefault(); history.length>1?history.back():location.href="products.html?splProd=All"; });
  $(document).on("click",".plus1,.minus1",function(e){ e.preventDefault(); var id=this.dataset.pid,c=NF.cart(); c[id]=Math.max(1,(c[id]||1)+($(this).hasClass("plus1")?1:-1)); NF.setCart(c); });
  $(document).on("change",".input1",function(){ var c=NF.cart(); c[this.dataset.pid]=Math.max(1,parseInt(this.value,10)||1); NF.setCart(c); });
  $(document).on("click",".isc-order-close",function(){ var c=NF.cart(); delete c[this.dataset.remove1]; NF.setCart(c); NF.toast("success","Product removed from cart","Success"); });
  /* copied bug: the button stays active with an empty cart. The real one goes on to CheckoutInformation.aspx (not captured). */
  $("#ProceedToBuy_btn").on("click",function(e){ e.preventDefault(); var c=NF.cart(), ids=Object.keys(c);
    if(!ids.length){ NF.toast("error","Your Cart is Empty!","Error"); return; }
    var o=NF.orders(), now=new Date(), d=NF.nextDelivery(now), id=String(900150+o.length);
    o.push({presale:id, orderDate:now.toISOString().slice(0,10), deliveryDate:d.date.toISOString().slice(0,10), status:"Order Placed",
      lines:ids.map(function(k){ return [k,c[k],NF.byId(k).price]; }), track:[[now.toISOString().slice(0,16)]]});
    NF.set("orders",o); NF.setCart({}); NF.toast("success","Sample order #"+id+" placed. Nothing was sent.","Success");
    setTimeout(function(){ location.href="orders.html"; },1200); });
});
})();
