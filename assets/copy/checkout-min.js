(function(){
var NF=window.NF;
function lines(){
  var c=NF.cart(), rows=[], total=0;
  NF.cartIds().forEach(function(id){ var p=NF.byId(id); if(!p) return; var q=c[id]; total+=q*p.price; rows.push({p:p,q:q}); });
  return {rows:rows, total:total};
}
function money(n){ return "$"+NF.fmt(n); }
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
function qtyCell(id, q){
  /* same stepper look as the product cards: trash at 1, minus above 1; the number stays typeable for bulk orders */
  return '<div class="nf-qty nf-step nf-step--edit">'+
    (q>1?'<button type="button" class="nf-step-btn" data-co-minus="'+id+'" aria-label="Decrease quantity">&minus;</button>'
        :'<button type="button" class="nf-step-btn is-trash" data-co-minus="'+id+'" aria-label="Remove from cart">'+'<svg class="nf-step-trash" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3h6l1 2h4v2H4V5h4l1-2zM6 9h12l-1 12H7L6 9zm4 2v8h1.6v-8H10zm3.4 0v8H15v-8h-1.6z"/></svg>'+'</button>')+
    '<input type="text" inputmode="numeric" maxlength="3" value="'+q+'" data-co-qty="'+id+'" aria-label="Quantity">'+
    '<button type="button" class="nf-step-btn" data-co-plus="'+id+'" aria-label="Increase quantity">+</button>'+
    '</div>';
}
function updateOrderDetails(total){
  $("#nfStdPrice").text(money(total));
  $("#nfTax").text(money(0));
  $("#nfDeposit").text(money(0));
  $("#nfTotalAmt").text(money(total));
}
function renderCheckout(){
  var d=lines(), h="";
  if(!d.rows.length){
    h='<p class="nf-cart-empty">No items in the cart.</p><p><a class="nf-btn nf-btn-primary" href="products.html?splProd=All">Back to Products</a></p>';
  }else{
    h='<div class="nf-sum-scroll"><table class="nf-sum-table nf-checkout-table"><thead><tr><th>Item</th><th class="nf-col-qty">Qty</th><th class="num">Unit Price</th><th class="num">Total</th><th class="nf-col-del"><span class="nf-sr-only">Delete</span></th></tr></thead><tbody>';
    d.rows.forEach(function(r){
      h+="<tr data-id='"+r.p.id+"'><td>"+NF.esc(NF.formatName(r.p.name))+"</td><td class='nf-col-qty'>"+qtyCell(r.p.id, r.q)+"</td><td class='num'>$"+NF.fmt(r.p.price)+"</td><td class='num nf-line-total'>$"+NF.fmt(r.q*r.p.price)+"</td><td class='nf-col-del'><button type=\"button\" class=\"nf-cart-remove nf-del-icon\" data-co-remove=\""+r.p.id+"\" aria-label=\"Delete item\" title=\"Delete\"><svg class=\"nf-del-trash\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M9 3h6l1 2h4v2H4V5h4l1-2zM6 9h12l-1 12H7L6 9zm4 2v8h1.6v-8H10zm3.4 0v8H15v-8h-1.6z\"/></svg></button></td></tr>";
    });
    h+="</tbody></table></div>";
  }
  $("#nfCheckoutSummary").html(h);
  updateOrderDetails(d.total);
  $("#nfComplete").toggleClass("is-disabled", !d.rows.length);
}
function showConfirm(order){
  $("#nfCheckoutMain").html('<div class="nf-card nf-confirm"><h2>Order Confirmation</h2><p>Thank you. Your wholesale order is in.</p><p class="nf-order-no">Order #'+NF.esc(order.presale)+'</p>'+
    "<p>Expected delivery: <strong>"+NF.fmtDate(order.deliveryDate+"T12:00")+"</strong></p>"+
    "<p>Order Total: <strong>$"+NF.fmt(NF.orderTotal(order))+"</strong></p>"+
    '<p><a class="nf-btn nf-btn-primary" href="account.html#orders">Reorder</a> <a class="nf-btn nf-btn-outline" href="products.html?splProd=All">Continue Shopping</a></p></div>');
  $(".nf-checkout-back").hide();
}
NF.initCartPage = function(){
  if(!NF.requireLogin()) return;
  if(document.documentElement.getAttribute("data-copy-page")!=="cart") return;
  function notesBox(){ return $("#nfOrderNotes"); }
  function loadNotes(){ notesBox().val(NF.get("orderNotes","")||""); }
  function saveNotes(){ NF.set("orderNotes", (notesBox().val()||"").trim()); }
  renderCartPage();
  loadNotes();
  if(NF._cartPageBound) return;
  NF._cartPageBound=true;
  $(document).on("nf:cart.nfCartPage", function(){ if(document.documentElement.getAttribute("data-copy-page")==="cart") renderCartPage(); });
  $(document).on("input.nfCartPage change.nfCartPage", "#nfOrderNotes", saveNotes);
  $(document).on("click.nfCartPage", "#nfCartCheckout", saveNotes);
};
$(function(){
  if(!NF.requireLogin()) return;
  NF.initHeader();
  var page=document.documentElement.getAttribute("data-copy-page");
  function notesBox(){ return $("#nfOrderNotes"); }
  function loadNotes(){ notesBox().val(NF.get("orderNotes","")||""); }
  function saveNotes(){ NF.set("orderNotes", (notesBox().val()||"").trim()); }
  if(page==="cart"){
    NF.initCartPage();
    return;
  }
  var next=NF.nextDeliveryDate();
  $("#nfDeliveryDate").attr("min", NF.isoDate(next)).val(NF.isoDate(next));
  renderCheckout();
  $(document).on("nf:cart", renderCheckout);
  loadNotes();
  notesBox().on("input change", saveNotes);
  $("#nfCheckoutBack").on("click", function(e){
    var ref=document.referrer||"";
    if(history.length>1 && ref && ref.indexOf(location.host)>=0){ e.preventDefault(); history.back(); }
  });
  $(document).on("click","[data-co-plus],[data-co-minus]",function(e){
    e.preventDefault();
    var id=this.dataset.coPlus||this.dataset.coMinus, c=NF.cart();
    var q=(c[id]||0)+(this.dataset.coPlus?1:-1);
    if(q<=0) delete c[id]; else c[id]=q;
    NF.setCart(c);
  });
  $(document).on("change","[data-co-qty]",function(){
    var c=NF.cart(), q=parseInt(this.value,10)||0;
    if(q<=0) delete c[this.dataset.coQty]; else c[this.dataset.coQty]=q;
    NF.setCart(c);
  });
  $(document).on("click","[data-co-remove]",function(e){
    e.preventDefault();
    var c=NF.cart(); delete c[this.dataset.coRemove]; NF.setCart(c);
  });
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
      notes:($("#nfOrderNotes").val()||NF.get("orderNotes","")||"").trim(),
      lines:d.rows.map(function(r){ return [r.p.id, r.q, r.p.price, NF.formatName(r.p.name)]; })
    };
    var list=NF.orders().slice(); list.push(order); NF.saveOrders(list);
    NF.setCart({});
    showConfirm(order);
  });
});
})();
