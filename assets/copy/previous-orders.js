(function(){
var NF=window.NF, openId=null;
function statusOf(o){
  var s=String(o.status||"");
  if(/cancel/i.test(s)) return "Cancelled";
  if(/undeliver|placed|pending/i.test(s)) return "Undelivered";
  return "Delivered";
}
function statusLabel(o){
  var st=statusOf(o);
  return st==="Undelivered" ? "Pending" : st;
}
function statusBadge(o){
  var label=statusLabel(o);
  var cls=label==="Cancelled"?" nf-status-cancel":(label==="Delivered"?" nf-status-delivered":" nf-status-pending");
  return '<span class="nf-status'+cls+'">'+label+"</span>";
}
function find(id){ return NF.orders().filter(function(o){ return String(o.presale)===String(id); })[0]; }
function lineName(l){ var p=NF.byId(l[0]); return NF.formatName(l[3] || (p?p.name:l[0])); }
/* past orders keep every line they had; lines for products no longer sold are marked and skipped by Reorder */
function lineGone(l){ return !NF.byId(l[0]); }
function detailHtml(o){
  var rows=(o.lines||[]).map(function(l){
    return "<tr"+(lineGone(l)?' class="nf-line-gone"':"")+"><td>"+NF.esc(lineName(l))+(lineGone(l)?' <span class="nf-gone-note">(No Longer Available)</span>':"")+"</td><td>"+l[1]+"</td><td>$"+NF.fmt(l[2])+"</td><td>$"+NF.fmt(l[1]*l[2])+"</td></tr>";
  }).join("");
  return '<div class="nf-order-detail" data-detail="'+o.presale+'"><table><thead><tr><th>Item</th><th>Qty</th><th>Unit Price</th><th>Line Total</th></tr></thead><tbody>'+rows+
    '</tbody></table><p style="margin:8px 0 0;font-weight:700">Subtotal: $'+NF.fmt(NF.orderTotal(o))+'</p></div>';
}
function row(o, undelivered){
  var st=statusOf(o);
  var acts='<div class="nf-order-actions"><button type="button" data-details="'+o.presale+'">Details</button>'+
    '<button type="button" class="pri" data-reorder="'+o.presale+'">Reorder</button>'+
    (undelivered && st!=="Cancelled"?'<button type="button" class="danger" data-cancel="'+o.presale+'">Cancel</button>':"")+"</div>";
  var extra=openId===String(o.presale)?'<tr class="nf-detail-row"><td colspan="6">'+detailHtml(o)+"</td></tr>":"";
  var open=openId===String(o.presale);
  var orderLink='<button type="button" class="nf-order-link" data-details="'+NF.esc(o.presale)+'" aria-expanded="'+(open?"true":"false")+'" aria-label="Details for order '+NF.esc(o.presale)+'">'+NF.esc(o.presale)+"</button>";
  return '<tr class="nf-order-row" data-order="'+NF.esc(o.presale)+'"><td>'+orderLink+"</td><td>"+NF.fmtDate(o.orderDate+"T12:00")+"</td><td>"+NF.fmtDate(o.deliveryDate+"T12:00")+'</td><td class="nf-col-status">'+statusBadge(o)+"</td><td>$"+NF.fmt(NF.orderTotal(o))+"</td><td>"+acts+"</td></tr>"+extra;
}
function table(list, undelivered){
  var none='<tr><td colspan="6" style="text-align:center">No orders</td></tr>';
  return '<div class="nf-orders-scroll"><table class="nf-orders-table"><colgroup>'+
    '<col class="nf-col-order"><col class="nf-col-date"><col class="nf-col-delivery"><col class="nf-col-status"><col class="nf-col-cost"><col class="nf-col-actions">'+
    '</colgroup><thead><tr><th>Order #</th><th>Order Date</th><th>Expected Delivery Date</th><th>Status</th><th>Cost</th><th>Actions</th></tr></thead><tbody>'+
    (list.map(function(o){ return row(o, undelivered); }).join("")||none)+"</tbody></table></div>";
}
function render(){
  var all=NF.orders().slice().reverse();
  var und=all.filter(function(o){ var s=statusOf(o); return s==="Undelivered"||s==="Cancelled"; });
  var del=all.filter(function(o){ return statusOf(o)==="Delivered"; });
  $("#nfUndelivered").html(table(und, true));
  $("#nfDelivered").html(table(del, false));
}
function toggleDetails(id){
  id=String(id); openId=openId===id?null:id; render();
}
function reorder(id){
  var o=find(id); if(!o) return;
  /* Reorder adds this order's lines on top of what is already in the cart (never replaces or clears it). */
  NF.addManyToCart((o.lines||[]).filter(function(l){ return !lineGone(l); }).map(function(l){ return {id:String(l[0]), qty:l[1]}; }));
}
NF.initOrdersPage = function(){
  if(!document.getElementById("nfUndelivered")) return;
  render();
  if(NF.holdPageTop) NF.holdPageTop();
  if(NF._ordersBound) return;
  NF._ordersBound = true;
  $(document).on("click.nfOrders","[data-details]",function(e){
    if(!document.getElementById("nfUndelivered")) return;
    e.stopImmediatePropagation();
    toggleDetails(this.dataset.details);
  });
  $(document).on("click.nfOrders",".nf-order-row",function(e){
    if(!document.getElementById("nfUndelivered")) return;
    if($(e.target).closest("button, a, input, select, textarea, label, [data-reorder], [data-cancel], [data-details]").length) return;
    toggleDetails(this.dataset.order);
  });
  $(document).on("click.nfOrders","[data-reorder]",function(e){
    if(!document.getElementById("nfUndelivered")) return;
    e.stopImmediatePropagation();
    reorder(this.dataset.reorder);
  });
  $(document).on("click.nfOrders","[data-cancel]",function(e){
    if(!document.getElementById("nfUndelivered")) return;
    e.stopImmediatePropagation();
    var id=this.dataset.cancel, o=find(id); if(!o) return;
    if(!window.confirm("Cancel order "+id+"? This cannot be undone in the review copy.")) return;
    var list=NF.orders().map(function(x){ if(String(x.presale)===String(id)) x.status="Cancelled"; return x; });
    NF.saveOrders(list);
    var rowEl=document.querySelector('.nf-order-row[data-order="'+id+'"]');
    if(rowEl){
      var statusCell=rowEl.querySelector(".nf-col-status");
      if(statusCell) statusCell.innerHTML=statusBadge({status:"Cancelled"});
      var cancelBtn=rowEl.querySelector("[data-cancel]");
      if(cancelBtn) cancelBtn.parentNode.removeChild(cancelBtn);
    } else {
      openId=null; render();
    }
  });
};
$(function(){
  if(!NF.requireLogin()) return;
  NF.initHeader();
  NF.initOrdersPage();
});
})();
