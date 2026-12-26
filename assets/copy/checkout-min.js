(function(){
var NF=window.NF;
function lines(){
  var c=NF.cart(), rows=[], total=0;
  Object.keys(c).forEach(function(id){ var p=NF.byId(id); if(!p) return; var q=c[id]; total+=q*p.price; rows.push({p:p,q:q}); });
  return {rows:rows, total:total};
}
function renderCartPage(){
  var d=lines(), h="";
  if(!d.rows.length) h='<p class="nf-cart-empty">No items in the cart.</p>';
  else {
    h='<table class="nf-sum-table"><thead><tr><th>Item</th><th class="num">Qty</th><th class="num">Unit Price</th><th class="num">Total</th></tr></thead><tbody>';
    d.rows.forEach(function(r){ h+="<tr><td>"+NF.esc(NF.formatName(r.p.name))+"</td><td class='num'>"+r.q+"</td><td class='num'>$"+NF.fmt(r.p.price)+"</td><td class='num'>$"+NF.fmt(r.q*r.p.price)+"</td></tr>"; });
    h+="</tbody></table>";
  }
  $("#nfCartView").html(h);
  $("#nfCartViewTotal").text("$"+NF.fmt(d.total));
  $("#nfCartCheckout").toggleClass("is-disabled", !d.rows.length);
}
function renderCheckout(){
  var d=lines(), h="";
  if(!d.rows.length){ $("#nfCheckoutMain").html('<div class="nf-card"><h1 class="nf-page-title">Checkout</h1><p>No items in the cart.</p><a class="nf-btn nf-btn-primary" href="products.html?splProd=All">Back to Products</a></div>'); return; }
  h='<table class="nf-sum-table"><thead><tr><th>Item</th><th class="num">Qty</th><th class="num">Unit Price</th><th class="num">Total</th></tr></thead><tbody>';
  d.rows.forEach(function(r){ h+="<tr><td>"+NF.esc(NF.formatName(r.p.name))+"</td><td class='num'>"+r.q+"</td><td class='num'>$"+NF.fmt(r.p.price)+"</td><td class='num'>$"+NF.fmt(r.q*r.p.price)+"</td></tr>"; });
  h+='</tbody></table><p class="nf-guide-total" style="text-align:right;margin-top:10px">Order Total: $'+NF.fmt(d.total)+"</p>";
  $("#nfCheckoutSummary").html(h);
}
function showConfirm(order){
  $("#nfCheckoutMain").html('<div class="nf-card nf-confirm"><h2>Order Confirmation</h2><p>Thank you. Your wholesale order is in.</p><p class="nf-order-no">Order #'+NF.esc(order.presale)+'</p>'+
    "<p>Expected delivery: <strong>"+NF.fmtDate(order.deliveryDate+"T12:00")+"</strong></p>"+
    "<p>Order Total: <strong>$"+NF.fmt(NF.orderTotal(order))+"</strong></p>"+
    '<p><a class="nf-btn nf-btn-primary" href="account.html#orders">Reorder</a> <a class="nf-btn nf-btn-outline" href="products.html?splProd=All">Continue shopping</a></p></div>');
}
$(function(){
  if(!NF.requireLogin()) return;
  NF.initHeader();
  var page=document.documentElement.getAttribute("data-copy-page");
  function notesBox(){ return $("#nfOrderNotes"); }
  function loadNotes(){ notesBox().val(NF.get("orderNotes","")||""); }
  function saveNotes(){ NF.set("orderNotes", (notesBox().val()||"").trim()); }
  if(page==="cart"){
    renderCartPage(); $(document).on("nf:cart", renderCartPage);
    loadNotes();
    notesBox().on("input change", saveNotes);
    $("#nfCartCheckout").on("click", saveNotes);
    return;
  }
  var next=NF.nextDeliveryDate();
  $("#nfDeliveryDate").attr("min", NF.isoDate(next)).val(NF.isoDate(next));
  renderCheckout();
  $(document).on("nf:cart", renderCheckout);
  loadNotes();
  notesBox().on("input change", saveNotes);
  $("#nfComplete").on("click", function(){
    saveNotes();
    var d=lines(); if(!d.rows.length) return;
    var date=$("#nfDeliveryDate").val();
    var err=$("#nfDateError");
    if(!NF.isValidDelivery(date)){
      if(err.length){ err.text("Choose a valid delivery date. Orders need the 2:30 PM next-day cutoff, and Friday 2:30 PM for Monday delivery.").prop("hidden", false); }
      return;
    }
    if(err.length) err.prop("hidden", true).text("");
    var order={
      presale:NF.nextOrderNumber(),
      orderDate:NF.isoDate(new Date()),
      deliveryDate:date,
      status:"Undelivered",
      notes:(NF.get("orderNotes","")||($("#nfOrderNotes").val()||"")).trim(),
      lines:d.rows.map(function(r){ return [r.p.id, r.q, r.p.price, NF.formatName(r.p.name)]; })
    };
    var list=NF.orders().slice(); list.push(order); NF.saveOrders(list);
    NF.setCart({});
    showConfirm(order);
  });
});
})();
